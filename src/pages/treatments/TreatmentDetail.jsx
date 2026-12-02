import { Link, useParams } from 'react-router-dom';
import { AlertTriangle, ArrowRight, CheckCircle2, Clock, Info, ListChecks, ShieldAlert, Sparkles, Stethoscope, Users } from 'lucide-react';
import Seo from '../../components/seo/Seo.jsx';
import PageHero from '../../components/ui/PageHero.jsx';
import Accordion from '../../components/ui/Accordion.jsx';
import ContactActions from '../../components/ui/ContactActions.jsx';
import DraftBadge from '../../components/ui/DraftBadge.jsx';
import Reveal, { RevealGroup } from '../../components/ui/Reveal.jsx';
import TreatmentCard from '../../components/home/TreatmentCard.jsx';
import BookingCTA from '../../components/ui/BookingCTA.jsx';
import { useLanguage } from '../../hooks/useLanguage.jsx';
import { categoryById, isTreatmentVisible, treatmentBySlug } from '../../data/treatments/index.js';
import { breadcrumbSchema, faqSchema, medicalProcedureSchema } from '../../utils/seo.js';
import NotFound from '../NotFound.jsx';

function Section({ id, title, Icon, children }) {
  return (
    <Reveal as="section" id={id} className="scroll-mt-28 border-b border-silver-200 py-9 last:border-0" aria-labelledby={`${id}-h`}>
      <h2 id={`${id}-h`} className="flex items-center gap-3 text-2xl font-bold">
        <span className="grid h-10 w-10 place-items-center rounded-xl bg-ice text-royal"><Icon className="h-5 w-5" aria-hidden="true" /></span>
        {title}
      </h2>
      <div className="mt-5">{children}</div>
    </Reveal>
  );
}

function List({ items, numbered = false, tone = 'blue' }) {
  if (numbered) {
    return (
      <ol className="relative space-y-4 border-l-2 border-dashed border-royal-200 pl-8">
        {items.map((s, i) => (
          <li key={s} className="relative">
            <span className="absolute -left-[3.05rem] grid h-9 w-9 place-items-center rounded-full bg-brand-gradient font-heading text-sm font-bold text-white shadow-glow">{i + 1}</span>
            <p className="pt-1.5">{s}</p>
          </li>
        ))}
      </ol>
    );
  }
  const Ico = tone === 'amber' ? AlertTriangle : CheckCircle2;
  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {items.map((s) => (
        <li key={s} className={`flex gap-3 rounded-2xl p-4 text-[15px] ${tone === 'amber' ? 'bg-amber-50/70' : 'bg-ice/70'}`}>
          <Ico className={`mt-0.5 h-5 w-5 shrink-0 ${tone === 'amber' ? 'text-amber-600' : 'text-electric-dark'}`} aria-hidden="true" />
          <span>{s}</span>
        </li>
      ))}
    </ul>
  );
}

export default function TreatmentDetail() {
  const { categoryId, slug } = useParams();
  const { t, pick, lang } = useLanguage();
  const tr = treatmentBySlug(slug);
  if (!tr || tr.category !== categoryId || !isTreatmentVisible(tr)) return <NotFound />;
  const cat = categoryById[tr.category];

  const crumbs = [
    { to: '/', label: t('common.home') },
    { to: '/treatments', label: t('nav.treatments') },
    { to: `/treatments/${cat.id}`, label: pick(cat, 'name') },
    { to: tr.path, label: pick(tr, 'name') },
  ];

  const has = (v) => (Array.isArray(v) ? v.length > 0 : Boolean(v));
  const sections = [
    { id: 'what', data: tr.what, title: t('treatment.what'), Icon: Info, body: <p className="text-[15.5px] leading-relaxed">{tr.what}</p> },
    { id: 'who', data: tr.who, title: t('treatment.who'), Icon: Users, body: <List items={tr.who || []} /> },
    { id: 'symptoms', data: tr.symptoms, title: t('treatment.symptoms'), Icon: Stethoscope, body: <List items={tr.symptoms || []} /> },
    { id: 'options', data: tr.options, title: t('treatment.options'), Icon: ListChecks, body: <List items={tr.options || []} /> },
    { id: 'steps', data: tr.steps, title: t('treatment.steps'), Icon: ListChecks, body: <List items={tr.steps || []} numbered /> },
    { id: 'benefits', data: tr.benefits, title: t('treatment.benefits'), Icon: Sparkles, body: <List items={tr.benefits || []} /> },
    { id: 'risks', data: tr.risks, title: t('treatment.risks'), Icon: ShieldAlert, body: <List items={tr.risks || []} tone="amber" /> },
    { id: 'aftercare', data: tr.aftercare, title: t('treatment.aftercare'), Icon: CheckCircle2, body: <List items={tr.aftercare || []} /> },
    { id: 'duration', data: tr.duration, title: t('treatment.duration'), Icon: Clock, body: <p className="rounded-2xl bg-ice/70 p-5 text-[15.5px]">{tr.duration}</p> },
  ].filter((s) => has(s.data));

  const related = (tr.related || []).map(treatmentBySlug).filter(isTreatmentVisible);
  const waMsg = `Hello, I would like to enquire about ${tr.name}.`;
  const seoTitle = `${tr.name} in Erode`;

  return (
    <>
      <Seo
        title={seoTitle}
        description={`${tr.summary} Learn about ${tr.name.toLowerCase()} – procedure, benefits, risks and aftercare – at DR ALLWYN DENTAL, Erode.`}
        image={`/images/photos/${tr.image}-1280.jpg`}
        jsonLd={[breadcrumbSchema(crumbs), medicalProcedureSchema(tr), faqSchema(tr.faqs)]}
      />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow={pick(cat, 'name')}
        title={pick(tr, 'name')}
        sub={pick(tr, 'summary')}
        image={tr.image}
        badge={tr.status !== 'published' ? <DraftBadge>{t('common.draft')}</DraftBadge> : null}
      >
        <ContactActions message={waMsg} />
      </PageHero>

      <div className="container grid gap-12 pb-10 lg:grid-cols-[1fr_320px]">
        <article className="min-w-0">
          {lang === 'ta' && (
            <p className="mb-2 flex gap-2 rounded-2xl bg-ice p-4 text-sm text-royal"><Info className="h-5 w-5 shrink-0" aria-hidden="true" />{t('common.tamilPending')}</p>
          )}
          {sections.map((s) => <Section key={s.id} id={s.id} title={s.title} Icon={s.Icon}>{s.body}</Section>)}
          {tr.faqs?.length > 0 && (
            <Section id="faqs" title={t('treatment.faqs')} Icon={Info}>
              <Accordion items={tr.faqs} />
            </Section>
          )}
          <aside className="mt-6 flex gap-3 rounded-2xl bg-silver-100 p-5 text-sm text-body ring-1 ring-silver-200" aria-label="Medical disclaimer">
            <ShieldAlert className="h-5 w-5 shrink-0 text-royal" aria-hidden="true" />
            <p>{t('treatment.disclaimer')} <Link to="/medical-disclaimer" className="font-semibold text-electric-dark underline">{t('footer.disclaimer')}</Link></p>
          </aside>
        </article>

        <aside className="hidden lg:block">
          <div className="sticky top-28 space-y-5 pt-9">
            <nav className="card p-6" aria-label={t('treatment.onThisPage')}>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-royal">{t('treatment.onThisPage')}</p>
              <ul className="mt-4 space-y-2 text-sm">
                {sections.map((s) => <li key={s.id}><a href={`#${s.id}`} className="text-body hover:text-electric-dark">{s.title}</a></li>)}
                {tr.faqs?.length > 0 && <li><a href="#faqs" className="text-body hover:text-electric-dark">{t('treatment.faqs')}</a></li>}
              </ul>
            </nav>
            <div className="overflow-hidden rounded-3xl bg-navy-gradient p-6 text-white shadow-soft">
              <p className="font-heading text-lg font-bold">{t('treatment.ctaTitle')}</p>
              <p className="mt-2 text-sm text-white/80">{t('treatment.ctaText')}</p>
              <Link to={`/appointment?treatment=${encodeURIComponent(tr.name)}`} className="btn mt-5 w-full bg-white text-navy hover:bg-ice">
                {t('common.bookConsultation')} <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </aside>
      </div>

      {related.length > 0 && (
        <section className="section bg-ice/60" aria-labelledby="related-h">
          <div className="container">
            <h2 id="related-h" className="text-3xl font-extrabold">{t('common.relatedTreatments')}</h2>
            <RevealGroup className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r) => <TreatmentCard key={r.slug} item={r} />)}
            </RevealGroup>
          </div>
        </section>
      )}
      <BookingCTA title={t('treatment.ctaTitle')} text={t('treatment.ctaText')} />
    </>
  );
}
