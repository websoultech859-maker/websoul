import { test } from 'node:test';
import assert from 'node:assert/strict';
import { runAction, type Deps } from '../api/_lib/autopilot.ts';
import { memoryStore } from './memoryStore.ts';

const SITE = { id: 'websoul', name: 'Websoul', type: 'websoul', baseUrl: 'https://www.websoul.tech', active: true };

function setup(seed: Record<string, any[]> = {}) {
  const store = memoryStore({ blog_sites: [SITE], ...seed });
  const published: string[] = [];
  let failPublish = false;
  const deps: Deps = {
    store,
    now: () => '2026-12-04T10:00:00.000Z',
    notifyPublish: async (id) => {
      if (failPublish) throw new Error('webhook down');
      published.push(id);
    },
  };
  return { store, deps, published, breakWebhook: () => (failPublish = true) };
}

const draft = (over: Record<string, unknown> = {}) => ({
  siteId: 'websoul',
  title: 'How to Cut Website Load Time',
  excerpt: 'Short summary.',
  content: 'Body text '.repeat(50),
  featuredImage: 'https://images.unsplash.com/photo-1',
  reviewNotes: 'Sources: https://web.dev',
  ...over,
});

const queued = (id: string, status: string, over: Record<string, unknown> = {}) => ({
  id, siteId: 'websoul', title: `Post ${id}`, slug: `post-${id}`, status, revision: 1,
  changeRequests: [], createdAt: '2026-12-01T00:00:00.000Z', updatedAt: '2026-12-01T00:00:00.000Z', ...over,
});

// ── roles ─────────────────────────────────────────────────────────────
test('unknown action is refused', async () => {
  const { deps } = setup();
  assert.equal((await runAction(deps, 'admin', { action: 'dropTables' })).status, 403);
});

test('automation cannot approve', async () => {
  const { deps } = setup({ blog_queue: [queued('a', 'pending_review')] });
  assert.equal((await runAction(deps, 'automation', { action: 'approve', id: 'a' })).status, 403);
});

test('admin cannot submit drafts through intake', async () => {
  const { deps } = setup();
  assert.equal((await runAction(deps, 'admin', { action: 'intake', draft: draft() })).status, 403);
});

// ── intake ────────────────────────────────────────────────────────────
test('intake stores a new draft as pending_review revision 1', async () => {
  const { deps, store } = setup();
  const r = await runAction(deps, 'automation', { action: 'intake', draft: draft() });
  assert.equal(r.status, 200);
  const saved = await store.get('blog_queue', r.body.id as string);
  assert.equal(saved!.status, 'pending_review');
  assert.equal(saved!.revision, 1);
  assert.equal(saved!.slug, 'how-to-cut-website-load-time');
  assert.equal(saved!.reviewNotes, 'Sources: https://web.dev');
  assert.equal(saved!.isPublished, false);
});

test('intake rejects a missing title with 400', async () => {
  const { deps } = setup();
  const r = await runAction(deps, 'automation', { action: 'intake', draft: draft({ title: '' }) });
  assert.equal(r.status, 400);
  assert.match(String(r.body.error), /Title/);
});

test('intake rejects an unknown site with 400', async () => {
  const { deps } = setup();
  assert.equal((await runAction(deps, 'automation', { action: 'intake', draft: draft({ siteId: 'nope' }) })).status, 400);
});

test('intake rejects a duplicate slug on the same site with 409', async () => {
  const { deps } = setup({ blog_queue: [queued('a', 'published', { slug: 'how-to-cut-website-load-time' })] });
  assert.equal((await runAction(deps, 'automation', { action: 'intake', draft: draft() })).status, 409);
});

test('intake ignores the slug of a rejected draft', async () => {
  const { deps } = setup({ blog_queue: [queued('a', 'rejected', { slug: 'how-to-cut-website-load-time' })] });
  assert.equal((await runAction(deps, 'automation', { action: 'intake', draft: draft() })).status, 200);
});

test('intake marks the topic used', async () => {
  const { deps, store } = setup({ blog_topics: [{ id: 't1', siteId: 'websoul', title: 'Speed', status: 'approved' }] });
  await runAction(deps, 'automation', { action: 'intake', draft: draft({ topicId: 't1' }) });
  assert.equal((await store.get('blog_topics', 't1'))!.status, 'used');
});

test('intake revision only applies to a changes_requested draft', async () => {
  const { deps } = setup({ blog_queue: [queued('a', 'pending_review')] });
  assert.equal((await runAction(deps, 'automation', { action: 'intake', draft: draft({ id: 'a' }) })).status, 409);
});

// ── review actions ───────────────────────────────────────────────────
test('approve moves to approved and calls the publish webhook once, even on double click', async () => {
  const { deps, store, published } = setup({ blog_queue: [queued('a', 'pending_review')] });
  assert.equal((await runAction(deps, 'admin', { action: 'approve', id: 'a' })).status, 200);
  assert.equal((await runAction(deps, 'admin', { action: 'approve', id: 'a' })).status, 409);
  assert.deepEqual(published, ['a']);
  assert.equal((await store.get('blog_queue', 'a'))!.status, 'approved');
});

test('approve marks the draft failed with 502 when the webhook is down', async () => {
  const { deps, store, breakWebhook } = setup({ blog_queue: [queued('a', 'pending_review')] });
  breakWebhook();
  const r = await runAction(deps, 'admin', { action: 'approve', id: 'a' });
  assert.equal(r.status, 502);
  const d = await store.get('blog_queue', 'a');
  assert.equal(d!.status, 'failed');
  assert.match(String(d!.error), /webhook down/);
});

test('approve can retry a failed draft', async () => {
  const { deps, published } = setup({ blog_queue: [queued('a', 'failed')] });
  assert.equal((await runAction(deps, 'admin', { action: 'approve', id: 'a' })).status, 200);
  assert.deepEqual(published, ['a']);
});

test('request changes needs a note', async () => {
  const { deps } = setup({ blog_queue: [queued('a', 'pending_review')] });
  assert.equal((await runAction(deps, 'admin', { action: 'requestChanges', id: 'a', note: ' ' })).status, 400);
});

test('request changes stores the note and status', async () => {
  const { deps, store } = setup({ blog_queue: [queued('a', 'pending_review')] });
  await runAction(deps, 'admin', { action: 'requestChanges', id: 'a', note: 'Add a pricing table' });
  const d = await store.get('blog_queue', 'a');
  assert.equal(d!.status, 'changes_requested');
  assert.deepEqual(d!.changeRequests, [{ note: 'Add a pricing table', at: '2026-12-04T10:00:00.000Z', revision: 1 }]);
});

test('reject never publishes and cannot reject a published post', async () => {
  const { deps, published } = setup({ blog_queue: [queued('a', 'pending_review'), queued('b', 'published')] });
  assert.equal((await runAction(deps, 'admin', { action: 'reject', id: 'a' })).status, 200);
  assert.equal((await runAction(deps, 'admin', { action: 'reject', id: 'b' })).status, 409);
  assert.deepEqual(published, []);
});

test('updateDraft edits a pending draft but not an approved one', async () => {
  const { deps, store } = setup({ blog_queue: [queued('a', 'pending_review'), queued('b', 'approved')] });
  const ok = await runAction(deps, 'admin', { action: 'updateDraft', id: 'a', data: { title: 'New title', content: 'x' } });
  assert.equal(ok.status, 200);
  assert.equal((await store.get('blog_queue', 'a'))!.title, 'New title');
  assert.equal((await runAction(deps, 'admin', { action: 'updateDraft', id: 'b', data: { title: 'X' } })).status, 409);
});

test('queue lists newest first', async () => {
  const { deps } = setup({ blog_queue: [queued('old', 'pending_review'), queued('new', 'pending_review', { updatedAt: '2026-12-03T00:00:00.000Z' })] });
  const r = await runAction(deps, 'admin', { action: 'queue' });
  assert.deepEqual((r.body.items as any[]).map((d) => d.id), ['new', 'old']);
});

// ── topics & sites ───────────────────────────────────────────────────
test('saveTopic creates a proposed topic and validates status', async () => {
  const { deps, store } = setup();
  const r = await runAction(deps, 'admin', { action: 'saveTopic', data: { siteId: 'websoul', title: 'Core Web Vitals' } });
  assert.equal((await store.get('blog_topics', r.body.id as string))!.status, 'proposed');
  assert.equal((await runAction(deps, 'admin', { action: 'saveTopic', data: { siteId: 'websoul', title: 'X', status: 'bogus' } })).status, 400);
});

test('saveSite requires https base URL and a known type', async () => {
  const { deps } = setup();
  assert.equal((await runAction(deps, 'admin', { action: 'saveSite', data: { name: 'Client', type: 'wordpress', baseUrl: 'http://x.com' } })).status, 400);
  assert.equal((await runAction(deps, 'admin', { action: 'saveSite', data: { name: 'Client', type: 'ghost', baseUrl: 'https://x.com' } })).status, 400);
  assert.equal((await runAction(deps, 'admin', { action: 'saveSite', data: { name: 'Client', type: 'wordpress', baseUrl: 'https://x.com' } })).status, 200);
});

// ── next / claim / published / failed ───────────────────────────────
test('next returns a changes_requested draft before new topics', async () => {
  const { deps } = setup({
    blog_queue: [queued('a', 'changes_requested', { changeRequests: [{ note: 'Fix intro' }] })],
    blog_topics: [{ id: 't1', siteId: 'websoul', title: 'Speed', status: 'approved' }],
  });
  const r = await runAction(deps, 'automation', { action: 'next', siteId: 'websoul' });
  assert.equal((r.body.draft as any).id, 'a');
  assert.equal(r.body.topic, null);
});

test('next returns the first approved topic when no revisions wait', async () => {
  const { deps } = setup({ blog_topics: [{ id: 't0', siteId: 'websoul', title: 'Old', status: 'used' }, { id: 't1', siteId: 'websoul', title: 'Speed', status: 'approved' }] });
  const r = await runAction(deps, 'automation', { action: 'next', siteId: 'websoul' });
  assert.equal((r.body.topic as any).id, 't1');
  assert.equal((r.body.site as any).name, 'Websoul');
});

test('next 404s for an unknown or inactive site', async () => {
  const { deps, store } = setup();
  assert.equal((await runAction(deps, 'automation', { action: 'next', siteId: 'nope' })).status, 404);
  await store.update('blog_sites', 'websoul', { active: false });
  assert.equal((await runAction(deps, 'automation', { action: 'next', siteId: 'websoul' })).status, 404);
});

test('claim succeeds once (double-publish guard)', async () => {
  const { deps } = setup({ blog_queue: [queued('a', 'approved')] });
  const first = await runAction(deps, 'automation', { action: 'claim', id: 'a' });
  assert.equal(first.status, 200);
  assert.equal((first.body.draft as any).status, 'publishing');
  assert.equal((await runAction(deps, 'automation', { action: 'claim', id: 'a' })).status, 409);
});

test('published needs an https URL', async () => {
  const { deps } = setup({ blog_queue: [queued('a', 'publishing')] });
  assert.equal((await runAction(deps, 'automation', { action: 'published', id: 'a', url: 'ftp://x' })).status, 400);
});

test('failed records the error', async () => {
  const { deps, store } = setup({ blog_queue: [queued('a', 'publishing')] });
  await runAction(deps, 'automation', { action: 'failed', id: 'a', error: 'WordPress 500' });
  const d = await store.get('blog_queue', 'a');
  assert.equal(d!.status, 'failed');
  assert.equal(d!.error, 'WordPress 500');
});

// ── the whole loop ───────────────────────────────────────────────────
test('full loop: intake → changes → revision 2 → approve → claim → published', async () => {
  const { deps, store, published } = setup();
  const { id } = (await runAction(deps, 'automation', { action: 'intake', draft: draft() })).body as { id: string };
  await runAction(deps, 'admin', { action: 'requestChanges', id, note: 'Shorter intro' });
  const next = await runAction(deps, 'automation', { action: 'next', siteId: 'websoul' });
  assert.equal((next.body.draft as any).changeRequests[0].note, 'Shorter intro');
  const rev = await runAction(deps, 'automation', { action: 'intake', draft: draft({ id, excerpt: 'Tighter.' }) });
  assert.equal(rev.body.revision, 2);
  assert.equal((await runAction(deps, 'admin', { action: 'approve', id })).status, 200);
  assert.equal((await runAction(deps, 'automation', { action: 'claim', id })).status, 200);
  assert.equal((await runAction(deps, 'automation', { action: 'published', id, url: 'https://www.websoul.tech/blog/how-to-cut-website-load-time' })).status, 200);
  const d = await store.get('blog_queue', id);
  assert.equal(d!.status, 'published');
  assert.equal(d!.publishedUrl, 'https://www.websoul.tech/blog/how-to-cut-website-load-time');
  assert.deepEqual(published, [id]);
});

// ── what n8n needs for publishing and the watchdog ───────────────────
test('claim returns the site so n8n knows where to publish', async () => {
  const { deps } = setup({ blog_queue: [queued('a', 'approved')] });
  const r = await runAction(deps, 'automation', { action: 'claim', id: 'a' });
  assert.equal((r.body.site as any).baseUrl, 'https://www.websoul.tech');
});

test('next records when the writer last ran', async () => {
  const { deps, store } = setup();
  await runAction(deps, 'automation', { action: 'next', siteId: 'websoul' });
  assert.equal((await store.get('blog_sites', 'websoul'))!.lastWriterRunAt, '2026-12-04T10:00:00.000Z');
});

// "now" is Friday 4 Dec 2026, so yesterday's slot is Thursday.
test('health flags a site whose writer missed yesterday', async () => {
  const { deps, store } = setup();
  await store.update('blog_sites', 'websoul', { cadence: 'Mon, Thu' });
  const r = await runAction(deps, 'automation', { action: 'health' });
  assert.deepEqual((r.body.missed as any[]).map((s) => s.id), ['websoul']);
});

test('health is quiet when the writer ran yesterday', async () => {
  const { deps, store } = setup();
  await store.update('blog_sites', 'websoul', { cadence: 'Mon, Thu', lastWriterRunAt: '2026-12-03T04:00:00.000Z' });
  assert.deepEqual((await runAction(deps, 'automation', { action: 'health' })).body.missed, []);
});

test('health ignores sites not scheduled yesterday or paused', async () => {
  const { deps, store } = setup({ blog_sites: [SITE, { id: 'paused', name: 'P', cadence: 'Thu', active: false }] });
  await store.update('blog_sites', 'websoul', { cadence: 'Mon' });
  assert.deepEqual((await runAction(deps, 'automation', { action: 'health' })).body.missed, []);
});

test('health lists drafts stuck in publishing for over 30 minutes', async () => {
  const { deps } = setup({
    blog_queue: [
      queued('old', 'publishing', { updatedAt: '2026-12-04T09:00:00.000Z' }),
      queued('fresh', 'publishing', { updatedAt: '2026-12-04T09:50:00.000Z' }),
    ],
  });
  const r = await runAction(deps, 'automation', { action: 'health' });
  assert.deepEqual((r.body.stuck as any[]).map((d) => d.id), ['old']);
});
