/**
 * Firebase Auth + Firestore for the admin panel. Loaded lazily, only on /admin,
 * so the public website never downloads the full SDK.
 */
import { firebaseConfig, firebaseEnabled } from '../config/firebase.js';

let services;
export function getAdminServices() {
  if (!firebaseEnabled()) return Promise.reject(new Error('Firebase is not configured'));
  if (!services) {
    services = Promise.all([import('firebase/app'), import('firebase/auth'), import('firebase/firestore')]).then(([appMod, A, F]) => {
      const app = appMod.getApps()[0] || appMod.initializeApp(firebaseConfig);
      return { auth: A.getAuth(app), db: F.getFirestore(app), A, F };
    });
  }
  return services;
}

export const STATUSES = {
  appointments: [
    { value: 'new', label: 'New', cls: 'bg-amber-100 text-amber-800 ring-amber-200' },
    { value: 'confirmed', label: 'Confirmed', cls: 'bg-sky-100 text-sky-800 ring-sky-200' },
    { value: 'completed', label: 'Completed', cls: 'bg-emerald-100 text-emerald-800 ring-emerald-200' },
    { value: 'cancelled', label: 'Cancelled', cls: 'bg-slate-200 text-slate-700 ring-slate-300' },
    { value: 'no-show', label: 'No-show', cls: 'bg-red-100 text-red-800 ring-red-200' },
  ],
  enquiries: [
    { value: 'new', label: 'New', cls: 'bg-amber-100 text-amber-800 ring-amber-200' },
    { value: 'replied', label: 'Replied', cls: 'bg-sky-100 text-sky-800 ring-sky-200' },
    { value: 'closed', label: 'Closed', cls: 'bg-slate-200 text-slate-700 ring-slate-300' },
  ],
};

export const statusMeta = (kind, value) => STATUSES[kind].find((s) => s.value === value) || STATUSES[kind][0];

/** Indian mobile → wa.me digits. */
export function waNumber(mobile = '') {
  const d = mobile.replace(/\D/g, '');
  if (d.length === 10) return `91${d}`;
  if (d.length === 12 && d.startsWith('91')) return d;
  if (d.length === 11 && d.startsWith('0')) return `91${d.slice(1)}`;
  return d;
}

export const tsToDate = (ts) => (ts?.toDate ? ts.toDate() : null);

export function formatDateTime(d) {
  if (!d) return '—';
  return d.toLocaleString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit' });
}

export function formatDay(iso) {
  if (!iso) return '—';
  const d = new Date(`${iso}T00:00:00`);
  return Number.isNaN(d.getTime()) ? iso : d.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
}

export function downloadCSV(filename, rows) {
  if (!rows.length) return;
  const cols = Object.keys(rows[0]);
  const esc = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
  const csv = [cols.join(','), ...rows.map((r) => cols.map((c) => esc(r[c])).join(','))].join('\r\n');
  const url = URL.createObjectURL(new Blob([`﻿${csv}`], { type: 'text/csv;charset=utf-8' }));
  const a = Object.assign(document.createElement('a'), { href: url, download: filename });
  a.click();
  URL.revokeObjectURL(url);
}
