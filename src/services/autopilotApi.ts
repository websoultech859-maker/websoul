// Browser client for /api/autopilot (admin session cookie).
import type { BlogFormData } from '../types/blog';

export type DraftStatus = 'pending_review' | 'changes_requested' | 'approved' | 'publishing' | 'published' | 'rejected' | 'failed';

export interface QueueItem extends Partial<BlogFormData> {
  id: string;
  siteId: string;
  topicId?: string;
  status: DraftStatus;
  revision: number;
  reviewNotes?: string;
  changeRequests?: { note: string; at: string; revision: number }[];
  publishedUrl?: string;
  error?: string | null;
  createdAt?: string;
  updatedAt?: string;
}

export interface Topic {
  id: string;
  siteId: string;
  title: string;
  focusKeyword?: string;
  intent?: string;
  status: 'proposed' | 'approved' | 'used' | 'skipped';
  notes?: string;
}

export interface Site {
  id: string;
  name: string;
  type: 'websoul' | 'wordpress' | 'webhook';
  baseUrl: string;
  voice?: string;
  audience?: string;
  categories?: string[];
  defaultAuthor?: string;
  cta?: string;
  cadence?: string;
  active?: boolean;
}

export type ApiResult<T> = { ok: true; data: T } | { ok: false; error: string };

export async function autopilot<T = { success: boolean; id?: string }>(action: string, payload: Record<string, unknown> = {}): Promise<ApiResult<T>> {
  try {
    const res = await fetch('/api/autopilot', {
      method: 'POST',
      credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action, ...payload }),
    });
    const body = await res.json().catch(() => ({}));
    if (!res.ok) {
      return { ok: false, error: res.status === 401 ? 'Your session has expired. Please sign in again.' : body?.error || `Request failed (${res.status}).` };
    }
    return { ok: true, data: body as T };
  } catch {
    return { ok: false, error: 'Network error. Please try again.' };
  }
}
