import { NavLink } from 'react-router-dom';
import { CalendarCheck, Home, Phone, Stethoscope } from 'lucide-react';
import clinic, { telHref, whatsappLink } from '../../config/clinic.js';
import { useLanguage } from '../../hooks/useLanguage.jsx';
import { WhatsAppIcon } from '../ui/BrandIcons.jsx';

/** Fixed bottom bar on mobile: Home | Treatments | Call | WhatsApp | Appointment. */
export default function MobileBottomNav() {
  const { t } = useLanguage();
  const wa = whatsappLink(`Hello ${clinic.name}, I would like to enquire about an appointment.`);
  const item = 'flex flex-1 flex-col items-center justify-center gap-1 py-2 text-[10.5px] font-semibold';
  const navCls = ({ isActive }) => `${item} ${isActive ? 'text-electric-dark' : 'text-navy/80'}`;
  return (
    <nav aria-label="Quick actions" className="pb-safe fixed inset-x-0 bottom-0 z-40 border-t border-silver-200 bg-white/95 shadow-[0_-8px_30px_-12px_rgba(0,35,77,.25)] backdrop-blur-xl md:hidden">
      <div className="flex h-16 items-stretch">
        <NavLink to="/" end className={navCls}><Home className="h-5 w-5" aria-hidden="true" />{t('nav.home')}</NavLink>
        <NavLink to="/treatments" className={navCls}><Stethoscope className="h-5 w-5" aria-hidden="true" />{t('nav.treatments')}</NavLink>
        {clinic.phonePrimary && (
          <a href={telHref(clinic.phonePrimary)} className={`${item} text-navy/80`}><Phone className="h-5 w-5" aria-hidden="true" />{t('nav.call')}</a>
        )}
        {wa && (
          <a href={wa} target="_blank" rel="noopener noreferrer" className={`${item} text-[#178A45]`}><WhatsAppIcon className="h-5 w-5" />{t('nav.whatsapp')}</a>
        )}
        <NavLink to="/appointment" className={`${item} m-1.5 rounded-2xl bg-navy !text-white`}>
          <CalendarCheck className="h-5 w-5" aria-hidden="true" />{t('nav.appointment')}
        </NavLink>
      </div>
    </nav>
  );
}
