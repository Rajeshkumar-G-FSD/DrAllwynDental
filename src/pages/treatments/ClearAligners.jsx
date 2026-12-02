import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useSpring } from 'framer-motion';
import { AlertTriangle, ArrowRight, CalendarCheck, Check, ClipboardCheck, Info, Minus, Repeat, ScanLine, Shield, Smile, Sparkles } from 'lucide-react';
import clinic from '../../config/clinic.js';
import Seo from '../../components/seo/Seo.jsx';
import PageHero from '../../components/ui/PageHero.jsx';
import SectionHeading from '../../components/ui/SectionHeading.jsx';
import Accordion from '../../components/ui/Accordion.jsx';
import ContactActions from '../../components/ui/ContactActions.jsx';
import DraftBadge from '../../components/ui/DraftBadge.jsx';
import BookingCTA from '../../components/ui/BookingCTA.jsx';
import Picture from '../../components/ui/Picture.jsx';
import Reveal, { RevealGroup, RevealItem } from '../../components/ui/Reveal.jsx';
import { DemoTeeth } from '../../components/ui/BeforeAfterSlider.jsx';
import { useLanguage } from '../../hooks/useLanguage.jsx';
import { isTreatmentVisible, treatmentBySlug } from '../../data/treatments/index.js';
import { breadcrumbSchema, faqSchema } from '../../utils/seo.js';
import NotFound from '../NotFound.jsx';

const CONCERNS = [
  { title: 'Gaps between teeth', text: 'Spaces between front or back teeth can often be closed gradually.', demo: 'gap' },
  { title: 'Crowded teeth', text: 'Overlapping teeth can be aligned to make cleaning easier.', demo: 'align' },
  { title: 'Misaligned teeth', text: 'Rotated or uneven teeth can be guided into a more even arch.', demo: 'align' },
  { title: 'Bite correction', text: 'Some bite problems may be improved, where clinically appropriate.', demo: 'implant' },
];

const COMPARE = [
  { label: 'Visibility', aligners: 'Nearly invisible clear trays', braces: 'Visible brackets (ceramic options are less noticeable)' },
  { label: 'Removable', aligners: 'Yes – removed for eating and cleaning', braces: 'No – fixed until treatment ends' },
  { label: 'Eating', aligners: 'Remove before eating; brush before refitting', braces: 'Avoid hard, sticky and chewy foods' },
  { label: 'Cleaning', aligners: 'Normal brushing and flossing', braces: 'Extra care around brackets and wires' },
  { label: 'Wear discipline', aligners: 'Must be worn about 20–22 hours a day', braces: 'Works continuously without wear-time effort' },
  { label: 'Complex cases', aligners: 'Suitable for many mild–moderate cases', braces: 'Often preferred for complex tooth movements' },
  { label: 'Review visits', aligners: 'Progress checks and new aligner sets', braces: 'Regular wire adjustments' },
];

const JOURNEY = [
  { Icon: ClipboardCheck, title: 'Consultation & assessment', text: 'Your dentist examines your teeth, gums and bite, and discusses your goals. X-rays and photographs are taken where needed.' },
  { Icon: ScanLine, title: 'Digital scanning', text: 'A digital scan (or impressions) records the exact shape of your teeth.' },
  { Icon: Sparkles, title: 'Personalised treatment plan', text: 'A digital plan maps out how your teeth are expected to move. You can review it before deciding to proceed.' },
  { Icon: Smile, title: 'Custom aligner preparation', text: 'Your series of aligners is manufactured to match the plan. Small tooth-coloured attachments may be placed to help movement.' },
  { Icon: Repeat, title: 'Wear & monitoring', text: 'You change aligners as instructed and attend regular reviews so progress can be checked and adjusted.' },
  { Icon: Shield, title: 'Retention', text: 'Retainers help keep your teeth in their new position once active treatment ends.' },
];

const BENEFITS = ['Discreet, nearly invisible appearance', 'Removable for meals, brushing and special occasions', 'Smooth plastic – no brackets or wires', 'Treatment is digitally planned in advance', 'Generally easier oral hygiene than fixed braces'];
const LIMITS = ['Must be worn for most of the day for treatment to work', 'Aligners need to be removed to eat and drink anything other than water', 'Not all cases are suitable – some need fixed braces', 'Temporary pressure, tenderness or speech changes with new sets', 'Retainers are needed long-term to maintain results'];

function JourneyTimeline() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  return (
    <div ref={ref} className="relative mx-auto mt-14 max-w-4xl">
      <div className="absolute bottom-0 left-6 top-0 w-1 rounded-full bg-royal-100 md:left-1/2 md:-translate-x-1/2" aria-hidden="true" />
      <motion.div style={{ scaleY }} className="absolute bottom-0 left-6 top-0 w-1 origin-top rounded-full bg-brand-gradient md:left-1/2 md:-translate-x-1/2" aria-hidden="true" />
      <ol className="space-y-10">
        {JOURNEY.map(({ Icon, title, text }, i) => (
          <Reveal as="li" key={title} className={`relative grid gap-4 pl-20 md:grid-cols-2 md:pl-0 ${i % 2 ? 'md:[&>div]:col-start-2' : ''}`}>
            <span className="absolute left-0 top-0 grid h-12 w-12 place-items-center rounded-full bg-white text-royal shadow-glow ring-4 ring-ice md:left-1/2 md:-translate-x-1/2">
              <Icon className="h-5 w-5" aria-hidden="true" />
            </span>
            <div className={`card p-6 ${i % 2 ? 'md:ml-10' : 'md:mr-10 md:text-right'}`}>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-electric-dark">Step {i + 1}</p>
              <h3 className="mt-1 text-lg font-bold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed">{text}</p>
            </div>
          </Reveal>
        ))}
      </ol>
    </div>
  );
}

function Comparison() {
  const [focus, setFocus] = useState('aligners');
  return (
    <div className="mx-auto mt-12 max-w-5xl">
      <div className="mx-auto flex w-fit rounded-full bg-white p-1.5 shadow-card ring-1 ring-silver-200" role="tablist" aria-label="Highlight an option">
        {[
          { id: 'aligners', label: 'Clear aligners' },
          { id: 'braces', label: 'Traditional braces' },
        ].map((o) => (
          <button
            key={o.id}
            role="tab"
            aria-selected={focus === o.id}
            type="button"
            onClick={() => setFocus(o.id)}
            className={`relative rounded-full px-5 py-2.5 text-sm font-bold transition-colors ${focus === o.id ? 'text-white' : 'text-navy'}`}
          >
            {focus === o.id && <motion.span layoutId="cmp-pill" className="absolute inset-0 rounded-full bg-navy" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
            <span className="relative">{o.label}</span>
          </button>
        ))}
      </div>
      <div className="mt-8 overflow-hidden rounded-[2rem] bg-white shadow-card ring-1 ring-silver-200">
        <table className="w-full text-left text-sm">
          <caption className="sr-only">Comparison of clear aligners and traditional braces</caption>
          <thead>
            <tr className="bg-ice/70 font-heading text-navy">
              <th scope="col" className="w-1/4 px-5 py-4">Feature</th>
              <th scope="col" className={`px-5 py-4 transition-colors ${focus === 'aligners' ? 'bg-royal text-white' : ''}`}>Clear aligners</th>
              <th scope="col" className={`px-5 py-4 transition-colors ${focus === 'braces' ? 'bg-royal text-white' : ''}`}>Traditional braces</th>
            </tr>
          </thead>
          <tbody>
            {COMPARE.map((r) => (
              <tr key={r.label} className="border-t border-silver-200 align-top">
                <th scope="row" className="px-5 py-4 font-semibold text-navy">{r.label}</th>
                <td className={`px-5 py-4 transition-colors ${focus === 'aligners' ? 'bg-ice/80 font-medium text-navy' : ''}`}>{r.aligners}</td>
                <td className={`px-5 py-4 transition-colors ${focus === 'braces' ? 'bg-ice/80 font-medium text-navy' : ''}`}>{r.braces}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-4 text-center text-xs text-body/80">Both options are effective for suitable cases. Your dentist will recommend the most appropriate option after an assessment.</p>
    </div>
  );
}

export default function ClearAligners() {
  const { t } = useLanguage();
  const tr = treatmentBySlug('clear-aligners');
  if (!isTreatmentVisible(tr)) return <NotFound />;
  const brand = clinic.invisalignProvider ? 'Invisalign® & Clear Aligners' : 'Clear Aligners';
  const crumbs = [
    { to: '/', label: t('common.home') },
    { to: '/treatments', label: t('nav.treatments') },
    { to: '/clear-aligners', label: brand },
  ];
  return (
    <>
      <Seo
        title={clinic.invisalignProvider ? 'Invisalign & Clear Aligners in Erode' : 'Clear Aligners in Erode'}
        description="Clear aligner treatment at DR ALLWYN DENTAL, Erode – nearly invisible, removable aligners for gaps, crowding and misaligned teeth. Suitability depends on a professional assessment."
        image="/images/photos/clear-aligner-1280.jpg"
        jsonLd={[breadcrumbSchema(crumbs), faqSchema(tr.faqs)]}
      />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow={brand}
        title="Transform Your Smile."
        accent="Embrace Your Confidence."
        sub="Custom, nearly invisible aligners that gradually move your teeth – planned digitally and monitored throughout. Aligners are generally removed before eating, and suitability and duration depend on a professional assessment."
        image="clear-aligner"
        badge={tr.status !== 'published' ? <DraftBadge>{t('common.draft')}</DraftBadge> : null}
      >
        <ContactActions bookLabel="Book Your Smile Consultation" message="Hello, I would like to book a clear aligner consultation." />
      </PageHero>

      {/* Concerns */}
      <section className="section pt-6">
        <div className="container">
          <SectionHeading eyebrow="What aligners can help with" title1="Common Concerns" title2="We Assess" sub="Every smile is different – these illustrations show the types of concern aligners may address." />
          <RevealGroup className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CONCERNS.map((c) => (
              <RevealItem key={c.title} className="card overflow-hidden">
                <div className="aspect-[400/200] overflow-hidden"><DemoTeeth variant={c.demo} state="before" /></div>
                <div className="p-5">
                  <h3 className="text-lg font-bold">{c.title}</h3>
                  <p className="mt-1.5 text-sm">{c.text}</p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
          <p className="mt-4 text-center text-xs text-amber-800">{t('gallery.demoLabel')}</p>
        </div>
      </section>

      {/* Comparison */}
      <section className="section bg-gradient-to-b from-ice/70 to-white">
        <div className="container">
          <SectionHeading eyebrow="Compare your options" title1="Clear Aligners vs" title2="Traditional Braces" />
          <Comparison />
        </div>
      </section>

      {/* Benefits & limitations */}
      <section className="section">
        <div className="container grid gap-8 lg:grid-cols-[1fr_1fr_.8fr]">
          <Reveal className="card p-8">
            <h2 className="text-2xl font-bold">Potential benefits</h2>
            <ul className="mt-6 space-y-3">
              {BENEFITS.map((b) => <li key={b} className="flex gap-3"><Check className="mt-0.5 h-5 w-5 shrink-0 text-electric-dark" aria-hidden="true" />{b}</li>)}
            </ul>
          </Reveal>
          <Reveal delay={0.1} className="card p-8">
            <h2 className="text-2xl font-bold">Limitations to consider</h2>
            <ul className="mt-6 space-y-3">
              {LIMITS.map((b) => <li key={b} className="flex gap-3"><Minus className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" aria-hidden="true" />{b}</li>)}
            </ul>
          </Reveal>
          <Reveal delay={0.2} className="relative hidden overflow-hidden rounded-[2rem] lg:block">
            <Picture name="digital-scan" sizes="25vw" className="block h-full" imgClassName="h-full w-full object-cover" />
          </Reveal>
        </div>
      </section>

      {/* Journey */}
      <section className="section bg-ice/60">
        <div className="container">
          <SectionHeading eyebrow="Your aligner journey" title1="From Consultation to" title2="Confident Smile" sub="A typical treatment journey. Timelines vary from person to person." />
          <JourneyTimeline />
        </div>
      </section>

      {/* Important information */}
      <section className="section">
        <div className="container grid gap-6 md:grid-cols-2">
          <Reveal className="flex gap-4 rounded-3xl bg-ice p-7">
            <Info className="h-7 w-7 shrink-0 text-royal" aria-hidden="true" />
            <div>
              <h2 className="text-xl font-bold">Eating with aligners</h2>
              <p className="mt-2 text-sm leading-relaxed">Clear aligners are generally removed before eating and before drinking anything other than plain water. Brush your teeth before putting them back in to keep teeth and aligners clean.</p>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="flex gap-4 rounded-3xl bg-amber-50 p-7 ring-1 ring-amber-200">
            <AlertTriangle className="h-7 w-7 shrink-0 text-amber-600" aria-hidden="true" />
            <div>
              <h2 className="text-xl font-bold">Suitability & duration</h2>
              <p className="mt-2 text-sm leading-relaxed">Whether aligners are suitable for you, and how long treatment may take, can only be decided after a professional assessment. Some cases are better treated with fixed braces or a combination of treatments.</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="section bg-gradient-to-b from-white to-ice/60">
        <div className="container max-w-3xl">
          <SectionHeading eyebrow="FAQs" title1="Clear Aligner" title2="Questions" />
          <Reveal className="mt-10"><Accordion items={tr.faqs} /></Reveal>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Link to="/appointment?treatment=Clear%20Aligners" className="btn-brand !px-8 !py-4">
              <CalendarCheck className="h-4 w-4" aria-hidden="true" /> Book Your Smile Consultation
            </Link>
            <Link to={tr.path} className="btn-light !py-4">Treatment details <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
          </div>
          {!clinic.invisalignProvider && (
            <p className="mt-6 flex items-start justify-center gap-2 text-center text-xs text-body/70"><Info className="h-4 w-4 shrink-0" aria-hidden="true" />Invisalign® is a trademark of Align Technology, Inc. This page describes clear aligner treatment in general and does not refer to a specific brand.</p>
          )}
        </div>
      </section>
      <BookingCTA title="Book Your Smile Consultation" text="Find out whether clear aligners are right for you." />
    </>
  );
}
