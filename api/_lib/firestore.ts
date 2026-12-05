// Server-side Firestore access with the Firebase Admin SDK.
// Admin credentials bypass Firestore rules, so the public rules can deny all writes.
import { cert, getApps, initializeApp } from 'firebase-admin/app';
import { getFirestore, type Firestore } from 'firebase-admin/firestore';

let cached: Firestore | null = null;

/**
 * FIREBASE_SERVICE_ACCOUNT holds the service-account JSON downloaded from
 * Firebase console → Project settings → Service accounts → Generate new private key.
 * It may be pasted as raw JSON or base64-encoded JSON.
 */
export function adminDb(): Firestore {
  if (cached) return cached;
  const raw = process.env.FIREBASE_SERVICE_ACCOUNT;
  if (!raw) throw new Error('FIREBASE_SERVICE_ACCOUNT is not set.');
  const json = raw.trim().startsWith('{') ? raw : Buffer.from(raw, 'base64').toString('utf8');
  const account = JSON.parse(json);
  if (!getApps().length) {
    initializeApp({
      credential: cert({
        projectId: account.project_id,
        clientEmail: account.client_email,
        privateKey: String(account.private_key).replace(/\\n/g, '\n'),
      }),
    });
  }
  cached = getFirestore();
  return cached;
}
