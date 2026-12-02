import { Clock, Mail, MapPin, Navigation, Phone } from 'lucide-react';
import clinic, { formatAddress, telHref, whatsappLink } from '../../config/clinic.js';
import { useLanguage } from '../../hooks/useLanguage.jsx';
import { formatTime } from '../../utils/format.js';
import { WhatsAppIcon } from './BrandIcons.jsx';

function Row({ Icon, label, children }) {
  return (
    <li className="flex gap-4">
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-ice text-royal ring-1 ring-royal-100"><Icon className="h-5 w-5" aria-hidden="true" /></span>
      <div className="text-sm">
        <p className="font-heading font-bold text-navy">{label}</p>
        <div className="mt-0.5 text-body">{children}</div>
      </div>
    </li>
  );
}

/** Contact details that render only what has been configured. */
export default function ClinicInfo({ showActions = true }) {
  const { t, pick } = useLanguage();
  const wa = whatsappLink(`Hello ${clinic.name}, I have an enquiry.`);
  return (
    <div>
      <ul className="space-y-5">
        <Row Icon={MapPin} label={t('location.address')}>
          <address className="not-italic">{clinic.name}<br />{clinic.branches?.length ? clinic.branches.map((b) => <span key={b.id} className="block">{b.name}, Erode {b.postalCode}</span>) : formatAddress()}</address>
        </Row>
        {clinic.phonePrimary && (
          <Row Icon={Phone} label={t('location.phone')}>
            <a href={telHref(clinic.phonePrimary)} className="hover:text-electric-dark">{clinic.phonePrimary}</a>
            {clinic.phoneAlternate && <><br /><a href={telHref(clinic.phoneAlternate)} className="hover:text-electric-dark">{clinic.phoneAlternate}</a></>}
          </Row>
        )}
        {clinic.whatsapp && (
          <Row Icon={WhatsAppIcon} label="WhatsApp">
            <a href={wa} target="_blank" rel="noopener noreferrer" className="hover:text-electric-dark">+{clinic.whatsapp}</a>
          </Row>
        )}
        {clinic.email && (
          <Row Icon={Mail} label={t('location.email')}>
            <a href={`mailto:${clinic.email}`} className="break-all hover:text-electric-dark">{clinic.email}</a>
          </Row>
        )}
        <Row Icon={Clock} label={t('location.hours')}>
          {clinic.businessHours.length ? (
            <ul className="space-y-0.5">
              {clinic.businessHours.map((h) => (
                <li key={h.days} className="flex gap-3"><span className="min-w-[8rem]">{pick(h, 'days')}</span><span>{h.closed ? t('location.closed') : `${formatTime(h.open)} – ${formatTime(h.close)}`}</span></li>
              ))}
            </ul>
          ) : t('location.hoursPending')}
        </Row>
      </ul>
      {showActions && (clinic.googleMapsUrl || clinic.phonePrimary || wa) && (
        <div className="mt-7 flex flex-wrap gap-3">
          {clinic.googleMapsUrl && <a href={clinic.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="btn-primary"><Navigation className="h-4 w-4" aria-hidden="true" /> {t('common.getDirections')}</a>}
          {clinic.phonePrimary && <a href={telHref(clinic.phonePrimary)} className="btn-light"><Phone className="h-4 w-4" aria-hidden="true" /> {t('common.callNow')}</a>}
          {wa && <a href={wa} target="_blank" rel="noopener noreferrer" className="btn-whatsapp"><WhatsAppIcon className="h-4 w-4" /> WhatsApp</a>}
        </div>
      )}
    </div>
  );
}

export function MapEmbed({ className = '' }) {
  const { t } = useLanguage();
  if (!clinic.googleMapsEmbedUrl) {
    return (
      <div className={`relative grid place-items-center overflow-hidden rounded-[2rem] bg-gradient-to-br from-ice to-royal-100 p-8 text-center ${className}`}>
        <div className="bg-dots absolute inset-0 opacity-50" aria-hidden="true" />
        <div className="relative">
          <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-white text-royal shadow-card"><MapPin className="h-7 w-7" aria-hidden="true" /></span>
          <p className="mt-4 font-heading font-bold text-navy">{clinic.name} · {t('topbar.location')}</p>
          <p className="mx-auto mt-2 max-w-xs text-sm">{t('location.mapPending')}</p>
        </div>
      </div>
    );
  }
  return (
    <div className={`overflow-hidden rounded-[2rem] shadow-card ${className}`}>
      <iframe
        title={`Map showing the location of ${clinic.name}`}
        src={clinic.googleMapsEmbedUrl}
        className="h-full min-h-[320px] w-full border-0"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
    </div>
  );
}
