import assert from 'node:assert/strict';
import { pbkdf2Sync, randomBytes } from 'node:crypto';
import test from 'node:test';
import { hashPassword, verifyPassword } from '../server/passwords.mjs';

test('new passwords use bcrypt and verify only against the matching password', async () => {
  const record = await hashPassword('test-password-123');

  assert.equal(record.passwordAlgorithm, 'bcrypt');
  assert.match(record.passwordHash, /^\$2[aby]\$/);
  assert.equal(await verifyPassword('test-password-123', record), true);
  assert.equal(await verifyPassword('wrong-password', record), false);
});

test('legacy PBKDF2 admin hashes remain verifiable during migration', async () => {
  const password = 'legacy-test-password';
  const salt = randomBytes(16);
  const iterations = 10000;
  const passwordHash = pbkdf2Sync(password, salt, iterations, 32, 'sha256').toString('base64');
  const legacyRecord = {
    passwordHash,
    passwordSalt: salt.toString('base64'),
    passwordIterations: iterations,
  };

  assert.equal(await verifyPassword(password, legacyRecord), true);
  assert.equal(await verifyPassword('wrong-password', legacyRecord), false);
});
