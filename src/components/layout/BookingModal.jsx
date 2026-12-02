import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage.jsx';
import AppointmentForm from '../forms/AppointmentForm.jsx';

/**
 * Site-wide booking popup. Any link to /appointment (header button, CTAs,
 * mobile bar…) opens this dialog instead of navigating. Modifier-clicks and
 * the /appointment page itself keep normal link behaviour; without JavaScript
 * the links still go to the full booking page.
 */
export default function BookingModal() {
  const { t } = useLanguage();
  const { pathname } = useLocation();
  const [state, setState] = useState(null); // { issue } when open
  const dialogRef = useRef(null);
  const lastFocus = useRef(null);

  useEffect(() => {
    const onClick = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = e.target.closest?.('a[href]');
      if (!a || a.target === '_blank') return;
      const url = new URL(a.href, window.location.origin);
      if (url.origin !== window.location.origin || url.pathname !== '/appointment') return;
      if (window.location.pathname === '/appointment') return;
      e.preventDefault();
      lastFocus.current = a;
      setState({ issue: url.searchParams.get('treatment') || '' });
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, []);

  useEffect(() => { setState(null); }, [pathname]);

  useEffect(() => {
    if (!state) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => { if (e.key === 'Escape') setState(null); };
    document.addEventListener('keydown', onKey);
    const timer = setTimeout(() => dialogRef.current?.querySelector('input:not([tabindex="-1"])')?.focus(), 50);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener('keydown', onKey);
      clearTimeout(timer);
      lastFocus.current?.focus?.();
    };
  }, [state]);

  if (typeof document === 'undefined') return null;
  return createPortal(
    <AnimatePresence>
      {state && (
        <motion.div className="fixed inset-0 z-[90] flex items-end justify-center sm:items-center sm:p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <button type="button" aria-label={t('form.close')} tabIndex={-1} className="absolute inset-0 bg-navy/60 backdrop-blur-sm" onClick={() => setState(null)} />
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="booking-modal-title"
            className="relative max-h-[92svh] w-full max-w-2xl overflow-y-auto rounded-t-3xl bg-white p-6 shadow-card sm:rounded-3xl md:p-8"
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            transition={{ type: 'spring', damping: 28, stiffness: 320 }}
          >
            <div className="mb-6 flex items-start justify-between gap-4">
              <div>
                <h2 id="booking-modal-title" className="text-2xl font-extrabold">{t('form.modalTitle')}</h2>
                <p className="mt-1 text-sm text-body">{t('form.modalSub')}</p>
              </div>
              <button type="button" onClick={() => setState(null)} className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-ice text-navy transition hover:bg-royal-100" aria-label={t('form.close')}>
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <AppointmentForm idPrefix="modal" prefill={{ issue: state.issue }} />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
