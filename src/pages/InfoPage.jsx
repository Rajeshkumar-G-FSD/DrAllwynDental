import { AlertOctagon, CheckCircle2 } from 'lucide-react';
import Seo from '../components/seo/Seo.jsx';
import PageHero from '../components/ui/PageHero.jsx';
import BookingCTA from '../components/ui/BookingCTA.jsx';
import ContactActions from '../components/ui/ContactActions.jsx';
import DraftBadge from '../components/ui/DraftBadge.jsx';
import Reveal from '../components/ui/Reveal.jsx';
import { infoPages } from '../data/infoPages.js';
import { useLanguage } from '../hooks/useLanguage.jsx';
import { breadcrumbSchema } from '../utils/seo.js';

/** Patient information pages (patient info, first visit, aftercare, emergencies). */
export default function InfoPage({ pageId }) {
  const { t, pick } = useLanguage();
  const page = infoPages[pageId];
  const crumbs = [{ to: '/', label: t('common.home') }, { to: `/${pageId}`, label: pick(page, 'title') }];
  return (
    <>
      <Seo title={page.title} description={page.seo} jsonLd={breadcrumbSchema(crumbs)} />
      <PageHero breadcrumbs={crumbs} eyebrow={t('nav.patientInfo')} title={pick(page, 'title')} sub={pick(page, 'intro')} image={page.image} badge={<DraftBadge>{t('common.pendingReview')}</DraftBadge>}>
        <ContactActions />
      </PageHero>
      <section className="section pt-2">
        <div className="container max-w-4xl">
          {page.alert && (
            <Reveal className="mb-10 flex gap-4 rounded-3xl bg-red-50 p-6 text-red-900 ring-1 ring-red-200" role="alert">
              <AlertOctagon className="h-7 w-7 shrink-0 text-red-600" aria-hidden="true" />
              <p className="font-semibold leading-relaxed">{pick(page, 'alert')}</p>
            </Reveal>
          )}
          <ol className={page.steps ? 'relative space-y-6 border-l-2 border-dashed border-royal-200 pl-10' : 'space-y-6'}>
            {page.sections.map((s, i) => (
              <Reveal as="li" key={s.h} className="card relative p-7">
                {page.steps && (
                  <span className="absolute -left-[3.6rem] top-6 grid h-10 w-10 place-items-center rounded-full bg-brand-gradient font-heading font-bold text-white shadow-glow">{i + 1}</span>
                )}
                <h2 className="text-xl font-bold">{pick(s, 'h')}</h2>
                {s.p && <p className="mt-3 leading-relaxed">{pick(s, 'p')}</p>}
                {s.items && (
                  <ul className="mt-4 space-y-2.5">
                    {(pick(s, 'items') || []).map((it) => (
                      <li key={it} className="flex gap-3"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-electric-dark" aria-hidden="true" /><span>{it}</span></li>
                    ))}
                  </ul>
                )}
              </Reveal>
            ))}
          </ol>
          <p className="mt-8 text-sm text-body/80">{t('treatment.disclaimer')}</p>
        </div>
      </section>
      <BookingCTA />
    </>
  );
}
