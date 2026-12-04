// Signs a single Cloudinary upload for a signed-in admin, or for n8n with the X-Automation-Key
// (the Blog Autopilot writer uploads its hero images this way).
// The API secret stays on the server; each signature is only valid for ~1 hour
// and only for the websoul/blogs folder.
import type { VercelRequest, VercelResponse } from '@vercel/node';
import crypto from 'crypto';
import { requireAdmin, requireAutomation } from './_lib/auth.js';

const FOLDER = 'websoul/blogs';

export default function handler(req: VercelRequest, res: VercelResponse) {
  if (req.headers['x-automation-key'] !== undefined) {
    if (!requireAutomation(req, res)) return;
  } else if (!requireAdmin(req, res)) return;

  const cloudName = process.env.CLOUDINARY_CLOUD_NAME || process.env.VITE_CLOUDINARY_CLOUD_NAME;
  const apiKey = process.env.CLOUDINARY_API_KEY;
  const apiSecret = process.env.CLOUDINARY_API_SECRET;
  if (!cloudName || !apiKey || !apiSecret) {
    return res.status(500).json({ error: 'Image uploads are not configured on the server.' });
  }

  const timestamp = Math.floor(Date.now() / 1000);
  // Cloudinary signature: parameters sorted alphabetically, joined with &, then the secret appended.
  const toSign = `folder=${FOLDER}&timestamp=${timestamp}`;
  const signature = crypto.createHash('sha1').update(toSign + apiSecret).digest('hex');

  return res.status(200).json({ cloudName, apiKey, timestamp, signature, folder: FOLDER });
}
