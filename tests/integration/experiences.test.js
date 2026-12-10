import test from 'ava';
import { readFile } from 'node:fs/promises';
import request from 'supertest';
import { app } from '../../app.js';
import { experiences, sessions, users } from '../../models/store.js';

const VALID_PNG_BUFFER = Buffer.from([
  137, 80, 78, 71, 13, 10, 26, 10, 0, 0, 0, 13
]);
const VALID_PNG_DATA_URI =
  'data:image/png;base64,' + VALID_PNG_BUFFER.toString('base64');

let originalExperiences;
let originalUsers;
let katieToken;

async function loginAs(id) {
  const res = await request(app)
    .post('/api/sessions')
    .send({ email: `${id}@pinstory.example`, password: 'PinStoryDemo1!' });
  return res.body.data.token;
}

test.beforeEach(async () => {
  originalExperiences = structuredClone(experiences);
  originalUsers = structuredClone(users);
  sessions.clear();
  katieToken = await loginAs('katie');
});

test.afterEach.always(() => {
  experiences.splice(0, experiences.length, ...originalExperiences);
  users.splice(0, users.length, ...originalUsers);
  sessions.clear();
});

// ─── DOCS & 404 ROUTE ────────────────────────────────────

test.serial('GET /docs/swagger.json serves the OpenAPI specification', async (t) => {
  const res = await request(app).get('/docs/swagger.json');
  t.is(res.status, 200);
  t.truthy(res.body.openapi);
});

test.serial('Unknown routes return 404 JSON error', async (t) => {
  const res = await request(app)
    .get('/api/does-not-exist')
    .set('Authorization', `Bearer ${katieToken}`);
  t.is(res.status, 404);
  t.false(res.body.success);
  t.is(res.body.message, 'Route not found');
});

// ─── VIEW / SEARCH / SORT EXPERIENCES ────────────────────

test.serial('GET /api/experiences returns visible experiences with computed ratings', async (t) => {
  const res = await request(app)
    .get('/api/experiences')
    .set('Authorization', `Bearer ${katieToken}`);

  t.is(res.status, 200);
  t.true(res.body.success);
  t.is(res.body.data.length, 2);

  const coffee = res.body.data.find((e) => e.id === 'coffee');
  t.is(coffee.rating, 5);
});

test.serial('GET /api/experiences filters by keyword, experienceID, and sorts by rating', async (t) => {
  const byKeyword = await request(app)
    .get('/api/experiences?keyword=White+Tower')
    .set('Authorization', `Bearer ${katieToken}`);
  t.is(byKeyword.status, 200);
  t.is(byKeyword.body.data.length, 1);
  t.is(byKeyword.body.data[0].id, 'waterfront');

  const byId = await request(app)
    .get('/api/experiences?experienceID=coffee')
    .set('Authorization', `Bearer ${katieToken}`);
  t.is(byId.status, 200);
  t.is(byId.body.data.length, 1);
  t.is(byId.body.data[0].id, 'coffee');

  const sorted = await request(app)
    .get('/api/experiences?sortByRating=true')
    .set('Authorization', `Bearer ${katieToken}`);
  t.is(sorted.status, 200);
  t.true(sorted.body.data[0].rating >= sorted.body.data[1].rating);
});

test.serial('GET /api/experiences returns 400 for invalid keyword query parameter', async (t) => {
  const res = await request(app)
    .get('/api/experiences?keyword=a&keyword=b')
    .set('Authorization', `Bearer ${katieToken}`);

  t.is(res.status, 400);
  t.false(res.body.success);
  t.is(res.body.message, 'Invalid search');
});

// ─── CREATE EXPERIENCE ───────────────────────────────────

test.serial('POST /api/experiences creates an experience with full fields', async (t) => {
  const payload = {
    title: 'Sunset at Ano Poli',
    location: 'Ano Poli, Thessaloniki',
    date: '2026-06-15',
    category: 'Sights',
    visibility: 'public',
    lat: 40.643,
    lng: 22.956
  };

  const res = await request(app)
    .post('/api/experiences')
    .set('Authorization', `Bearer ${katieToken}`)
    .send(payload);

  t.is(res.status, 201);
  t.true(res.body.success);
  t.truthy(res.body.data.id);
  t.is(res.body.data.title, payload.title);
  t.is(res.body.data.location, payload.location);
  t.is(res.body.data.owner, 'katie');
  t.is(res.body.data.lat, 40.643);
  t.is(res.body.data.lng, 22.956);

  const listed = await request(app)
    .get(`/api/experiences?experienceID=${res.body.data.id}`)
    .set('Authorization', `Bearer ${katieToken}`);
  t.is(listed.status, 200);
  t.is(listed.body.data.length, 1);
  t.is(listed.body.data[0].rating, 0);
});

test.serial('POST /api/experiences defaults title to location and applies default category/visibility', async (t) => {
  const res = await request(app)
    .post('/api/experiences')
    .set('Authorization', `Bearer ${katieToken}`)
    .send({ location: 'Aristotelous Square', date: '2026-06-20' });

  t.is(res.status, 201);
  t.is(res.body.data.title, 'Aristotelous Square');
  t.is(res.body.data.category, 'Sights');
  t.is(res.body.data.visibility, 'public');
  t.is(res.body.data.lat, null);
  t.is(res.body.data.lng, null);
});

test.serial('POST /api/experiences rejects missing location or date (400)', async (t) => {
  const noLocation = await request(app)
    .post('/api/experiences')
    .set('Authorization', `Bearer ${katieToken}`)
    .send({ date: '2026-06-20' });
  t.is(noLocation.status, 400);

  const noDate = await request(app)
    .post('/api/experiences')
    .set('Authorization', `Bearer ${katieToken}`)
    .send({ location: 'Harbour' });
  t.is(noDate.status, 400);
});

test.serial('POST /api/experiences rejects invalid date format or calendar date (400)', async (t) => {
  const badFormat = await request(app)
    .post('/api/experiences')
    .set('Authorization', `Bearer ${katieToken}`)
    .send({ location: 'Harbour', date: '20-06-2026' });
  t.is(badFormat.status, 400);
  t.is(badFormat.body.message, 'Enter a valid date');

  const impossibleDate = await request(app)
    .post('/api/experiences')
    .set('Authorization', `Bearer ${katieToken}`)
    .send({ location: 'Harbour', date: '2026-02-30' });
  t.is(impossibleDate.status, 400);
  t.is(impossibleDate.body.message, 'Enter a valid date');
});

test.serial('POST /api/experiences rejects invalid category, visibility, or map coordinates (400)', async (t) => {
  const badCategory = await request(app)
    .post('/api/experiences')
    .set('Authorization', `Bearer ${katieToken}`)
    .send({ location: 'Harbour', date: '2026-06-20', category: 'InvalidCat' });
  t.is(badCategory.status, 400);
  t.is(badCategory.body.message, 'Invalid category or visibility');

  const badVisibility = await request(app)
    .post('/api/experiences')
    .set('Authorization', `Bearer ${katieToken}`)
    .send({ location: 'Harbour', date: '2026-06-20', visibility: 'friends' });
  t.is(badVisibility.status, 400);

  const badCoords = await request(app)
    .post('/api/experiences')
    .set('Authorization', `Bearer ${katieToken}`)
    .send({ location: 'Harbour', date: '2026-06-20', lat: 95, lng: 20 });
  t.is(badCoords.status, 400);
  t.is(badCoords.body.message, 'Invalid map position');

  const partialCoords = await request(app)
    .post('/api/experiences')
    .set('Authorization', `Bearer ${katieToken}`)
    .send({ location: 'Harbour', date: '2026-06-20', lat: 40.6, lng: null });
  t.is(partialCoords.status, 400);
});

// ─── UPDATE EXPERIENCE ───────────────────────────────────

test.serial('PUT /api/experiences/:expID updates description and trims whitespace', async (t) => {
  const res = await request(app)
    .put('/api/experiences/coffee')
    .set('Authorization', `Bearer ${katieToken}`)
    .send({ description: '  Updated cozy morning coffee  ' });

  t.is(res.status, 200);
  t.is(res.body.data.description, 'Updated cozy morning coffee');
});

test.serial('PUT /api/experiences/:expID replaces an existing owned picture', async (t) => {
  const res = await request(app)
    .put('/api/experiences/coffee')
    .set('Authorization', `Bearer ${katieToken}`)
    .send({ pictureID: 'cafe-interior', pictureFile: VALID_PNG_DATA_URI });

  t.is(res.status, 200);
  const updatedPic = res.body.data.pictures.find((p) => p.id === 'cafe-interior');
  t.is(updatedPic.url, VALID_PNG_DATA_URI);
});

test.serial('PUT /api/experiences/:expID rejects invalid update payloads and unknown IDs', async (t) => {
  const emptyBody = await request(app)
    .put('/api/experiences/coffee')
    .set('Authorization', `Bearer ${katieToken}`)
    .send({});
  t.is(emptyBody.status, 400);
  t.is(emptyBody.body.message, 'Choose a change');

  const tooLongDesc = await request(app)
    .put('/api/experiences/coffee')
    .set('Authorization', `Bearer ${katieToken}`)
    .send({ description: 'x'.repeat(2001) });
  t.is(tooLongDesc.status, 400);
  t.is(tooLongDesc.body.message, 'Description exceeds 2000 characters');

  const missingPic = await request(app)
    .put('/api/experiences/coffee')
    .set('Authorization', `Bearer ${katieToken}`)
    .send({ pictureID: 'no-such-pic', pictureFile: VALID_PNG_DATA_URI });
  t.is(missingPic.status, 404);
  t.is(missingPic.body.message, 'Picture not found');

  const missingExp = await request(app)
    .put('/api/experiences/does-not-exist')
    .set('Authorization', `Bearer ${katieToken}`)
    .send({ description: 'Test' });
  t.is(missingExp.status, 404);
  t.is(missingExp.body.message, 'Experience not found');
});

// ─── DELETE EXPERIENCE ───────────────────────────────────

test.serial('DELETE /api/experiences/:expID deletes an experience owned by the user', async (t) => {
  const res = await request(app)
    .delete('/api/experiences/coffee')
    .set('Authorization', `Bearer ${katieToken}`);
  t.is(res.status, 204);

  const after = await request(app)
    .get('/api/experiences?experienceID=coffee')
    .set('Authorization', `Bearer ${katieToken}`);
  t.deepEqual(after.body.data, []);
});

test.serial('DELETE /api/experiences/:expID returns 404 for non-existent experience', async (t) => {
  const res = await request(app)
    .delete('/api/experiences/unknown-id')
    .set('Authorization', `Bearer ${katieToken}`);
  t.is(res.status, 404);
});

// ─── RATING, PICTURES & PARTICIPANTS ─────────────────────

test.serial('PUT /api/experiences/:expID/rating accepts 1-5 stars and rejects invalid ratings', async (t) => {
  const ok = await request(app)
    .put('/api/experiences/coffee/rating')
    .set('Authorization', `Bearer ${katieToken}`)
    .send({ rating: 3 });
  t.is(ok.status, 200);
  t.is(ok.body.data.rating, 4); // mean of maria:5 and katie:3

  const tooLow = await request(app)
    .put('/api/experiences/coffee/rating')
    .set('Authorization', `Bearer ${katieToken}`)
    .send({ rating: 0 });
  t.is(tooLow.status, 400);

  const nonInt = await request(app)
    .put('/api/experiences/coffee/rating')
    .set('Authorization', `Bearer ${katieToken}`)
    .send({ rating: 4.5 });
  t.is(nonInt.status, 400);
});

test.serial('POST & DELETE /api/experiences/:expID/pictures handle valid uploads, invalid files, and 20-picture limit', async (t) => {
  const jpegBytes = await readFile(
    new URL('../../media/cafe.jpg', import.meta.url)
  );

  const uploadOk = await request(app)
    .post('/api/experiences/coffee/pictures')
    .set('Authorization', `Bearer ${katieToken}`)
    .attach('pictureFile', jpegBytes, 'cafe.jpg');
  t.is(uploadOk.status, 201);
  t.true(uploadOk.body.data.url.startsWith('data:image/jpeg;base64,'));

  const badFile = await request(app)
    .post('/api/experiences/coffee/pictures')
    .set('Authorization', `Bearer ${katieToken}`)
    .attach('pictureFile', Buffer.from('not-an-image'), 'fake.jpg');
  t.is(badFile.status, 400);

  const delOk = await request(app)
    .delete(`/api/experiences/coffee/pictures/${uploadOk.body.data.id}`)
    .set('Authorization', `Bearer ${katieToken}`);
  t.is(delOk.status, 204);

  const delMissing = await request(app)
    .delete('/api/experiences/coffee/pictures/no-such-pic')
    .set('Authorization', `Bearer ${katieToken}`);
  t.is(delMissing.status, 404);

  // Fill up to 20 pictures and verify 409 conflict
  const coffee = experiences.find((e) => e.id === 'coffee');
  while (coffee.pictures.length < 20) {
    coffee.pictures.push({
      id: `fill-${coffee.pictures.length}`,
      owner: 'katie',
      url: VALID_PNG_DATA_URI
    });
  }
  const overLimit = await request(app)
    .post('/api/experiences/coffee/pictures')
    .set('Authorization', `Bearer ${katieToken}`)
    .attach('pictureFile', VALID_PNG_BUFFER, 'extra.png');
  t.is(overLimit.status, 409);
});

test.serial('POST /api/experiences/:expID/users adds mutual follower and rejects non-mutual user', async (t) => {
  const addMutual = await request(app)
    .post('/api/experiences/coffee/users')
    .set('Authorization', `Bearer ${katieToken}`)
    .send({ userID: 'maria' });
  t.is(addMutual.status, 200);
  t.true(addMutual.body.data.members.includes('maria'));

  const addAgain = await request(app)
    .post('/api/experiences/coffee/users')
    .set('Authorization', `Bearer ${katieToken}`)
    .send({ userID: 'maria' });
  t.is(addAgain.status, 200);
  t.is(addAgain.body.data.members.filter((m) => m === 'maria').length, 1);

  const nonMutual = await request(app)
    .post('/api/experiences/coffee/users')
    .set('Authorization', `Bearer ${katieToken}`)
    .send({ userID: 'alex' });
  t.is(nonMutual.status, 403);
});
