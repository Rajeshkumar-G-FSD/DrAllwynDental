import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Seo from '../../components/seo/Seo.jsx';
import PageHero from '../../components/ui/PageHero.jsx';
import BookingCTA from '../../components/ui/BookingCTA.jsx';
import Picture from '../../components/ui/Picture.jsx';
import { RevealGroup, RevealItem } from '../../components/ui/Reveal.jsx';
import AlignerFeature from '../../components/home/AlignerFeature.jsx';
import { useLanguage } from '../../hooks/useLanguage.jsx';
import { treatmentsInCategory, visibleCategories } from '../../data/treatments/index.js';
import { getIcon } from '../../utils/icons.js';
import { breadcrumbSchema } from '../../utils/seo.js';

export default function TreatmentsIndex() {
  const { t, pick } = useLanguage();
  const crumbs = [{ to: '/', label: t('common.home') }, { to: '/treatments', label: t('nav.treatments') }];
  return (
    <>
      <Seo
        title="Dental Treatments in Erode"
        description="Explore dental treatments at DR ALLWYN DENTAL, Erode: general and preventive dentistry, root canal treatment, clear aligners and braces, dental implants, cosmetic, children's and gum care."
        jsonLd={breadcrumbSchema(crumbs)}
      />
      <PageHero breadcrumbs={crumbs} eyebrow={t('services.eyebrow')} title={t('services.title1')} accent={t('services.title2')} sub={t('services.sub')} image="dental-exam" />
      <section className="section pt-6">
        <div className="container">
          <RevealGroup className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visibleCategories().map((c) => {
              const Icon = getIcon(c.icon);
              const items = treatmentsInCategory(c.id);
              return (
                <RevealItem key={c.id} as="article" className="card group flex flex-col overflow-hidden">
                  <div className="relative">
                    <Picture name={c.image} alt="" sizes="(min-width: 1024px) 33vw, 100vw" imgClassName="aspect-[16/9] w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    <span className="absolute -bottom-6 left-6 grid h-14 w-14 place-items-center rounded-2xl bg-white text-royal shadow-card ring-1 ring-royal-100">
                      <Icon className="h-7 w-7" strokeWidth={1.6} aria-hidden="true" />
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6 pt-10">
                    <h2 className="text-xl font-bold"><Link to={`/treatments/${c.id}`} className="hover:text-electric-dark">{pick(c, 'name')}</Link></h2>
                    <p className="mt-2 text-sm">{pick(c, 'summary')}</p>
                    <ul className="mt-4 flex-1 space-y-1.5 text-sm">
                      {items.map((it) => (
                        <li key={it.slug}>
                          <Link to={it.path} className="group/link inline-flex items-center gap-2 text-navy hover:text-electric-dark">
                            <span className="h-1.5 w-1.5 rounded-full bg-electric" aria-hidden="true" /> {pick(it, 'name')}
                          </Link>
                        </li>
                      ))}
                    </ul>
                    <Link to={`/treatments/${c.id}`} className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-electric-dark">
                      {t('common.viewAll')} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </RevealItem>
              );
            })}
          </RevealGroup>
        </div>
      </section>
      <AlignerFeature />
      <BookingCTA />
    </>
  );
}
