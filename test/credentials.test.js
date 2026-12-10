import assert from 'node:assert/strict';
import test from 'node:test';
import {
  hashPassword,
  matchesPassword,
  saveCredential,
} from '../models/credentials.js';

test('hashPassword salts each credential independently', async () => {
  const password = 'Test-only password';
  const first = await hashPassword(password);
  const second = await hashPassword(password);

  assert.notDeepEqual(first.salt, second.salt);
  assert.notDeepEqual(first.hash, second.hash);
});

test('matchesPassword verifies a stored credential and rejects unknown accounts', async () => {
  const userId = 'credentials-test-user';
  const password = 'Test-only password';
  saveCredential(userId, await hashPassword(password));

  assert.equal(await matchesPassword(userId, password), true);
  assert.equal(await matchesPassword(userId, 'Wrong password'), false);
  assert.equal(await matchesPassword('missing-test-user', password), false);
});
