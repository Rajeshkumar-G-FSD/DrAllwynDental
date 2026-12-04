import { useEffect, useState } from 'react';
import { IndianRupee, Loader2, Save, X } from 'lucide-react';
import { todayISO } from '../../utils/format.js';
import { PAY_MODES, money, num, updateRecord } from '../../admin/data.js';

/** Record the bill and payment for one appointment. */
export default function PaymentDialog({ row, onClose }) {
  const [v, setV] = useState({
    fee: num(row.fee) || '', paid: num(row.paid) || '', paymentMode: row.paymentMode || 'cash',
    paidOn: row.paidOn || todayISO(), paymentNote: row.paymentNote || '',
  });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const set = (k) => (e) => setV((s) => ({ ...s, [k]: e.target.value }));
  const bal = Math.max(0, num(v.fee) - num(v.paid));

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);

  const save = async (e) => {
    e.preventDefault();
    const fee = num(v.fee); const paid = num(v.paid);
    if (fee < 0 || paid < 0) return setError('Amounts cannot be negative.');
    if (paid > fee) return setError('Amount paid is more than the total fee.');
    setBusy(true); setError('');
    try {
      await updateRecord('appointments', row.id, { fee, paid, paymentMode: v.paymentMode, paidOn: paid > 0 ? v.paidOn : null, paymentNote: v.paymentNote.trim().slice(0, 300) });
      onClose();
    } catch {
      setError('Could not save the payment. Please try again.');
      setBusy(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-6">
      <button type="button" tabIndex={-1} aria-label="Close" className="absolute inset-0 bg-navy/60 backdrop-blur-sm" onClick={onClose} />
      <form onSubmit={save} role="dialog" aria-modal="true" aria-labelledby="pay-title" className="relative w-full max-w-md rounded-t-3xl bg-white p-6 shadow-card sm:rounded-3xl md:p-8" noValidate>
        <div className="mb-5 flex items-start justify-between gap-3">
          <div>
            <h2 id="pay-title" className="text-xl font-extrabold">Payment</h2>
            <p className="text-sm text-body">{row.name} · {row.issue}</p>
          </div>
          <button type="button" onClick={onClose} className="grid h-9 w-9 place-items-center rounded-full bg-ice" aria-label="Close"><X className="h-4 w-4" aria-hidden="true" /></button>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="p-fee" className="field-label">Total fee (₹)</label>
            <input id="p-fee" type="number" min="0" step="1" inputMode="numeric" className="field" value={v.fee} onChange={set('fee')} autoFocus />
          </div>
          <div>
            <label htmlFor="p-paid" className="field-label">Amount paid (₹)</label>
            <input id="p-paid" type="number" min="0" step="1" inputMode="numeric" className="field" value={v.paid} onChange={set('paid')} />
          </div>
          <div>
            <label htmlFor="p-mode" className="field-label">Payment mode</label>
            <select id="p-mode" className="field" value={v.paymentMode} onChange={set('paymentMode')}>{PAY_MODES.map((m) => <option key={m.value} value={m.value}>{m.label}</option>)}</select>
          </div>
          <div>
            <label htmlFor="p-date" className="field-label">Paid on</label>
            <input id="p-date" type="date" className="field" value={v.paidOn} onChange={set('paidOn')} />
          </div>
          <div className="col-span-2">
            <label htmlFor="p-note" className="field-label">Note <span className="font-normal text-body/70">(optional)</span></label>
            <input id="p-note" className="field" placeholder="e.g. UPI ref, next instalment date" value={v.paymentNote} onChange={set('paymentNote')} />
          </div>
        </div>
        <div className="mt-5 flex items-center justify-between rounded-2xl bg-ice px-4 py-3 text-sm">
          <span className="inline-flex items-center gap-2 text-body"><IndianRupee className="h-4 w-4" aria-hidden="true" /> Balance due</span>
          <span className={`text-lg font-extrabold ${bal > 0 ? 'text-red-700' : 'text-emerald-700'}`}>{money(bal)}</span>
        </div>
        {error && <p role="alert" className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-800 ring-1 ring-red-200">{error}</p>}
        <div className="mt-6 flex justify-end gap-2">
          <button type="button" onClick={onClose} className="btn-light">Cancel</button>
          <button type="submit" disabled={busy} className="btn-primary">{busy ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : <Save className="h-4 w-4" aria-hidden="true" />} Save payment</button>
        </div>
      </form>
    </div>
  );
}
