import { useLanguage } from '../../hooks/useLanguage.jsx';
import SectionHeading from '../ui/SectionHeading.jsx';
import BranchLocations from '../ui/BranchLocations.jsx';

export default function LocationSection() {
  const { t, lang } = useLanguage();
  return (
    <section className="section" aria-label={t('location.eyebrow')}>
      <div className="container">
        <SectionHeading
          eyebrow={t('location.eyebrow')}
          title1={t('location.title1')}
          title2={t('location.title2')}
          sub={lang === 'ta' ? 'ஈரோட்டில் மூன்று கிளைகள்.' : 'Three branches across Erode.'}
        />
        <div className="mt-12"><BranchLocations /></div>
      </div>
    </section>
  );
}
