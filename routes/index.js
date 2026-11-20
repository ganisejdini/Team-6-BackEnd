import { Router } from 'express';
import { randomUUID } from 'node:crypto';
import { newProfile, sessions, users } from '../models/store.js';
import {
  hashPassword,
  matchesPassword,
  saveCredential,
} from '../models/credentials.js';
import { check, emailAddress, field, send } from '../utils/http.js';
import experienceRoutes from './experiences.js';
import socialRoutes from './social.js';

export const routes = Router();

function startSession(res, user) {
  for (const [key, session] of sessions)
    if (session.expires <= Date.now()) sessions.delete(key);
  const token = randomUUID();
  sessions.set(token, { user, expires: Date.now() + 8 * 3600000 });
  send(res, { token, user }, 201);
}

routes.post('/accounts', async (req, res) => {
  const { name, surname, email: rawEmail, password } = req.body ?? {};
  const email = emailAddress(rawEmail);
  const user = newProfile({
    name: field(name, 'Name'),
    surname: field(surname, 'Surname'),
    email,
  });
  check(
    typeof password === 'string' &&
      password.trim().length >= 8 &&
      password.length <= 128,
    400,
    'Use a password between 8 and 128 characters',
  );
  const credential = await hashPassword(password);
  check(
    !users.some((person) => person.email === email),
    409,
    'Email already in use',
  );
  saveCredential(user.id, credential);
  users.push(user);
  startSession(res, user);
});

routes.post('/sessions', async (req, res) => {
  const { email, password } = req.body ?? {};
  check(
    typeof email === 'string' &&
      typeof password === 'string' &&
      password.length <= 128,
    401,
    'Incorrect email or password',
  );
  const user = users.find(
    (person) => person.email === email.trim().toLowerCase(),
  );
  const matches = await matchesPassword(user?.id, password);
  check(matches, 401, 'Incorrect email or password');
  startSession(res, user);
});
routes.use((req, res, next) => {
  const token = req.get('authorization')?.replace(/^Bearer /, '');
  const session = sessions.get(token);
  check(session && session.expires > Date.now(), 401, 'Please sign in');
  req.user = session.user;
  req.token = token;
  next();
});
routes.delete('/sessions/current', (req, res) => {
  sessions.delete(req.token);
  res.sendStatus(204);
});
routes.get('/me', (req, res) => send(res, req.user));
routes.use(experienceRoutes, socialRoutes);
