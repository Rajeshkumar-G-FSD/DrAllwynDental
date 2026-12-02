import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Cookie } from 'lucide-react';
import { analyticsEnabled, getConsent, loadAnalytics, setConsent } from '../../services/analytics.js';
import { useLanguage } from '../../hooks/useLanguage.jsx';

/** Consent banner – only shown when analytics is configured. */
export default function CookieBanner() {
  const { t } = useLanguage();
  const [show, setShow] = useState(false);
  useEffect(() => {
    if (!analyticsEnabled()) return;
    const c = getConsent();
    if (c === 'granted') loadAnalytics();
    else if (!c) setShow(true);
  }, []);
  const choose = (v) => { setConsent(v); setShow(false); };
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          role="dialog"
          aria-live="polite"
          aria-label="Cookie consent"
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 40, opacity: 0 }}
          className="fixed inset-x-3 bottom-20 z-[55] mx-auto max-w-2xl rounded-3xl bg-white p-5 shadow-2xl ring-1 ring-silver-200 md:bottom-6"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <Cookie className="h-8 w-8 shrink-0 text-royal" aria-hidden="true" />
            <p className="flex-1 text-sm">
              {t('cookie.text')} <Link to="/cookie-policy" className="font-semibold text-electric-dark underline">{t('cookie.policy')}</Link>
            </p>
            <div className="flex gap-2">
              <button type="button" className="btn-light !px-4 !py-2" onClick={() => choose('denied')}>{t('cookie.decline')}</button>
              <button type="button" className="btn-primary !px-4 !py-2" onClick={() => choose('granted')}>{t('cookie.accept')}</button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
