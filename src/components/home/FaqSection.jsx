import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { faqs } from '../../data/faqs.js';
import { useLanguage } from '../../hooks/useLanguage.jsx';
import SectionHeading from '../ui/SectionHeading.jsx';
import Accordion from '../ui/Accordion.jsx';
import Reveal from '../ui/Reveal.jsx';
import Picture from '../ui/Picture.jsx';

export default function FaqSection() {
  const { t, pick } = useLanguage();
  const list = faqs.filter((f) => f.home);
  return (
    <section className="section" aria-label={t('faq.eyebrow')}>
      <div className="container grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
        <div>
          <SectionHeading align="left" eyebrow={t('faq.eyebrow')} title1={t('faq.title1')} title2={t('faq.title2')} />
          <Reveal className="mt-8 hidden lg:block">
            <Picture name="clinic-bright" sizes="30vw" className="block overflow-hidden rounded-[2rem] shadow-card" imgClassName="aspect-[4/3] w-full object-cover" />
          </Reveal>
          <Link to="/faqs" className="btn-light mt-8">{t('faq.cta')} <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
        </div>
        <Reveal>
          <Accordion items={list.map((f) => ({ q: pick(f, 'q'), a: pick(f, 'a') }))} />
        </Reveal>
      </div>
    </section>
  );
}
