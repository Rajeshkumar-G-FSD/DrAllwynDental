import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, CalendarCheck, ChevronDown, LockKeyhole, Menu, Phone, X } from 'lucide-react';
import clinic, { telHref } from '../../config/clinic.js';
import { useLanguage } from '../../hooks/useLanguage.jsx';
import useScrollPosition from '../../hooks/useScrollPosition.js';
import { treatmentsInCategory, visibleCategories, treatmentBySlug, isTreatmentVisible } from '../../data/treatments/index.js';
import { getIcon } from '../../utils/icons.js';
import Logo from '../ui/Logo.jsx';
import Picture from '../ui/Picture.jsx';
import LanguageSwitcher from './LanguageSwitcher.jsx';

export const NAV = [
  { to: '/', key: 'home', end: true },
  { to: '/about', key: 'about' },
  { to: '/treatments', key: 'treatments', mega: true },
  { to: '/doctors', key: 'doctors' },
  { to: '/smile-gallery', key: 'gallery' },
  { to: '/reviews', key: 'reviews' },
  { to: '/blog', key: 'blog' },
  { to: '/contact', key: 'contact' },
];

const linkCls = ({ isActive }) =>
  `relative whitespace-nowrap rounded-full px-3 py-2 text-[13.5px] font-semibold transition-colors ${isActive ? 'bg-navy text-white' : 'text-navy hover:bg-ice hover:text-royal'}`;

function MegaMenu({ onNavigate }) {
  const { t, pick } = useLanguage();
  const cats = visibleCategories();
  const aligner = treatmentBySlug('clear-aligners');
  return (
    <div className="grid gap-6 p-6 lg:grid-cols-[1fr_260px]">
      <div className="grid grid-cols-3 gap-x-6 gap-y-5">
        {cats.map((c) => {
          const Icon = getIcon(c.icon);
          const items = treatmentsInCategory(c.id);
          return (
            <div key={c.id}>
              <Link to={`/treatments/${c.id}`} onClick={onNavigate} className="group flex items-center gap-2 font-heading text-sm font-bold text-navy hover:text-electric-dark">
                <span className="grid h-8 w-8 place-items-center rounded-xl bg-ice text-royal transition group-hover:bg-royal group-hover:text-white">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                {pick(c, 'name')}
              </Link>
              <ul className="mt-2 space-y-1 pl-10">
                {items.slice(0, 4).map((it) => (
                  <li key={it.slug}>
                    <Link to={it.path} onClick={onNavigate} className="block text-[13px] text-body hover:text-electric-dark">
                      {pick(it, 'name')}
                    </Link>
                  </li>
                ))}
                {items.length > 4 && (
                  <li>
                    <Link to={`/treatments/${c.id}`} onClick={onNavigate} className="text-[12.5px] font-semibold text-electric-dark">
                      +{items.length - 4} more
                    </Link>
                  </li>
                )}
              </ul>
            </div>
          );
        })}
      </div>
      <div className="flex flex-col overflow-hidden rounded-3xl bg-navy-gradient text-white">
        <Picture name="clear-aligner" sizes="260px" className="block" imgClassName="h-36 w-full object-cover opacity-90" />
        <div className="flex flex-1 flex-col p-5">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-cyan-brand">{t('aligners.eyebrow')}</p>
          <p className="mt-2 font-heading text-lg font-bold leading-snug">{t('aligners.title1')}</p>
          {isTreatmentVisible(aligner) && (
            <Link to="/clear-aligners" onClick={onNavigate} className="mt-auto inline-flex items-center gap-2 pt-4 text-sm font-semibold text-cyan-brand hover:text-white">
              {t('aligners.cta')} <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          )}
          <Link to="/treatments" onClick={onNavigate} className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-white/80 hover:text-white">
            {t('nav.allTreatments')} <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}

function MobileMenu({ open, onClose, wide }) {
  const { t, pick } = useLanguage();
  const [expanded, setExpanded] = useState(false);
  const cats = visibleCategories();

  useEffect(() => {
    if (!open) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = prev; window.removeEventListener('keydown', onKey); };
  }, [open, onClose]);

  // Rendered into <body>: the header's backdrop-filter creates a containing
  // block that would otherwise clip this fixed-position panel.
  if (typeof document === 'undefined') return null;
  return createPortal(
    <AnimatePresence>
      {open && (
        <>
          <motion.div className={`fixed inset-0 z-[60] bg-navy/40 backdrop-blur-sm ${wide ? '2xl:hidden' : 'xl:hidden'}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
          <motion.nav
            id="mobile-menu"
            aria-label="Mobile navigation"
            className={`fixed inset-y-0 right-0 z-[70] flex w-[88%] max-w-sm flex-col bg-white shadow-2xl ${wide ? '2xl:hidden' : 'xl:hidden'}`}
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 280 }}
          >
            <div className="flex items-center justify-between border-b border-silver-200 px-5 py-4">
              <Logo />
              <button type="button" onClick={onClose} className="grid h-10 w-10 place-items-center rounded-full bg-ice text-royal" aria-label={t('nav.close')}>
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-5 py-4">
              <LanguageSwitcher className="mb-4" />
              <ul className="space-y-1">
                {NAV.map((item) =>
                  item.mega ? (
                    <li key={item.to}>
                      <button
                        type="button"
                        className="flex w-full items-center justify-between rounded-2xl px-4 py-3 text-left font-semibold text-navy hover:bg-ice"
                        aria-expanded={expanded}
                        onClick={() => setExpanded((v) => !v)}
                      >
                        {t(`nav.${item.key}`)}
                        <ChevronDown className={`h-4 w-4 transition-transform ${expanded ? 'rotate-180' : ''}`} aria-hidden="true" />
                      </button>
                      <AnimatePresence initial={false}>
                        {expanded && (
                          <motion.ul initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden pl-4">
                            <li><NavLink to="/treatments" end onClick={onClose} className="block rounded-xl px-4 py-2 text-sm font-semibold text-electric-dark">{t('nav.allTreatments')}</NavLink></li>
                            {isTreatmentVisible(treatmentBySlug('clear-aligners')) && (
                              <li><NavLink to="/clear-aligners" onClick={onClose} className="block rounded-xl px-4 py-2 text-sm text-body hover:bg-ice">{t('nav.clearAligners')}</NavLink></li>
                            )}
                            {cats.map((c) => (
                              <li key={c.id}>
                                <NavLink to={`/treatments/${c.id}`} onClick={onClose} className="block rounded-xl px-4 py-2 text-sm text-body hover:bg-ice">{pick(c, 'name')}</NavLink>
                              </li>
                            ))}
                          </motion.ul>
                        )}
                      </AnimatePresence>
                    </li>
                  ) : (
                    <li key={item.to}>
                      <NavLink to={item.to} end={item.end} onClick={onClose} className={({ isActive }) => `block rounded-2xl px-4 py-3 font-semibold ${isActive ? 'bg-ice text-royal' : 'text-navy hover:bg-ice'}`}>
                        {t(`nav.${item.key}`)}
                      </NavLink>
                    </li>
                  ),
                )}
              </ul>
            </div>
            <div className="space-y-3 border-t border-silver-200 p-5">
              <Link to="/appointment" onClick={onClose} className="btn-primary w-full">
                <CalendarCheck className="h-4 w-4" aria-hidden="true" /> {t('nav.book')}
              </Link>
              {clinic.phonePrimary && (
                <a href={telHref(clinic.phonePrimary)} className="btn-light w-full">
                  <Phone className="h-4 w-4" aria-hidden="true" /> {clinic.phonePrimary}
                </a>
              )}
              <a href="/admin" className="flex items-center justify-center gap-2 rounded-full py-2 text-sm font-semibold text-royal hover:bg-ice">
                <img src={clinic.logo.emblem} alt="" width="16" height="18" className="h-[18px] w-auto" />
                <LockKeyhole className="h-3.5 w-3.5" aria-hidden="true" /> Admin Panel
              </a>
            </div>
          </motion.nav>
        </>
      )}
    </AnimatePresence>,
    document.body,
  );
}

export default function Header() {
  const { t, lang } = useLanguage();
  // Tamil labels are longer, so the full desktop nav needs a wider screen.
  const wide = lang === 'ta';
  const y = useScrollPosition();
  const { pathname } = useLocation();
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeTimer = useRef();
  const megaRef = useRef(null);

  useEffect(() => { setMegaOpen(false); setMobileOpen(false); }, [pathname]);

  useEffect(() => {
    if (!megaOpen) return undefined;
    const onKey = (e) => e.key === 'Escape' && setMegaOpen(false);
    const onClick = (e) => megaRef.current && !megaRef.current.contains(e.target) && setMegaOpen(false);
    window.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClick);
    return () => { window.removeEventListener('keydown', onKey); document.removeEventListener('mousedown', onClick); };
  }, [megaOpen]);

  const hoverOpenedAt = useRef(0);
  const openMega = () => {
    clearTimeout(closeTimer.current);
    if (!megaOpen) hoverOpenedAt.current = Date.now();
    setMegaOpen(true);
  };
  // A click right after hover-open should keep the menu open, not toggle it shut.
  const toggleMega = () => {
    if (Date.now() - hoverOpenedAt.current < 400) return;
    setMegaOpen((v) => !v);
  };
  const closeMegaSoon = () => { closeTimer.current = setTimeout(() => setMegaOpen(false), 160); };
  const scrolled = y > 12;
  const treatmentsActive = pathname.startsWith('/treatments') || pathname === '/clear-aligners';

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/85 shadow-soft backdrop-blur-xl' : 'bg-white/60 backdrop-blur-md'}`}>
      <div className={`container flex items-center justify-between gap-4 transition-all duration-300 ${scrolled ? 'h-16' : 'h-20'}`}>
        <Logo />

        <nav aria-label="Main navigation" className={wide ? 'hidden 2xl:block' : 'hidden xl:block'} ref={megaRef}>
          <ul className="flex items-center gap-0.5 rounded-full bg-white/70 p-1 ring-1 ring-silver-200/80">
            {NAV.map((item) =>
              item.mega ? (
                <li key={item.to} className="static" onMouseEnter={openMega} onMouseLeave={closeMegaSoon}>
                  <button
                    type="button"
                    className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full px-3 py-2 text-[13.5px] font-semibold transition-colors ${treatmentsActive ? 'bg-navy text-white' : 'text-navy hover:bg-ice hover:text-royal'}`}
                    aria-expanded={megaOpen}
                    aria-controls="mega-menu"
                    onClick={toggleMega}
                  >
                    {t(`nav.${item.key}`)}
                    <ChevronDown className={`h-3.5 w-3.5 transition-transform ${megaOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
                  </button>
                  <AnimatePresence>
                    {megaOpen && (
                      // Outer wrapper centres the panel; the inner motion element only animates y,
                      // so Framer's transform never overrides the centring.
                      <div className="absolute inset-x-0 top-full z-50 flex justify-center px-6">
                        <motion.div
                          id="mega-menu"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 8 }}
                          transition={{ duration: 0.22 }}
                          className="mt-2 w-full max-w-[1040px] overflow-hidden rounded-[2rem] bg-white shadow-2xl ring-1 ring-silver-200"
                        >
                          <MegaMenu onNavigate={() => setMegaOpen(false)} />
                        </motion.div>
                      </div>
                    )}
                  </AnimatePresence>
                </li>
              ) : (
                <li key={item.to}>
                  <NavLink to={item.to} end={item.end} className={linkCls}>
                    {t(`nav.${item.key}`)}
                  </NavLink>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSwitcher className="hidden sm:inline-flex xl:hidden" />
          <Link to="/appointment" className="btn-primary hidden whitespace-nowrap !px-5 !py-2.5 md:inline-flex">
            <CalendarCheck className="h-4 w-4" aria-hidden="true" /> {t('nav.book')}
          </Link>
          <button
            type="button"
            className={`grid h-11 w-11 place-items-center rounded-full bg-navy text-white ${wide ? '2xl:hidden' : 'xl:hidden'}`}
            aria-label={t('nav.menu')}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            onClick={() => setMobileOpen(true)}
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>
      <MobileMenu open={mobileOpen} wide={wide} onClose={() => setMobileOpen(false)} />
    </header>
  );
}
