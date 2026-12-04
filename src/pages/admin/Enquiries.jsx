import { useState } from 'react';
import { Download } from 'lucide-react';
import clinic from '../../config/clinic.js';
import { todayISO } from '../../utils/format.js';
import { STATUSES, downloadCSV, formatDateTime, statusMeta, tsToDate } from '../../admin/services.js';
import { ContactButtons, DeleteButton, EmptyBox, ErrorBox, StatusSelect } from './widgets.jsx';

export default function Enquiries({ data }) {
  const [status, setStatus] = useState('');
  const rows = data.rows.filter((r) => !status || (r.status || 'new') === status);
  return (
    <section aria-label="Enquiries">
      <div className="card flex flex-wrap items-center gap-3 p-4">
        <select aria-label="Filter by status" className="field !w-44 !py-2.5" value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="">All statuses</option>
          {STATUSES.enquiries.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
        </select>
        <button type="button" disabled={!rows.length} onClick={() => downloadCSV(`enquiries-${todayISO()}.csv`, rows.map((r) => ({ Received: formatDateTime(tsToDate(r.createdAt)), Name: r.name, Mobile: r.mobile, Email: r.email || '', Subject: r.subject, Message: r.message, Status: statusMeta('enquiries', r.status).label })))} className="btn-light ml-auto !py-2.5"><Download className="h-4 w-4" aria-hidden="true" /> CSV</button>
      </div>
      <div className="mt-5">
        {data.error ? <ErrorBox error={data.error} /> : data.loading ? <p className="p-10 text-center text-body">Loading…</p> : !rows.length ? <EmptyBox>No enquiries yet.</EmptyBox> : (
          <ul className="grid gap-4 xl:grid-cols-2">
            {rows.map((r) => (
              <li key={r.id} className="card flex flex-col p-5">
                <div className="flex items-start justify-between gap-3">
                  <div><p className="font-bold text-navy">{r.name}</p><p className="text-sm text-body">{r.mobile}{r.email ? ` · ${r.email}` : ''}</p></div>
                  <StatusSelect kind="enquiries" row={r} />
                </div>
                <p className="mt-3 font-semibold text-navy">{r.subject}</p>
                <p className="mt-1 flex-1 whitespace-pre-line text-sm">{r.message}</p>
                <div className="mt-4 flex items-center justify-between border-t border-silver-200/70 pt-3">
                  <span className="text-xs text-body">{formatDateTime(tsToDate(r.createdAt))}</span>
                  <div className="flex items-center gap-1"><ContactButtons row={r} message={`Hello ${r.name}, this is ${clinic.name} replying to your enquiry "${r.subject}".`} /><DeleteButton kind="enquiries" row={r} /></div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
