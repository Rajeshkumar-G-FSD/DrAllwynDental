import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import clinic from '../../config/clinic.js';
import { useLanguage } from '../../hooks/useLanguage.jsx';
import Reveal from './Reveal.jsx';

/** Navy rounded call-to-action banner (matches the reference design). */
export default function BookingCTA({ title, text }) {
  const { t } = useLanguage();
  return (
    <section className="container py-12 md:py-16">
      <Reveal className="relative overflow-hidden rounded-[2.5rem] bg-navy-gradient px-6 py-10 text-white shadow-soft md:px-14 md:py-12">
        <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full bg-electric/25 blur-3xl" aria-hidden="true" />
        <div className="absolute -bottom-28 left-10 h-64 w-64 rounded-full bg-cyan-brand/20 blur-3xl" aria-hidden="true" />
        <svg className="absolute inset-x-0 bottom-0 h-16 w-full opacity-40" viewBox="0 0 1200 80" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 60 C 300 10, 600 90, 1200 30" stroke="#00C6FF" strokeWidth="2" fill="none" />
        </svg>
        <div className="relative flex flex-col items-start gap-8 md:flex-row md:items-center">
          <div className="flex items-center gap-6">
            <span className="grid h-20 w-20 shrink-0 place-items-center rounded-3xl bg-white/95 shadow-glow">
              <img src={clinic.logo.emblem} alt="" width="56" height="62" className="h-14 w-auto" loading="lazy" />
            </span>
            <span className="hidden h-16 w-px bg-white/25 md:block" aria-hidden="true" />
          </div>
          <div className="flex-1">
            <h2 className="text-2xl font-extrabold !text-white md:text-3xl">{title || t('cta.title')}</h2>
            <p className="mt-2 max-w-xl text-white/80">{text || t('cta.text')}</p>
          </div>
          <Link to="/appointment" className="btn bg-white text-navy shadow-soft hover:-translate-y-0.5 hover:bg-ice">
            {t('nav.book')} <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
