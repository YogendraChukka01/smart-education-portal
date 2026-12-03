import assert from 'node:assert/strict';
import { test } from 'node:test';
import { ROLES } from '@ayush-portal/shared';
import { demoAccessEnabled, isDemoEmail, isLocalDemoDatabase, publicRegistrationSchema } from './registration';

const studentDetails = { name: 'Sample Student', email: 'student@example.org', password: 'a-example-password' };
const demoDb = 'postgresql://user:pass@localhost:5432/sethu_demo';

test('public registration accepts student profiles only', () => {
  assert.ok(publicRegistrationSchema.safeParse(studentDetails).success);
  assert.ok(publicRegistrationSchema.safeParse({ ...studentDetails, role: ROLES.STUDENT }).success);
  for (const role of Object.values(ROLES).filter(role => role !== ROLES.STUDENT)) {
    assert.equal(publicRegistrationSchema.safeParse({ ...studentDetails, role }).success, false);
  }
});

test('public registration rejects client-provided organization memberships', () => {
  assert.equal(publicRegistrationSchema.safeParse({ ...studentDetails, companyId: 'company' }).success, false);
  assert.equal(publicRegistrationSchema.safeParse({ ...studentDetails, institutionId: 'school' }).success, false);
});

test('demo mode requires opt-in, a local dedicated database, and a non-production runtime', () => {
  const env = { ENABLE_DEMO_MODE: 'true', DATABASE_URL: demoDb };
  assert.equal(demoAccessEnabled({ ...env, NODE_ENV: 'development' }), true);
  assert.equal(demoAccessEnabled({ ...env, NODE_ENV: 'production' }), false);
  assert.equal(demoAccessEnabled({ DATABASE_URL: demoDb }), false);
  assert.equal(demoAccessEnabled({ ...env, DATABASE_URL: 'postgresql://database.example.com/sethu_demo' }), false);
  assert.equal(isLocalDemoDatabase(demoDb.replace('/sethu_demo', '/sethu')), false);
  assert.equal(isLocalDemoDatabase(demoDb + '?host=elsewhere.example.com'), false);
});

test('the seeded demo namespaces are reserved separately from regular logins', () => {
  assert.equal(isDemoEmail('sample@DEMO.COM'), true);
  assert.equal(isDemoEmail('sample@edubridge.local'), true);
  assert.equal(isDemoEmail('sample@my-demo.com'), false);
});
