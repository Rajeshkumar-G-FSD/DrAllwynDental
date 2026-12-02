import { Link } from 'react-router-dom';
import { ArrowRight, Armchair, ShieldCheck, Users } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage.jsx';
import Picture from '../ui/Picture.jsx';
import Reveal, { RevealGroup, RevealItem } from '../ui/Reveal.jsx';

const ICONS = [Users, ShieldCheck, Armchair];

export default function Welcome() {
  const { t } = useLanguage();
  return (
    <section className="section relative overflow-hidden" aria-labelledby="welcome-title">
      <div className="absolute -left-24 top-1/3 h-80 w-80 rounded-full bg-royal-100/50 blur-3xl" aria-hidden="true" />
      <div className="container grid items-center gap-12 lg:grid-cols-[1fr_1.05fr_.8fr]">
        <Reveal className="relative">
          <div className="absolute -left-6 -top-6 h-40 w-40 rounded-[2rem] bg-brand-gradient opacity-90" aria-hidden="true" />
          <Picture name="dentist-mirror" sizes="(min-width: 1024px) 34vw, 100vw" className="relative block overflow-hidden rounded-[2.25rem] shadow-card" imgClassName="aspect-[4/4.2] w-full object-cover" />
          <div className="absolute -bottom-6 left-6 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-card ring-1 ring-silver-200">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-royal text-white"><ShieldCheck className="h-5 w-5" aria-hidden="true" /></span>
            <span className="text-sm font-bold text-navy">{t('welcome.badge')}</span>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="pill">{t('welcome.eyebrow')}</p>
          <h2 id="welcome-title" className="mt-5 text-3xl font-extrabold leading-tight md:text-[2.6rem]">
            {t('welcome.title1')} <span className="accent-text italic">{t('welcome.title2')}</span>
          </h2>
          <p className="mt-5 leading-relaxed">{t('welcome.text')}</p>
          <p className="mt-4 leading-relaxed">{t('welcome.text2')}</p>
          <Link to="/about" className="btn-primary mt-7">
            {t('welcome.cta')} <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Reveal>
        <RevealGroup as="ul" className="space-y-4 border-silver-200 lg:border-l lg:pl-8">
          {t('welcome.points').map((p, i) => {
            const Icon = ICONS[i];
            return (
              <RevealItem as="li" key={p.title} className="flex items-center gap-4 rounded-2xl p-2">
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-ice text-royal ring-1 ring-royal-100">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <span>
                  <span className="block font-heading font-bold text-navy">{p.title}</span>
                  <span className="text-sm text-body/90">{p.text}</span>
                </span>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </div>
    </section>
  );
}
