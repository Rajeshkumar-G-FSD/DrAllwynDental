import { useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { A11y, Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import { ArrowLeft, ArrowRight, ExternalLink, Quote, Star } from 'lucide-react';
import clinic from '../../config/clinic.js';
import { reviews } from '../../data/reviews.js';
import { useLanguage } from '../../hooks/useLanguage.jsx';
import SectionHeading from '../ui/SectionHeading.jsx';
import Reveal from '../ui/Reveal.jsx';

export function Stars({ rating }) {
  return (
    <span className="flex gap-0.5" role="img" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star key={i} className={`h-4 w-4 ${i <= rating ? 'fill-amber-400 text-amber-400' : 'text-silver-300'}`} aria-hidden="true" />
      ))}
    </span>
  );
}

export function ReviewLinks({ className = '' }) {
  const { t } = useLanguage();
  if (!clinic.googleReviewsUrl && !clinic.googleWriteReviewUrl) return null;
  return (
    <div className={`flex flex-wrap justify-center gap-3 ${className}`}>
      {clinic.googleReviewsUrl && (
        <a href={clinic.googleReviewsUrl} target="_blank" rel="noopener noreferrer" className="btn-light">{t('testimonials.readMore')} <ExternalLink className="h-4 w-4" aria-hidden="true" /></a>
      )}
      {clinic.googleWriteReviewUrl && (
        <a href={clinic.googleWriteReviewUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">{t('testimonials.write')} <Star className="h-4 w-4" aria-hidden="true" /></a>
      )}
    </div>
  );
}

/** Genuine reviews only – the whole section is hidden while there are none. */
export default function Testimonials() {
  const { t } = useLanguage();
  const swiperRef = useRef(null);
  if (!reviews.length) return null;
  return (
    <section className="section relative overflow-hidden bg-gradient-to-b from-ice/60 to-white" aria-label={t('testimonials.eyebrow')}>
      <div className="container">
        <SectionHeading eyebrow={t('testimonials.eyebrow')} title1={t('testimonials.title1')} title2={t('testimonials.title2')} />
        <Reveal className="relative mx-auto mt-12 max-w-3xl">
          <Swiper
            modules={[Pagination, A11y, Autoplay]}
            onSwiper={(s) => { swiperRef.current = s; }}
            pagination={{ clickable: true }}
            autoplay={{ delay: 7000, pauseOnMouseEnter: true }}
            loop={reviews.length > 1}
            spaceBetween={24}
            className="!pb-12"
          >
            {reviews.map((r) => (
              <SwiperSlide key={r.id}>
                <figure className="card mx-2 p-8 text-center md:p-10">
                  <Quote className="mx-auto h-10 w-10 text-electric-dark" aria-hidden="true" />
                  <blockquote className="mt-4 text-lg leading-relaxed text-navy">“{r.text}”</blockquote>
                  <div className="mt-5 flex justify-center"><Stars rating={r.rating} /></div>
                  <figcaption className="mt-3 font-heading font-bold text-navy">
                    {r.name}
                    {r.treatment && <span className="block text-xs font-medium text-body">{r.treatment}</span>}
                    {r.source && <span className="block text-xs font-medium text-body/70">via {r.source}</span>}
                  </figcaption>
                </figure>
              </SwiperSlide>
            ))}
          </Swiper>
          {reviews.length > 1 && (
            <>
              <button type="button" onClick={() => swiperRef.current?.slidePrev()} className="absolute -left-4 top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white shadow-card md:grid" aria-label="Previous review"><ArrowLeft className="h-5 w-5" aria-hidden="true" /></button>
              <button type="button" onClick={() => swiperRef.current?.slideNext()} className="absolute -right-4 top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white shadow-card md:grid" aria-label="Next review"><ArrowRight className="h-5 w-5" aria-hidden="true" /></button>
            </>
          )}
        </Reveal>
        <ReviewLinks className="mt-6" />
      </div>
    </section>
  );
}
