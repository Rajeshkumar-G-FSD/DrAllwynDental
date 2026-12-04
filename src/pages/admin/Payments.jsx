import { useMemo, useState } from 'react';
import { Download, IndianRupee, Receipt, Wallet } from 'lucide-react';
import clinic from '../../config/clinic.js';
import { todayISO } from '../../utils/format.js';
import { downloadCSV, formatDay } from '../../admin/services.js';
import { PAY_MODES, PAY_STATUS, balance, money, monthKey, monthLabel, num, payModeLabel, payStatus } from '../../admin/data.js';
import PaymentDialog from './PaymentDialog.jsx';
import { EmptyBox, ErrorBox, PayChip, Stat } from './widgets.jsx';

const short = (b = '') => b.split(' (')[0];

/** Billing view: every appointment with a fee or payment. */
export default function Payments({ data }) {
  const [branch, setBranch] = useState('');
  const [status, setStatus] = useState('');
  const [mode, setMode] = useState('');
  const [month, setMonth] = useState('');
  const [paying, setPaying] = useState(null);

  const billed = useMemo(() => data.rows.filter((r) => num(r.fee) > 0 || num(r.paid) > 0), [data.rows]);
  const months = useMemo(() => [...new Set(billed.map((r) => monthKey(r.paidOn || r.date)).filter(Boolean))].sort().reverse(), [billed]);
  const rows = billed.filter((r) => (!branch || r.branchId === branch)
    && (!status || payStatus(r) === status)
    && (!mode || r.paymentMode === mode)
    && (!month || monthKey(r.paidOn || r.date) === month))
    .sort((a, b) => (b.paidOn || b.date || '').localeCompare(a.paidOn || a.date || ''));

  const totals = rows.reduce((t, r) => ({ fee: t.fee + num(r.fee), paid: t.paid + num(r.paid), due: t.due + balance(r) }), { fee: 0, paid: 0, due: 0 });

  const exportCsv = () => downloadCSV(`payments-${todayISO()}.csv`, rows.map((r) => ({
    'Paid on': r.paidOn || '', Patient: r.name, Mobile: r.mobile, Branch: r.branch, Treatment: r.issue, 'Appointment date': r.date,
    'Fee (Rs)': num(r.fee), 'Paid (Rs)': num(r.paid), 'Balance (Rs)': balance(r), Status: PAY_STATUS[payStatus(r)].label, Mode: payModeLabel(r.paymentMode), Note: r.paymentNote || '',
  })));

  return (
    <section aria-label="Payments" className="space-y-5">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Stat Icon={Receipt} label="Total billed" value={money(totals.fee)} tone="bg-ice text-royal" />
        <Stat Icon={IndianRupee} label="Collected" value={money(totals.paid)} tone="bg-emerald-100 text-emerald-700" />
        <Stat Icon={Wallet} label="Balance due" value={money(totals.due)} tone="bg-amber-100 text-amber-700" />
      </div>

      <div className="card grid grid-cols-2 gap-2 p-4 md:grid-cols-5">
        <select aria-label="Month" className="field !py-2.5 text-sm" value={month} onChange={(e) => setMonth(e.target.value)}>
          <option value="">All months</option>
          {months.map((m) => <option key={m} value={m}>{monthLabel(m, true)}</option>)}
        </select>
        <select aria-label="Branch" className="field !py-2.5 text-sm" value={branch} onChange={(e) => setBranch(e.target.value)}>
          <option value="">All branches</option>
          {clinic.branches.map((b) => <option key={b.id} value={b.id}>{short(b.name)}</option>)}
        </select>
        <select aria-label="Payment status" className="field !py-2.5 text-sm" value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="">All statuses</option>
          {['paid', 'partial', 'unpaid'].map((k) => <option key={k} value={k}>{PAY_STATUS[k].label}</option>)}
        </select>
        <select aria-label="Payment mode" className="field !py-2.5 text-sm" value={mode} onChange={(e) => setMode(e.target.value)}>
          <option value="">All modes</option>
          {PAY_MODES.map((m) => <option key={m.value} value={m.value}>{m.label}</option>)}
        </select>
        <button type="button" onClick={exportCsv} disabled={!rows.length} className="btn-light col-span-2 !py-2.5 md:col-span-1"><Download className="h-4 w-4" aria-hidden="true" /> CSV</button>
      </div>

      {data.error ? <ErrorBox error={data.error} /> : data.loading ? <p className="p-10 text-center text-body">Loading…</p> : !rows.length ? (
        <EmptyBox>{billed.length ? 'No payments match these filters.' : 'No payments recorded yet. Open Appointments and click "+ Add bill" on a booking.'}</EmptyBox>
      ) : (
        <div className="card overflow-x-auto">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="border-b border-silver-200 bg-ice/60 text-xs uppercase tracking-wider text-body">
              <tr><th className="px-5 py-3">Paid on</th><th className="px-3 py-3">Patient</th><th className="px-3 py-3">Treatment</th><th className="px-3 py-3">Branch</th><th className="px-3 py-3 text-right">Fee</th><th className="px-3 py-3 text-right">Paid</th><th className="px-3 py-3 text-right">Balance</th><th className="px-3 py-3">Mode</th><th className="px-3 py-3">Status</th></tr>
            </thead>
            <tbody className="divide-y divide-silver-200/70">
              {rows.map((r) => (
                <tr key={r.id} className="hover:bg-ice/40">
                  <td className="whitespace-nowrap px-5 py-3.5 text-navy">{r.paidOn ? formatDay(r.paidOn) : <span className="text-body">—</span>}</td>
                  <td className="whitespace-nowrap px-3 py-3.5"><p className="font-semibold text-navy">{r.name}</p><p className="text-xs text-body">{r.mobile}</p></td>
                  <td className="max-w-[180px] px-3 py-3.5">{r.issue}{r.paymentNote && <p className="truncate text-xs italic text-body" title={r.paymentNote}>{r.paymentNote}</p>}</td>
                  <td className="px-3 py-3.5">{short(r.branch)}</td>
                  <td className="px-3 py-3.5 text-right tabular-nums">{money(r.fee)}</td>
                  <td className="px-3 py-3.5 text-right font-semibold tabular-nums text-emerald-700">{money(r.paid)}</td>
                  <td className={`px-3 py-3.5 text-right tabular-nums ${balance(r) ? 'font-semibold text-red-700' : 'text-body'}`}>{money(balance(r))}</td>
                  <td className="whitespace-nowrap px-3 py-3.5">{num(r.paid) ? payModeLabel(r.paymentMode) : '—'}</td>
                  <td className="px-3 py-3.5"><PayChip compact row={r} onClick={() => setPaying(r)} /></td>
                </tr>
              ))}
            </tbody>
            <tfoot className="border-t-2 border-silver-200 bg-ice/40 font-bold text-navy">
              <tr><td className="px-5 py-3" colSpan={4}>Total ({rows.length})</td><td className="px-3 py-3 text-right tabular-nums">{money(totals.fee)}</td><td className="px-3 py-3 text-right tabular-nums">{money(totals.paid)}</td><td className="px-3 py-3 text-right tabular-nums">{money(totals.due)}</td><td colSpan={2} /></tr>
            </tfoot>
          </table>
        </div>
      )}
      {paying && <PaymentDialog row={paying} onClose={() => setPaying(null)} />}
    </section>
  );
}
