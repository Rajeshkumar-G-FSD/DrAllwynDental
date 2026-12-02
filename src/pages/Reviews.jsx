import { MessageSquareQuote } from 'lucide-react';
import Seo from '../components/seo/Seo.jsx';
import PageHero from '../components/ui/PageHero.jsx';
import BookingCTA from '../components/ui/BookingCTA.jsx';
import { RevealGroup, RevealItem } from '../components/ui/Reveal.jsx';
import { ReviewLinks, Stars } from '../components/home/Testimonials.jsx';
import { reviews } from '../data/reviews.js';
import { useLanguage } from '../hooks/useLanguage.jsx';
import { breadcrumbSchema } from '../utils/seo.js';
import { formatDate } from '../utils/format.js';

export default function Reviews() {
  const { t, lang } = useLanguage();
  const crumbs = [{ to: '/', label: t('common.home') }, { to: '/reviews', label: t('nav.reviews') }];
  return (
    <>
      <Seo title="Patient Reviews" description="Verified patient reviews of DR ALLWYN DENTAL, Erode. Read reviews or share your experience on Google." jsonLd={breadcrumbSchema(crumbs)} />
      <PageHero breadcrumbs={crumbs} eyebrow={t('testimonials.eyebrow')} title={t('testimonials.title1')} accent={t('testimonials.title2')} />
      <section className="section pt-2">
        <div className="container">
          {reviews.length ? (
            <RevealGroup className="columns-1 gap-6 md:columns-2 lg:columns-3">
              {reviews.map((r) => (
                <RevealItem as="figure" key={r.id} className="card mb-6 break-inside-avoid p-7">
                  <Stars rating={r.rating} />
                  <blockquote className="mt-4 leading-relaxed text-navy">“{r.text}”</blockquote>
                  <figcaption className="mt-4 text-sm">
                    <span className="font-heading font-bold text-navy">{r.name}</span>
                    {r.treatment && <span className="block text-body">{r.treatment}</span>}
                    <span className="block text-body/70">{[r.source, r.date && formatDate(r.date, lang)].filter(Boolean).join(' · ')}</span>
                  </figcaption>
                </RevealItem>
              ))}
            </RevealGroup>
          ) : (
            <div className="card mx-auto max-w-xl p-10 text-center">
              <MessageSquareQuote className="mx-auto h-10 w-10 text-royal" aria-hidden="true" />
              <p className="mt-4">{t('testimonials.empty')}</p>
            </div>
          )}
          <ReviewLinks className="mt-10" />
        </div>
      </section>
      <BookingCTA />
    </>
  );
}
