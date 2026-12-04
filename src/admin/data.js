import { useEffect, useState } from 'react';
import { getAdminServices } from './services.js';

/** Live Firestore collection, newest first. */
export function useCollection(name) {
  const [state, setState] = useState({ rows: [], loading: true, error: null });
  useEffect(() => {
    let unsub = () => {};
    let alive = true;
    getAdminServices().then(({ db, F }) => {
      if (!alive) return;
      const q = F.query(F.collection(db, name), F.orderBy('createdAt', 'desc'), F.limit(5000));
      unsub = F.onSnapshot(q,
        (snap) => setState({ rows: snap.docs.map((d) => ({ id: d.id, ...d.data() })), loading: false, error: null }),
        (err) => setState({ rows: [], loading: false, error: err.code || err.message }));
    });
    return () => { alive = false; unsub(); };
  }, [name]);
  return state;
}

export async function updateRecord(kind, id, data) {
  const { db, F } = await getAdminServices();
  await F.updateDoc(F.doc(db, kind, id), { ...data, updatedAt: F.serverTimestamp() });
}

export async function deleteRecord(kind, id) {
  const { db, F } = await getAdminServices();
  await F.deleteDoc(F.doc(db, kind, id));
}

// ---- Dates (local time, ISO yyyy-mm-dd) ----------------------------------
export const localISO = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export const addDays = (iso, n) => { const d = new Date(`${iso}T00:00:00`); d.setDate(d.getDate() + n); return localISO(d); };
export const createdISO = (r) => (r.createdAt?.toDate ? localISO(r.createdAt.toDate()) : null);
export const monthKey = (iso) => iso?.slice(0, 7);
export const monthLabel = (key, long = false) => new Date(`${key}-01T00:00:00`).toLocaleDateString('en-IN', { month: long ? 'long' : 'short', year: long ? 'numeric' : '2-digit' });

// ---- Payments -------------------------------------------------------------
export const num = (v) => (Number.isFinite(Number(v)) ? Number(v) : 0);
export const balance = (r) => Math.max(0, num(r.fee) - num(r.paid));
export function payStatus(r) {
  const fee = num(r.fee); const paid = num(r.paid);
  if (!fee && !paid) return 'none';
  if (paid >= fee) return 'paid';
  return paid > 0 ? 'partial' : 'unpaid';
}
export const PAY_STATUS = {
  none: { label: 'No bill', cls: 'bg-slate-100 text-slate-600 ring-slate-200' },
  unpaid: { label: 'Unpaid', cls: 'bg-red-100 text-red-800 ring-red-200' },
  partial: { label: 'Partly paid', cls: 'bg-amber-100 text-amber-800 ring-amber-200' },
  paid: { label: 'Paid', cls: 'bg-emerald-100 text-emerald-800 ring-emerald-200' },
};
export const PAY_MODES = [
  { value: 'cash', label: 'Cash' },
  { value: 'upi', label: 'UPI / GPay / PhonePe' },
  { value: 'card', label: 'Card' },
  { value: 'bank', label: 'Bank transfer' },
  { value: 'insurance', label: 'Insurance' },
  { value: 'other', label: 'Other' },
];
export const payModeLabel = (v) => PAY_MODES.find((m) => m.value === v)?.label || '—';
export const money = (v) => `₹${num(v).toLocaleString('en-IN', { maximumFractionDigits: 0 })}`;
export const moneyShort = (v) => {
  const n = num(v);
  if (n >= 1e7) return `₹${(n / 1e7).toFixed(1).replace(/\.0$/, '')}Cr`;
  if (n >= 1e5) return `₹${(n / 1e5).toFixed(1).replace(/\.0$/, '')}L`;
  if (n >= 1e3) return `₹${(n / 1e3).toFixed(1).replace(/\.0$/, '')}k`;
  return `₹${n}`;
};
