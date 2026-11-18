import { Router } from 'express';
import { randomUUID } from 'node:crypto';
import { users, reports, directoryEntry } from '../models/store.js';
import { check, field, jsonImage, send } from '../utils/http.js';

const router = Router();
/** Resolve a user ID or return a consistent 404. */
function person(id) {
  const result = users.find((entry) => entry.id === id);
  check(result, 404, 'User not found');
  return result;
}
/** Only the signed-in person may modify their own profile or requests. */
function self(req) {
  check(
    req.user.id === req.params.userID,
    403,
    'This action belongs to another user',
  );
}
/** Deliver an in-memory notification. */
function notify(to, from, message) {
  const item = { id: randomUUID(), senderID: from.id, message };
  to.notifications.unshift(item);
  return item;
}
/** Limit the profile audience to supported values. */
function privacy(value) {
  check(['public', 'private'].includes(value), 400, 'Choose public or private');
  return value;
}
router.get('/users', (req, res) =>
  send(
    res,
    users.map((user) => directoryEntry(user, req.user)),
  ),
);
router.put('/users/:userID', (req, res) => {
  self(req);
  const input = req.body ?? {},
    changes = {};
  for (const key of ['name', 'surname', 'nationality', 'gender', 'email']) {
    if (key in input) changes[key] = field(input[key], key);
  }
  if ('email' in changes) {
    check(
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(changes.email),
      400,
      'Enter a valid email',
    );
    check(
      !users.some((u) => u.id !== req.user.id && u.email === changes.email),
      409,
      'Email already in use',
    );
  }
  if ('dateOfBirth' in input) {
    const date = input.dateOfBirth;
    check(
      typeof date === 'string' &&
        /^\d{4}-\d{2}-\d{2}$/.test(date) &&
        Number.isFinite(Date.parse(date)) &&
        new Date(date).toISOString().slice(0, 10) === date &&
        date <= new Date().toISOString().slice(0, 10),
      400,
      'Enter a valid date of birth',
    );
    changes.dateOfBirth = date;
  }
  if ('age' in input) {
    check(
      Number.isInteger(input.age) && input.age >= 1 && input.age <= 120,
      400,
      'Enter a valid age',
    );
    changes.age = input.age;
  }
  if ('photo' in input) changes.photo = jsonImage(input.photo);
  if ('profileType' in input) changes.profileType = privacy(input.profileType);
  check(Object.keys(changes).length, 400, 'No profile fields supplied');
  Object.assign(req.user, changes);
  send(res, req.user);
});
router.put('/users/:userID/profileType', (req, res) => {
  self(req);
  req.user.profileType = privacy(req.body?.profileType);
  send(res, req.user);
});
router.post('/users/:followedID/followers', (req, res) => {
  const target = person(req.params.followedID);
  check(
    req.body?.followerID === req.user.id && target !== req.user,
    403,
    'Invalid follower',
  );
  check(
    !req.user.following.includes(target.id) &&
      !target.requests.includes(req.user.id),
    409,
    'Already following or requested',
  );
  if (target.profileType === 'private') target.requests.push(req.user.id);
  else req.user.following.push(target.id);
  notify(
    target,
    req.user,
    req.user.name +
      ' ' +
      (target.profileType === 'private'
        ? 'requested to follow you'
        : 'followed you'),
  );
  send(res, directoryEntry(target, req.user), 201);
});
router.delete('/users/:followedID/followers/:followerID', (req, res) => {
  const target = person(req.params.followedID);
  check(req.user.id === req.params.followerID, 403, 'Invalid follower');
  check(req.user.following.includes(target.id), 404, 'Follow not found');
  req.user.following = req.user.following.filter((id) => id !== target.id);
  notify(target, req.user, req.user.name + ' unfollowed you');
  res.sendStatus(204);
});
/** Resolve a pending follow request once. */
function resolveRequest(req, accept) {
  self(req);
  const follower = person(req.params.followerID);
  check(req.user.requests.includes(follower.id), 404, 'Request not found');
  if (accept && !follower.following.includes(req.user.id))
    follower.following.push(req.user.id);
  req.user.requests = req.user.requests.filter((id) => id !== follower.id);
}
router.put('/users/:userID/followers/requests/:followerID', (req, res) => {
  const action = req.body?.action ?? 'accept';
  check(['accept', 'reject'].includes(action), 400, 'Invalid decision');
  resolveRequest(req, action === 'accept');
  send(res, req.user);
});
router.delete('/users/:userID/followers/requests/:followerID', (req, res) => {
  resolveRequest(req, false);
  res.sendStatus(204);
});
router.post('/reports', (req, res) => {
  const report = {
    id: randomUUID(),
    owner: req.user.id,
    reason: field(req.body?.reason, 'Reason', 2000),
  };
  reports.push(report);
  send(res, report, 201);
});
router.post('/users/:recipientID/notifications', (req, res) => {
  check(
    !req.body?.senderID || req.body.senderID === req.user.id,
    403,
    'Invalid sender',
  );
  send(
    res,
    notify(
      person(req.params.recipientID),
      req.user,
      field(req.body?.message, 'Message'),
    ),
    201,
  );
});
export default router;
