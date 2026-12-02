import { Link } from 'react-router-dom';
import { ArrowRight, Info } from 'lucide-react';
import clinic from '../../config/clinic.js';
import { demoCases, galleryCases } from '../../data/gallery.js';
import { useLanguage } from '../../hooks/useLanguage.jsx';
import SectionHeading from '../ui/SectionHeading.jsx';
import BeforeAfterSlider from '../ui/BeforeAfterSlider.jsx';
import Reveal from '../ui/Reveal.jsx';

export default function GalleryPreview() {
  const { t } = useLanguage();
  const real = galleryCases.filter((c) => c.consent);
  const items = real.length ? real.slice(0, 2) : clinic.showDrafts ? demoCases.slice(0, 2) : [];
  if (!items.length) return null;
  return (
    <section className="section" aria-label={t('gallery.eyebrow')}>
      <div className="container">
        <SectionHeading eyebrow={t('gallery.eyebrow')} title1={t('gallery.title1')} title2={t('gallery.title2')} sub={real.length ? undefined : t('gallery.empty')} />
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {items.map((it, i) => (
            <Reveal key={it.id} delay={i * 0.1}>
              <BeforeAfterSlider item={it} className="shadow-card" />
              {it.demo && (
                <p className="mt-3 flex items-center gap-2 text-xs font-semibold text-amber-800"><Info className="h-4 w-4" aria-hidden="true" /> {t('gallery.demoLabel')}</p>
              )}
            </Reveal>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link to="/smile-gallery" className="btn-light">{t('gallery.cta')} <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
        </div>
      </div>
    </section>
  );
}
