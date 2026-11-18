import { Router } from 'express';
import { randomUUID } from 'node:crypto';
import multer from 'multer';
import { experiences, users, newExperience } from '../models/store.js';
import { check, send, field, imageData, jsonImage } from '../utils/http.js';

const router = Router();
const upload = multer({
  limits: { fileSize: 2 * 1024 * 1024, files: 1, fields: 2 },
});
const categories = ['Coffee', 'Activities', 'Sights'];
/** Return the numeric mean, or zero for an unrated experience. */
function rating(item) {
  const values = Object.values(item.ratings);
  return values.length
    ? values.reduce((total, v) => total + v, 0) / values.length
    : 0;
}
/** A private experience is shared only with its participants. */
function visible(item, user) {
  return (
    item.visibility === 'public' ||
    item.owner === user.id ||
    item.members.includes(user.id)
  );
}
/** Restrict changes to the owner. */
function owner(req) {
  check(
    req.item.owner === req.user.id,
    403,
    'Only the owner can change this experience',
  );
}
router.param('expID', (req, res, next, id) => {
  req.item = experiences.find(
    (item) => item.id === id && visible(item, req.user),
  );
  check(req.item, 404, 'Experience not found');
  next();
});
router.get('/experiences', (req, res) => {
  const { keyword = '', experienceID, sortByRating } = req.query;
  check(typeof keyword === 'string', 400, 'Invalid search');
  const result = experiences.filter(
    (item) =>
      visible(item, req.user) &&
      (!experienceID || item.id === experienceID) &&
      [item.title, item.location, item.description]
        .join(' ')
        .toLowerCase()
        .includes(keyword.toLowerCase()),
  );
  if (sortByRating === 'true') result.sort((a, b) => rating(b) - rating(a));
  send(
    res,
    result.map((item) => ({ ...item, rating: rating(item) })),
  );
});
router.post('/experiences', (req, res) => {
  const b = req.body ?? {};
  check(
    typeof b.location === 'string' && b.location.trim() && b.date,
    400,
    'Please fill in all fields for your experience!',
  );
  check(
    /^\d{4}-\d{2}-\d{2}$/.test(b.date) &&
      !Number.isNaN(Date.parse(b.date)) &&
      new Date(b.date).toISOString().slice(0, 10) === b.date,
    400,
    'Enter a valid date',
  );
  const {
    visibility = 'public',
    category = 'Sights',
    lat = null,
    lng = null,
  } = b;
  check(
    ['public', 'private'].includes(visibility) && categories.includes(category),
    400,
    'Invalid category or visibility',
  );
  check(
    (lat === null && lng === null) ||
      (Number.isFinite(lat) &&
        Math.abs(lat) <= 90 &&
        Number.isFinite(lng) &&
        Math.abs(lng) <= 180),
    400,
    'Invalid map position',
  );
  const location = field(b.location, 'Location');
  const item = newExperience({
    title: field(b.title || location, 'Title'),
    location,
    date: b.date,
    category,
    visibility,
    lat,
    lng,
    owner: req.user.id,
  });
  experiences.unshift(item);
  send(res, item, 201);
});
router.put('/experiences/:expID', (req, res) => {
  const b = req.body ?? {};
  if (b.description !== undefined) owner(req);
  check(b.description !== undefined || b.pictureFile, 400, 'Choose a change');
  check(
    b.description === undefined ||
      (typeof b.description === 'string' && b.description.length <= 2000),
    400,
    'Description exceeds 2000 characters',
  );
  if (b.pictureFile) {
    const photo = req.item.pictures.find(
      (p) => p.id === b.pictureID && p.owner === req.user.id,
    );
    check(photo, 404, 'Picture not found');
    photo.url = jsonImage(b.pictureFile);
  }
  if (b.description !== undefined) req.item.description = b.description.trim();
  send(res, req.item);
});
router.delete('/experiences/:expID', (req, res) => {
  owner(req);
  experiences.splice(experiences.indexOf(req.item), 1);
  res.sendStatus(204);
});
router.post('/experiences/:expID/users', (req, res) => {
  owner(req);
  const other = users.find((u) => u.id === req.body?.userID);
  check(
    other &&
      req.user.following.includes(other.id) &&
      other.following.includes(req.user.id),
    403,
    'You can only add users who follow you back',
  );
  if (!req.item.members.includes(other.id)) req.item.members.push(other.id);
  send(res, req.item);
});
router.post(
  '/experiences/:expID/pictures',
  upload.single('pictureFile'),
  (req, res) => {
    check(
      req.item.owner === req.user.id || req.item.members.includes(req.user.id),
      403,
      'Only participants can upload pictures',
    );
    check(
      req.item.pictures.length < 20,
      409,
      'This experience already has 20 pictures',
    );
    const photo = {
      id: randomUUID(),
      owner: req.user.id,
      url: imageData(req.file?.buffer),
    };
    req.item.pictures.push(photo);
    send(res, photo, 201);
  },
);
router.delete('/experiences/:expID/pictures/:pictureID', (req, res) => {
  const photos = req.item.pictures;
  const i = photos.findIndex((p) => p.id === req.params.pictureID);
  check(i >= 0, 404, 'Picture not found');
  check(
    photos[i].owner === req.user.id,
    403,
    'Only the uploader can delete this picture',
  );
  photos.splice(i, 1);
  res.sendStatus(204);
});
router.put('/experiences/:expID/rating', (req, res) => {
  const value = req.body?.rating;
  check(
    Number.isInteger(value) && value >= 1 && value <= 5,
    400,
    'Choose 1 to 5 stars',
  );
  req.item.ratings[req.user.id] = value;
  send(res, { rating: rating(req.item) });
});
router.post('/experiences/:expID/comments', (req, res) => {
  const comment = {
    id: randomUUID(),
    owner: req.user.id,
    text: field(req.body?.text, 'Comment', 1000),
  };
  req.item.comments.push(comment);
  send(res, comment, 201);
});
router.param('commentID', (req, res, next, id) => {
  const item = experiences.find(
    (entry) =>
      visible(entry, req.user) && entry.comments.some((c) => c.id === id),
  );
  req.comments = item?.comments;
  req.comment = req.comments?.find((c) => c.id === id);
  check(req.comment, 404, 'Comment not found');
  check(
    req.comment.owner === req.user.id,
    403,
    'Only the author can change this comment',
  );
  next();
});
router.put('/comments/:commentID', (req, res) => {
  req.comment.text = field(req.body?.text, 'Comment', 1000);
  send(res, req.comment);
});
router.delete('/comments/:commentID', (req, res) => {
  req.comments.splice(req.comments.indexOf(req.comment), 1);
  res.sendStatus(204);
});
export default router;
