import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Expand, Info, ShieldCheck, X } from 'lucide-react';
import clinic from '../config/clinic.js';
import Seo from '../components/seo/Seo.jsx';
import PageHero from '../components/ui/PageHero.jsx';
import BookingCTA from '../components/ui/BookingCTA.jsx';
import BeforeAfterSlider from '../components/ui/BeforeAfterSlider.jsx';
import { demoCases, galleryCases, galleryCategories } from '../data/gallery.js';
import { useLanguage } from '../hooks/useLanguage.jsx';
import { breadcrumbSchema } from '../utils/seo.js';

export default function SmileGallery() {
  const { t, pick } = useLanguage();
  const [filter, setFilter] = useState('all');
  const [active, setActive] = useState(null);
  const real = galleryCases.filter((c) => c.consent);
  const source = real.length ? real : clinic.showDrafts ? demoCases : [];
  const items = filter === 'all' ? source : source.filter((c) => c.category === filter);
  const crumbs = [{ to: '/', label: t('common.home') }, { to: '/smile-gallery', label: t('nav.gallery') }];

  useEffect(() => {
    if (!active) return undefined;
    const onKey = (e) => e.key === 'Escape' && setActive(null);
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [active]);

  return (
    <>
      <Seo title="Smile Gallery" description="Smile gallery of DR ALLWYN DENTAL, Erode. Before-and-after results are published only with each patient's written consent." jsonLd={breadcrumbSchema(crumbs)} />
      <PageHero breadcrumbs={crumbs} eyebrow={t('gallery.eyebrow')} title={t('gallery.title1')} accent={t('gallery.title2')} sub={t('gallery.empty')} />
      <section className="section pt-2">
        <div className="container">
          <div className="flex flex-wrap justify-center gap-2" role="group" aria-label="Filter by treatment">
            {galleryCategories.map((c) => (
              <button key={c.id} type="button" onClick={() => setFilter(c.id)} aria-pressed={filter === c.id}
                className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${filter === c.id ? 'bg-navy text-white shadow-soft' : 'bg-white text-navy ring-1 ring-silver-200 hover:ring-electric/40'}`}>
                {pick(c, 'label')}
              </button>
            ))}
          </div>

          {!real.length && source.length > 0 && (
            <p className="mx-auto mt-8 flex max-w-2xl items-start gap-3 rounded-2xl bg-amber-50 p-4 text-sm text-amber-900 ring-1 ring-amber-200">
              <Info className="h-5 w-5 shrink-0" aria-hidden="true" /> These drawn illustrations only demonstrate how the comparison slider works. They are not photographs or treatment results.
            </p>
          )}

          {items.length ? (
            <motion.div layout className="mt-10 grid gap-6 md:grid-cols-2">
              <AnimatePresence mode="popLayout">
                {items.map((it) => (
                  <motion.article layout key={it.id} initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }} className="card overflow-hidden p-3">
                    <BeforeAfterSlider item={it} />
                    <div className="flex items-center justify-between gap-3 px-3 pb-2 pt-4">
                      <div>
                        <h2 className="text-base font-bold">{it.title}</h2>
                        <p className="text-xs text-body/80">{it.demo ? t('gallery.demoLabel') : it.note}</p>
                      </div>
                      <button type="button" onClick={() => setActive(it)} className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-ice text-royal hover:bg-navy hover:text-white" aria-label={`View ${it.title} full screen`}>
                        <Expand className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </motion.article>
                ))}
              </AnimatePresence>
            </motion.div>
          ) : (
            <div className="card mx-auto mt-10 max-w-xl p-10 text-center">
              <ShieldCheck className="mx-auto h-10 w-10 text-royal" aria-hidden="true" />
              <p className="mt-4">{t('gallery.empty')}</p>
            </div>
          )}
        </div>
      </section>

      <AnimatePresence>
        {active && (
          <motion.div className="fixed inset-0 z-[80] grid place-items-center bg-navy/90 p-4 backdrop-blur" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} role="dialog" aria-modal="true" aria-label={active.title}>
            <button type="button" onClick={() => setActive(null)} className="absolute right-5 top-5 grid h-12 w-12 place-items-center rounded-full bg-white text-navy" aria-label="Close full screen view" autoFocus>
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
            <motion.div initial={{ scale: 0.94 }} animate={{ scale: 1 }} className="w-full max-w-5xl">
              <BeforeAfterSlider item={active} />
              <p className="mt-4 text-center font-heading font-bold text-white">{active.title}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <BookingCTA />
    </>
  );
}
