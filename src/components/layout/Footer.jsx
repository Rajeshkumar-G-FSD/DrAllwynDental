import { Link } from 'react-router-dom';
import { Clock, Mail, MapPin, Phone, LockKeyhole } from 'lucide-react';
import clinic, { formatAddress, telHref } from '../../config/clinic.js';
import { useLanguage } from '../../hooks/useLanguage.jsx';
import { popularTreatments } from '../../data/treatments/index.js';
import { formatTime } from '../../utils/format.js';
import SocialLinks from './SocialLinks.jsx';

const QUICK = [
  { to: '/about', key: 'nav.about' },
  { to: '/treatments', key: 'nav.treatments' },
  { to: '/doctors', key: 'nav.doctors' },
  { to: '/smile-gallery', key: 'nav.gallery' },
  { to: '/reviews', key: 'nav.reviews' },
  { to: '/blog', key: 'nav.blog' },
  { to: '/contact', key: 'nav.contact' },
  { to: '/appointment', key: 'nav.book' },
];

const RESOURCES = [
  { to: '/patient-information', label: 'Patient Information', labelTa: 'நோயாளர் தகவல்' },
  { to: '/first-visit', label: 'Your First Visit', labelTa: 'உங்கள் முதல் வருகை' },
  { to: '/post-treatment-care', label: 'Post-Treatment Care', labelTa: 'சிகிச்சைக்குப் பின் பராமரிப்பு' },
  { to: '/dental-emergency', label: 'Dental Emergencies', labelTa: 'பல் அவசரநிலை' },
  { to: '/faqs', label: 'Dental FAQs', labelTa: 'பல் கேள்விகள்' },
  { to: '/cancellation-policy', label: 'Cancellation Policy', labelTa: 'ரத்து கொள்கை' },
];

function Col({ title, children }) {
  return (
    <div>
      <h2 className="font-heading text-sm font-bold uppercase tracking-[0.18em] !text-white">{title}</h2>
      <div className="mt-3 h-0.5 w-10 rounded bg-gradient-to-r from-cyan-brand to-electric" aria-hidden="true" />
      <div className="mt-5">{children}</div>
    </div>
  );
}

export default function Footer() {
  const { t, pick, lang } = useLanguage();
  const popular = popularTreatments().slice(0, 6);
  return (
    <footer className="relative mt-10 overflow-hidden bg-navy pb-24 text-white/75 md:pb-0">
      <svg className="absolute inset-x-0 top-0 h-24 w-full" viewBox="0 0 1440 96" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 0h1440v34C1200 74 960 84 720 62S240 12 0 44Z" fill="#FFFFFF" />
        <path d="M0 54C240 20 480 70 720 72S1200 84 1440 40" stroke="#00C6FF" strokeOpacity=".45" strokeWidth="2" fill="none" />
      </svg>
      <div className="absolute -right-40 top-20 h-96 w-96 rounded-full bg-electric/10 blur-3xl" aria-hidden="true" />
      <div className="container relative pt-28">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.3fr_.8fr_1fr_1fr_1.1fr]">
          <div>
            <div className="inline-block rounded-3xl bg-white p-2 shadow-soft">
              <img src={clinic.logo.full} alt={`${clinic.name} logo – ${clinic.tagline}`} width="140" height="140" className="h-32 w-32 rounded-2xl" loading="lazy" />
            </div>
            <p className="mt-5 max-w-xs text-sm leading-relaxed">{t('footer.intro')}</p>
            <SocialLinks className="mt-5" />
          </div>
          <Col title={t('footer.quickLinks')}>
            <ul className="space-y-2.5 text-sm">
              {QUICK.map((q) => (
                <li key={q.to}><Link to={q.to} className="hover:text-cyan-brand">{t(q.key)}</Link></li>
              ))}
            </ul>
          </Col>
          <Col title={t('footer.popular')}>
            <ul className="space-y-2.5 text-sm">
              {popular.map((p) => (
                <li key={p.slug}><Link to={p.path} className="hover:text-cyan-brand">{pick(p, 'name')}</Link></li>
              ))}
              <li><Link to="/treatments" className="font-semibold text-cyan-brand">{t('nav.allTreatments')}</Link></li>
            </ul>
          </Col>
          <Col title={t('footer.resources')}>
            <ul className="space-y-2.5 text-sm">
              {RESOURCES.map((r) => (
                <li key={r.to}><Link to={r.to} className="hover:text-cyan-brand">{lang === 'ta' ? r.labelTa : r.label}</Link></li>
              ))}
            </ul>
          </Col>
          <Col title={t('footer.contact')}>
            <ul className="space-y-4 text-sm">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-cyan-brand" aria-hidden="true" />
                <address className="not-italic">{clinic.name}<br />{clinic.branches?.length ? clinic.branches.map((b) => <span key={b.id} className="block">{b.name}, Erode {b.postalCode}</span>) : formatAddress()}</address>
              </li>
              {clinic.phonePrimary && (
                <li className="flex gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-cyan-brand" aria-hidden="true" />
                  <span>
                    <a href={telHref(clinic.phonePrimary)} className="hover:text-white">{clinic.phonePrimary}</a>
                    {clinic.phoneAlternate && <><br /><a href={telHref(clinic.phoneAlternate)} className="hover:text-white">{clinic.phoneAlternate}</a></>}
                  </span>
                </li>
              )}
              {clinic.email && (
                <li className="flex gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-cyan-brand" aria-hidden="true" />
                  <a href={`mailto:${clinic.email}`} className="break-all hover:text-white">{clinic.email}</a>
                </li>
              )}
              <li className="flex gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-cyan-brand" aria-hidden="true" />
                {clinic.businessHours.length ? (
                  <ul className="space-y-1">
                    {clinic.businessHours.map((h) => (
                      <li key={h.days}>{pick(h, 'days')}: {h.closed ? t('location.closed') : `${formatTime(h.open)} – ${formatTime(h.close)}`}</li>
                    ))}
                  </ul>
                ) : (
                  <span>{t('location.hoursPending')}</span>
                )}
              </li>
            </ul>
          </Col>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 py-7 text-xs md:flex-row md:items-center md:justify-between">
          <p>{t('footer.rights')}</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            <li><Link to="/privacy-policy" className="hover:text-white">{t('footer.privacy')}</Link></li>
            <li><Link to="/terms" className="hover:text-white">{t('footer.terms')}</Link></li>
            <li><Link to="/medical-disclaimer" className="hover:text-white">{t('footer.disclaimer')}</Link></li>
            <li><Link to="/cookie-policy" className="hover:text-white">{t('cookie.policy')}</Link></li>
            <li><Link to="/accessibility" className="hover:text-white">Accessibility</Link></li>
            <li>
              <a href="/admin" className="inline-flex items-center gap-1.5 hover:text-white" title="Admin panel">
                <LockKeyhole className="h-3.5 w-3.5" aria-hidden="true" /> Admin
              </a>
            </li>
          </ul>
          {clinic.credit.show && (
            <p>
              {clinic.credit.text} |{' '}
              <a href={clinic.credit.url} target="_blank" rel="noopener" className="font-semibold text-cyan-brand hover:text-white">{clinic.credit.label}</a>
            </p>
          )}
        </div>
      </div>
    </footer>
  );
}
