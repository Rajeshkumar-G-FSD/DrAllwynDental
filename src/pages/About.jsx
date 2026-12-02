import { Compass, Eye, HeartHandshake, ShieldCheck, Sparkles, Target, UserCheck } from 'lucide-react';
import Seo from '../components/seo/Seo.jsx';
import PageHero from '../components/ui/PageHero.jsx';
import SectionHeading from '../components/ui/SectionHeading.jsx';
import BookingCTA from '../components/ui/BookingCTA.jsx';
import Picture from '../components/ui/Picture.jsx';
import Reveal, { RevealGroup, RevealItem } from '../components/ui/Reveal.jsx';
import Facilities from '../components/home/Facilities.jsx';
import { useLanguage } from '../hooks/useLanguage.jsx';
import { breadcrumbSchema } from '../utils/seo.js';

const PILLARS = [
  { Icon: Compass, title: 'Our philosophy', text: 'Good dentistry starts with listening. We take time to understand your concerns and explain your options clearly, so that every decision about your care is an informed one.' },
  { Icon: Target, title: 'Our mission', text: 'To provide ethical, personalised dental care that helps patients in Erode and the surrounding region keep healthy, comfortable and confident smiles for life.' },
  { Icon: Eye, title: 'Our vision', text: 'To be a dental clinic that families trust – known for honest advice, gentle care and a calm, welcoming environment.' },
];

const COMMITMENTS = [
  { Icon: HeartHandshake, title: 'Commitment to patient care', text: 'We explain what we see, what we recommend and why – including alternatives and the option of doing nothing – before any treatment begins.' },
  { Icon: ShieldCheck, title: 'Patient safety & hygiene', text: 'Infection control is part of every appointment: instruments are cleaned and sterilised, single-use items are used where appropriate and surfaces are disinfected between patients.' },
  { Icon: UserCheck, title: 'Personalised treatment', text: 'No two mouths are the same. Treatment plans are built around your oral health, priorities, comfort and budget, and can often be phased over time.' },
  { Icon: Sparkles, title: 'Comfort-focused approach', text: 'If you feel anxious about dental visits, tell us. We go at your pace, agree a signal for you to pause, and keep you informed at each step.' },
];

const GALLERY = ['clinic-room', 'clinic-chair', 'clinic-bright', 'dentist-loupes'];

export default function About() {
  const { t } = useLanguage();
  const crumbs = [{ to: '/', label: t('common.home') }, { to: '/about', label: t('nav.about') }];
  return (
    <>
      <Seo title="About Us" description="About DR ALLWYN DENTAL, a dental clinic in Erode, Tamil Nadu – our philosophy, mission, approach to patient safety and personalised dental care." jsonLd={breadcrumbSchema(crumbs)} />
      <PageHero breadcrumbs={crumbs} eyebrow={t('welcome.eyebrow')} title={t('welcome.title1')} accent={t('welcome.title2')} sub={t('welcome.text')} image="dentist-mirror" />

      <section className="section pt-6">
        <div className="container">
          <RevealGroup className="grid gap-6 md:grid-cols-3">
            {PILLARS.map(({ Icon, title, text }) => (
              <RevealItem key={title} className="card relative overflow-hidden p-8">
                <span className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-ice" aria-hidden="true" />
                <span className="relative grid h-14 w-14 place-items-center rounded-2xl bg-brand-gradient text-white shadow-glow"><Icon className="h-6 w-6" aria-hidden="true" /></span>
                <h2 className="relative mt-6 text-2xl font-bold">{title}</h2>
                <p className="relative mt-3 leading-relaxed">{text}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <section className="section bg-ice/60">
        <div className="container grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading align="left" eyebrow="How we care for you" title1="Care Built Around" title2="You" />
            <RevealGroup as="ul" className="mt-8 space-y-5">
              {COMMITMENTS.map(({ Icon, title, text }) => (
                <RevealItem as="li" key={title} className="flex gap-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-white text-royal shadow-card"><Icon className="h-5 w-5" aria-hidden="true" /></span>
                  <div>
                    <h3 className="text-lg font-bold">{title}</h3>
                    <p className="mt-1 text-[15px] leading-relaxed">{text}</p>
                  </div>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
          <Reveal className="relative">
            <div className="absolute -inset-4 -rotate-2 rounded-[2.5rem] bg-brand-gradient opacity-15" aria-hidden="true" />
            <Picture name="clinic-chair" sizes="(min-width: 1024px) 45vw, 100vw" className="relative block overflow-hidden rounded-[2.25rem] shadow-card" imgClassName="aspect-[4/3.4] w-full object-cover" />
          </Reveal>
        </div>
      </section>

      <Facilities />

      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="Clinic gallery" title1="A Calm, Clean" title2="Environment" sub="Representative photography shown – photographs of the clinic will be added once available." />
          <RevealGroup className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
            {GALLERY.map((g, i) => (
              <RevealItem key={g} className={`overflow-hidden rounded-[1.75rem] shadow-card ${i === 0 ? 'col-span-2 row-span-2' : ''}`}>
                <Picture name={g} sizes={i === 0 ? '50vw' : '25vw'} className="block h-full" imgClassName="h-full w-full object-cover transition-transform duration-700 hover:scale-105" />
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>
      <BookingCTA />
    </>
  );
}
