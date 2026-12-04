import { test } from 'node:test';
import assert from 'node:assert/strict';
import { routeArgs, pathFor } from '../src/lib/links.ts';

// A blog link like /automations/payloadpipe must navigate to the page `payloadpipe`, not to a
// page named "automations/payloadpipe" (which the app treats as unknown: the click went nowhere).
test('routeArgs turns a resolved route into onNavigate arguments', () => {
  assert.deepEqual(routeArgs({ page: 'payloadpipe', projectId: 1 }), ['payloadpipe', undefined]);
  assert.deepEqual(routeArgs({ page: 'hospital-ai', projectId: 1 }), ['hospital-ai', undefined]);
  assert.deepEqual(routeArgs({ page: 'blog-detail', projectId: 1, blogSlug: 'my-post' }), ['blog-detail', 'my-post']);
  assert.deepEqual(routeArgs({ page: 'project', projectId: 3 }), ['project', 3]);
});

test('routeArgs round-trips through pathFor', () => {
  for (const [route, path] of [
    [{ page: 'payloadpipe', projectId: 1 }, '/automations/payloadpipe'],
    [{ page: 'hospital-ai', projectId: 1 }, '/automations/hospital-ai'],
    [{ page: 'blog-detail', projectId: 1, blogSlug: 'x' }, '/blog/x'],
  ] as const) {
    assert.equal(pathFor(...routeArgs(route)), path);
  }
});
