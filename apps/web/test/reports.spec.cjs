const { test, expect } = require('@playwright/test');
test.beforeEach(async ({ page }) => require('./notifications-fixture.cjs')(page));
const capture = require('./visual-capture.cjs');
const operationalDemand = {
  source: 'operational', status: 'available', runId: 'fixture-run', generatedAt: '2026-11-24T05:00:00Z',
  stale: false, config: { weeklyCapacity: 350, observedFrom: '2026-07-01', version: 1 },
  latest: { status: 'completed', errorCode: null },
  result: {
    status: 'available', source: 'operational', origin: '2026-11-24', model: 'weekly_naive',
    datasetHash: 'a'.repeat(64), observationDays: 126, totalTickets: 12, from: '2026-07-01',
    through: '2026-11-23', seed: null, engineVersion: 'fixture-v1', parameters: {}, libraries: {},
    observed: [{ date: '2026-11-23', count: 2 }],
    forecast: [{ date: '2026-11-24', value: 1.5, lower: null, upper: null }],
    evaluation: null,
  },
};

for (const synthetic of [false, true]) {
  test(`P15 renders selected origin: ${synthetic}`, async ({ page }) => {
    const user = { id: '11111111-1111-4111-8111-111111111111', institutionId: '22222222-2222-4222-8222-222222222222',
      email: 'fixture@example.test', displayName: 'Report fixture', role: 'administrador', active: true,
      teamId: null, permissions: ['reports:read:institution'] };
    await page.route('**/api/v1/**', route => route.abort());
    const json = (route, data) => route.fulfill({ contentType: 'application/json', body: JSON.stringify(data) });
    await page.route('**/api/v1/auth/me', route => json(route, { user, csrfToken: 'fixture' }));
    await page.route('**/api/v1/reports?*', route => json(route, {
      series: [{ period: '2026-11-01', observed: 1, forecast: null }],
      categories: [{ service: 'correo', label: 'Correo institucional', count: 1, percentage: 100 }],
      total: 1, registered: 1, inAttention: 0, resolved: 0, resolutionRate: 0, resolvedWithinSlaRate: null,
      source: 'tickets-operational', synthetic, forecastStatus: 'unavailable', forecastMessage: 'Histórico filtrado; pronóstico institucional disponible en Demanda y Modelos.',
      filters: { from: '2026-11-01', to: '2026-11-20', period: 'week', scope: 'institution' },
    }));
    let demandSource;
    await page.route('**/api/v1/demand?*', route => {
      demandSource = new URL(route.request().url()).searchParams.get('source');
      return json(route, operationalDemand);
    });
    await page.goto('/reportes');
    await expect(page.getByRole('heading', { name: 'Histórico y resultados' })).toBeVisible();
    await expect(page.getByText(synthetic ? 'Incluye tickets de demostración: Sí.' : 'Incluye tickets de demostración: No.', { exact: false })).toBeVisible();
    await expect(page.getByText('Histórico operativo filtrado.', { exact: true })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Pronóstico institucional' })).toBeVisible();
    await expect(page.getByRole('img', { name: 'Demanda observada y pronóstico en tickets por día' })).toBeVisible();
    await expect(page.getByText(/Fuente institucional: Tickets operativos/)).toBeVisible();
    expect(demandSource).toBe('operational');
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await capture(page, `p15-reportes-escritorio-${synthetic ? 'demo' : 'operativo'}`);
    await page.setViewportSize({ width: 390, height: 844 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await capture(page, `p15-reportes-movil-${synthetic ? 'demo' : 'operativo'}`);
    await expect(page.getByRole('link', {name:'Consultar demanda institucional',exact:true})).toHaveAttribute('href','/demanda');
    await expect(page.getByRole('button', { name: 'Exportar reporte' })).toBeEnabled();
    const requests = [];
    await page.route('**/api/v1/reports/export?*', route => { requests.push(new URL(route.request().url()).searchParams); return route.fulfill({status:500}); });
    await page.getByLabel('Desde').fill('2026-11-20');
    await page.getByLabel('Hasta').fill('2026-11-24');
    await page.route('**/api/v1/reports?*', route => {
      requests.push(new URL(route.request().url()).searchParams);
      return json(route, {series:[],categories:[],total:0,registered:0,inAttention:0,resolved:0,synthetic,forecastStatus:'unavailable',forecastMessage:'Sin servicio de pronóstico.',filters:{}});
    });
    await page.getByRole('button', {name:'Aplicar filtros'}).click();
    await expect.poll(() => requests.length).toBeGreaterThan(0);
    await page.getByRole('button', {name:'Exportar reporte'}).click();
    await expect(page.getByRole('alert')).toContainText('No se pudo exportar el reporte.');
    expect(Object.fromEntries(requests.at(-1))).toEqual(Object.fromEntries(requests.at(-2)));
    expect(requests.at(-1).get('from')).toBe('2026-11-20T05:00:00.000Z');
    expect(requests.at(-1).get('to')).toBe('2026-11-25T04:59:59.999Z');
  });
}

test('P15 no ofrece el pronóstico institucional a un lector limitado al equipo',async({page})=>{
  await page.route('**/api/v1/**',route=>route.abort());
  let demandCalls = 0;
  await page.route('**/api/v1/demand?*',route=>{ demandCalls++; return route.abort(); });
  await page.route('**/api/v1/auth/me',route=>route.fulfill({json:{user:{id:'11111111-1111-4111-8111-111111111111',institutionId:'22222222-2222-4222-8222-222222222222',email:'fixture@example.test',displayName:'Supervisor de prueba',role:'ti_supervisor',active:true,teamId:'33333333-3333-4333-8333-333333333333',permissions:['reports:read:team']},csrfToken:'fixture'}}));
  await page.route('**/api/v1/reports?*',route=>route.fulfill({json:{series:[],categories:[],total:0,registered:0,inAttention:0,resolved:0,resolutionRate:null,resolvedWithinSlaRate:null,synthetic:false,forecastStatus:'unavailable',forecastMessage:'Histórico operativo filtrado.',filters:{}}}));
  await page.goto('/reportes');
  await expect(page.getByRole('heading',{name:'Histórico y resultados'})).toBeVisible();
  await expect(page.getByRole('link',{name:'Consultar demanda institucional',exact:true})).toHaveCount(0);
  await expect(page.getByRole('link',{name:'Evaluación del modelo',exact:true})).toHaveCount(0);
  expect(demandCalls).toBe(0);
});
