// Minimal stand-ins for VercelRequest/VercelResponse used by the API guards.
export function fakeReq(method: string, headers: Record<string, string> = {}, body: unknown = undefined) {
  return { method, headers, body } as any;
}

export function fakeRes() {
  const res = {
    statusCode: 0,
    body: undefined as unknown,
    headers: {} as Record<string, string>,
    sent: false,
    setHeader(k: string, v: string) { res.headers[k.toLowerCase()] = v; return res; },
    status(code: number) { res.statusCode = code; return res; },
    json(b: unknown) { res.body = b; res.sent = true; return res; },
  };
  return res as typeof res & any;
}
