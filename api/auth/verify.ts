import type { VercelRequest, VercelResponse } from '@vercel/node';
import { getJwtSecret, isAllowedOrigin, verifyToken } from '../_lib/auth.js';




function setCorsHeaders(req: VercelRequest, res: VercelResponse): boolean {
  const origin = req.headers.origin || '';
  const allowed = isAllowedOrigin(origin);

  if (allowed) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Access-Control-Allow-Credentials', 'true');
    res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,POST');
    res.setHeader('Access-Control-Allow-Headers', 'Authorization, Content-Type');
    res.setHeader('Vary', 'Origin');
  }

  return allowed;
}

function extractToken(req: VercelRequest): string | null {
  // 1. Extract from HttpOnly cookie
  const cookieHeader = req.headers.cookie || '';
  if (cookieHeader) {
    const match = cookieHeader.match(/(?:^|;\s*)websoul_auth_token=([^;]+)/);
    if (match && match[1]) {
      return decodeURIComponent(match[1]);
    }
  }

  // 2. Extract from Authorization header (Bearer token)
  const authHeader = req.headers.authorization || '';
  if (authHeader.toLowerCase().startsWith('bearer ')) {
    return authHeader.substring(7).trim();
  }

  // 3. Extract from request body if present
  if (req.body && req.body.token) {
    return String(req.body.token);
  }

  return null;
}

export default function handler(req: VercelRequest, res: VercelResponse) {
  const isAllowed = setCorsHeaders(req, res);

  if (req.method === 'OPTIONS') {
    return res.status(isAllowed ? 204 : 403).end();
  }

  if (req.method !== 'POST' && req.method !== 'GET') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  try {
    const token = extractToken(req);

    if (!token) {
      return res.status(401).json({ authenticated: false, error: 'Authorization token or session cookie is required.' });
    }

    const secret = getJwtSecret();
    const decoded = verifyToken(token, secret);
    if (!decoded) {
      return res.status(401).json({ authenticated: false, error: 'Invalid or expired session.' });
    }

    return res.status(200).json({
      authenticated: true,
      user: {
        email: decoded.email,
        name: decoded.name || 'Websoul Admin',
        role: decoded.role || 'Administrator',
      },
    });
  } catch (err: unknown) {
    console.error('Session verification error:', err);
    return res.status(500).json({
      authenticated: false,
      error: 'Authentication service configuration error on server.',
    });
  }
}
