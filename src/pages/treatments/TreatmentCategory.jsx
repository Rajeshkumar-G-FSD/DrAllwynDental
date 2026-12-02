import { useParams } from 'react-router-dom';
import Seo from '../../components/seo/Seo.jsx';
import PageHero from '../../components/ui/PageHero.jsx';
import BookingCTA from '../../components/ui/BookingCTA.jsx';
import ContactActions from '../../components/ui/ContactActions.jsx';
import { RevealGroup } from '../../components/ui/Reveal.jsx';
import TreatmentCard from '../../components/home/TreatmentCard.jsx';
import { useLanguage } from '../../hooks/useLanguage.jsx';
import { categoryById, treatmentsInCategory } from '../../data/treatments/index.js';
import { breadcrumbSchema } from '../../utils/seo.js';
import NotFound from '../NotFound.jsx';

export default function TreatmentCategory() {
  const { categoryId } = useParams();
  const { t, pick } = useLanguage();
  const cat = categoryById[categoryId];
  const items = cat ? treatmentsInCategory(cat.id) : [];
  if (!cat || !items.length) return <NotFound />;
  const crumbs = [
    { to: '/', label: t('common.home') },
    { to: '/treatments', label: t('nav.treatments') },
    { to: `/treatments/${cat.id}`, label: pick(cat, 'name') },
  ];
  return (
    <>
      <Seo title={`${cat.name} in Erode`} description={`${cat.summary} ${cat.name} at DR ALLWYN DENTAL, Erode, Tamil Nadu.`} jsonLd={breadcrumbSchema(crumbs)} image={`/images/photos/${cat.image}-1280.jpg`} />
      <PageHero breadcrumbs={crumbs} eyebrow={`${items.length} ${t('treatment.inCategory')}`} title={pick(cat, 'name')} sub={pick(cat, 'summary')} image={cat.image}>
        <ContactActions message={`Hello, I would like to enquire about ${cat.name}.`} />
      </PageHero>
      <section className="section pt-4">
        <div className="container">
          <RevealGroup className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((it) => <TreatmentCard key={it.slug} item={it} />)}
          </RevealGroup>
        </div>
      </section>
      <BookingCTA />
    </>
  );
}
