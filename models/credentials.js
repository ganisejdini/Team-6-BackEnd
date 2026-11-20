import { randomBytes, scrypt, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';
import { users } from './store.js';

const deriveKey = promisify(scrypt);
const credentials = new Map();

export async function hashPassword(password) {
  const salt = randomBytes(16);
  return { salt, hash: await deriveKey(password, salt, 64) };
}

for (const user of users) {
  credentials.set(user.id, await hashPassword('PinStoryDemo1!'));
}
const unknownUser = await hashPassword(randomBytes(32));

export function saveCredential(userId, credential) {
  credentials.set(userId, credential);
}

export async function matchesPassword(userId, password) {
  const credential = credentials.get(userId);
  const { salt, hash } = credential ?? unknownUser;
  const candidate = await deriveKey(password, salt, hash.length);
  return timingSafeEqual(candidate, hash) && Boolean(credential);
}
