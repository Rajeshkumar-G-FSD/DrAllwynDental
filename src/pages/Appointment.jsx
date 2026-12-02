import { CalendarCheck, ClipboardList, MessageCircle, ShieldCheck } from 'lucide-react';
import Seo from '../components/seo/Seo.jsx';
import PageHero from '../components/ui/PageHero.jsx';
import Reveal from '../components/ui/Reveal.jsx';
import ClinicInfo from '../components/ui/ClinicInfo.jsx';
import AppointmentForm from '../components/forms/AppointmentForm.jsx';
import { useLanguage } from '../hooks/useLanguage.jsx';
import { breadcrumbSchema } from '../utils/seo.js';

const STEPS = [
  { Icon: ClipboardList, en: 'Fill in your details and choose a branch', ta: 'விவரங்களை நிரப்பி கிளையைத் தேர்ந்தெடுங்கள்' },
  { Icon: MessageCircle, en: 'Send them on WhatsApp – the clinic replies to confirm', ta: 'வாட்ஸ்அப்பில் அனுப்புங்கள் – கிளினிக் பதிலளித்து உறுதிப்படுத்தும்' },
  { Icon: CalendarCheck, en: 'Attend your confirmed appointment', ta: 'உறுதிசெய்யப்பட்ட சந்திப்புக்கு வாருங்கள்' },
];

export default function Appointment() {
  const { t, lang } = useLanguage();
  const crumbs = [{ to: '/', label: t('common.home') }, { to: '/appointment', label: t('nav.book') }];
  return (
    <>
      <Seo title="Book a Dental Appointment in Erode" description="Request a dental appointment at DR ALLWYN DENTAL, Erode. Choose your branch, dental problem and preferred date, and send the request on WhatsApp – the clinic will reply to confirm." jsonLd={breadcrumbSchema(crumbs)} />
      <PageHero breadcrumbs={crumbs} eyebrow={t('booking.eyebrow')} title={t('booking.title1')} accent={t('booking.title2')} sub={t('booking.sub')}>
        <ol className="grid gap-3 sm:grid-cols-3">
          {STEPS.map(({ Icon, en, ta }, i) => (
            <li key={en} className="glass flex items-center gap-3 rounded-2xl p-3 text-sm font-semibold text-navy shadow-soft">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-brand-gradient text-white"><Icon className="h-4 w-4" aria-hidden="true" /></span>
              <span><span className="sr-only">Step {i + 1}: </span>{lang === 'ta' ? ta : en}</span>
            </li>
          ))}
        </ol>
      </PageHero>
      <section className="section pt-2">
        <div className="container grid gap-10 lg:grid-cols-[1.4fr_.8fr]">
          <Reveal className="card p-6 md:p-10">
            <h2 className="mb-7 text-2xl font-extrabold">{t('form.title')}</h2>
            <AppointmentForm />
          </Reveal>
          <aside className="space-y-6">
            <Reveal className="card p-7"><ClinicInfo /></Reveal>
            <Reveal className="flex gap-3 rounded-3xl bg-ice p-6 text-sm text-navy">
              <ShieldCheck className="h-6 w-6 shrink-0 text-royal" aria-hidden="true" />
              <p>{t('form.messageHint')} {t('form.note')}</p>
            </Reveal>
          </aside>
        </div>
      </section>
    </>
  );
}
