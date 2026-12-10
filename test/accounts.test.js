import assert from 'node:assert/strict';
import { once } from 'node:events';
import { after, before, test } from 'node:test';

const demoPassword = 'PinStoryDemo1!';
let server;
let api;

before(async () => {
  process.env.FRONTEND_ORIGIN = 'http://localhost:5173, https://frontend.example';
  const { app } = await import('../app.js');
  server = app.listen(0, '127.0.0.1');
  await once(server, 'listening');
  api = `http://127.0.0.1:${server.address().port}/api`;
});

after(async () => {
  if (server?.listening) {
    await new Promise((resolve) => server.close(resolve));
  }
});

async function request(path, { method = 'GET', token, body } = {}) {
  const headers = {};
  if (token) headers.Authorization = `Bearer ${token}`;
  if (body !== undefined) headers['Content-Type'] = 'application/json';

  const response = await fetch(api + path, {
    method,
    headers,
    body: JSON.stringify(body),
  });
  const payload = await response.json();
  return { status: response.status, ...payload };
}

async function signIn(email, password = demoPassword) {
  const result = await request('/sessions', {
    method: 'POST',
    body: { email, password },
  });
  assert.equal(result.status, 201, result.message);
  return result.data.token;
}

test('CORS permits the CI and deployed frontend origins', async () => {
  for (const origin of ['http://localhost:5173', 'https://frontend.example']) {
    const response = await fetch(api + '/sessions', {
      method: 'OPTIONS',
      headers: { Origin: origin, 'Access-Control-Request-Method': 'POST' },
    });
    assert.equal(response.status, 204);
    assert.equal(response.headers.get('access-control-allow-origin'), origin);
  }

  const other = await fetch(api + '/sessions', {
    method: 'OPTIONS',
    headers: {
      Origin: 'https://unrelated.example',
      'Access-Control-Request-Method': 'POST',
    },
  });
  assert.equal(other.headers.get('access-control-allow-origin'), null);
  await other.text();
});

test('sign-in accepts a normalized email and rejects invalid credentials', async () => {
  const token = await signIn('  KATIE@pinstory.example  ');
  const account = await request('/me', { token });
  assert.equal(account.status, 200);
  assert.equal(account.data.id, 'katie');

  for (const body of [
    { email: 'katie@pinstory.example', password: 'Wrong password' },
    { email: 'unknown@pinstory.example', password: demoPassword },
    { email: 'katie@pinstory.example' },
  ]) {
    const result = await request('/sessions', { method: 'POST', body });
    assert.equal(result.status, 401);
    assert.equal(result.message, 'Incorrect email or password');
    assert.equal(result.data, null);
  }
});

test('a profile owner can edit their details and other users receive 403', async () => {
  const katie = await signIn('katie@pinstory.example');
  const maria = await signIn('maria@pinstory.example');
  const profile = '/users/maria';

  const denied = await request(profile, {
    method: 'PUT',
    token: katie,
    body: { nationality: 'Italian' },
  });
  assert.equal(denied.status, 403);
  assert.equal((await request('/me', { token: maria })).data.nationality, 'Greek');

  const updated = await request(profile, {
    method: 'PUT',
    token: maria,
    body: { dateOfBirth: '2000-02-29', age: 26 },
  });
  assert.equal(updated.status, 200, updated.message);
  const account = await request('/me', { token: maria });
  assert.equal(account.data.dateOfBirth, '2000-02-29');
  assert.equal(account.data.age, 26);
});

test('invalid profile updates leave the original profile intact', async () => {
  const token = await signIn('alex@pinstory.example');
  const original = await request('/me', { token });

  for (const { body, status } of [
    { body: { email: 'KATIE@PINSTORY.EXAMPLE' }, status: 409 },
    { body: { dateOfBirth: '2001-02-29' }, status: 400 },
    { body: { age: 121 }, status: 400 },
    { body: { photo: 'not an image' }, status: 400 },
  ]) {
    const result = await request('/users/alex', {
      method: 'PUT',
      token,
      body: { name: 'Updated', ...body },
    });
    assert.equal(result.status, status, result.message);
  }
  assert.deepEqual((await request('/me', { token })).data, original.data);
});
