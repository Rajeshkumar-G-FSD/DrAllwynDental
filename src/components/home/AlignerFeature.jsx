import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage.jsx';
import { isTreatmentVisible, treatmentBySlug } from '../../data/treatments/index.js';
import Picture from '../ui/Picture.jsx';
import Reveal from '../ui/Reveal.jsx';
import { Sparkle } from '../ui/Curves.jsx';

export default function AlignerFeature() {
  const { t } = useLanguage();
  if (!isTreatmentVisible(treatmentBySlug('clear-aligners'))) return null;
  return (
    <section className="py-10 md:py-14" aria-labelledby="aligner-title">
      <div className="container">
        <div className="relative overflow-hidden rounded-[2.75rem] bg-navy-gradient text-white shadow-soft">
          <div className="absolute -left-20 -top-20 h-80 w-80 rounded-full bg-electric/30 blur-3xl" aria-hidden="true" />
          <div className="absolute bottom-0 right-1/3 h-60 w-60 rounded-full bg-cyan-brand/20 blur-3xl" aria-hidden="true" />
          <div className="relative grid items-center gap-10 p-8 md:p-14 lg:grid-cols-2">
            <Reveal>
              <p className="eyebrow !text-cyan-brand">{t('aligners.eyebrow')}</p>
              <h2 id="aligner-title" className="mt-4 text-3xl font-extrabold leading-tight !text-white md:text-[2.6rem]">
                {t('aligners.title1')} <span className="block italic text-cyan-brand">{t('aligners.title2')}</span>
              </h2>
              <p className="mt-5 max-w-xl leading-relaxed text-white/80">{t('aligners.text')}</p>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {t('aligners.points').map((p) => (
                  <li key={p} className="flex items-center gap-3 text-sm font-medium">
                    <span className="grid h-6 w-6 place-items-center rounded-full bg-cyan-brand/20 text-cyan-brand"><Check className="h-3.5 w-3.5" aria-hidden="true" /></span>
                    {p}
                  </li>
                ))}
              </ul>
              <Link to="/clear-aligners" className="btn mt-8 bg-white text-navy hover:-translate-y-0.5 hover:bg-ice">
                {t('aligners.cta')} <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Reveal>
            <Reveal delay={0.15} className="relative">
              <div className="absolute -inset-4 rounded-[2.5rem] border border-white/15" aria-hidden="true" />
              <Picture name="clear-aligner" sizes="(min-width: 1024px) 45vw, 100vw" className="block overflow-hidden rounded-[2.25rem]" imgClassName="aspect-[4/3] w-full object-cover" />
              <Sparkle className="absolute -right-3 -top-3 h-8 w-8 text-cyan-brand" />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
