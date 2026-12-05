// Blog Autopilot API. Admin panel (session cookie) reviews drafts; n8n (X-Automation-Key)
// fetches work, submits drafts and records publishing. Rules live in _lib/autopilot.ts.
import type { VercelRequest, VercelResponse } from '@vercel/node';
import { requireAdmin, requireAutomation } from './_lib/auth.js';
import { runAction, type Role } from './_lib/autopilot.js';
import { adminDb } from './_lib/firestore.js';
import { firestoreStore } from './_lib/firestoreStore.js';

/** Tells n8n's "Blog Publish" workflow to publish an approved draft. */
async function notifyPublish(id: string): Promise<void> {
  const url = process.env.N8N_BLOG_PUBLISH_URL;
  if (!url) throw new Error('N8N_BLOG_PUBLISH_URL is not set');
  // Never echo the value: if a key was pasted here by mistake, the error would show it in the admin.
  if (!/^https:\/\/\S+$/.test(url.trim()))
    throw new Error('N8N_BLOG_PUBLISH_URL in Vercel is not a web address. Set it to the n8n Blog Publish webhook URL and redeploy.');
  const res = await fetch(url.trim(), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-Automation-Key': process.env.AUTOMATION_API_KEY || '' },
    body: JSON.stringify({ id }),
    signal: AbortSignal.timeout(15_000),
  });
  if (!res.ok) throw new Error(`n8n answered ${res.status}`);
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  let role: Role;
  let who: string;
  if (req.headers['x-automation-key'] !== undefined) {
    if (!requireAutomation(req, res)) return;
    role = 'automation';
    who = 'automation';
  } else {
    const session = requireAdmin(req, res);
    if (!session) return;
    role = 'admin';
    who = session.email;
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
    const deps = { store: firestoreStore(adminDb()), now: () => new Date().toISOString(), notifyPublish };
    const result = await runAction(deps, role, body);
    return res.status(result.status).json(result.body);
  } catch (e) {
    console.error('[api/autopilot]', who, e);
    return res.status(500).json({ error: 'Something went wrong. Please try again.' });
  }
}
