import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fakeReq, fakeRes } from './helpers.ts';
import handler from '../api/upload-signature.ts';

const KEY = 'k'.repeat(40);
process.env.AUTOMATION_API_KEY = KEY;
process.env.CLOUDINARY_CLOUD_NAME = 'demo';
process.env.CLOUDINARY_API_KEY = '123';
process.env.CLOUDINARY_API_SECRET = 'shh';

test('automation key gets an upload signature', () => {
  const res = fakeRes();
  handler(fakeReq('POST', { 'x-automation-key': KEY }), res);
  assert.equal(res.statusCode, 200);
  assert.equal(res.body.folder, 'websoul/blogs');
  assert.match(res.body.signature, /^[0-9a-f]{40}$/);
});

test('wrong automation key is refused', () => {
  const res = fakeRes();
  handler(fakeReq('POST', { 'x-automation-key': 'x'.repeat(40) }), res);
  assert.equal(res.statusCode, 401);
});
