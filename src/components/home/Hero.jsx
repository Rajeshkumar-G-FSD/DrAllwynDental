import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, HeartHandshake, ShieldCheck, Stethoscope } from 'lucide-react';
import clinic from '../../config/clinic.js';
import { useLanguage } from '../../hooks/useLanguage.jsx';
import { ease } from '../../animations/variants.js';
import Picture from '../ui/Picture.jsx';
import { FlowingCurves, Sparkle } from '../ui/Curves.jsx';

/**
 * Word-by-word reveal using a pure CSS animation (transform only), so the
 * headline paints immediately from the prerendered HTML – good for LCP and
 * for visitors without JavaScript. Disabled under prefers-reduced-motion.
 */
function RevealWords({ text, className = '', wordClassName = '', offset = 0 }) {
  return (
    <span className={`block ${className}`}>
      {text.split(' ').map((w, i) => (
        <span key={`${w}-${i}`} className="inline-block overflow-hidden pb-1 align-bottom">
          <span className={`word-rise inline-block ${wordClassName}`} style={{ animationDelay: `${(offset + i) * 70}ms` }}>
            {w}&nbsp;
          </span>
        </span>
      ))}
    </span>
  );
}

export default function Hero() {
  const { t, lang } = useLanguage();
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const toothY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -90]);
  const blobY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 60]);

  return (
    <section ref={ref} className="relative overflow-hidden bg-gradient-to-b from-white via-ice/60 to-white" aria-labelledby="hero-title">
      {/* Decorative background */}
      <div className="absolute -left-32 top-20 h-72 w-72 rounded-full bg-royal-100/60 blur-3xl" aria-hidden="true" />
      <div className="bg-dots absolute bottom-24 left-0 h-40 w-64 opacity-50 [mask-image:linear-gradient(to_right,black,transparent)]" aria-hidden="true" />
      <FlowingCurves className="absolute inset-x-0 bottom-0 h-40 w-full md:h-56" />

      <div className="container relative grid min-h-[calc(100svh-7.5rem)] items-center gap-10 pb-24 pt-10 lg:grid-cols-[1.05fr_.95fr] lg:pb-28 lg:pt-6">
        {/* Copy */}
        <div className="relative z-10">
          <p className="pill fade-up">
            <span className="h-1.5 w-1.5 rounded-full bg-electric" aria-hidden="true" />
            {t('hero.eyebrow')}
          </p>
          <h1 id="hero-title" key={lang} className={`mt-6 font-extrabold ${lang === 'ta' ? 'text-[2.1rem] leading-[1.3] sm:text-5xl lg:text-[3.1rem]' : 'text-[2.6rem] leading-[1.05] sm:text-6xl lg:text-[4.1rem]'}`}>
            <RevealWords text={t('hero.title1')} />
            <RevealWords text={t('hero.title2')} offset={t('hero.title1').split(' ').length} className="italic" wordClassName="accent-text" />
          </h1>
          <p className="fade-up mt-6 max-w-xl text-base leading-relaxed text-body md:text-lg" style={{ animationDelay: '250ms' }}>
            {t('hero.sub')}
          </p>
          <div className="fade-up mt-8 flex flex-wrap gap-3" style={{ animationDelay: '400ms' }}>
            <Link to="/appointment" className="btn-primary !px-7 !py-3.5">
              {t('hero.ctaPrimary')} <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link to="/treatments" className="btn-light !px-7 !py-3.5">
              <span className="grid h-6 w-6 place-items-center rounded-full bg-navy text-white"><Stethoscope className="h-3.5 w-3.5" aria-hidden="true" /></span>
              {t('hero.ctaSecondary')}
            </Link>
          </div>
          <motion.ul className="mt-9 flex flex-wrap gap-3 text-sm font-semibold text-navy" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8, duration: 0.8 }}>
            <li className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 shadow-soft">
              <HeartHandshake className="h-4 w-4 text-electric-dark" aria-hidden="true" /> {t('hero.badge1')}
            </li>
            <li className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 shadow-soft">
              <ShieldCheck className="h-4 w-4 text-electric-dark" aria-hidden="true" /> {t('hero.badge2')}
            </li>
          </motion.ul>
        </div>

        {/* Visual */}
        <div className="relative mx-auto aspect-square w-full max-w-[560px]">
          <motion.div style={{ y: blobY }} className="absolute inset-[6%] rounded-[45%_55%_52%_48%/48%_42%_58%_52%] bg-gradient-to-br from-royal-100 via-ice to-white shadow-[inset_0_0_80px_rgba(0,123,255,.15)]" aria-hidden="true" />
          <motion.div
            className="absolute inset-[6%] rounded-[45%_55%_52%_48%/48%_42%_58%_52%] ring-1 ring-white"
            animate={reduce ? undefined : { rotate: [0, 6, 0] }}
            transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
            aria-hidden="true"
          />
          {/* Floating 3D tooth emblem from the logo */}
          <motion.div style={{ y: toothY }} className="absolute inset-0 grid place-items-center">
            <motion.picture
              className="block w-[64%] animate-float drop-shadow-[0_30px_40px_rgba(0,59,128,0.25)]"
              initial={{ opacity: 0, scale: 0.85, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 1.1, ease, delay: 0.2 }}
            >
              <source type="image/avif" srcSet={clinic.logo.emblemLargeAvif} />
              <img src={clinic.logo.emblemLarge} alt="" width="572" height="640" fetchpriority="high" className="h-auto w-full" />
            </motion.picture>
          </motion.div>
          <Sparkle className="absolute right-[14%] top-[12%] h-8 w-8 text-cyan-brand" />
          <Sparkle className="absolute left-[12%] top-[30%] h-5 w-5 text-electric-dark [animation-delay:1s]" />
          <Sparkle className="absolute bottom-[26%] right-[8%] h-4 w-4 text-royal [animation-delay:2s]" />

          {/* Script tagline */}
          <motion.p
            className="absolute -top-1 left-[4%] -rotate-6 font-heading text-lg font-bold italic text-royal sm:text-xl"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
          >
            {lang === 'ta' ? clinic.taglineTa : clinic.tagline}
            <svg className="mt-1 h-3 w-40" viewBox="0 0 160 12" aria-hidden="true"><path d="M2 9 C 40 2, 90 2, 158 7" stroke="#00C6FF" strokeWidth="2.5" fill="none" strokeLinecap="round" /></svg>
          </motion.p>

          {/* Photo card */}
          <motion.div
            className="absolute bottom-[2%] left-0 w-[46%] sm:left-[-4%]"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.8, ease }}
          >
            <div className="glass overflow-hidden rounded-[1.75rem] p-1.5 shadow-card">
              <Picture name="hero-smile" priority sizes="(min-width: 1024px) 260px, 45vw" className="block overflow-hidden rounded-[1.4rem]" imgClassName="aspect-[4/3] w-full object-cover object-[center_42%]" />
            </div>
          </motion.div>
          <motion.div
            className="glass absolute bottom-[10%] right-0 flex items-center gap-3 rounded-2xl px-4 py-3 shadow-card sm:right-[-2%]"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.1, duration: 0.7, ease }}
          >
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-gradient text-white"><ShieldCheck className="h-5 w-5" aria-hidden="true" /></span>
            <span className="text-sm font-bold leading-tight text-navy">
              {t('welcome.badge')}
              <span className="block text-xs font-medium text-body">{t('topbar.location')}</span>
            </span>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <a href="#highlights" className="absolute bottom-20 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.25em] text-royal md:flex" aria-label="Scroll to content">
        <span className="flex h-10 w-6 justify-center rounded-full border-2 border-royal/40 pt-2">
          <span className="h-2 w-1 animate-scrolldot rounded-full bg-electric" />
        </span>
        {t('hero.scroll')}
      </a>
    </section>
  );
}
