const { test, expect } = require('@playwright/test');
test.beforeEach(async ({ page }) => require('./notifications-fixture.cjs')(page));
const capture = require('./visual-capture.cjs');
const code = 'CITS-' + 'A'.repeat(20);
const other = 'CITS-' + 'B'.repeat(20);
const result = { code, holder: 'Y***', service: 'Equipo de cómputo', resolvedAt: '2026-11-20T10:00:00Z', issuedAt: '2026-11-20T11:00:00Z', status: 'valida' };
const json = (route, body, status = 200) => route.fulfill({ status, contentType: 'application/json', body: JSON.stringify(body) });
async function fixture(page) {
  await page.route('**/api/v1/**', route => route.abort('blockedbyclient'));
  await page.route('**/api/v1/auth/me', route => json(route, { code: 'SESSION_REQUIRED' }, 401));
  await page.route('**/api/v1/certificates/public/**', route => {
    const url = new URL(route.request().url());
    if (url.pathname === `/api/v1/certificates/public/${code}`) return json(route, result);
    return json(route, { code: 'CERTIFICATE_NOT_FOUND', message: 'No existe una constancia para el código indicado.' }, 404);
  });
}

test('P09/P10: lista el ticket elegible y permite emitir y descargar en escritorio y móvil', async ({ page }) => {
  const ticketId = '00000000-0000-4000-8000-000000000201';
  const certificate = {
    id: '00000000-0000-4000-8000-000000000202',
    code: 'CITS-' + 'C'.repeat(20),
    ticketId,
    ticketCode: 'INC-2026-ELIGIBLE',
    service: 'equipos',
    resolvedAt: '2026-11-20T10:00:00Z',
    issuedAt: '2026-11-20T11:00:00Z',
    sha256: 'b'.repeat(64),
    status: 'emitida',
  };
  const state = { issues: 0, downloads: 0 };
  await page.route('**/api/v1/**', async route => {
    const url = new URL(route.request().url());
    const endpoint = url.pathname.split('/api/v1/')[1];
    if (endpoint === 'auth/me') return json(route, {
      user: {
        id: '00000000-0000-4000-8000-000000000203',
        institutionId: '00000000-0000-4000-8000-000000000204',
        email: 'fixture@example.test',
        displayName: 'Titular de prueba',
        role: 'estudiante',
        active: true,
        teamId: null,
        permissions: ['certificates:request:self'],
      },
      csrfToken: 'csrf-fixture',
    });
    if (endpoint === 'certificates') return json(route, {
      eligible: state.issues ? [] : [{
        ticketId,
        ticketCode: 'INC-2026-ELIGIBLE',
        service: 'equipos',
        resolvedAt: certificate.resolvedAt,
        eligible: true,
        certificate: null,
      }],
      issued: state.issues ? [certificate] : [],
    });
    if (endpoint === `certificates/${ticketId}/issue`) {
      expect(route.request().method()).toBe('POST');
      expect(route.request().headers()['x-csrf-token']).toBe('csrf-fixture');
      state.issues++;
      return json(route, certificate);
    }
    if (endpoint === `certificates/${certificate.id}/download`) {
      state.downloads++;
      return route.fulfill({
        status: 200,
        contentType: 'application/pdf',
        headers: { 'cache-control': 'private, no-store' },
        body: Buffer.from('%PDF-fixture'),
      });
    }
    return json(route, { message: 'Not found' }, 404);
  });

  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/constancias');
  await expect(page.getByRole('heading', { name: 'Mis constancias' })).toBeVisible();
  await expect(page.getByText('INC-2026-ELIGIBLE')).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await capture(page, 'p09-constancias-escritorio-fixture');

  await page.setViewportSize({ width: 390, height: 844 });
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await capture(page, 'p09-constancias-movil-fixture');
  await page.getByRole('button', { name: 'Emitir constancia' }).click();
  await expect(page.getByText(certificate.code)).toBeVisible();
  await expect(page.getByRole('button', { name: 'Emitir constancia' })).toHaveCount(0);
  expect(state.issues).toBe(1);
  await capture(page, 'p10-emision-movil-fixture');
  await page.getByRole('button', { name: 'Descargar PDF' }).click();
  await expect.poll(() => state.downloads).toBe(1);

  await page.setViewportSize({ width: 1440, height: 900 });
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await expect(page.getByText(certificate.code)).toBeVisible();
  await capture(page, 'p10-detalle-escritorio-fixture');
});

test('QR directo consulta el código y solo muestra el resultado público mínimo', async ({ page }) => {
  await fixture(page);
  await page.goto(`/verificar/${code}`);
  await expect(page.getByRole('heading', { name: 'Constancia encontrada', exact: true })).toBeVisible();
  await expect(page.getByRole('textbox', { name: /^Código de constancia/ })).toHaveValue(code);
  await expect(page.getByText('El código corresponde a una constancia emitida para Y***.')).toBeVisible();
  await expect(page.getByRole('status')).toContainText('Servicio: Equipo de cómputo.');
  await expect(page.getByRole('heading', { name: 'Constancia válida e íntegra' })).toHaveCount(0);
  await expect(page.getByRole('navigation')).toHaveCount(0);
  await expect(page.locator('body')).not.toContainText(/Yasmin Zeta|fixture@example.test|INC-2026|SHA-256/);
  await capture(page, 'p11-consulta-publica-escritorio-fixture');
  for (const viewport of [{ width: 1440, height: 900 }, { width: 390, height: 844 }]) {
    await page.setViewportSize(viewport);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  }
  await capture(page, 'p11-consulta-publica-movil-fixture');
});

test('Formulario cambia de código inexistente a válido y conserva el error público mínimo', async ({ page }) => {
  await fixture(page);
  await page.goto(`/verificar/${other}`);
  await expect(page.getByRole('heading', { name: 'Constancia inexistente' })).toBeVisible();
  await expect(page.getByRole('alert')).toHaveText('No existe una constancia para el código indicado.');
  await expect(page.getByLabel('Comprobar integridad de un PDF')).toHaveCount(0);
  await page.getByRole('textbox', { name: /^Código de constancia/ }).fill(` ${code} `);
  await page.getByRole('button', { name: 'Consultar código' }).click();
  await expect(page).toHaveURL(new RegExp(`/verificar/${code}$`));
  await expect(page.getByRole('heading', { name: 'Constancia encontrada' })).toBeVisible();
});

test('Comprobar bytes distingue original, alteración y archivo no verificable', async ({ page }) => {
  await fixture(page);
  const original = Buffer.from('%PDF-original de prueba');
  await page.route(`**/api/v1/certificates/public/${code}/verify`, route => {
    const matches = route.request().postDataBuffer().includes(original);
    return json(route, { code, status: matches ? 'valida' : 'alterado', sha256Matches: matches });
  });
  await page.goto(`/verificar/${code}`);
  const file = page.getByLabel('Comprobar integridad de un PDF');
  await file.setInputFiles({ name: 'original.pdf', mimeType: 'application/pdf', buffer: original });
  await expect(page.getByRole('heading', { name: 'Constancia válida e íntegra' })).toBeVisible();
  await file.setInputFiles({ name: 'alterado.pdf', mimeType: 'application/pdf', buffer: Buffer.from('%PDF-alterado') });
  await expect(page.getByRole('heading', { name: 'Documento alterado' })).toBeVisible();
  await expect(page.getByRole('status').filter({ hasText: 'El archivo presentado no coincide' })).toBeVisible();
  await file.setInputFiles({ name: 'texto.txt', mimeType: 'text/plain', buffer: Buffer.from('no PDF') });
  await expect(page.getByRole('status').filter({ hasText: 'Selecciona un archivo PDF.' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Constancia válida e íntegra' })).toHaveCount(0);
  await page.setViewportSize({ width: 1440, height: 900 });
  await capture(page, 'p12-verificacion-pdf-escritorio-fixture');
  await page.setViewportSize({ width: 390, height: 844 });
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await capture(page, 'p12-verificacion-pdf-movil-fixture');
});

test('La ruta privada conserva el cierre de acceso para visitantes anónimos', async ({ page }) => {
  await fixture(page);
  await page.goto('/constancias');
  await expect(page).toHaveURL(/\/login$/);
  await expect(page.getByRole('heading', { name: 'Mis constancias' })).toHaveCount(0);
});
