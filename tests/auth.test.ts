import { test } from 'node:test';
import assert from 'node:assert/strict';
import { automationKeyMatches, requireAutomation } from '../api/_lib/auth.ts';
import { fakeReq, fakeRes } from './helpers.ts';

const KEY = 'k'.repeat(40);

test('automation key matches when equal and long enough', () => {
  assert.equal(automationKeyMatches(KEY, KEY), true);
});

test('automation key rejects a different key of the same length', () => {
  assert.equal(automationKeyMatches('k'.repeat(39) + 'x', KEY), false);
});

test('automation key rejects a different length', () => {
  assert.equal(automationKeyMatches('short', KEY), false);
});

test('automation key rejects non-string input', () => {
  assert.equal(automationKeyMatches(undefined, KEY), false);
  assert.equal(automationKeyMatches(['a'], KEY), false);
});

test('automation key is disabled when the configured key is missing or under 32 chars', () => {
  assert.equal(automationKeyMatches('', undefined), false);
  assert.equal(automationKeyMatches('x'.repeat(31), 'x'.repeat(31)), false);
});

test('requireAutomation: non-POST gets 405', () => {
  process.env.AUTOMATION_API_KEY = KEY;
  const res = fakeRes();
  assert.equal(requireAutomation(fakeReq('GET', { 'x-automation-key': KEY }), res), false);
  assert.equal(res.statusCode, 405);
});

test('requireAutomation: wrong key gets 401', () => {
  process.env.AUTOMATION_API_KEY = KEY;
  const res = fakeRes();
  assert.equal(requireAutomation(fakeReq('POST', { 'x-automation-key': 'nope' }), res), false);
  assert.equal(res.statusCode, 401);
});

test('requireAutomation: unset server key gets 500, never accepts', () => {
  delete process.env.AUTOMATION_API_KEY;
  const res = fakeRes();
  assert.equal(requireAutomation(fakeReq('POST', { 'x-automation-key': KEY }), res), false);
  assert.equal(res.statusCode, 500);
});

test('requireAutomation: right key passes without sending a response', () => {
  process.env.AUTOMATION_API_KEY = KEY;
  const res = fakeRes();
  assert.equal(requireAutomation(fakeReq('POST', { 'x-automation-key': KEY }), res), true);
  assert.equal(res.sent, false);
  assert.equal(res.headers['cache-control'], 'no-store');
});
