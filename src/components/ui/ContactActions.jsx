import { Link } from 'react-router-dom';
import { CalendarCheck, Phone } from 'lucide-react';
import clinic, { telHref, whatsappLink } from '../../config/clinic.js';
import { useLanguage } from '../../hooks/useLanguage.jsx';
import { WhatsAppIcon } from './BrandIcons.jsx';

/** Book / WhatsApp / Call buttons. WhatsApp and Call only render when configured. */
export default function ContactActions({ message, bookLabel, showBook = true, className = '' }) {
  const { t } = useLanguage();
  const wa = whatsappLink(message || `Hello ${clinic.name}, I would like to make an enquiry.`);
  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`}>
      {showBook && (
        <Link to="/appointment" className="btn-primary">
          <CalendarCheck className="h-4 w-4" aria-hidden="true" /> {bookLabel || t('common.bookConsultation')}
        </Link>
      )}
      {wa && (
        <a href={wa} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
          <WhatsAppIcon className="h-4 w-4" /> {t('common.whatsappEnquiry')}
        </a>
      )}
      {clinic.phonePrimary && (
        <a href={telHref(clinic.phonePrimary)} className="btn-light">
          <Phone className="h-4 w-4" aria-hidden="true" /> {t('common.callNow')}
        </a>
      )}
    </div>
  );
}
