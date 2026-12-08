// Blog Autopilot rules: the review queue, topics and sites behind /api/autopilot.
// Pure logic over a small Store interface so it can be tested without Firestore.
//
// Roles: "admin" (the owner in the admin panel) reviews; "automation" (n8n, X-Automation-Key)
// fetches work, submits drafts and records publishing. Nothing reaches a live site unless an
// admin approves it: only `approve` (admin) moves a draft to "approved", and n8n can only
// publish drafts it claims from "approved".
import { cleanBlog, cleanId, InputError, safeUrl, slugify, str, type Json } from './blogClean.js';

export type Role = 'admin' | 'automation';
export interface Doc { id: string; [k: string]: unknown }
export interface Store {
  list(col: string, where?: [field: string, value: unknown]): Promise<Doc[]>;
  get(col: string, id: string): Promise<Doc | null>;
  add(col: string, data: Json): Promise<string>;
  /** Merge `data` into the doc, creating it if missing. */
  update(col: string, id: string, data: Json): Promise<void>;
  /** Atomically set status `to` (plus `extra`) only if the current status is in `from`. Returns the updated doc or null. */
  move(col: string, id: string, from: string[], to: string, extra?: Json): Promise<Doc | null>;
}
export interface Deps { store: Store; now: () => string; notifyPublish: (id: string) => Promise<void> }
type Result = { status: number; body: Json };

const QUEUE = 'blog_queue';
const TOPICS = 'blog_topics';
const SITES = 'blog_sites';
const TOPIC_STATUSES = ['proposed', 'approved', 'used', 'skipped'];
const SITE_TYPES = ['websoul', 'wordpress', 'webhook'];
const EDITABLE = ['pending_review', 'changes_requested', 'failed'];
const DAY_MS = 86_400_000;

const ok = (body: Json = { success: true }): Result => ({ status: 200, body });
const fail = (status: number, error: string): Result => ({ status, body: { error } });
const byField = (f: string, dir: 1 | -1) => (a: Doc, b: Doc) => dir * String(a[f] ?? '').localeCompare(String(b[f] ?? ''));

function oneOf(v: unknown, field: string, allowed: string[], fallback: string): string {
  const s = str(v, field, 40) || fallback;
  if (!allowed.includes(s)) throw new InputError(`${field} must be one of: ${allowed.join(', ')}.`);
  return s;
}

/** 404 when the draft is missing, otherwise 409 naming its current status. */
async function conflict(store: Store, id: string, verb: string): Promise<Result> {
  const d = await store.get(QUEUE, id);
  if (!d) return fail(404, 'Draft not found.');
  return fail(409, `This draft is ${String(d.status).replace('_', ' ')}, so it can't be ${verb}.`);
}

async function slugTaken(store: Store, siteId: string, slug: unknown, exceptId?: string, refresh = false): Promise<boolean> {
  const items = await store.list(QUEUE, ['siteId', siteId]);
  // A refresh replaces a live post, so its own published (or failed-then-published) history doesn't block it.
  return items.some((d) => d.slug === slug && d.id !== exceptId && d.status !== 'rejected' && !(refresh && d.status === 'published'));
}

type Handler = (deps: Deps, body: Json) => Promise<Result>;

const admin: Record<string, Handler> = {
  async queue({ store }) {
    return ok({ items: (await store.list(QUEUE)).sort(byField('updatedAt', -1)) });
  },

  async topics({ store }, b) {
    const siteId = b.siteId ? cleanId(b.siteId) : undefined;
    return ok({ items: (await store.list(TOPICS, siteId ? ['siteId', siteId] : undefined)).sort(byField('createdAt', 1)) });
  },

  async sites({ store }) {
    return ok({ items: (await store.list(SITES)).sort(byField('name', 1)) });
  },

  async updateDraft({ store, now }, b) {
    const id = cleanId(b.id);
    const current = await store.get(QUEUE, id);
    if (!current) return fail(404, 'Draft not found.');
    if (!EDITABLE.includes(current.status as string)) return conflict(store, id, 'edited');
    const blog = cleanBlog(b.data);
    if (await slugTaken(store, current.siteId as string, blog.slug, id)) return fail(409, `The URL slug "${blog.slug}" is already used.`);
    await store.update(QUEUE, id, { ...blog, isPublished: false, isFeatured: false, updatedAt: now() });
    return ok({ success: true, id });
  },

  async approve({ store, now, notifyPublish }, b) {
    const id = cleanId(b.id);
    const moved = await store.move(QUEUE, id, ['pending_review', 'failed'], 'approved', { error: null, approvedAt: now(), updatedAt: now() });
    if (!moved) return conflict(store, id, 'approved');
    try {
      await notifyPublish(id);
    } catch (e) {
      const error = `Publishing could not start: ${e instanceof Error ? e.message : String(e)}`.slice(0, 2000);
      await store.move(QUEUE, id, ['approved'], 'failed', { error, updatedAt: now() });
      return fail(502, error);
    }
    return ok({ success: true, id });
  },

  async requestChanges({ store, now }, b) {
    const id = cleanId(b.id);
    const note = str(b.note, 'Note', 2000, true);
    const current = await store.get(QUEUE, id);
    if (!current) return fail(404, 'Draft not found.');
    const changeRequests = [...((current.changeRequests as Json[]) || []), { note, at: now(), revision: current.revision ?? 1 }];
    const moved = await store.move(QUEUE, id, ['pending_review'], 'changes_requested', { changeRequests, updatedAt: now() });
    return moved ? ok({ success: true, id }) : conflict(store, id, 'sent back');
  },

  async reject({ store, now }, b) {
    const id = cleanId(b.id);
    const moved = await store.move(QUEUE, id, EDITABLE, 'rejected', { updatedAt: now() });
    return moved ? ok({ success: true, id }) : conflict(store, id, 'rejected');
  },

  async saveTopic({ store, now }, b) {
    const d = (b.data || {}) as Json;
    const topic = {
      siteId: cleanId(d.siteId),
      title: str(d.title, 'Title', 200, true),
      focusKeyword: str(d.focusKeyword, 'Focus keyword', 120),
      intent: str(d.intent, 'Intent', 40),
      status: oneOf(d.status, 'Status', TOPIC_STATUSES, 'proposed'),
      notes: str(d.notes, 'Notes', 2000),
      updatedAt: now(),
    };
    if (b.id) {
      const id = cleanId(b.id);
      await store.update(TOPICS, id, topic);
      return ok({ success: true, id });
    }
    return ok({ success: true, id: await store.add(TOPICS, { ...topic, createdAt: now() }) });
  },

  async saveSite({ store, now }, b) {
    const d = (b.data || {}) as Json;
    const categories = Array.isArray(d.categories) ? d.categories : [];
    if (categories.length > 30) throw new InputError('Use at most 30 categories.');
    const site = {
      name: str(d.name, 'Name', 120, true),
      type: oneOf(d.type, 'Type', SITE_TYPES, ''),
      baseUrl: safeUrl(str(d.baseUrl, 'Base URL', 300, true), 'Base URL', false),
      voice: str(d.voice, 'Voice', 2000),
      audience: str(d.audience, 'Audience', 2000),
      categories: categories.map((c, i) => str(c, `Category ${i + 1}`, 80)).filter(Boolean),
      defaultAuthor: str(d.defaultAuthor, 'Default author', 120),
      cta: str(d.cta, 'Call to action', 500),
      cadence: str(d.cadence, 'Cadence', 60),
      active: d.active !== false,
      updatedAt: now(),
    };
    if (b.id) {
      const id = cleanId(b.id);
      await store.update(SITES, id, site);
      return ok({ success: true, id });
    }
    const id = slugify(site.name);
    if (!id) throw new InputError('Name must contain letters or numbers.');
    if (await store.get(SITES, id)) return fail(409, `A site with the id "${id}" already exists.`);
    await store.update(SITES, id, { ...site, createdAt: now() });
    return ok({ success: true, id });
  },
};

const automation: Record<string, Handler> = {
  /** Work for the writer: a draft waiting for changes first, else the next approved topic. */
  async next({ store, now }, b) {
    const siteId = cleanId(b.siteId);
    const site = await store.get(SITES, siteId);
    if (!site || site.active === false) return fail(404, 'Site not found or inactive.');
    await store.update(SITES, siteId, { lastWriterRunAt: now() }); // the Watchdog checks this
    const draft = (await store.list(QUEUE, ['siteId', siteId]))
      .filter((d) => d.status === 'changes_requested')
      .sort(byField('updatedAt', 1))[0] || null;
    const topic = draft
      ? null
      : (await store.list(TOPICS, ['siteId', siteId])).filter((t) => t.status === 'approved').sort(byField('createdAt', 1))[0] || null;
    return ok({ site, draft, topic });
  },

  async intake({ store, now }, b) {
    const d = (b.draft || {}) as Json;
    const siteId = cleanId(d.siteId);
    if (!(await store.get(SITES, siteId))) throw new InputError(`Unknown site "${siteId}".`);
    const blog: Json = { ...cleanBlog(d), isPublished: false, isFeatured: false };
    const reviewNotes = str(d.reviewNotes, 'Review notes', 20_000);
    const revisionOf = d.id ? cleanId(d.id) : undefined;
    const refresh = d.refresh === true;
    if (await slugTaken(store, siteId, blog.slug, revisionOf, refresh)) return fail(409, `The URL slug "${blog.slug}" is already used on this site.`);

    if (revisionOf) {
      const current = await store.get(QUEUE, revisionOf);
      const revision = Number(current?.revision ?? 1) + 1;
      const moved = await store.move(QUEUE, revisionOf, ['changes_requested'], 'pending_review', { ...blog, reviewNotes, revision, updatedAt: now() });
      return moved ? ok({ success: true, id: revisionOf, revision }) : conflict(store, revisionOf, 'revised');
    }

    const topicId = d.topicId ? cleanId(d.topicId) : '';
    const id = await store.add(QUEUE, {
      ...blog, siteId, topicId, reviewNotes, refresh, status: 'pending_review', revision: 1, changeRequests: [], createdAt: now(), updatedAt: now(),
    });
    if (topicId && (await store.get(TOPICS, topicId))) await store.update(TOPICS, topicId, { status: 'used', updatedAt: now() });
    return ok({ success: true, id, revision: 1 });
  },

  /** n8n takes an approved draft for publishing; succeeds once, so a double approve publishes once. */
  async claim({ store, now }, b) {
    const id = cleanId(b.id);
    const draft = await store.move(QUEUE, id, ['approved'], 'publishing', { updatedAt: now() });
    if (!draft) return conflict(store, id, 'claimed');
    return ok({ draft, site: await store.get(SITES, String(draft.siteId)) });
  },

  /** For the daily Watchdog: writers that missed yesterday's slot, and publishes stuck for 30+ minutes. */
  async health({ store, now }) {
    const t = new Date(now());
    const startOfToday = Date.UTC(t.getUTCFullYear(), t.getUTCMonth(), t.getUTCDate());
    const yesterday = new Date(startOfToday - DAY_MS).toUTCString().slice(0, 3).toLowerCase(); // "thu"
    const scheduledYesterday = (cadence: unknown) => String(cadence || '').toLowerCase().includes(yesterday);
    const missed = (await store.list(SITES))
      .filter((s) => s.active !== false && scheduledYesterday(s.cadence))
      .filter((s) => !s.lastWriterRunAt || Date.parse(String(s.lastWriterRunAt)) < startOfToday - DAY_MS)
      .map((s) => ({ id: s.id, name: s.name, cadence: s.cadence, lastWriterRunAt: s.lastWriterRunAt ?? null }));
    const stuck = (await store.list(QUEUE, ['status', 'publishing']))
      .filter((d) => Date.parse(String(d.updatedAt)) < t.getTime() - 30 * 60_000)
      .map((d) => ({ id: d.id, title: d.title, siteId: d.siteId, updatedAt: d.updatedAt }));
    return ok({ missed, stuck });
  },

  async published({ store, now }, b) {
    const id = cleanId(b.id);
    const publishedUrl = safeUrl(str(b.url, 'URL', 1000, true), 'URL', false);
    const moved = await store.move(QUEUE, id, ['publishing'], 'published', { publishedUrl, publishedAt: now(), updatedAt: now() });
    return moved ? ok({ success: true, id }) : conflict(store, id, 'marked published');
  },

  async failed({ store, now }, b) {
    const id = cleanId(b.id);
    const error = str(b.error, 'Error', 2000, true);
    const moved = await store.move(QUEUE, id, ['publishing'], 'failed', { error, updatedAt: now() });
    return moved ? ok({ success: true, id }) : conflict(store, id, 'marked failed');
  },
};

export async function runAction(deps: Deps, role: Role, body: unknown): Promise<Result> {
  const b = (body && typeof body === 'object' ? body : {}) as Json;
  const table = role === 'admin' ? admin : automation;
  const action = typeof b.action === 'string' && Object.hasOwn(table, b.action) ? table[b.action] : undefined;
  if (!action) return fail(403, 'Not allowed.');
  try {
    return await action(deps, b);
  } catch (e) {
    if (e instanceof InputError) return fail(400, e.message);
    throw e;
  }
}
