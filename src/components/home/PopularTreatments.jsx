import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage.jsx';
import { popularTreatments } from '../../data/treatments/index.js';
import SectionHeading from '../ui/SectionHeading.jsx';
import { RevealGroup } from '../ui/Reveal.jsx';
import TreatmentCard from './TreatmentCard.jsx';
import { Blob } from '../ui/Curves.jsx';

export default function PopularTreatments() {
  const { t } = useLanguage();
  const items = popularTreatments();
  if (!items.length) return null;
  return (
    <section className="section relative overflow-hidden bg-gradient-to-b from-white via-ice/70 to-white" aria-label={t('services.eyebrow')}>
      <Blob className="absolute -right-48 top-10 h-[480px] w-[480px] opacity-80" color="#DCEBFF" />
      <div className="container relative">
        <SectionHeading eyebrow={t('services.eyebrow')} title1={t('services.title1')} title2={t('services.title2')} sub={t('services.sub')} />
        <RevealGroup className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((it) => <TreatmentCard key={it.slug} item={it} />)}
        </RevealGroup>
        <div className="mt-10 text-center">
          <Link to="/treatments" className="btn-light">
            {t('nav.allTreatments')} <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
