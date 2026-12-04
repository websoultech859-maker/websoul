import React, { useCallback, useEffect, useMemo, useState } from 'react';
import type { BlogFormData } from '../../types/blog';
import { autopilot, type DraftStatus, type QueueItem, type Site, type Topic } from '../../services/autopilotApi';
import { AdminBlogForm } from './AdminBlogForm';
import { BlogPreviewModal } from './BlogPreviewModal';

interface AdminAutopilotProps {
  onNavigate: (page: string, param?: string | number) => void;
}

// Lifecycle order: the strip at the top reads left to right the way a draft moves.
const LIFECYCLE: { status: DraftStatus; label: string; dot: string; chip: string }[] = [
  { status: 'pending_review', label: 'Needs review', dot: 'bg-amber-500', chip: 'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/40 dark:text-amber-300 dark:border-amber-800' },
  { status: 'changes_requested', label: 'With the writer', dot: 'bg-violet-500', chip: 'bg-violet-50 text-violet-800 border-violet-200 dark:bg-violet-950/40 dark:text-violet-300 dark:border-violet-800' },
  { status: 'approved', label: 'Approved', dot: 'bg-blue-500', chip: 'bg-blue-50 text-blue-800 border-blue-200 dark:bg-blue-950/40 dark:text-blue-300 dark:border-blue-800' },
  { status: 'publishing', label: 'Publishing', dot: 'bg-sky-500', chip: 'bg-sky-50 text-sky-800 border-sky-200 dark:bg-sky-950/40 dark:text-sky-300 dark:border-sky-800' },
  { status: 'published', label: 'Published', dot: 'bg-emerald-500', chip: 'bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-800' },
];
const OFF_PATH: typeof LIFECYCLE = [
  { status: 'failed', label: 'Failed', dot: 'bg-rose-500', chip: 'bg-rose-50 text-rose-800 border-rose-200 dark:bg-rose-950/40 dark:text-rose-300 dark:border-rose-800' },
  { status: 'rejected', label: 'Rejected', dot: 'bg-slate-400', chip: 'bg-slate-100 text-slate-600 border-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:border-slate-700' },
];
const STATUS = Object.fromEntries([...LIFECYCLE, ...OFF_PATH].map((s) => [s.status, s])) as Record<DraftStatus, (typeof LIFECYCLE)[number]>;
const EDITABLE: DraftStatus[] = ['pending_review', 'changes_requested', 'failed'];

const card = 'rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1424]';
const control = 'px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-slate-800 dark:text-slate-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500';
const input = `w-full ${control}`;
const btn = 'px-3 py-2 rounded-lg text-xs font-mono-tech font-semibold transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500';
const btnQuiet = `${btn} border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800`;
const btnPrimary = `${btn} bg-[#0B192C] dark:bg-blue-600 text-white hover:bg-[#1E3A8A] dark:hover:bg-blue-500`;

const fmtDate = (iso?: string) =>
  iso ? new Date(iso).toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) : '';

function toFormData(d: QueueItem): BlogFormData {
  return {
    title: d.title || '',
    slug: d.slug || '',
    featuredImage: d.featuredImage || '',
    imageAlt: d.imageAlt || '',
    category: d.category || 'Web Development',
    author: d.author || 'Websoul',
    publishDate: d.publishDate || new Date().toISOString().split('T')[0],
    excerpt: d.excerpt || '',
    content: d.content || '',
    seoTitle: d.seoTitle || '',
    seoDescription: d.seoDescription || '',
    focusKeyword: d.focusKeyword || '',
    isPublished: false,
    isFeatured: false,
    tags: d.tags || [],
    internalLinks: d.internalLinks || [],
  };
}

export const AdminAutopilot: React.FC<AdminAutopilotProps> = ({ onNavigate }) => {
  const [view, setView] = useState<'drafts' | 'topics' | 'sites'>('drafts');
  const [items, setItems] = useState<QueueItem[]>([]);
  const [sites, setSites] = useState<Site[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [filter, setFilter] = useState<DraftStatus | 'all'>('pending_review');
  const [busyId, setBusyId] = useState<string | null>(null);
  const [preview, setPreview] = useState<BlogFormData | null>(null);
  const [editing, setEditing] = useState<QueueItem | null>(null);
  const [noteFor, setNoteFor] = useState<string | null>(null);
  const [note, setNote] = useState('');

  const load = useCallback(async () => {
    const [q, s] = await Promise.all([autopilot<{ items: QueueItem[] }>('queue'), autopilot<{ items: Site[] }>('sites')]);
    if (q.ok) setItems(q.data.items);
    if (s.ok) setSites(s.data.items);
    setError(!q.ok ? q.error : !s.ok ? s.error : null);
    setLoading(false);
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const siteName = useMemo(() => Object.fromEntries(sites.map((s) => [s.id, s.name])), [sites]);
  const counts = useMemo(() => {
    const c: Partial<Record<DraftStatus, number>> = {};
    items.forEach((d) => (c[d.status] = (c[d.status] || 0) + 1));
    return c;
  }, [items]);
  const shown = filter === 'all' ? items : items.filter((d) => d.status === filter);

  const act = async (id: string, action: string, payload: Record<string, unknown>, done: string) => {
    setBusyId(id);
    setNotice(null);
    const r = await autopilot(action, { id, ...payload });
    setBusyId(null);
    if (r.ok) setNotice(done);
    else setError(r.error);
    await load();
    return r.ok;
  };

  const approve = (d: QueueItem) => {
    const where = siteName[d.siteId] || d.siteId;
    if (!window.confirm(`Publish "${d.title}" to ${where}? It goes live within a few minutes.`)) return;
    void act(d.id, 'approve', {}, `Approved. "${d.title}" is being published.`);
  };

  const reject = (d: QueueItem) => {
    if (!window.confirm(`Reject "${d.title}"? It will never be published.`)) return;
    void act(d.id, 'reject', {}, `Rejected "${d.title}".`);
  };

  const sendBack = async (d: QueueItem) => {
    if (await act(d.id, 'requestChanges', { note }, `Sent back to the writer. The revision arrives after its next run.`)) {
      setNoteFor(null);
      setNote('');
    }
  };

  if (editing) {
    return (
      <AdminBlogForm
        onNavigate={onNavigate}
        draft={{
          data: toFormData(editing),
          onSave: async (data) => {
            const r = await autopilot('updateDraft', { id: editing.id, data });
            if (r.ok) setNotice(`Saved changes to "${data.title}".`);
            return r.ok ? { ok: true } : { ok: false, error: r.error };
          },
          onClose: () => {
            setEditing(null);
            void load();
          },
        }}
      />
    );
  }

  return (
    <div className="admin-page max-w-6xl mx-auto space-y-6 pb-16">
      <div role="tablist" aria-label="Autopilot sections" className="flex gap-1 p-1 rounded-xl bg-slate-100 dark:bg-slate-900 w-fit">
        {(['drafts', 'topics', 'sites'] as const).map((v) => (
          <button
            key={v}
            role="tab"
            aria-selected={view === v}
            onClick={() => { setView(v); setNotice(null); }}
            className={`${btn} ${view === v ? 'bg-white dark:bg-slate-800 text-[#0B192C] dark:text-white shadow-sm' : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'}`}
          >
            {v === 'drafts' ? 'Drafts' : v === 'topics' ? 'Topics' : 'Sites'}
          </button>
        ))}
      </div>

      {error && (
        <div role="alert" className="flex items-start justify-between gap-4 p-4 rounded-xl border border-rose-200 bg-rose-50 text-rose-800 dark:bg-rose-950/40 dark:border-rose-900 dark:text-rose-300 text-sm">
          <span>{error}</span>
          <button className="text-xs font-mono-tech underline cursor-pointer" onClick={() => setError(null)}>Dismiss</button>
        </div>
      )}
      {notice && (
        <div role="status" className="p-4 rounded-xl border border-emerald-200 bg-emerald-50 text-emerald-800 dark:bg-emerald-950/40 dark:border-emerald-900 dark:text-emerald-300 text-sm">
          {notice}
        </div>
      )}

      {view === 'drafts' && (
        <>
          {/* Lifecycle strip: each step filters the list. */}
          <div className={`${card} p-2 flex flex-wrap items-stretch gap-1`}>
            <button
              onClick={() => setFilter('all')}
              aria-pressed={filter === 'all'}
              className={`${btn} ${filter === 'all' ? 'bg-slate-100 dark:bg-slate-800 text-[#0B192C] dark:text-white' : 'text-slate-500'}`}
            >
              All <span className="ml-1 tabular-nums">{items.length}</span>
            </button>
            <span className="w-px bg-slate-200 dark:bg-slate-800 mx-1" aria-hidden="true" />
            {LIFECYCLE.map((s, i) => (
              <React.Fragment key={s.status}>
                {i > 0 && <span className="self-center text-slate-300 dark:text-slate-700 text-xs" aria-hidden="true">›</span>}
                <button
                  onClick={() => setFilter(s.status)}
                  aria-pressed={filter === s.status}
                  className={`${btn} flex items-center gap-2 ${filter === s.status ? 'bg-slate-100 dark:bg-slate-800 text-[#0B192C] dark:text-white' : 'text-slate-500'}`}
                >
                  <span className={`w-2 h-2 rounded-full ${s.dot}`} aria-hidden="true" />
                  {s.label}
                  <span className="tabular-nums text-slate-400">{counts[s.status] || 0}</span>
                </button>
              </React.Fragment>
            ))}
            <span className="flex-1" />
            {OFF_PATH.map((s) => (
              <button
                key={s.status}
                onClick={() => setFilter(s.status)}
                aria-pressed={filter === s.status}
                className={`${btn} flex items-center gap-2 ${filter === s.status ? 'bg-slate-100 dark:bg-slate-800 text-[#0B192C] dark:text-white' : 'text-slate-500'}`}
              >
                <span className={`w-2 h-2 rounded-full ${s.dot}`} aria-hidden="true" />
                {s.label}
                <span className="tabular-nums text-slate-400">{counts[s.status] || 0}</span>
              </button>
            ))}
          </div>

          {loading ? (
            <p className="text-sm text-slate-500">Loading drafts…</p>
          ) : shown.length === 0 ? (
            <div className={`${card} p-10 text-center`}>
              <p className="text-slate-700 dark:text-slate-300 font-semibold">
                {filter === 'pending_review' ? 'Nothing to review right now.' : 'No drafts here.'}
              </p>
              <p className="text-sm text-slate-500 mt-1">
                The writer runs on each site's schedule. Approve topics in the Topics tab to give it work.
              </p>
            </div>
          ) : (
            <ul className="space-y-3">
              {shown.map((d) => {
                const s = STATUS[d.status];
                const busy = busyId === d.id;
                const lastNote = d.changeRequests?.[d.changeRequests.length - 1];
                return (
                  <li key={d.id} className={`${card} p-4 sm:p-5`}>
                    <div className="flex gap-4">
                      {d.featuredImage ? (
                        <img src={d.featuredImage} alt="" className="hidden sm:block w-28 h-20 rounded-lg object-cover shrink-0 bg-slate-100" loading="lazy" />
                      ) : (
                        <div className="hidden sm:block w-28 h-20 rounded-lg bg-slate-100 dark:bg-slate-800 shrink-0" />
                      )}
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full border text-[11px] font-semibold ${s.chip}`}>
                            <span className={`w-1.5 h-1.5 rounded-full ${s.dot}`} aria-hidden="true" />
                            {s.label}
                          </span>
                          <span className="text-xs text-slate-500">{siteName[d.siteId] || d.siteId}</span>
                          {d.revision > 1 && <span className="text-xs text-slate-500">Revision {d.revision}</span>}
                          <span className="text-xs text-slate-400">Updated {fmtDate(d.updatedAt)}</span>
                        </div>
                        <h3 className="font-bold text-[#0B192C] dark:text-white leading-snug" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                          {d.title}
                        </h3>
                        <p className="text-sm text-slate-600 dark:text-slate-400 mt-1 line-clamp-2">{d.excerpt}</p>

                        {d.status === 'failed' && d.error && <p className="mt-2 text-sm text-rose-700 dark:text-rose-400">{d.error}</p>}
                        {d.status === 'changes_requested' && lastNote && (
                          <p className="mt-2 text-sm text-violet-800 dark:text-violet-300">Your note: {lastNote.note}</p>
                        )}
                        {d.status === 'published' && d.publishedUrl && (
                          <a href={d.publishedUrl} target="_blank" rel="noreferrer" className="mt-2 inline-block text-sm text-blue-600 dark:text-blue-400 underline">
                            View the live post
                          </a>
                        )}

                        {(d.reviewNotes || (d.changeRequests && d.changeRequests.length > 0)) && (
                          <details className="mt-3 group">
                            <summary className="text-xs font-mono-tech text-slate-500 cursor-pointer hover:text-slate-800 dark:hover:text-slate-200">
                              Writer's notes and history
                            </summary>
                            {d.reviewNotes && (
                              <pre className="mt-2 p-3 rounded-lg bg-slate-50 dark:bg-slate-900 text-xs text-slate-700 dark:text-slate-300 whitespace-pre-wrap font-sans max-h-64 overflow-auto">{d.reviewNotes}</pre>
                            )}
                            {d.changeRequests?.map((c, i) => (
                              <p key={i} className="mt-2 text-xs text-slate-600 dark:text-slate-400">
                                Revision {c.revision}, {fmtDate(c.at)}: {c.note}
                              </p>
                            ))}
                          </details>
                        )}

                        {noteFor === d.id && (
                          <div className="mt-3 space-y-2">
                            <label htmlFor={`note-${d.id}`} className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                              What should the writer change?
                            </label>
                            <textarea id={`note-${d.id}`} rows={3} value={note} onChange={(e) => setNote(e.target.value)} className={input} autoFocus />
                            <div className="flex gap-2">
                              <button className={btnPrimary} disabled={busy || !note.trim()} onClick={() => void sendBack(d)}>
                                Send back to writer
                              </button>
                              <button className={btnQuiet} onClick={() => setNoteFor(null)}>Cancel</button>
                            </div>
                          </div>
                        )}

                        <div className="mt-3 flex flex-wrap gap-2">
                          <button className={btnQuiet} onClick={() => setPreview(toFormData(d))}>Preview</button>
                          {EDITABLE.includes(d.status) && <button className={btnQuiet} onClick={() => setEditing(d)}>Edit</button>}
                          {d.status === 'pending_review' && (
                            <>
                              <button className={btnPrimary} disabled={busy} onClick={() => approve(d)}>
                                {busy ? 'Working…' : 'Approve and publish'}
                              </button>
                              <button className={btnQuiet} disabled={busy} onClick={() => { setNoteFor(d.id); setNote(''); }}>
                                Request changes
                              </button>
                            </>
                          )}
                          {d.status === 'failed' && (
                            <button className={btnPrimary} disabled={busy} onClick={() => approve(d)}>
                              {busy ? 'Working…' : 'Retry publishing'}
                            </button>
                          )}
                          {EDITABLE.includes(d.status) && (
                            <button className={`${btn} text-rose-700 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40`} disabled={busy} onClick={() => reject(d)}>
                              Reject
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </>
      )}

      {view === 'topics' && <TopicsPanel sites={sites} onError={setError} />}
      {view === 'sites' && <SitesPanel sites={sites} onSaved={load} onError={setError} />}

      {preview && <BlogPreviewModal formData={preview} isOpen onClose={() => setPreview(null)} />}
    </div>
  );
};

// ─── Topics ───────────────────────────────────────────────────────────────────

const TOPIC_STATUSES: Topic['status'][] = ['proposed', 'approved', 'used', 'skipped'];

const TopicsPanel: React.FC<{ sites: Site[]; onError: (e: string) => void }> = ({ sites, onError }) => {
  const [siteId, setSiteId] = useState(sites[0]?.id || '');
  const [topics, setTopics] = useState<Topic[]>([]);
  const [draft, setDraft] = useState({ title: '', focusKeyword: '', intent: '' });

  const load = useCallback(async () => {
    if (!siteId) return;
    const r = await autopilot<{ items: Topic[] }>('topics', { siteId });
    if (r.ok) setTopics(r.data.items);
    else onError(r.error);
  }, [siteId, onError]);

  useEffect(() => {
    if (!siteId && sites[0]) setSiteId(sites[0].id);
    void load();
  }, [load, siteId, sites]);

  const save = async (t: Partial<Topic>, id?: string) => {
    const r = await autopilot('saveTopic', { id, data: { siteId, ...t } });
    if (!r.ok) onError(r.error);
    await load();
    return r.ok;
  };

  if (!sites.length) return <p className="text-sm text-slate-500">Add a site in the Sites tab first.</p>;

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <label htmlFor="topic-site" className="text-sm text-slate-600 dark:text-slate-400">Site</label>
        <select id="topic-site" value={siteId} onChange={(e) => setSiteId(e.target.value)} className={control}>
          {sites.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
        </select>
      </div>

      <form
        className={`${card} p-4 grid gap-3 sm:grid-cols-[2fr_1fr_1fr_auto] items-end`}
        onSubmit={async (e) => {
          e.preventDefault();
          if (await save({ ...draft, status: 'approved' })) setDraft({ title: '', focusKeyword: '', intent: '' });
        }}
      >
        <label className="text-xs font-semibold text-slate-600 dark:text-slate-400 space-y-1">
          <span>Topic</span>
          <input required value={draft.title} onChange={(e) => setDraft({ ...draft, title: e.target.value })} className={input} placeholder="How much does a Next.js website cost in 2027?" />
        </label>
        <label className="text-xs font-semibold text-slate-600 dark:text-slate-400 space-y-1">
          <span>Focus keyword</span>
          <input value={draft.focusKeyword} onChange={(e) => setDraft({ ...draft, focusKeyword: e.target.value })} className={input} />
        </label>
        <label className="text-xs font-semibold text-slate-600 dark:text-slate-400 space-y-1">
          <span>Search intent</span>
          <select value={draft.intent} onChange={(e) => setDraft({ ...draft, intent: e.target.value })} className={input}>
            <option value="">Not set</option>
            <option value="informational">Informational</option>
            <option value="commercial">Commercial</option>
            <option value="transactional">Transactional</option>
          </select>
        </label>
        <button type="submit" className={btnPrimary}>Add topic</button>
      </form>

      {topics.length === 0 ? (
        <p className="text-sm text-slate-500">No topics yet. Add one above, or let the writer propose some on its next run.</p>
      ) : (
        <ul className={`${card} divide-y divide-slate-100 dark:divide-slate-800`}>
          {topics.map((t) => (
            <li key={t.id} className="p-4 flex flex-wrap items-center gap-3">
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-sm text-[#0B192C] dark:text-white">{t.title}</p>
                <p className="text-xs text-slate-500">{[t.focusKeyword, t.intent].filter(Boolean).join(', ') || 'No keyword set'}</p>
              </div>
              <label className="sr-only" htmlFor={`topic-${t.id}`}>Status for {t.title}</label>
              <select
                id={`topic-${t.id}`}
                value={t.status}
                onChange={(e) => void save({ ...t, status: e.target.value as Topic['status'] }, t.id)}
                className={control}
              >
                {TOPIC_STATUSES.map((s) => <option key={s} value={s}>{s[0].toUpperCase() + s.slice(1)}</option>)}
              </select>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

// ─── Sites ────────────────────────────────────────────────────────────────────

const EMPTY_SITE: Omit<Site, 'id'> = {
  name: '', type: 'wordpress', baseUrl: '', voice: '', audience: '', categories: [], defaultAuthor: '', cta: '', cadence: 'Mon, Thu', active: true,
};

const SitesPanel: React.FC<{ sites: Site[]; onSaved: () => Promise<void>; onError: (e: string) => void }> = ({ sites, onSaved, onError }) => {
  const [form, setForm] = useState<Omit<Site, 'id'>>(EMPTY_SITE);
  const [editId, setEditId] = useState<string | undefined>();
  const [open, setOpen] = useState(false);
  const set = (k: keyof Site, v: unknown) => setForm((f) => ({ ...f, [k]: v }));

  const field = (k: keyof Site, label: string, multiline = false) => (
    <label className="text-xs font-semibold text-slate-600 dark:text-slate-400 space-y-1 block">
      <span>{label}</span>
      {multiline ? (
        <textarea rows={2} value={String(form[k as keyof typeof form] ?? '')} onChange={(e) => set(k, e.target.value)} className={input} />
      ) : (
        <input value={String(form[k as keyof typeof form] ?? '')} onChange={(e) => set(k, e.target.value)} className={input} required={k === 'name' || k === 'baseUrl'} />
      )}
    </label>
  );

  return (
    <div className="space-y-4">
      {!open && (
        <button className={btnPrimary} onClick={() => { setForm(EMPTY_SITE); setEditId(undefined); setOpen(true); }}>
          Add a site
        </button>
      )}

      {open && (
        <form
          className={`${card} p-5 grid gap-4 sm:grid-cols-2`}
          onSubmit={async (e) => {
            e.preventDefault();
            const r = await autopilot('saveSite', { id: editId, data: form });
            if (!r.ok) return onError(r.error);
            setOpen(false);
            await onSaved();
          }}
        >
          {field('name', 'Site name')}
          <label className="text-xs font-semibold text-slate-600 dark:text-slate-400 space-y-1 block">
            <span>How posts are published</span>
            <select value={form.type} onChange={(e) => set('type', e.target.value)} className={input}>
              <option value="websoul">This website (websoul.tech)</option>
              <option value="wordpress">WordPress</option>
              <option value="webhook">Webhook (any other site)</option>
            </select>
          </label>
          {field('baseUrl', 'Site address (https://…)')}
          {field('cadence', 'Writing days')}
          {field('defaultAuthor', 'Author name')}
          <label className="text-xs font-semibold text-slate-600 dark:text-slate-400 space-y-1 block">
            <span>Categories (comma-separated)</span>
            <input
              value={(form.categories || []).join(', ')}
              onChange={(e) => set('categories', e.target.value.split(',').map((c) => c.trim()).filter(Boolean))}
              className={input}
            />
          </label>
          <div className="sm:col-span-2 grid gap-4 sm:grid-cols-2">
            {field('voice', 'Voice and tone', true)}
            {field('audience', 'Audience', true)}
          </div>
          <div className="sm:col-span-2">{field('cta', 'Closing call to action', true)}</div>
          <label className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
            <input type="checkbox" checked={form.active !== false} onChange={(e) => set('active', e.target.checked)} />
            Writer is active for this site
          </label>
          <div className="sm:col-span-2 flex gap-2">
            <button type="submit" className={btnPrimary}>{editId ? 'Save site' : 'Add site'}</button>
            <button type="button" className={btnQuiet} onClick={() => setOpen(false)}>Cancel</button>
          </div>
        </form>
      )}

      {sites.length === 0 ? (
        <p className="text-sm text-slate-500">No sites yet. Add websoul.tech first so the writer has somewhere to write for.</p>
      ) : (
        <ul className="grid gap-3 sm:grid-cols-2">
          {sites.map((s) => (
            <li key={s.id} className={`${card} p-4`}>
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-bold text-[#0B192C] dark:text-white">{s.name}</p>
                  <a href={s.baseUrl} target="_blank" rel="noreferrer" className="text-xs text-blue-600 dark:text-blue-400 break-all">{s.baseUrl}</a>
                  <p className="text-xs text-slate-500 mt-1">
                    {s.type === 'websoul' ? 'This website' : s.type === 'wordpress' ? 'WordPress' : 'Webhook'}, writes on {s.cadence || 'no days set'}
                    {s.active === false ? ', paused' : ''}
                  </p>
                  <p className="text-[11px] text-slate-400 mt-1 font-mono-tech">Site ID: {s.id}</p>
                </div>
                <button className={btnQuiet} onClick={() => { const { id, ...rest } = s; setForm({ ...EMPTY_SITE, ...rest }); setEditId(id); setOpen(true); }}>
                  Edit
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
