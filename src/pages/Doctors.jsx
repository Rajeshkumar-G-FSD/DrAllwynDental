import Seo from '../components/seo/Seo.jsx';
import PageHero from '../components/ui/PageHero.jsx';
import DoctorCard from '../components/ui/DoctorCard.jsx';
import BookingCTA from '../components/ui/BookingCTA.jsx';
import { RevealGroup } from '../components/ui/Reveal.jsx';
import { visibleDoctors } from '../components/home/TeamPreview.jsx';
import { useLanguage } from '../hooks/useLanguage.jsx';
import { breadcrumbSchema } from '../utils/seo.js';

export default function Doctors() {
  const { t } = useLanguage();
  const list = visibleDoctors();
  const crumbs = [{ to: '/', label: t('common.home') }, { to: '/doctors', label: t('nav.doctors') }];
  return (
    <>
      <Seo title="Our Doctors" description="Meet the dentists at DR ALLWYN DENTAL, Erode – qualifications, areas of interest, languages spoken and consultation availability." jsonLd={breadcrumbSchema(crumbs)} />
      <PageHero breadcrumbs={crumbs} eyebrow={t('team.eyebrow')} title={t('team.title1')} accent={t('team.title2')} sub={list.length && list.every((d) => d.status === 'published') ? undefined : t('team.sub')} />
      <section className="section pt-4">
        <div className="container">
          {list.length ? (
            <RevealGroup className="mx-auto grid max-w-5xl gap-8 md:grid-cols-2">
              {list.map((d) => <DoctorCard key={d.id} doctor={d} detailed />)}
            </RevealGroup>
          ) : (
            <p className="card mx-auto max-w-xl p-10 text-center">{t('team.empty')}</p>
          )}
        </div>
      </section>
      <BookingCTA />
    </>
  );
}
