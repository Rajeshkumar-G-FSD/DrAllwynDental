import Seo from '../components/seo/Seo.jsx';
import PageHero from '../components/ui/PageHero.jsx';
import Reveal from '../components/ui/Reveal.jsx';
import SectionHeading from '../components/ui/SectionHeading.jsx';
import ClinicInfo from '../components/ui/ClinicInfo.jsx';
import BranchLocations from '../components/ui/BranchLocations.jsx';
import ContactForm from '../components/forms/ContactForm.jsx';
import SocialLinks from '../components/layout/SocialLinks.jsx';
import { useLanguage } from '../hooks/useLanguage.jsx';
import { breadcrumbSchema, branchSchemas } from '../utils/seo.js';

export default function Contact() {
  const { t, lang } = useLanguage();
  const crumbs = [{ to: '/', label: t('common.home') }, { to: '/contact', label: t('nav.contact') }];
  return (
    <>
      <Seo
        title="Contact Us – 3 Branches in Erode"
        description="Contact DR ALLWYN DENTAL in Erode, Tamil Nadu – branches at Edayankattuvalasu (Mettur Road), Vellode and B P Agraharam (Bhavani Main Road). Phone, directions and maps."
        jsonLd={[breadcrumbSchema(crumbs), ...branchSchemas()]}
      />
      <PageHero breadcrumbs={crumbs} eyebrow={t('location.eyebrow')} title={t('nav.contact')} sub={lang === 'ta' ? 'ஈரோட்டில் எங்கள் மூன்று கிளைகள் – உங்களுக்கு அருகிலுள்ள கிளையைத் தேர்ந்தெடுங்கள்.' : 'Three branches across Erode, Tamil Nadu – choose the one nearest to you.'} />

      <section className="pb-6" aria-labelledby="branches-title">
        <div className="container">
          <h2 id="branches-title" className="sr-only">Our branches</h2>
          <BranchLocations />
        </div>
      </section>

      <section className="section pt-10">
        <div className="container">
          <SectionHeading eyebrow={t('contactForm.title')} title1={lang === 'ta' ? 'எங்களுக்கு' : 'Get in'} title2={lang === 'ta' ? 'எழுதுங்கள்' : 'Touch'} />
          <div className="mt-10 grid gap-10 lg:grid-cols-[.9fr_1.1fr]">
            <Reveal className="card p-7 md:p-9">
              <h2 className="mb-6 text-2xl font-extrabold">DR ALLWYN DENTAL</h2>
              <ClinicInfo />
              <SocialLinks tone="dark" className="mt-7" />
            </Reveal>
            <Reveal delay={0.1} className="card p-7 md:p-9">
              <h2 className="mb-6 text-2xl font-extrabold">{t('contactForm.title')}</h2>
              <ContactForm />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
