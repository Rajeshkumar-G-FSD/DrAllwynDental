import { useMemo, useState } from 'react';
import { Download, Plus, Search } from 'lucide-react';
import clinic from '../../config/clinic.js';
import { todayISO } from '../../utils/format.js';
import { STATUSES, downloadCSV, formatDateTime, formatDay, statusMeta, tsToDate } from '../../admin/services.js';
import { PAY_STATUS, balance, num, payModeLabel, payStatus } from '../../admin/data.js';
import AddAppointment from './AddAppointment.jsx';
import PaymentDialog from './PaymentDialog.jsx';
import { ContactButtons, DeleteButton, EmptyBox, ErrorBox, NotesButton, PayChip, StatusSelect } from './widgets.jsx';

export const confirmMsg = (r) => `Hello ${r.name}, this is ${clinic.name}${r.branch ? ` (${r.branch} branch)` : ''}. Your appointment on ${formatDay(r.date)}${r.time ? ` (${r.time})` : ''} is confirmed. Please reply if you need to reschedule.`;
const short = (b = '') => b.split(' (')[0];

export default function Appointments({ data, user }) {
  const [q, setQ] = useState('');
  const [branch, setBranch] = useState('');
  const [status, setStatus] = useState('');
  const [pay, setPay] = useState('');
  const [when, setWhen] = useState('all');
  const [adding, setAdding] = useState(false);
  const [paying, setPaying] = useState(null);
  const today = todayISO();

  const rows = useMemo(() => {
    const s = q.trim().toLowerCase();
    return data.rows.filter((r) => (!branch || r.branchId === branch)
      && (!status || (r.status || 'new') === status)
      && (!pay || payStatus(r) === pay)
      && (when === 'all' || (when === 'today' && r.date === today) || (when === 'upcoming' && r.date >= today) || (when === 'past' && r.date < today))
      && (!s || [r.name, r.mobile, r.issue, r.notes].some((x) => x?.toLowerCase().includes(s))));
  }, [data.rows, q, branch, status, pay, when, today]);

  const exportCsv = () => downloadCSV(`appointments-${today}.csv`, rows.map((r) => ({
    Received: formatDateTime(tsToDate(r.createdAt)), Name: r.name, Mobile: r.mobile, Branch: r.branch, 'Dental problem': r.issue,
    'Appointment date': r.date, Time: r.time || '', Status: statusMeta('appointments', r.status).label,
    'Fee (Rs)': num(r.fee), 'Paid (Rs)': num(r.paid), 'Balance (Rs)': balance(r), 'Payment status': PAY_STATUS[payStatus(r)].label,
    'Payment mode': r.paid ? payModeLabel(r.paymentMode) : '', 'Paid on': r.paidOn || '', Source: r.source === 'admin' ? r.channel : 'website', Notes: r.notes || '',
  })));

  const actions = (r) => <div className="flex items-center gap-1"><ContactButtons row={r} message={confirmMsg(r)} /><NotesButton kind="appointments" row={r} /><DeleteButton kind="appointments" row={r} /></div>;

  return (
    <section aria-label="Appointments">
      <div className="card space-y-3 p-4">
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-silver-400" aria-hidden="true" />
            <input type="search" placeholder="Search name, mobile, problem…" aria-label="Search appointments" className="field !py-2.5 !pl-11" value={q} onChange={(e) => setQ(e.target.value)} />
          </div>
          <div className="flex gap-2">
            <button type="button" onClick={exportCsv} disabled={!rows.length} className="btn-light flex-1 !py-2.5"><Download className="h-4 w-4" aria-hidden="true" /> CSV</button>
            <button type="button" onClick={() => setAdding(true)} className="btn-primary flex-1 whitespace-nowrap !py-2.5"><Plus className="h-4 w-4" aria-hidden="true" /> Add booking</button>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
          <select aria-label="Filter by branch" className="field !py-2.5 text-sm" value={branch} onChange={(e) => setBranch(e.target.value)}>
            <option value="">All branches</option>
            {clinic.branches.map((b) => <option key={b.id} value={b.id}>{short(b.name)}</option>)}
          </select>
          <select aria-label="Filter by status" className="field !py-2.5 text-sm" value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="">All statuses</option>
            {STATUSES.appointments.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
          </select>
          <select aria-label="Filter by date" className="field !py-2.5 text-sm" value={when} onChange={(e) => setWhen(e.target.value)}>
            <option value="all">All dates</option><option value="today">Today</option><option value="upcoming">Upcoming</option><option value="past">Past</option>
          </select>
          <select aria-label="Filter by payment" className="field !py-2.5 text-sm" value={pay} onChange={(e) => setPay(e.target.value)}>
            <option value="">All payments</option>
            {Object.entries(PAY_STATUS).map(([k, m]) => <option key={k} value={k}>{m.label}</option>)}
          </select>
        </div>
      </div>

      <div className="mt-5">
        {data.error ? <ErrorBox error={data.error} /> : data.loading ? <p className="p-10 text-center text-body">Loading…</p> : !rows.length ? (
          <EmptyBox>No appointments{data.rows.length ? ' match these filters' : ' yet'}.</EmptyBox>
        ) : (
          <>
            <div className="card hidden overflow-x-auto xl:block">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-silver-200 bg-ice/60 text-xs uppercase tracking-wider text-body">
                  <tr><th className="px-5 py-3">Patient</th><th className="px-3 py-3">Branch</th><th className="px-3 py-3">Dental problem</th><th className="px-3 py-3">Appointment</th><th className="px-3 py-3">Status</th><th className="px-3 py-3">Payment</th><th className="px-3 py-3">Received</th><th className="px-3 py-3"><span className="sr-only">Actions</span></th></tr>
                </thead>
                <tbody className="divide-y divide-silver-200/70">
                  {rows.map((r) => (
                    <tr key={r.id} className={`align-top hover:bg-ice/40 ${r.date === today ? 'bg-sky-50/60' : ''}`}>
                      <td className="px-5 py-4"><p className="font-bold text-navy">{r.name}</p><p className="text-body">{r.mobile}</p>{r.notes && <p className="mt-1 max-w-[200px] truncate text-xs italic text-body" title={r.notes}>📝 {r.notes}</p>}</td>
                      <td className="px-3 py-4 text-navy">{short(r.branch)}</td>
                      <td className="max-w-[180px] px-3 py-4">{r.issue}</td>
                      <td className="whitespace-nowrap px-3 py-4"><p className="font-semibold text-navy">{formatDay(r.date)}</p>{r.time && <p className="text-body">{r.time}</p>}{r.date === today && <span className="text-xs font-bold text-electric-dark">TODAY</span>}</td>
                      <td className="px-3 py-4"><StatusSelect kind="appointments" row={r} /></td>
                      <td className="px-3 py-4"><PayChip row={r} onClick={() => setPaying(r)} /></td>
                      <td className="whitespace-nowrap px-3 py-4 text-xs text-body">{formatDateTime(tsToDate(r.createdAt))}<br /><span className="capitalize">{r.source === 'admin' ? `Added · ${r.channel}` : 'Website'}</span></td>
                      <td className="px-3 py-4">{actions(r)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <ul className="grid gap-3 md:grid-cols-2 xl:hidden">
              {rows.map((r) => (
                <li key={r.id} className={`card p-5 ${r.date === today ? 'ring-2 ring-sky-200' : ''}`}>
                  <div className="flex items-start justify-between gap-3">
                    <div><p className="font-bold text-navy">{r.name}</p><p className="text-sm text-body">{r.mobile}</p></div>
                    <StatusSelect kind="appointments" row={r} />
                  </div>
                  <dl className="mt-3 grid grid-cols-2 gap-2 text-sm">
                    <div><dt className="text-xs text-body">Date</dt><dd className="font-semibold text-navy">{formatDay(r.date)}{r.time ? ` · ${r.time}` : ''}</dd></div>
                    <div><dt className="text-xs text-body">Branch</dt><dd className="font-semibold text-navy">{short(r.branch)}</dd></div>
                    <div><dt className="text-xs text-body">Dental problem</dt><dd className="text-navy">{r.issue}</dd></div>
                    <div><dt className="text-xs text-body">Payment</dt><dd><PayChip row={r} onClick={() => setPaying(r)} /></dd></div>
                    {r.notes && <div className="col-span-2"><dt className="text-xs text-body">Notes</dt><dd className="italic">{r.notes}</dd></div>}
                  </dl>
                  <div className="mt-4 flex items-center justify-between border-t border-silver-200/70 pt-3">
                    <span className="text-xs text-body">{formatDateTime(tsToDate(r.createdAt))}</span>
                    {actions(r)}
                  </div>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
      <p className="mt-3 text-xs text-body">{rows.length} of {data.rows.length} appointments</p>
      {adding && <AddAppointment user={user} onClose={() => setAdding(false)} />}
      {paying && <PaymentDialog row={paying} onClose={() => setPaying(null)} />}
    </section>
  );
}
