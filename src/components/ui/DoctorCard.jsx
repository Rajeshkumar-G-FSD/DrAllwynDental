import { Link } from 'react-router-dom';
import { Award, CalendarCheck, Clock, GraduationCap, IdCard, Languages, Stethoscope } from 'lucide-react';
import clinic from '../../config/clinic.js';
import { useLanguage } from '../../hooks/useLanguage.jsx';
import DraftBadge from './DraftBadge.jsx';
import { RevealItem } from './Reveal.jsx';

function Placeholder() {
  return (
    <div className="relative grid aspect-[4/3] w-full place-items-center overflow-hidden bg-gradient-to-br from-ice via-white to-royal-100">
      <svg viewBox="0 0 200 220" className="absolute -bottom-2 h-[85%] text-royal/10" aria-hidden="true">
        <circle cx="100" cy="70" r="42" fill="currentColor" />
        <path d="M20 220c0-52 36-86 80-86s80 34 80 86Z" fill="currentColor" />
      </svg>
      <img src={clinic.logo.emblem} alt="" width="64" height="72" className="absolute right-4 top-4 h-12 w-auto opacity-90" loading="lazy" />
      <span className="absolute bottom-4 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold text-royal ring-1 ring-royal-100">Photo to be provided</span>
    </div>
  );
}

export default function DoctorCard({ doctor, detailed = false }) {
  const { t } = useLanguage();
  const rows = [
    { Icon: GraduationCap, label: 'Qualifications', value: doctor.qualifications },
    { Icon: Stethoscope, label: 'Specialisation', value: doctor.specialisation },
    { Icon: Award, label: 'Experience', value: doctor.experience },
    { Icon: IdCard, label: 'Registration', value: doctor.registration },
    { Icon: Languages, label: 'Languages', value: doctor.languages?.join(', ') },
    { Icon: Clock, label: 'Availability', value: doctor.availability },
  ].filter((r) => r.value);
  return (
    <RevealItem as="article" className="card group flex h-full flex-col overflow-hidden">
      <div className="relative overflow-hidden">
        {doctor.photo ? (
          <img src={doctor.photo} alt={`${doctor.name}, ${doctor.designation}`} width="480" height="528" loading="lazy" className="aspect-[4/4.4] w-full object-cover transition-transform duration-700 group-hover:scale-105" />
        ) : (
          <Placeholder />
        )}
        {doctor.status !== 'published' && <DraftBadge className="absolute left-4 top-4 z-10">{t('common.draft')}</DraftBadge>}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-bold">{doctor.name}</h3>
        <p className="mt-1 text-sm font-semibold text-electric-dark">{doctor.designation}</p>
        {detailed && doctor.bio && <p className="mt-4 text-sm leading-relaxed">{doctor.bio}</p>}
        <dl className={`mt-5 space-y-2.5 text-sm ${detailed ? '' : 'hidden sm:block'}`}>
          {(detailed ? rows : rows.slice(0, 2)).map(({ Icon, label, value }) => (
            <div key={label} className="flex gap-3">
              <dt className="flex shrink-0 items-center gap-2 font-semibold text-navy"><Icon className="h-4 w-4 text-royal" aria-hidden="true" /><span className="sr-only sm:not-sr-only">{label}:</span></dt>
              <dd className="text-body/90">{value}</dd>
            </div>
          ))}
        </dl>
        <Link to={`/appointment?doctor=${doctor.id}`} className="btn-primary mt-6 self-start !py-2.5">
          <CalendarCheck className="h-4 w-4" aria-hidden="true" /> {t('nav.book')}
        </Link>
      </div>
    </RevealItem>
  );
}
