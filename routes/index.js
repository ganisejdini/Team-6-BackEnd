import { Router } from 'express';
import { randomUUID } from 'node:crypto';
import { sessions, users } from '../models/store.js';
import { check, send } from '../utils/http.js';
import experienceRoutes from './experiences.js';
import socialRoutes from './social.js';

export const routes = Router();
routes.post('/sessions', (req, res) => {
  const user = users.find((person) => person.email === req.body?.email);
  check(
    user && req.body.password === 'PinStoryDemo1!',
    401,
    'Incorrect email or password',
  );
  for (const [key, session] of sessions)
    if (session.expires <= Date.now()) sessions.delete(key);
  const token = randomUUID();
  sessions.set(token, { user, expires: Date.now() + 8 * 3600000 });
  send(res, { token, user }, 201);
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
