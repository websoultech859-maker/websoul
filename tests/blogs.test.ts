import { test } from 'node:test';
import assert from 'node:assert/strict';
import { allowedForAutomation } from '../api/blogs.ts';
import { cleanBlog } from '../api/_lib/blogClean.ts';

test('automation key may create posts', () => {
  assert.equal(allowedForAutomation('create'), true);
});

test('automation key may not delete, update, toggle or read', () => {
  for (const a of ['delete', 'update', 'togglePublish', 'toggleFeatured', 'list', 'get', undefined]) {
    assert.equal(allowedForAutomation(a), false, String(a));
  }
});

test('cleanBlog still requires a title', () => {
  assert.throws(() => cleanBlog({ title: '' }), /Title is required/);
});

test('cleanBlog still rejects non-https images', () => {
  assert.throws(() => cleanBlog({ title: 'A', featuredImage: 'http://x.com/a.png' }), /https/);
});
