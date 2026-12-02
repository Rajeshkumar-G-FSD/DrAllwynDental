import { useState } from 'react';
import Seo from '../components/seo/Seo.jsx';
import PageHero from '../components/ui/PageHero.jsx';
import Accordion from '../components/ui/Accordion.jsx';
import BookingCTA from '../components/ui/BookingCTA.jsx';
import Reveal from '../components/ui/Reveal.jsx';
import { faqs, faqTopics } from '../data/faqs.js';
import { useLanguage } from '../hooks/useLanguage.jsx';
import { breadcrumbSchema, faqSchema } from '../utils/seo.js';

export default function Faqs() {
  const { t, pick } = useLanguage();
  const [topic, setTopic] = useState('all');
  const list = topic === 'all' ? faqs : faqs.filter((f) => f.topic === topic);
  const crumbs = [{ to: '/', label: t('common.home') }, { to: '/faqs', label: 'FAQs' }];
  return (
    <>
      <Seo title="Dental FAQs" description="Answers to frequently asked questions about appointments, dental treatments, children's dental care and dental emergencies at DR ALLWYN DENTAL, Erode." jsonLd={[breadcrumbSchema(crumbs), faqSchema(faqs)]} />
      <PageHero breadcrumbs={crumbs} eyebrow={t('faq.eyebrow')} title={t('faq.title1')} accent={t('faq.title2')} />
      <section className="section pt-2">
        <div className="container max-w-3xl">
          <div className="flex flex-wrap justify-center gap-2" role="group" aria-label="Filter questions by topic">
            {[{ id: 'all', label: t('common.all') }, ...faqTopics].map((tp) => (
              <button key={tp.id} type="button" aria-pressed={topic === tp.id} onClick={() => setTopic(tp.id)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition ${topic === tp.id ? 'bg-navy text-white' : 'bg-white text-navy ring-1 ring-silver-200'}`}>
                {tp.id === 'all' ? tp.label : pick(tp, 'label')}
              </button>
            ))}
          </div>
          <Reveal key={topic} className="mt-10">
            <Accordion items={list.map((f) => ({ q: pick(f, 'q'), a: pick(f, 'a') }))} />
          </Reveal>
        </div>
      </section>
      <BookingCTA />
    </>
  );
}
