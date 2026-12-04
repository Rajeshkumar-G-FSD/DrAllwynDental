import { AlertTriangle, Inbox, Mail, Phone, StickyNote, Trash2 } from 'lucide-react';
import { WhatsAppIcon } from '../../components/ui/BrandIcons.jsx';
import { STATUSES, statusMeta, waNumber } from '../../admin/services.js';
import { PAY_STATUS, deleteRecord, money, num, payStatus, updateRecord } from '../../admin/data.js';

export function Stat({ Icon, label, value, tone }) {
  return (
    <div className="card flex items-center gap-3 p-4 sm:gap-4 sm:p-5">
      <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-2xl sm:h-12 sm:w-12 ${tone}`}><Icon className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" /></span>
      <div className="min-w-0"><p className="whitespace-nowrap text-lg font-extrabold leading-tight text-navy sm:text-xl md:text-2xl">{value}</p><p className="mt-0.5 text-[10.5px] font-semibold uppercase tracking-wider text-body sm:text-[11px]">{label}</p></div>
    </div>
  );
}

export function StatusSelect({ kind, row }) {
  const meta = statusMeta(kind, row.status);
  return (
    <select aria-label={`Status for ${row.name}`} value={meta.value}
      onChange={(e) => updateRecord(kind, row.id, { status: e.target.value }).catch(() => alert('Could not update status.'))}
      className={`cursor-pointer rounded-full border-0 py-1.5 pl-3 pr-8 text-xs font-bold ring-1 focus:ring-2 focus:ring-electric ${meta.cls}`}>
      {STATUSES[kind].map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
    </select>
  );
}

export function PayChip({ row, onClick, compact = false }) {
  const st = payStatus(row);
  const meta = PAY_STATUS[st];
  return (
    <button type="button" onClick={onClick} className="group text-left" aria-label={`Payment for ${row.name}: ${meta.label}`}>
      <span className={`inline-flex rounded-full px-2.5 py-1 text-[11px] font-bold ring-1 ${meta.cls}`}>{st === 'none' ? '+ Add bill' : meta.label}</span>
      {!compact && st !== 'none' && <span className="mt-1 block text-xs text-body group-hover:text-navy">{money(row.paid)} / {money(row.fee)}</span>}
      {!compact && (st === 'partial' || st === 'unpaid') ? <span className="block text-[11px] font-semibold text-red-700">Due {money(num(row.fee) - num(row.paid))}</span> : null}
    </button>
  );
}

export function ContactButtons({ row, message }) {
  return (
    <div className="flex gap-1.5">
      <a href={`tel:${row.mobile?.replace(/[^\d+]/g, '')}`} className="grid h-8 w-8 place-items-center rounded-full bg-ice text-royal hover:bg-royal-100" aria-label={`Call ${row.name}`} title="Call"><Phone className="h-4 w-4" aria-hidden="true" /></a>
      <a href={`https://wa.me/${waNumber(row.mobile)}?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener noreferrer" className="grid h-8 w-8 place-items-center rounded-full bg-[#1FA855]/10 text-[#178A45] hover:bg-[#1FA855]/20" aria-label={`WhatsApp ${row.name}`} title="WhatsApp"><WhatsAppIcon className="h-4 w-4" /></a>
      {row.email && <a href={`mailto:${row.email}`} className="grid h-8 w-8 place-items-center rounded-full bg-ice text-royal hover:bg-royal-100" aria-label={`Email ${row.name}`} title="Email"><Mail className="h-4 w-4" aria-hidden="true" /></a>}
    </div>
  );
}

export function DeleteButton({ kind, row }) {
  return (
    <button type="button"
      onClick={() => window.confirm(`Delete the record for ${row.name}? This cannot be undone.`) && deleteRecord(kind, row.id).catch(() => alert('Could not delete.'))}
      className="grid h-8 w-8 place-items-center rounded-full text-silver-400 hover:bg-red-50 hover:text-red-600" aria-label={`Delete ${row.name}`} title="Delete">
      <Trash2 className="h-4 w-4" aria-hidden="true" />
    </button>
  );
}

export function NotesButton({ kind, row }) {
  const edit = () => {
    const notes = window.prompt(`Internal notes for ${row.name}:`, row.notes || '');
    if (notes !== null) updateRecord(kind, row.id, { notes: notes.slice(0, 500) }).catch(() => alert('Could not save notes.'));
  };
  return (
    <button type="button" onClick={edit} className={`grid h-8 w-8 place-items-center rounded-full hover:bg-ice ${row.notes ? 'text-royal' : 'text-silver-400'}`} aria-label={`Notes for ${row.name}`} title={row.notes || 'Add notes'}>
      <StickyNote className="h-4 w-4" aria-hidden="true" />
    </button>
  );
}

export function ErrorBox({ error }) {
  const text = error === 'permission-denied'
    ? 'Permission denied. Publish the latest firestore.rules and make sure your account is in the admins collection.'
    : error === 'not-found' || /does not exist/i.test(error)
      ? 'The Firestore database has not been created yet (Firebase console → Firestore Database → Create database).'
      : `Could not load data (${error}).`;
  return <p role="alert" className="flex gap-3 rounded-2xl bg-red-50 p-5 text-sm text-red-800 ring-1 ring-red-200"><AlertTriangle className="h-5 w-5 shrink-0" aria-hidden="true" />{text}</p>;
}

export function EmptyBox({ children }) {
  return <div className="card p-12 text-center text-body"><Inbox className="mx-auto mb-3 h-10 w-10 text-silver-400" aria-hidden="true" />{children}</div>;
}
