// Login brute-force throttle, shared across serverless instances via Firestore.
// Keyed by a hash of the client IP (no raw IPs stored). Fails open if Firestore is unavailable,
// so a storage outage can never lock the real admin out.
import type { VercelRequest } from '@vercel/node';
import crypto from 'crypto';
import type { Transaction } from 'firebase-admin/firestore';
import { adminDb } from './firestore.js';

const MAX_FAILURES = 8;
const WINDOW_MS = 15 * 60 * 1000;
const COLLECTION = 'loginAttempts';

export function clientKey(req: VercelRequest): string {
  const forwarded = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim();
  const ip = String(req.headers['x-real-ip'] || forwarded || req.socket?.remoteAddress || 'unknown');
  return crypto.createHash('sha256').update(`websoul-login:${ip}`).digest('hex').slice(0, 40);
}

/** Seconds until the client may try again, or 0 when allowed. */
export async function loginRetryAfter(key: string): Promise<number> {
  try {
    const snap = await adminDb().collection(COLLECTION).doc(key).get();
    const data = snap.data() as { count?: number; windowStart?: number } | undefined;
    if (!data?.windowStart || Date.now() - data.windowStart > WINDOW_MS) return 0;
    if ((data.count || 0) < MAX_FAILURES) return 0;
    return Math.ceil((data.windowStart + WINDOW_MS - Date.now()) / 1000);
  } catch (e) {
    console.warn('[rateLimit] check skipped:', (e as Error).message);
    return 0;
  }
}

export async function recordLoginFailure(key: string): Promise<void> {
  try {
    const db = adminDb();
    const ref = db.collection(COLLECTION).doc(key);
    await db.runTransaction(async (tx: Transaction) => {
      const data = (await tx.get(ref)).data() as { count?: number; windowStart?: number } | undefined;
      const fresh = !data?.windowStart || Date.now() - data.windowStart > WINDOW_MS;
      tx.set(ref, fresh ? { count: 1, windowStart: Date.now() } : { count: (data!.count || 0) + 1, windowStart: data!.windowStart });
    });
  } catch (e) {
    console.warn('[rateLimit] failure not recorded:', (e as Error).message);
  }
}

export async function clearLoginFailures(key: string): Promise<void> {
  try {
    await adminDb().collection(COLLECTION).doc(key).delete();
  } catch {
    /* best effort */
  }
}
