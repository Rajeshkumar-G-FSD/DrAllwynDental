import { useMemo, useState } from 'react';
import { CalendarCheck, CheckCircle2, IndianRupee, Wallet } from 'lucide-react';
import clinic from '../../config/clinic.js';
import { todayISO } from '../../utils/format.js';
import { BarList, ChartCard, ColumnChart } from '../../admin/charts.jsx';
import { STATUSES, statusMeta } from '../../admin/services.js';
import {
  addDays, balance, createdISO, money, moneyShort, monthKey, monthLabel, num, payModeLabel,
} from '../../admin/data.js';
import { Stat } from './widgets.jsx';

const RANGES = [
  { id: '7', label: 'Last 7 days', days: 7 },
  { id: '30', label: 'Last 30 days', days: 30 },
  { id: '90', label: 'Last 90 days', days: 90 },
  { id: '365', label: 'Last 12 months', days: 365 },
  { id: 'all', label: 'All time', days: null },
];

const shortBranch = (name = '') => name.split(' (')[0];

export default function Overview({ appts }) {
  const [range, setRange] = useState('30');
  const [branch, setBranch] = useState('');
  const today = todayISO();

  const view = useMemo(() => {
    const all = appts.rows.filter((r) => !branch || r.branchId === branch);
    const dates = all.map((r) => createdISO(r)).filter(Boolean).sort();
    const days = RANGES.find((x) => x.id === range).days;
    const start = days ? addDays(today, -(days - 1)) : (dates[0] || today);
    const inRange = (iso) => iso && iso >= start && iso <= today;
    const received = all.filter((r) => inRange(createdISO(r)));
    const paidRows = all.filter((r) => num(r.paid) > 0 && inRange(r.paidOn || r.date));

    // Buckets: daily up to 90 days, monthly beyond.
    const spanDays = Math.round((new Date(`${today}T00:00:00`) - new Date(`${start}T00:00:00`)) / 864e5) + 1;
    const monthly = spanDays > 92;
    const keys = [];
    if (monthly) {
      for (let k = monthKey(start); k <= monthKey(today);) {
        keys.push(k);
        const d = new Date(`${k}-01T00:00:00`); d.setMonth(d.getMonth() + 1);
        k = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
      }
    } else {
      for (let i = 0; i < spanDays; i += 1) keys.push(addDays(start, i));
    }
    const bucketOf = (iso) => (monthly ? monthKey(iso) : iso);
    const dayLabel = (iso) => new Date(`${iso}T00:00:00`).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
    const series = (rows, dateOf, valueOf) => {
      const m = new Map(keys.map((k) => [k, 0]));
      rows.forEach((r) => { const k = bucketOf(dateOf(r)); if (m.has(k)) m.set(k, m.get(k) + valueOf(r)); });
      return keys.map((k) => ({
        key: k, value: m.get(k),
        label: monthly ? monthLabel(k) : dayLabel(k),
        tipLabel: monthly ? monthLabel(k, true) : new Date(`${k}T00:00:00`).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'long' }),
      }));
    };
    const countBy = (rows, keyOf, labelOf = (k) => k, valueOf = () => 1) => {
      const m = new Map();
      rows.forEach((r) => { const k = keyOf(r) || 'Unknown'; m.set(k, (m.get(k) || 0) + valueOf(r)); });
      return [...m].map(([k, value]) => ({ key: k, label: labelOf(k), value }));
    };

    return {
      monthly,
      received,
      collected: paidRows.reduce((s, r) => s + num(r.paid), 0),
      completed: all.filter((r) => r.status === 'completed' && inRange(r.date)).length,
      outstanding: all.filter((r) => r.status !== 'cancelled').reduce((s, r) => s + balance(r), 0),
      bookingsSeries: series(received, createdISO, () => 1),
      revenueSeries: series(paidRows, (r) => r.paidOn || r.date, (r) => num(r.paid)),
      byBranch: countBy(received, (r) => shortBranch(r.branch)),
      byIssue: countBy(received, (r) => r.issue),
      byStatus: countBy(received, (r) => r.status || 'new', (k) => statusMeta('appointments', k).label),
      bySource: countBy(received, (r) => (r.source === 'admin' ? (r.channel || 'phone') : 'website'), (k) => ({ website: 'Website (WhatsApp form)', phone: 'Phone call', 'walk-in': 'Walk-in', whatsapp: 'WhatsApp', other: 'Other' }[k] || k)),
      byMode: countBy(paidRows, (r) => r.paymentMode || 'other', payModeLabel, (r) => num(r.paid)),
      revenueByBranch: countBy(paidRows, (r) => shortBranch(r.branch), undefined, (r) => num(r.paid)),
    };
  }, [appts.rows, range, branch, today]);

  const rangeLabel = RANGES.find((x) => x.id === range).label.toLowerCase();
  const bucket = view.monthly ? 'month' : 'day';

  return (
    <div className="space-y-6">
      <div className="card flex flex-wrap items-center gap-3 p-4">
        <div className="flex flex-wrap gap-1.5 rounded-full bg-ice p-1" role="radiogroup" aria-label="Date range">
          {RANGES.map((r) => (
            <button key={r.id} type="button" role="radio" aria-checked={range === r.id} onClick={() => setRange(r.id)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${range === r.id ? 'bg-navy text-white shadow-soft' : 'text-navy hover:bg-white'}`}>{r.label}</button>
          ))}
        </div>
        <select aria-label="Branch" className="field !w-auto !py-2 text-sm" value={branch} onChange={(e) => setBranch(e.target.value)}>
          <option value="">All branches</option>
          {clinic.branches.map((b) => <option key={b.id} value={b.id}>{shortBranch(b.name)}</option>)}
        </select>
      </div>

      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        <Stat Icon={CalendarCheck} label={`Bookings · ${rangeLabel}`} value={view.received.length} tone="bg-ice text-royal" />
        <Stat Icon={CheckCircle2} label="Completed visits" value={view.completed} tone="bg-emerald-100 text-emerald-700" />
        <Stat Icon={IndianRupee} label={`Collected · ${rangeLabel}`} value={money(view.collected)} tone="bg-sky-100 text-sky-700" />
        <Stat Icon={Wallet} label="Outstanding (all time)" value={money(view.outstanding)} tone="bg-amber-100 text-amber-700" />
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <ChartCard title="Bookings received" sub={`Number of bookings per ${bucket}`}>
          <ColumnChart data={view.bookingsSeries} caption="Bookings received" format={(v) => `${v} booking${v === 1 ? '' : 's'}`} axisFormat={(v) => String(Math.round(v))} />
        </ChartCard>
        <ChartCard title="Money collected" sub={`Payments received per ${bucket} (₹)`}>
          <ColumnChart data={view.revenueSeries} caption="Money collected" format={money} axisFormat={moneyShort} />
        </ChartCard>
        <ChartCard title="Bookings by branch">
          <BarList items={view.byBranch} caption="Bookings by branch" />
        </ChartCard>
        <ChartCard title="Collected by branch" sub="₹">
          <BarList items={view.revenueByBranch} caption="Collected by branch" format={money} />
        </ChartCard>
        <ChartCard title="Top dental problems">
          <BarList items={view.byIssue} caption="Top dental problems" />
        </ChartCard>
        <ChartCard title="Booking status">
          <BarList items={view.byStatus} caption="Booking status" max={STATUSES.appointments.length} />
        </ChartCard>
        <ChartCard title="How patients booked">
          <BarList items={view.bySource} caption="Booking source" />
        </ChartCard>
        <ChartCard title="Payment modes" sub="Amount collected by mode (₹)">
          <BarList items={view.byMode} caption="Payment modes" format={money} />
        </ChartCard>
      </div>
    </div>
  );
}
