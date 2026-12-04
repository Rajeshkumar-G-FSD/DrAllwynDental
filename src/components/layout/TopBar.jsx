import { Clock, LockKeyhole, Mail, MapPin, Phone } from 'lucide-react';
import clinic, { telHref } from '../../config/clinic.js';
import { useLanguage } from '../../hooks/useLanguage.jsx';
import { formatTime } from '../../utils/format.js';
import SocialLinks from './SocialLinks.jsx';
import LanguageSwitcher from './LanguageSwitcher.jsx';

export default function TopBar() {
  const { t, pick } = useLanguage();
  const firstOpen = clinic.businessHours.find((h) => !h.closed);
  return (
    <div className="hidden bg-navy text-[12.5px] text-white/85 md:block">
      <div className="container flex h-10 items-center justify-between gap-6">
        <ul className="flex items-center gap-6">
          {clinic.phonePrimary && (
            <li>
              <a href={telHref(clinic.phonePrimary)} className="inline-flex items-center gap-2 hover:text-cyan-brand">
                <Phone className="h-3.5 w-3.5" aria-hidden="true" /> {clinic.phonePrimary}
              </a>
            </li>
          )}
          {clinic.email && (
            <li className="hidden lg:block">
              <a href={`mailto:${clinic.email}`} className="inline-flex items-center gap-2 hover:text-cyan-brand">
                <Mail className="h-3.5 w-3.5" aria-hidden="true" /> {clinic.email}
              </a>
            </li>
          )}
          <li className="inline-flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" /> {t('topbar.location')}
          </li>
          <li className="inline-flex items-center gap-2">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            {firstOpen ? `${pick(firstOpen, 'days')}: ${formatTime(firstOpen.open)} – ${formatTime(firstOpen.close)}` : t('topbar.hoursPending')}
          </li>
        </ul>
        <div className="flex items-center gap-4">
          <SocialLinks size="sm" />
          <LanguageSwitcher compact className="hidden xl:inline-flex" />
          <a href="/admin" className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 font-semibold text-white/90 transition hover:bg-white/20 hover:text-white" title="Admin panel">
            <img src={clinic.logo.emblem} alt="" width="14" height="16" className="h-4 w-auto rounded-sm bg-white/90 p-px" />
            <LockKeyhole className="h-3 w-3" aria-hidden="true" /> Admin
          </a>
        </div>
      </div>
    </div>
  );
}
