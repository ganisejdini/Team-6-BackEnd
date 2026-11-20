/** Reject a request with an actionable error. */
export function check(condition, status, message) {
  if (!condition) throw Object.assign(new Error(message), { status });
}
/** Return the common API success envelope. */
export function send(res, data, status = 200) {
  return res
    .status(status)
    .json({ success: true, data, error: null, message: 'OK' });
}
/** Require a bounded nonempty text value. */
export function field(value, label, max = 200) {
  check(
    typeof value === 'string' && value.trim() && value.trim().length <= max,
    400,
    label + ' is required or too long',
  );
  return value.trim();
}
/** Use the same email identity for registration, sign-in and profile edits. */
export function emailAddress(value) {
  const email = field(value, 'Email', 254).toLowerCase();
  check(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email), 400, 'Enter a valid email');
  return email;
}
/** Check file signatures before serving uploaded bytes to other users. */
export function imageData(buffer) {
  check(
    Buffer.isBuffer(buffer) && buffer.length <= 2 * 1024 * 1024,
    400,
    'Choose a JPG or PNG under 2 MB.',
  );
  const jpeg = buffer.subarray(0, 3).equals(Buffer.from([255, 216, 255]));
  const png = buffer
    .subarray(0, 8)
    .equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));
  check(jpeg || png, 400, 'Invalid file format.Please upload a picture.');
  return (
    'data:image/' +
    (jpeg ? 'jpeg' : 'png') +
    ';base64,' +
    buffer.toString('base64')
  );
}
/** Normalize a JSON-embedded picture using the same rules as multipart uploads. */
export function jsonImage(value) {
  check(
    typeof value === 'string' &&
      /^data:image\/(?:png|jpeg);base64,/.test(value),
    400,
    'Please upload a valid image file',
  );
  return imageData(Buffer.from(value.split(',')[1], 'base64'));
}
