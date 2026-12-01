const { test, expect } = require('@playwright/test');
test.beforeEach(async ({ page }) => require('./notifications-fixture.cjs')(page));
const capture = require('./visual-capture.cjs');

const actorId = '11111111-1111-4111-8111-111111111111';
const user = {
  id: actorId, institutionId: '22222222-2222-4222-8222-222222222222',
  email: 'fixture@example.test', displayName: 'Usuario de prueba',
  role: 'estudiante', active: true, teamId: null, permissions: [],
};
const json = (route, body) => route.fulfill({ json: body });

test('P22 prepara datos agregados solo con los dos permisos institucionales', async ({ page }) => {
  let permissions = ['audit:read:institution', 'reports:read:institution'];
  await page.route('**/api/v1/**', route => route.abort());
  await page.route('**/api/v1/auth/me', route => json(route, { user: { ...user, role: 'administrador', permissions }, csrfToken: 'fixture' }));
  await page.route('**/api/v1/consent/me', route => json(route, { current: null, acceptance: null }));
  await page.route('**/api/v1/demand/dataset', route => json(route, { status: 'unavailable', reason: 'No hay cobertura observada.', columns: ['date', 'count'], rows: [] }));
  await page.goto('/admin/privacidad');
  await page.getByRole('button', { name: 'Preparar conjunto analítico' }).click();
  await expect(page.getByRole('status')).toContainText('No hay cobertura observada.');
  await page.route('**/api/v1/demand/dataset', route => json(route, { status: 'available', reason: null, columns: ['date', 'count'], rows: [{ date: '2026-11-30', count: 2 }] }));
  const download = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Preparar conjunto analítico' }).click();
  expect((await download).suggestedFilename()).toBe('campusitsm-datos-analiticos.json');
  permissions = ['reports:read:institution'];
  await page.reload();
  await expect(page.getByRole('heading', { name: 'Privacidad y consentimiento' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Preparar conjunto analítico' })).toHaveCount(0);
});

test('El consentimiento está disponible al estudiante y auditoría exige su permiso', async ({ page }) => {
  let requests = 0;
  let acceptance;
  await page.route('**/api/v1/**', route => route.abort());
  await page.route('**/api/v1/auth/me', route => json(route, { user, csrfToken: 'fixture' }));
  await page.route('**/api/v1/consent/me', route => json(route, {
    current: { id: actorId, version: '1', title: 'Política de prueba', summary: 'Política del escenario aislado.', effectiveAt: '2026-11-20T14:00:00Z' },
    acceptance: null,
  }));
  await page.route('**/api/v1/consent/accept', route => {
    acceptance = route.request().postDataJSON();
    return json(route, { id: actorId, userId: actorId, displayName: 'Usuario de prueba', version: '1', acceptedAt: '2026-11-21T14:00:00Z' });
  });
  await page.route('**/api/v1/audit?*', route => { requests++; return route.abort(); });
  await page.goto('/admin/privacidad');
  await expect(page.getByRole('heading', { name: 'Privacidad y consentimiento' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Privacidad', exact: true })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Auditoría', exact: true })).toHaveCount(0);
  await capture(page, 'p22-consentimiento-escritorio-fixture');
  const accept = page.getByRole('button', { name: 'Aceptar consentimiento' });
  await expect(accept).toBeDisabled();
  await page.getByRole('checkbox').check();
  await expect(accept).toBeEnabled();
  await page.setViewportSize({ width: 390, height: 844 });
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await capture(page, 'p22-consentimiento-movil-fixture');
  await accept.click();
  await expect(page.getByRole('status')).toContainText('Consentimiento registrado.');
  expect(acceptance).toEqual({ expectedVersionId: actorId });
  await page.goto('/admin/auditoria');
  await expect(page.getByRole('alert')).toContainText('No tienes permiso');
  expect(requests).toBe(0);
});

test('Auditoría conserva la hora local y exporta exactamente los filtros aplicados', async ({ page }) => {
  const requests = [];
  await page.route('**/api/v1/**', route => route.abort());
  await page.route('**/api/v1/auth/me', route => json(route, {
    user: { ...user, role: 'administrador', permissions: ['audit:read:institution'] }, csrfToken: 'fixture',
  }));
  await page.route('**/api/v1/audit?*', route => {
    requests.push(new URL(route.request().url()).searchParams);
    return json(route, {
      items: [{
        id: '33333333-3333-4333-8333-333333333333',
        occurredAt: '2026-11-20T15:00:00.000Z',
        actorId,
        actor: 'Usuario de prueba',
        action: 'ticket.resolve',
        objectType: 'Ticket',
        objectId: 'ticket-fixture',
        reason: 'Resolución registrada.',
        before: { status: 'en_atencion' },
        after: { status: 'resuelto' },
      }],
      total: 1,
      page: 1,
      pageSize: 10,
    });
  });
  await page.route('**/api/v1/audit/export?*', route => {
    requests.push(new URL(route.request().url()).searchParams);
    return route.fulfill({ status: 500 });
  });
  await page.goto('/admin/auditoria');
  await expect(page.getByRole('heading', { name: 'Auditoría institucional' })).toBeVisible();
  await capture(page, 'p23-auditoria-escritorio-fixture');
  const from = page.getByLabel('Desde');
  const to = page.getByLabel('Hasta');
  await from.fill('2026-11-20T09:15');
  await to.fill('2026-11-20T12:30');
  await expect(from).toHaveValue('2026-11-20T09:15');
  await expect(to).toHaveValue('2026-11-20T12:30');
  await page.getByLabel('ID del actor').fill(actorId);
  await page.getByLabel('Objeto').selectOption('Ticket');
  await page.getByRole('button', { name: 'Filtrar', exact: true }).click();
  await expect.poll(() => requests.at(-1)?.get('actorId')).toBe(actorId);
  await page.getByRole('button', { name: 'Exportar CSV autorizado' }).click();
  await expect(page.getByRole('alert')).toContainText('No se pudo exportar la auditoría.');
  const filters = { actorId, objectType: 'Ticket', from: '2026-11-20T14:15:00.000Z', to: '2026-11-20T17:30:00.000Z' };
  expect(Object.fromEntries(requests.at(-2))).toMatchObject(filters);
  expect(Object.fromEntries(requests.at(-1))).toEqual(filters);
  await page.getByRole('button', { name: /Ver auditoría ticket.resolve/ }).click();
  await expect(page.getByRole('heading', { name: 'Detalle del registro' })).toBeVisible();
  await page.setViewportSize({ width: 390, height: 844 });
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  const auditTable = page.getByRole('region', { name: 'Tabla de resultados de auditoría, desplazamiento horizontal' });
  await expect(auditTable).toBeVisible();
  const objectHeader = page.getByRole('columnheader', { name: 'Objeto' });
  await objectHeader.scrollIntoViewIfNeeded();
  await auditTable.evaluate(element => { element.scrollLeft = element.scrollWidth; });
  await expect(objectHeader).toBeInViewport();
  await page.evaluate(() => {
    if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
    window.scrollTo(0, 0);
  });
  await auditTable.evaluate(element => { element.scrollLeft = 0; });
  await capture(page, 'p23-auditoria-movil-fixture');
});
