require('reflect-metadata');
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { randomUUID, randomBytes } = require('node:crypto');
const { Test } = require('@nestjs/testing');
const { UnauthorizedException, ServiceUnavailableException } = require('@nestjs/common');
const sharp = require('sharp');
const { AppModule } = require('../dist/app.module');
const { AuthProvider } = require('../dist/auth/auth.provider');
const { AuthConfig } = require('../dist/auth/auth.config');
const { PrismaService } = require('../dist/database/prisma.service');
const { TicketAttachmentStorage } = require('../dist/tickets/ticket-attachment.storage');
const { registerTicketAttachmentBodyParser } = require('../dist/tickets/ticket-attachment.parser');
const { registerCertificateVerificationBodyParser } = require('../dist/certificates/certificates.upload');
const { limaDay, addDays } = require('../dist/demand/demand.types');
const { protectedPermissions } = require('../dist/auth/permission.catalog');

test('Integración HTTP P22 y adjuntos: PostgreSQL descartable, identidad y Storage inyectados', async t => {
  assert.match(process.env.DATABASE_URL || '', /@db:5432\/workflow_test(?:\?|$)/);
  const institutionId = randomUUID(), foreignInstitutionId = randomUUID();
  const config = new AuthConfig();
  Object.defineProperty(config, 'institutionCode', { value: `INT-${institutionId.slice(0, 8)}` });
  const users = ['administrador', 'estudiante', 'estudiante'].map((role, i) => ({
    id: randomUUID(), email: `integration-${institutionId}-${i}@example.test`, displayName: 'Prueba aislada', role,
  }));
  const identities = new Map(users.map(u => [u.email, u])), tokens = new Map(), objects = new Map();
  let storageDown = false;
  const provider = {
    async login(email) {
      const identity = identities.get(email);
      if (!identity) throw new UnauthorizedException();
      const access = randomBytes(24).toString('hex'); tokens.set(access, identity);
      return { access, refresh: 'isolated', expiresAt: Math.floor(Date.now() / 1000) + 3600 };
    },
    async validate(access) { if (!tokens.has(access)) throw new UnauthorizedException(); return tokens.get(access); },
    async revoke() {},
  };
  const storage = {
    async put(key, bytes) { if (storageDown) throw new ServiceUnavailableException(); objects.set(key, bytes); },
    async get(key) { if (storageDown || !objects.has(key)) throw new ServiceUnavailableException(); return objects.get(key); },
    async remove(key) { objects.delete(key); },
  };
  const module = await Test.createTestingModule({ imports: [AppModule] })
    .overrideProvider(AuthProvider).useValue(provider)
    .overrideProvider(AuthConfig).useValue(config)
    .overrideProvider(TicketAttachmentStorage).useValue(storage).compile();
  const app = module.createNestApplication({ logger: false });
  registerTicketAttachmentBodyParser(app);
  registerCertificateVerificationBodyParser(app);
  app.setGlobalPrefix('api/v1');
  await app.listen(0, '127.0.0.1');
  const db = app.get(PrismaService), base = `${await app.getUrl()}/api/v1/`;
  async function request(path, { method = 'GET', body, session, headers = {}, raw = false } = {}) {
    const response = await fetch(base + path, { method, headers: {
      origin: 'http://localhost:8080', 'content-type': 'application/json',
      ...(session ? { cookie: session.cookie, 'x-csrf-token': session.csrf } : {}), ...headers,
    }, body: body === undefined ? undefined : JSON.stringify(body) });
    const bytes = Buffer.from(await response.arrayBuffer());
    return { status: response.status, headers: response.headers,
      body: raw ? bytes : JSON.parse(bytes.toString()) };
  }
  const ticketId = randomUUID(), day = addDays(limaDay(), -2);
  const ticket = (ownerId, tenant, isDemo, createdAt) => ({
    id: randomUUID(), institutionId: tenant, ownerId, code: `INC-${randomBytes(8).toString('hex')}`,
    description: 'Texto privado que nunca debe aparecer en P22.', service: 'correo', scope: 'general',
    idempotencyKey: randomUUID(), requestHash: 'a'.repeat(64), isDemo, createdAt,
  });
  try {
    await db.institution.createMany({ data: [
      { id: institutionId, code: config.institutionCode, name: 'Integración aislada' },
      { id: foreignInstitutionId, code: `EXT-${institutionId.slice(0, 8)}`, name: 'Otra institución' },
    ] });
    await db.appUser.createMany({ data: users.map(u => ({ ...u, institutionId })) });
    const foreignId = randomUUID();
    await db.appUser.create({ data: { id: foreignId, institutionId: foreignInstitutionId,
      email: `foreign-${foreignId}@example.test`, displayName: 'Ajeno' } });
    const createdAt = new Date(`${day}T23:59:59-05:00`);
    await db.ticket.createMany({ data: [
      { ...ticket(users[1].id, institutionId, false, createdAt), id: ticketId },
      ticket(users[1].id, institutionId, true, createdAt),
      ticket(foreignId, foreignInstitutionId, false, createdAt),
      ticket(users[1].id, institutionId, false, new Date(`${limaDay()}T00:00:00-05:00`)),
    ] });
    const sessions = [];
    for (const user of users) {
      const result = await request('auth/login', { method: 'POST', body: { email: user.email, password: 'Fixture-only-123' } });
      assert.equal(result.status, 200, JSON.stringify(result.body));
      sessions.push({ cookie: result.headers.get('set-cookie').split(';')[0], csrf: result.body.csrfToken });
    }
    const [admin, owner, stranger] = sessions;
    await t.test('P22: sesión obligatoria, ausencia de cobertura y cabecera no-store', async () => {
      assert.equal((await request('demand/dataset')).status, 401);
      assert.equal((await request('demand/dataset', { session: owner })).status, 403);
      const response = await request('demand/dataset', { session: admin });
      assert.equal(response.status, 200);
      assert.equal(response.headers.get('cache-control'), 'no-store');
      assert.equal(response.body.status, 'unavailable'); assert.deepEqual(response.body.rows, []);
    });
    await t.test('P22: conteos Lima, tenant de sesión, sin demo/hoy/identificadores', async () => {
      await db.demandConfig.create({ data: { institutionId, observedFrom: new Date(day) } });
      const response = await request(`demand/dataset?institutionId=${foreignInstitutionId}&source=synthetic`, { session: admin });
      assert.equal(response.status, 200);
      assert.equal(response.body.source, 'operational');
      assert.deepEqual(response.body.rows, [{ date: day, count: 1 }, { date: addDays(day, 1), count: 0 }]);
      assert.deepEqual(response.body.columns, ['date', 'count']);
      assert.doesNotMatch(JSON.stringify(response.body), /@|Texto privado|storageKey/);
      for (const id of [institutionId, foreignInstitutionId, ticketId, users[1].id]) assert.ok(!JSON.stringify(response.body).includes(id));
    });
    await t.test('P22: ambos permisos efectivos y cuenta activa, sin confiar en el rol', async () => {
      for (const selected of [['reports:read:institution'], ['audit:read:institution'], []]) {
        const permissions = [...protectedPermissions, ...selected];
        await db.roleAccess.upsert({ where: { institutionId_role: { institutionId, role: 'administrador' } },
          create: { institutionId, role: 'administrador', permissions }, update: { permissions } });
        assert.equal((await request('demand/dataset', { session: admin })).status, 403);
      }
      await db.roleAccess.update({ where: { institutionId_role: { institutionId, role: 'administrador' } },
        data: { permissions: [...protectedPermissions, 'reports:read:institution', 'audit:read:institution'] } });
      assert.equal((await request('demand/dataset', { session: admin })).status, 200);
      await db.appUser.update({ where: { id: users[0].id }, data: { active: false } });
      assert.equal((await request('demand/dataset', { session: admin })).status, 401);
    });
    const bytes = await sharp({ create: { width: 2, height: 2, channels: 3, background: '#ffffff' } }).png().toBuffer();
    const body = { originalName: 'evidencia.png', mimeType: 'image/png', contentBase64: bytes.toString('base64') };
    const path = `tickets/${ticketId}/attachment`;
    await t.test('Adjuntos: CSRF/Origin, acceso ajeno y dependencia caída preservan el ticket', async () => {
      assert.equal((await request(path, { method: 'PUT', body })).status, 401);
      assert.equal((await request(path, { method: 'PUT', body, session: owner, headers: { 'x-csrf-token': '' } })).status, 403);
      assert.equal((await request(path, { method: 'PUT', body, session: owner, headers: { origin: 'https://other.example' } })).status, 403);
      assert.equal((await request(path, { method: 'PUT', body, session: stranger })).status, 404);
      storageDown = true;
      assert.equal((await request(path, { method: 'PUT', body, session: owner })).status, 503);
      assert.equal(await db.ticketAttachment.count({ where: { ticketId } }), 0);
      assert.ok(await db.ticket.findUnique({ where: { id: ticketId } }));
      storageDown = false;
    });
    await t.test('Adjuntos: PUT 201, reintento 200, cambio 409, descarga íntegra y ajeno 404', async () => {
      const first = await request(path, { method: 'PUT', body, session: owner });
      assert.equal(first.status, 201); assert.equal(first.headers.get('cache-control'), 'no-store');
      const retry = await request(path, { method: 'PUT', body, session: owner });
      assert.equal(retry.status, 200); assert.deepEqual(retry.body, first.body);
      assert.equal(objects.size, 1); assert.ok(!JSON.stringify(first.body).includes('storageKey'));
      assert.equal((await request(path, { method: 'PUT', body: { ...body, originalName: 'otra.png' }, session: owner })).status, 409);
      const content = await request(path + '/content', { session: owner, raw: true });
      assert.equal(content.status, 200); assert.ok(content.body.equals(bytes));
      assert.equal(content.headers.get('x-content-type-options'), 'nosniff');
      assert.match(content.headers.get('content-disposition'), /^attachment;/);
      assert.equal(content.headers.get('cache-control'), 'no-store');
      for (const suffix of ['', '/content']) assert.equal((await request(path + suffix, { session: stranger })).status, 404);
      const key = [...objects.keys()][0]; objects.set(key, Buffer.from('alterado'));
      assert.equal((await request(path, { session: owner })).status, 503);
      assert.equal((await request(path + '/content', { session: owner })).status, 503);
    });
  } finally { await app.close(); }
});
