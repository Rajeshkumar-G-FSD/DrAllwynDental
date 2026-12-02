import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import clinic from '../../config/clinic.js';
import { doctors } from '../../data/doctors.js';
import { useLanguage } from '../../hooks/useLanguage.jsx';
import SectionHeading from '../ui/SectionHeading.jsx';
import DoctorCard from '../ui/DoctorCard.jsx';
import { RevealGroup } from '../ui/Reveal.jsx';

export const visibleDoctors = () => doctors.filter((d) => d.status === 'published' || clinic.showDrafts);

export default function TeamPreview() {
  const { t } = useLanguage();
  const list = visibleDoctors();
  if (!list.length) return null;
  return (
    <section className="section" aria-label={t('team.eyebrow')}>
      <div className="container">
        <SectionHeading eyebrow={t('team.eyebrow')} title1={t('team.title1')} title2={t('team.title2')} sub={list.some((d) => d.status !== 'published') ? t('team.sub') : undefined} />
        <RevealGroup className="mx-auto mt-12 grid max-w-4xl gap-6 sm:grid-cols-2">
          {list.slice(0, 3).map((d) => <DoctorCard key={d.id} doctor={d} />)}
        </RevealGroup>
        <div className="mt-10 text-center">
          <Link to="/doctors" className="btn-light">{t('team.cta')} <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
        </div>
      </div>
    </section>
  );
}
