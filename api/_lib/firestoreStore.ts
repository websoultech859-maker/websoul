// Firestore implementation of the autopilot Store (tests use tests/memoryStore.ts).
import type { Firestore } from 'firebase-admin/firestore';
import type { Doc, Store } from './autopilot.js';
import type { Json } from './blogClean.js';

/** Firestore Timestamps → ISO strings so callers get plain JSON. */
function plain(id: string, data: Json | undefined): Doc {
  const out: Doc = { id };
  for (const [k, v] of Object.entries(data || {})) {
    out[k] = v && typeof (v as { toDate?: unknown }).toDate === 'function' ? (v as { toDate: () => Date }).toDate().toISOString() : v;
  }
  return out;
}

export function firestoreStore(db: Firestore): Store {
  return {
    async list(col, where) {
      const ref = db.collection(col);
      const snap = await (where ? ref.where(where[0], '==', where[1]) : ref).get();
      return snap.docs.map((d) => plain(d.id, d.data()));
    },
    async get(col, id) {
      const snap = await db.collection(col).doc(id).get();
      return snap.exists ? plain(snap.id, snap.data()) : null;
    },
    async add(col, data) {
      return (await db.collection(col).add(data)).id;
    },
    async update(col, id, data) {
      await db.collection(col).doc(id).set(data, { merge: true });
    },
    async move(col, id, from, to, extra = {}) {
      const ref = db.collection(col).doc(id);
      return db.runTransaction(async (tx) => {
        const snap = await tx.get(ref);
        if (!snap.exists || !from.includes(snap.get('status'))) return null;
        const next = { ...extra, status: to };
        tx.update(ref, next);
        return plain(id, { ...snap.data(), ...next });
      });
    },
  };
}
