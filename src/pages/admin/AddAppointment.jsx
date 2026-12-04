import { useEffect, useState } from 'react';
import { Loader2, Save, X } from 'lucide-react';
import clinic from '../../config/clinic.js';
import { dentalIssues } from '../../data/dentalIssues.js';
import { categories, treatmentsInCategory } from '../../data/treatments/index.js';
import { STATUSES, getAdminServices } from '../../admin/services.js';
import { PAY_MODES, num } from '../../admin/data.js';
import { todayISO } from '../../utils/format.js';

const MOBILE_RE = /^(?:\+?91[\s-]?)?[6-9]\d{4}[\s-]?\d{5}$/;

/** Admin: record a phone / walk-in booking. */
export default function AddAppointment({ onClose, user }) {
  const [v, setV] = useState({ name: '', mobile: '', branchId: clinic.branches[0]?.id || '', issue: '', date: todayISO(), time: '', status: 'confirmed', channel: 'phone', notes: '', fee: '', paid: '', paymentMode: 'cash' });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const set = (k) => (e) => setV((s) => ({ ...s, [k]: e.target.value }));

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);

  const save = async (e) => {
    e.preventDefault();
    if (v.name.trim().length < 2) return setError('Enter the patient name.');
    if (!MOBILE_RE.test(v.mobile.trim())) return setError('Enter a valid 10-digit mobile number.');
    if (!v.issue) return setError('Select the dental problem.');
    if (!v.date) return setError('Select the appointment date.');
    if (num(v.paid) > num(v.fee)) return setError('Amount paid is more than the fee.');
    setBusy(true); setError('');
    try {
      const { db, F } = await getAdminServices();
      const branch = clinic.branches.find((b) => b.id === v.branchId);
      await F.addDoc(F.collection(db, 'appointments'), {
        ...v, fee: num(v.fee), paid: num(v.paid), paidOn: num(v.paid) > 0 ? v.date : null, name: v.name.trim(), mobile: v.mobile.trim(), notes: v.notes.trim(), branch: branch?.name || '',
        language: 'en', source: 'admin', createdBy: user.email, createdAt: F.serverTimestamp(),
      });
      onClose();
    } catch (err) {
      setError(err.code === 'permission-denied' ? 'Permission denied – check the Firestore rules.' : 'Could not save. Please try again.');
      setBusy(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-6">
      <button type="button" tabIndex={-1} aria-label="Close" className="absolute inset-0 bg-navy/60 backdrop-blur-sm" onClick={onClose} />
      <form onSubmit={save} role="dialog" aria-modal="true" aria-labelledby="add-title" className="relative max-h-[92svh] w-full max-w-xl overflow-y-auto rounded-t-3xl bg-white p-6 shadow-card sm:rounded-3xl md:p-8" noValidate>
        <div className="mb-6 flex items-center justify-between">
          <h2 id="add-title" className="text-xl font-extrabold">Add appointment</h2>
          <button type="button" onClick={onClose} className="grid h-9 w-9 place-items-center rounded-full bg-ice" aria-label="Close"><X className="h-4 w-4" aria-hidden="true" /></button>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div><label className="field-label" htmlFor="a-name">Patient name *</label><input id="a-name" className="field" value={v.name} onChange={set('name')} autoFocus /></div>
          <div><label className="field-label" htmlFor="a-mobile">Mobile *</label><input id="a-mobile" type="tel" className="field" value={v.mobile} onChange={set('mobile')} /></div>
          <div className="sm:col-span-2"><label className="field-label" htmlFor="a-branch">Branch *</label>
            <select id="a-branch" className="field" value={v.branchId} onChange={set('branchId')}>{clinic.branches.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}</select></div>
          <div className="sm:col-span-2"><label className="field-label" htmlFor="a-issue">Dental problem / treatment *</label>
            <select id="a-issue" className="field" value={v.issue} onChange={set('issue')}>
              <option value="">Select…</option>
              <optgroup label="Common dental problems">{dentalIssues.map((i) => <option key={i.value} value={i.value}>{i.en}</option>)}</optgroup>
              {categories.map((c) => { const items = treatmentsInCategory(c.id); return items.length ? <optgroup key={c.id} label={c.name}>{items.map((t) => <option key={t.slug} value={t.name}>{t.name}</option>)}</optgroup> : null; })}
            </select></div>
          <div><label className="field-label" htmlFor="a-date">Date *</label><input id="a-date" type="date" className="field" value={v.date} onChange={set('date')} /></div>
          <div><label className="field-label" htmlFor="a-time">Time</label><input id="a-time" type="time" className="field" value={v.time} onChange={set('time')} /></div>
          <div><label className="field-label" htmlFor="a-channel">Booked via</label>
            <select id="a-channel" className="field" value={v.channel} onChange={set('channel')}><option value="phone">Phone call</option><option value="walk-in">Walk-in</option><option value="whatsapp">WhatsApp</option><option value="other">Other</option></select></div>
          <div><label className="field-label" htmlFor="a-status">Status</label>
            <select id="a-status" className="field" value={v.status} onChange={set('status')}>{STATUSES.appointments.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}</select></div>
          <div><label className="field-label" htmlFor="a-fee">Fee (₹)</label><input id="a-fee" type="number" min="0" inputMode="numeric" className="field" value={v.fee} onChange={set('fee')} /></div>
          <div><label className="field-label" htmlFor="a-paid">Paid now (₹)</label><input id="a-paid" type="number" min="0" inputMode="numeric" className="field" value={v.paid} onChange={set('paid')} /></div>
          <div className="sm:col-span-2"><label className="field-label" htmlFor="a-mode">Payment mode</label>
            <select id="a-mode" className="field" value={v.paymentMode} onChange={set('paymentMode')}>{PAY_MODES.map((m) => <option key={m.value} value={m.value}>{m.label}</option>)}</select></div>
          <div className="sm:col-span-2"><label className="field-label" htmlFor="a-notes">Notes (internal)</label><textarea id="a-notes" rows={2} maxLength={500} className="field resize-none" value={v.notes} onChange={set('notes')} /></div>
        </div>
        {error && <p role="alert" className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-800 ring-1 ring-red-200">{error}</p>}
        <div className="mt-6 flex justify-end gap-2">
          <button type="button" onClick={onClose} className="btn-light">Cancel</button>
          <button type="submit" disabled={busy} className="btn-primary">{busy ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : <Save className="h-4 w-4" aria-hidden="true" />} Save</button>
        </div>
      </form>
    </div>
  );
}
