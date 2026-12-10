import test from 'ava';
import { newExperience } from '../../models/store.js';
import {
  check,
  send,
  field,
  emailAddress,
  imageData,
  jsonImage
} from '../../utils/http.js';

const VALID_PNG_BUFFER = Buffer.from([
  137, 80, 78, 71, 13, 10, 26, 10, 0, 0, 0, 13
]);
const VALID_JPEG_BUFFER = Buffer.from([255, 216, 255, 224, 0, 16]);

// ─── STORE: newExperience ────────────────────────────────

test('newExperience initializes default arrays, ratings, description, and UUID', (t) => {
  const exp = newExperience({
    title: 'Sunset Walk',
    location: 'Nea Paralia',
    date: '2026-05-01',
    category: 'Sights',
    visibility: 'public',
    owner: 'katie'
  });

  t.truthy(exp.id);
  t.deepEqual(exp.members, []);
  t.deepEqual(exp.pictures, []);
  t.deepEqual(exp.comments, []);
  t.deepEqual(exp.ratings, {});
  t.is(exp.description, '');
  t.is(exp.title, 'Sunset Walk');
  t.is(exp.owner, 'katie');
});

test('newExperience allows overriding defaults', (t) => {
  const exp = newExperience({
    id: 'custom-id',
    description: 'Great coffee',
    members: ['maria'],
    ratings: { maria: 5 }
  });

  t.is(exp.id, 'custom-id');
  t.is(exp.description, 'Great coffee');
  t.deepEqual(exp.members, ['maria']);
  t.deepEqual(exp.ratings, { maria: 5 });
});

// ─── HTTP HELPERS ────────────────────────────────────────

test('check does nothing when condition is truthy and throws HTTP error when falsy', (t) => {
  t.notThrows(() => check(true, 400, 'Should not throw'));

  const err = t.throws(() => check(false, 403, 'Forbidden action'));
  t.is(err.status, 403);
  t.is(err.message, 'Forbidden action');
});

test('send returns standard API envelope with default or custom status code', (t) => {
  const calls = {};
  const res = {
    status(code) {
      calls.status = code;
      return this;
    },
    json(payload) {
      calls.payload = payload;
      return payload;
    }
  };

  send(res, { id: 'exp-1' });
  t.is(calls.status, 200);
  t.deepEqual(calls.payload, {
    success: true,
    data: { id: 'exp-1' },
    error: null,
    message: 'OK'
  });

  send(res, { id: 'exp-2' }, 201);
  t.is(calls.status, 201);
});

test('field trims valid text and rejects empty, non-string, or overly long input', (t) => {
  t.is(field('  Thessaloniki  ', 'Location'), 'Thessaloniki');

  const emptyErr = t.throws(() => field('   ', 'Title'));
  t.is(emptyErr.status, 400);

  const nonStrErr = t.throws(() => field(42, 'Title'));
  t.is(nonStrErr.status, 400);

  const longErr = t.throws(() => field('a'.repeat(11), 'Title', 10));
  t.is(longErr.status, 400);
});

test('emailAddress normalizes valid emails and rejects invalid ones', (t) => {
  t.is(emailAddress('  Katie@Example.COM '), 'katie@example.com');

  const err = t.throws(() => emailAddress('invalid-email'));
  t.is(err.status, 400);
  t.is(err.message, 'Enter a valid email');
});

test('imageData accepts JPEG and PNG buffers and rejects invalid or oversized buffers', (t) => {
  const pngUri = imageData(VALID_PNG_BUFFER);
  t.true(pngUri.startsWith('data:image/png;base64,'));

  const jpegUri = imageData(VALID_JPEG_BUFFER);
  t.true(jpegUri.startsWith('data:image/jpeg;base64,'));

  const notBuf = t.throws(() => imageData('not-a-buffer'));
  t.is(notBuf.status, 400);

  const tooBig = t.throws(() => imageData(Buffer.alloc(2 * 1024 * 1024 + 1)));
  t.is(tooBig.status, 400);

  const badSig = t.throws(() => imageData(Buffer.from('plain text')));
  t.is(badSig.status, 400);
});

test('jsonImage validates base64 data URIs and rejects invalid image payloads', (t) => {
  const pngDataUri =
    'data:image/png;base64,' + VALID_PNG_BUFFER.toString('base64');
  t.is(jsonImage(pngDataUri), pngDataUri);

  const badPrefix = t.throws(() => jsonImage('data:image/gif;base64,R0lGODlh'));
  t.is(badPrefix.status, 400);

  const badBytes = t.throws(() =>
    jsonImage('data:image/jpeg;base64,' + Buffer.from('not-jpeg').toString('base64'))
  );
  t.is(badBytes.status, 400);
});
