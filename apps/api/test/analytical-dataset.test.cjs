require('reflect-metadata');
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { DemandService } = require('../dist/demand/demand.service');
const { limaDay, addDays } = require('../dist/demand/demand.types');

const institutionId = '22222222-2222-4222-8222-222222222222';
const actor = { institutionId, active: true, permissions: ['reports:read:institution', 'audit:read:institution'] };

test('P22: conjunto institucional agregado sin identificadores ni texto libre', async () => {
  const day = addDays(limaDay(), -2);
  let scoped = false;
  const config = { observedFrom: new Date(day), version: 1, weeklyCapacity: 350 };
  const service = new DemandService({
    demandConfig: { findUnique: async ({ where }) => { assert.equal(where.institutionId, institutionId); return config; } },
    $queryRaw: async (parts, ...values) => {
      assert.ok(parts.join('').includes('"isDemo"=false'));
      assert.equal(values[0], institutionId); scoped = true;
      return [{ day, count: 2n, email: 'must-not-leak@example.test', ownerId: 'private', description: 'private' }];
    },
    academicEvent: { findMany: async () => [] },
  });
  const result = await service.analyticalDataset(actor);
  assert.equal(scoped, true);
  assert.equal(result.status, 'available');
  assert.deepEqual(result.rows, [{ date: day, count: 2 }, { date: addDays(day, 1), count: 0 }]);
  assert.deepEqual(result.columns, ['date', 'count']);
  assert.ok(!JSON.stringify(result).includes('private'));
  assert.ok(!JSON.stringify(result).includes('example.test'));
  assert.ok(!JSON.stringify(result).includes(institutionId));
});

test('P22: sin cobertura no fabrica observaciones; permisos antes de consultar', async () => {
  const service = new DemandService({ demandConfig: { findUnique: async () => null } });
  const result = await service.analyticalDataset(actor);
  assert.equal(result.status, 'unavailable');
  assert.deepEqual(result.rows, []);
  for (const permissions of [[], ['reports:read:team'], ['reports:read:institution'], ['audit:read:institution']]) {
    await assert.rejects(service.analyticalDataset({ ...actor, permissions }), error => error.getStatus() === 403);
  }
});
