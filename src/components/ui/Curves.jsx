import { motion, useReducedMotion } from 'framer-motion';

/** Animated flowing blue curves inspired by the logo's ribbons. */
export function FlowingCurves({ className = '' }) {
  const reduce = useReducedMotion();
  const draw = (delay) => ({
    initial: { pathLength: reduce ? 1 : 0, opacity: reduce ? 1 : 0 },
    animate: { pathLength: 1, opacity: 1 },
    transition: { duration: 2.2, delay, ease: [0.22, 1, 0.36, 1] },
  });
  return (
    <svg className={`pointer-events-none ${className}`} viewBox="0 0 1440 320" fill="none" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="curveA" x1="0" x2="1">
          <stop offset="0" stopColor="#00C6FF" stopOpacity="0" />
          <stop offset=".4" stopColor="#007BFF" />
          <stop offset="1" stopColor="#003B80" />
        </linearGradient>
        <linearGradient id="curveB" x1="0" x2="1">
          <stop offset="0" stopColor="#CBD5E1" stopOpacity="0" />
          <stop offset=".5" stopColor="#CBD5E1" />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity=".2" />
        </linearGradient>
      </defs>
      <motion.path d="M0 250 C 320 120, 620 330, 960 190 S 1360 90, 1440 140" stroke="url(#curveA)" strokeWidth="3" {...draw(0.2)} />
      <motion.path d="M0 280 C 360 170, 700 330, 1010 230 S 1350 150, 1440 190" stroke="url(#curveB)" strokeWidth="6" {...draw(0.5)} />
      <motion.path d="M0 300 C 380 230, 720 320, 1060 270 S 1360 220, 1440 240" stroke="url(#curveA)" strokeOpacity=".35" strokeWidth="1.5" {...draw(0.8)} />
    </svg>
  );
}

export function Blob({ className = '', color = '#EFF6FF' }) {
  return (
    <svg className={`pointer-events-none ${className}`} viewBox="0 0 600 600" aria-hidden="true">
      <path
        fill={color}
        d="M421.5 79.6c55.4 33.7 108.6 90.5 113.3 151.9 4.7 61.5-39.1 127.5-92.8 172.1-53.8 44.6-117.5 67.7-180.7 63.3-63.2-4.4-125.9-36.4-158.4-89.3-32.5-52.9-34.8-126.8-4.4-182.8 30.4-56 93.5-94.1 157.9-112.3 64.4-18.3 109.7-36.6 165.1-2.9Z"
      />
    </svg>
  );
}

export function Sparkle({ className = '' }) {
  return (
    <svg className={`pointer-events-none animate-twinkle ${className}`} viewBox="0 0 24 24" aria-hidden="true">
      <path fill="currentColor" d="M12 0c.6 6.2 5.8 11.4 12 12-6.2.6-11.4 5.8-12 12-.6-6.2-5.8-11.4-12-12C6.2 11.4 11.4 6.2 12 0Z" />
    </svg>
  );
}
