// In-memory Store for autopilot tests (same contract as api/_lib/firestoreStore.ts).
import type { Doc, Store } from '../api/_lib/autopilot.ts';

type Data = Map<string, Map<string, Record<string, unknown>>>;

export function memoryStore(seed: Record<string, Doc[]> = {}): Store & { data: Data } {
  const data: Data = new Map();
  const col = (c: string) => {
    if (!data.has(c)) data.set(c, new Map());
    return data.get(c)!;
  };
  for (const [c, docs] of Object.entries(seed)) for (const { id, ...rest } of docs) col(c).set(id, rest);
  let n = 0;
  return {
    data,
    async list(c, where) {
      return [...col(c)].map(([id, d]) => ({ id, ...structuredClone(d) })).filter((d) => !where || d[where[0]] === where[1]);
    },
    async get(c, id) {
      const d = col(c).get(id);
      return d ? { id, ...structuredClone(d) } : null;
    },
    async add(c, d) {
      const id = `id${++n}`;
      col(c).set(id, structuredClone(d));
      return id;
    },
    async update(c, id, d) {
      col(c).set(id, { ...col(c).get(id), ...structuredClone(d) });
    },
    async move(c, id, from, to, extra = {}) {
      const d = col(c).get(id);
      if (!d || !from.includes(d.status as string)) return null;
      const next = { ...d, ...structuredClone(extra), status: to };
      col(c).set(id, next);
      return { id, ...structuredClone(next) };
    },
  };
}
