import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BarChart3, CalendarCheck, CalendarClock, ExternalLink, IndianRupee, ListChecks, LogOut, MessageSquare, Users,
} from 'lucide-react';
import { todayISO } from '../../utils/format.js';
import { BrandMark } from '../../admin/ui.jsx';
import { useCollection, balance, num, money } from '../../admin/data.js';
import Overview from './Overview.jsx';
import Appointments from './Appointments.jsx';
import Payments from './Payments.jsx';
import Enquiries from './Enquiries.jsx';
import { Stat } from './widgets.jsx';

const SECTIONS = [
  { id: 'overview', label: 'Overview', Icon: BarChart3, title: 'Overview & charts', sub: 'Bookings, collections and trends.' },
  { id: 'appointments', label: 'Appointments', Icon: CalendarCheck, title: 'Appointments', sub: 'All bookings – updates live.' },
  { id: 'payments', label: 'Payments', Icon: IndianRupee, title: 'Payments', sub: 'Fees, money received and balances due.' },
  { id: 'enquiries', label: 'Enquiries', Icon: MessageSquare, title: 'Enquiries', sub: 'Messages from the contact form.' },
];

export default function AdminDashboard({ user, onLogout }) {
  const [tab, setTab] = useState('overview');
  const appts = useCollection('appointments');
  const enq = useCollection('enquiries');
  const today = todayISO();

  const counts = useMemo(() => ({
    fresh: appts.rows.filter((r) => (r.status || 'new') === 'new').length,
    today: appts.rows.filter((r) => r.date === today && r.status !== 'cancelled').length,
    upcoming: appts.rows.filter((r) => r.date > today && !['cancelled', 'completed'].includes(r.status)).length,
    due: appts.rows.filter((r) => r.status !== 'cancelled' && balance(r) > 0).length,
    collectedToday: appts.rows.filter((r) => r.paidOn === today).reduce((s, r) => s + num(r.paid), 0),
  }), [appts.rows, today]);
  const badges = { appointments: counts.fresh, payments: counts.due, enquiries: enq.rows.filter((r) => (r.status || 'new') === 'new').length };
  const section = SECTIONS.find((s) => s.id === tab);

  const navItems = (mobile = false) => SECTIONS.map(({ id, label, Icon }) => (
    <button key={id} type="button" onClick={() => setTab(id)} aria-current={tab === id ? 'page' : undefined}
      className={mobile
        ? `flex flex-1 flex-col items-center gap-1 py-2 text-[11px] font-bold ${tab === id ? 'text-royal' : 'text-body'}`
        : `flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-sm font-bold transition ${tab === id ? 'bg-white text-navy shadow-soft' : 'text-white/80 hover:bg-white/10 hover:text-white'}`}>
      <span className="relative">
        <Icon className="h-5 w-5" aria-hidden="true" />
        {mobile && badges[id] > 0 && <span className="absolute -right-2.5 -top-1.5 min-w-[18px] rounded-full bg-amber-500 px-1 text-[10px] leading-[18px] text-white">{badges[id]}</span>}
      </span>
      {label}
      {!mobile && badges[id] > 0 && <span className={`ml-auto rounded-full px-2 py-0.5 text-[11px] ${tab === id ? 'bg-amber-100 text-amber-800' : 'bg-white/15 text-white'}`}>{badges[id]}</span>}
    </button>
  ));

  return (
    <div className="min-h-screen bg-gradient-to-br from-ice via-white to-royal-100/40 lg:flex">
      {/* Sidebar (desktop) */}
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col bg-navy-gradient p-5 lg:flex">
        <div className="rounded-3xl bg-white/95 p-4 shadow-card"><BrandMark size="sm" /></div>
        <nav className="mt-8 space-y-1.5" aria-label="Admin">{navItems()}</nav>
        <div className="mt-auto space-y-3 border-t border-white/10 pt-5 text-sm text-white/80">
          <Link to="/" target="_blank" className="flex items-center gap-2 hover:text-white"><ExternalLink className="h-4 w-4" aria-hidden="true" /> View website</Link>
          <p className="truncate text-xs text-white/60" title={user.email}>{user.email}</p>
          <button type="button" onClick={onLogout} className="flex w-full items-center justify-center gap-2 rounded-full bg-white/10 px-4 py-2.5 font-semibold text-white hover:bg-white/20"><LogOut className="h-4 w-4" aria-hidden="true" /> Sign out</button>
        </div>
      </aside>

      <div className="min-w-0 flex-1 pb-24 lg:pb-0">
        {/* Top bar (mobile) */}
        <header className="sticky top-0 z-40 flex items-center justify-between border-b border-silver-200/70 bg-white/90 px-4 py-3 backdrop-blur-xl lg:hidden">
          <BrandMark size="sm" />
          <button type="button" onClick={onLogout} className="btn-light !px-3 !py-2" aria-label="Sign out"><LogOut className="h-4 w-4" aria-hidden="true" /></button>
        </header>

        <main className="mx-auto max-w-7xl px-4 py-7 md:px-8">
          <h1 className="text-2xl font-extrabold md:text-3xl">{section.title}</h1>
          <p className="mt-1 text-sm text-body">{section.sub}</p>

          {tab !== 'payments' && (
            <div className="mt-6 grid grid-cols-2 gap-4 xl:grid-cols-4">
              <Stat Icon={ListChecks} label="New – to confirm" value={counts.fresh} tone="bg-amber-100 text-amber-700" />
              <Stat Icon={Users} label="Today's patients" value={counts.today} tone="bg-sky-100 text-sky-700" />
              <Stat Icon={CalendarClock} label="Upcoming" value={counts.upcoming} tone="bg-ice text-royal" />
              <Stat Icon={IndianRupee} label="Collected today" value={money(counts.collectedToday)} tone="bg-emerald-100 text-emerald-700" />
            </div>
          )}

          <div className="mt-6">
            {tab === 'overview' && <Overview appts={appts} />}
            {tab === 'appointments' && <Appointments data={appts} user={user} />}
            {tab === 'payments' && <Payments data={appts} />}
            {tab === 'enquiries' && <Enquiries data={enq} />}
          </div>
        </main>
      </div>

      {/* Bottom nav (mobile) */}
      <nav className="pb-safe fixed inset-x-0 bottom-0 z-40 flex border-t border-silver-200 bg-white/95 backdrop-blur-xl lg:hidden" aria-label="Admin">{navItems(true)}</nav>
    </div>
  );
}
