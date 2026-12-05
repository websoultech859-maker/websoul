// Shared admin-session helpers for Vercel functions.
// Files in api/_lib are not exposed as routes (Vercel ignores paths starting with "_").
import type { VercelRequest, VercelResponse } from '@vercel/node';
import crypto from 'crypto';

export interface AdminSession {
  email: string;
  name?: string;
  role?: string;
  iat: number;
  exp: number;
}

/**
 * The JWT secret. On any Vercel deployment (production AND previews) a real
 * JWT_SECRET is mandatory; the fallback exists only for local development, so a
 * preview URL can never accept tokens signed with a publicly known key.
 */
export function getJwtSecret(): string {
  const secret = process.env.JWT_SECRET;
  if (secret && secret.length >= 32) return secret;
  if (process.env.VERCEL || process.env.NODE_ENV === 'production') {
    throw new Error('JWT_SECRET (min 32 characters) must be set on every deployment.');
  }
  console.warn('[auth] Using local development JWT secret.');
  return 'websoul_dev_fallback_secret_key_only_local';
}

export function verifyToken(token: string, secret: string): AdminSession | null {
  try {
    const parts = token.split('.');
    if (parts.length !== 3) return null;
    const [header, payload, signature] = parts;

    const decodedHeader = JSON.parse(Buffer.from(header, 'base64url').toString('utf8'));
    if (!decodedHeader || decodedHeader.alg !== 'HS256' || decodedHeader.typ !== 'JWT') return null;

    const expectedSig = crypto.createHmac('sha256', secret).update(`${header}.${payload}`).digest('base64url');
    const sigBuf = Buffer.from(signature, 'utf8');
    const expBuf = Buffer.from(expectedSig, 'utf8');
    if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) return null;

    const decoded = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')) as AdminSession;
    if (!decoded || typeof decoded.email !== 'string' || !decoded.email) return null;
    if (typeof decoded.exp !== 'number' || decoded.exp < Date.now()) return null;
    return decoded;
  } catch {
    return null;
  }
}

export function extractToken(req: VercelRequest): string | null {
  const cookieHeader = req.headers.cookie || '';
  const match = cookieHeader.match(/(?:^|;\s*)websoul_auth_token=([^;]+)/);
  if (match && match[1]) return decodeURIComponent(match[1]);
  const authHeader = String(req.headers.authorization || '');
  if (authHeader.toLowerCase().startsWith('bearer ')) return authHeader.substring(7).trim();
  return null;
}

export function isAllowedOrigin(origin: string): boolean {
  if (!origin) return false;
  if (origin === 'https://www.websoul.tech' || origin === 'https://websoul.tech') return true;
  if (/^https:\/\/websoul(-[a-z0-9_-]+)?\.vercel\.app$/i.test(origin)) return true;
  if (!process.env.VERCEL && /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i.test(origin)) return true;
  return false;
}

/**
 * Guard for admin-only write endpoints: POST only, same-site origin, valid session.
 * Sends the error response itself and returns null when the request is not allowed.
 */
export function requireAdmin(req: VercelRequest, res: VercelResponse): AdminSession | null {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method Not Allowed' });
    return null;
  }
  // Browsers always send Origin on cross-site POSTs; requiring an allowed one blocks CSRF.
  const origin = String(req.headers.origin || '');
  if (!isAllowedOrigin(origin)) {
    res.status(403).json({ error: 'Forbidden origin.' });
    return null;
  }
  let secret: string;
  try {
    secret = getJwtSecret();
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Server authentication is not configured.' });
    return null;
  }
  const token = extractToken(req);
  const session = token ? verifyToken(token, secret) : null;
  if (!session) {
    res.status(401).json({ error: 'Please sign in again.' });
    return null;
  }
  return session;
}

// ─── Server-to-server automation key (n8n) ─────────────────────────────────────
// n8n has no browser session or Origin, so it sends X-Automation-Key instead.
// Each endpoint decides which actions the key may perform.

const MIN_AUTOMATION_KEY_LENGTH = 32;

/** Constant-time comparison; always false when the server key is missing or too short. */
export function automationKeyMatches(provided: unknown, expected: string | undefined): boolean {
  if (typeof provided !== 'string' || !expected || expected.length < MIN_AUTOMATION_KEY_LENGTH) return false;
  const a = crypto.createHash('sha256').update(provided).digest();
  const b = crypto.createHash('sha256').update(expected).digest();
  return crypto.timingSafeEqual(a, b);
}

/** Guard for automation calls: POST only, valid X-Automation-Key. Sends the error itself and returns false. */
export function requireAutomation(req: VercelRequest, res: VercelResponse): boolean {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method Not Allowed' });
    return false;
  }
  const expected = process.env.AUTOMATION_API_KEY;
  if (!expected || expected.length < MIN_AUTOMATION_KEY_LENGTH) {
    console.error('AUTOMATION_API_KEY is missing or shorter than 32 characters.');
    res.status(500).json({ error: 'Automation access is not configured.' });
    return false;
  }
  if (!automationKeyMatches(req.headers['x-automation-key'], expected)) {
    res.status(401).json({ error: 'Invalid automation key.' });
    return false;
  }
  return true;
}
