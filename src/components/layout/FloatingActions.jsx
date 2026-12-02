import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp, CalendarCheck, Phone } from 'lucide-react';
import clinic, { telHref, whatsappLink } from '../../config/clinic.js';
import { useLanguage } from '../../hooks/useLanguage.jsx';
import useScrollPosition from '../../hooks/useScrollPosition.js';
import { WhatsAppIcon } from '../ui/BrandIcons.jsx';

/** Desktop/tablet floating contact stack (hidden on mobile, where the bottom bar is used). */
export default function FloatingActions() {
  const { t } = useLanguage();
  const y = useScrollPosition();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const wa = whatsappLink(`Hello ${clinic.name}, I would like to enquire about an appointment.`);
  const show = mounted && y > 500;
  const btn = 'group relative grid h-12 w-12 place-items-center rounded-full shadow-soft transition hover:-translate-y-0.5';
  const tip = 'pointer-events-none absolute right-14 whitespace-nowrap rounded-full bg-navy px-3 py-1.5 text-xs font-semibold text-white opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100';

  return (
    <div className="fixed bottom-6 right-5 z-40 hidden flex-col items-end gap-3 md:flex">
      {wa && (
        <a href={wa} target="_blank" rel="noopener noreferrer" className={`${btn} bg-[#1FA855] text-white`} aria-label={t('common.whatsappEnquiry')}>
          <WhatsAppIcon className="h-6 w-6" />
          <span className={tip}>{t('common.whatsappEnquiry')}</span>
        </a>
      )}
      {clinic.phonePrimary && (
        <a href={telHref(clinic.phonePrimary)} className={`${btn} bg-white text-royal ring-1 ring-silver-200`} aria-label={t('common.callNow')}>
          <Phone className="h-5 w-5" aria-hidden="true" />
          <span className={tip}>{t('common.callNow')}</span>
        </a>
      )}
      <AnimatePresence>
        {show && (
          <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }} className="flex flex-col items-end gap-3">
            <Link to="/appointment" className={`${btn} bg-brand-gradient text-white`} aria-label={t('nav.book')}>
              <CalendarCheck className="h-5 w-5" aria-hidden="true" />
              <span className={tip}>{t('nav.book')}</span>
            </Link>
            <button type="button" onClick={() => window.scrollTo({ top: 0 })} className={`${btn} bg-navy text-white`} aria-label={t('common.backToTop')}>
              <ArrowUp className="h-5 w-5" aria-hidden="true" />
              <span className={tip}>{t('common.backToTop')}</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
