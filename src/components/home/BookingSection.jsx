import { CalendarCheck, Clock, MapPin, ShieldCheck } from 'lucide-react';
import clinic from '../../config/clinic.js';
import { useLanguage } from '../../hooks/useLanguage.jsx';
import SectionHeading from '../ui/SectionHeading.jsx';
import Reveal from '../ui/Reveal.jsx';
import AppointmentForm from '../forms/AppointmentForm.jsx';

export default function BookingSection() {
  const { t } = useLanguage();
  return (
    <section id="book" className="section relative overflow-hidden bg-navy-gradient scroll-mt-24" aria-label={t('booking.eyebrow')}>
      <div className="absolute -left-20 top-10 h-96 w-96 rounded-full bg-electric/25 blur-3xl" aria-hidden="true" />
      <div className="absolute -right-20 bottom-0 h-96 w-96 rounded-full bg-cyan-brand/15 blur-3xl" aria-hidden="true" />
      <div className="container relative grid gap-12 lg:grid-cols-[.85fr_1.15fr] lg:items-center">
        <div>
          <SectionHeading align="left" light eyebrow={t('booking.eyebrow')} title1={t('booking.title1')} title2={t('booking.title2')} sub={t('booking.sub')} />
          <ul className="mt-8 space-y-4 text-white/85">
            <li className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-xl bg-white/10 text-cyan-brand"><CalendarCheck className="h-5 w-5" aria-hidden="true" /></span>{t('form.note')}</li>
            <li className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-xl bg-white/10 text-cyan-brand"><MapPin className="h-5 w-5" aria-hidden="true" /></span>{clinic.name}, {t('topbar.location')}</li>
            <li className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-xl bg-white/10 text-cyan-brand"><ShieldCheck className="h-5 w-5" aria-hidden="true" /></span>{t('form.messageHint')}</li>
            {!clinic.businessHours.length && (
              <li className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-xl bg-white/10 text-cyan-brand"><Clock className="h-5 w-5" aria-hidden="true" /></span>{t('location.hoursPending')}</li>
            )}
          </ul>
        </div>
        <Reveal className="rounded-[2rem] bg-white p-6 shadow-2xl md:p-9">
          <h3 className="mb-6 text-2xl font-extrabold">{t('form.title')}</h3>
          <AppointmentForm compact />
        </Reveal>
      </div>
    </section>
  );
}
