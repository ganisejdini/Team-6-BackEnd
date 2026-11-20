import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { app } from '../app.js';

test('demo journeys exercise every documented API operation over HTTP', async (t) => {
  const server = await new Promise((resolve) => {
    const instance = app.listen(0, '127.0.0.1', () => resolve(instance));
  });
  t.after(() => new Promise((resolve) => server.close(resolve)));
  const base = 'http://127.0.0.1:' + server.address().port + '/api';
  let token = '';
  /** Send a request and verify its HTTP status and response envelope. */
  async function call(method, path, status, body) {
    const headers = { Authorization: 'Bearer ' + token };
    const form = body instanceof FormData;
    if (body && !form) headers['Content-Type'] = 'application/json';
    const res = await fetch(base + path, {
      method,
      headers,
      body: form ? body : JSON.stringify(body),
    });
    const data = res.status === 204 ? null : await res.json();
    assert.equal(res.status, status, method + ' ' + path + ' ' + data?.message);
    return data?.data;
  }
  /** Start a session for one of the seeded profiles. */
  async function login(id) {
    token = (
      await call('POST', '/sessions', 201, {
        email: id + '@pinstory.example',
        password: 'PinStoryDemo1!',
      })
    ).token;
  }
  await call('GET', '/me', 401);
  await login('katie');
  assert.equal((await call('GET', '/me', 200)).id, 'katie');
  assert.equal((await call('GET', '/users', 200)).length, 3);
  await call('POST', '/experiences', 400, { date: '2026-03-20' });
  const pin = await call('POST', '/experiences', 201, {
    date: '2026-03-20',
    location: 'Harbour',
    visibility: 'private',
  });
  const path = '/experiences/' + pin.id;
  await call('PUT', path, 200, { description: 'A walk by the sea' });
  await call('POST', path + '/users', 403, { userID: 'alex' });
  await login('maria');
  assert.deepEqual(
    await call('GET', '/experiences?experienceID=' + pin.id, 200),
    [],
  );
  await login('katie');
  await call('POST', path + '/users', 200, { userID: 'maria' });
  await login('maria');
  await call('DELETE', path, 403);
  const bad = new FormData();
  bad.append('pictureFile', new Blob(['wrong']), 'invalid.jpg');
  await call('POST', path + '/pictures', 400, bad);
  const good = new FormData();
  good.append(
    'pictureFile',
    new Blob([await readFile(new URL('../media/cafe.jpg', import.meta.url))]),
    'cafe.jpg',
  );
  const photo = await call('POST', path + '/pictures', 201, good);
  await call('DELETE', path + '/pictures/' + photo.id, 204);
  const comment = await call('POST', path + '/comments', 201, {
    text: 'Nice!',
  });
  await call('PUT', '/comments/' + comment.id, 200, { text: 'Great view' });
  await call('DELETE', '/comments/' + comment.id, 204);
  await call('PUT', path + '/rating', 200, { rating: 5 });
  await call('PUT', '/users/maria', 200, {
    name: 'Maria',
    gender: 'Female',
    age: 21,
  });
  await call('PUT', '/users/maria/profileType', 200, {
    profileType: 'private',
  });
  await call('POST', '/reports', 201, { reason: 'Test report' });
  await call('POST', '/users/katie/notifications', 201, {
    message: 'Meet at the harbour',
  });
  await call('POST', '/users/alex/followers', 201, { followerID: 'maria' });
  await login('alex');
  await call('DELETE', '/users/alex/followers/requests/maria', 204);
  await login('maria');
  await call('POST', '/users/alex/followers', 201, { followerID: 'maria' });
  await login('alex');
  await call('PUT', '/users/alex/followers/requests/maria', 200, {
    action: 'accept',
  });
  await login('maria');
  await call('DELETE', '/users/alex/followers/maria', 204);
  await login('katie');
  await call('DELETE', path, 204);
  await call('DELETE', '/sessions/current', 204);
  await call('GET', '/me', 401);

  const account = {
    name: 'Demo',
    surname: 'Tester',
    email: 'Tester@example.com',
    password: 'A unique password',
  };
  await call('POST', '/accounts', 400, { ...account, password: 'short' });
  const registered = await call('POST', '/accounts', 201, account);
  token = registered.token;
  assert.equal(registered.user.email, 'tester@example.com');
  assert.equal((await call('GET', '/me', 200)).id, registered.user.id);
  const attempts = await Promise.all(
    [account, account].map((input) =>
      fetch(base + '/accounts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...input, email: 'duplicate@example.com' }),
      }),
    ),
  );
  assert.deepEqual(attempts.map((result) => result.status).sort(), [201, 409]);
  await call('POST', '/accounts', 409, {
    ...account,
    email: 'TESTER@example.com',
  });
  await call('DELETE', '/sessions/current', 204);
  await call('POST', '/sessions', 401, {
    email: account.email,
    password: 'PinStoryDemo1!',
  });
  const signedIn = await call('POST', '/sessions', 201, account);
  assert.equal(signedIn.user.id, registered.user.id);
  token = signedIn.token;
  await call('DELETE', '/experiences/coffee', 403);
  const owned = await call('POST', '/experiences', 201, {
    date: '2026-03-20',
    location: 'Tester’s pin',
  });
  await call('DELETE', '/experiences/' + owned.id, 204);
  assert.deepEqual(
    await call('GET', '/experiences?experienceID=' + owned.id, 200),
    [],
  );
});
