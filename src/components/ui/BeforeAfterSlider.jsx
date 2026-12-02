import { useId, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage.jsx';

/** Drawn illustration of a row of teeth for demo comparisons (never a patient photo). */
export function DemoTeeth({ variant, state }) {
  const before = state === 'before';
  const teeth = [-150, -100, -50, 0, 50, 100, 150];
  const widths = [40, 44, 48, 54, 48, 44, 40];
  const fill = variant === 'whiten' && before ? '#EAD9A8' : '#FFFFFF';
  return (
    <svg viewBox="0 0 400 260" className="h-full w-full" role="img" aria-label={`Illustration: ${state}`}>
      <defs>
        <linearGradient id={`bg-${variant}-${state}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#EFF6FF" /><stop offset="1" stopColor="#DCEBFF" />
        </linearGradient>
      </defs>
      <rect width="400" height="260" fill={`url(#bg-${variant}-${state})`} />
      <path d="M30 95 Q200 40 370 95 L370 120 Q200 80 30 120Z" fill="#F4A7B0" />
      {teeth.map((x, i) => {
        if (variant === 'implant' && before && i === 4) return null;
        let dx = x;
        let rot = 0;
        let dy = 0;
        if (variant === 'align' && before) { rot = [8, -10, 12, -6, 14, -8, 6][i]; dy = [6, -4, 8, 0, -6, 6, 2][i]; }
        if (variant === 'gap' && before) dx = x + (x < 0 ? -10 : x > 0 ? 10 : 0) + (x === 0 ? 12 : 0);
        const w = widths[i] - 6;
        return (
          <g key={i} transform={`translate(${200 + dx} ${150 + dy}) rotate(${rot})`}>
            <rect x={-w / 2} y={-40} width={w} height={78} rx={14} fill={fill} stroke="#B9D6FF" strokeWidth="2" />
            <rect x={-w / 2 + 6} y={-32} width={6} height={40} rx={3} fill="#FFFFFF" opacity=".7" />
          </g>
        );
      })}
    </svg>
  );
}

/**
 * Accessible before/after comparison. Works with mouse, touch and keyboard
 * (it is a native range input under the hood).
 */
export default function BeforeAfterSlider({ item, className = '' }) {
  const { t } = useLanguage();
  const [pos, setPos] = useState(50);
  const id = useId();
  const layer = (state) =>
    item.demo ? <DemoTeeth variant={item.demo} state={state} /> : (
      <img src={state === 'before' ? item.before : item.after} alt={`${item.title} – ${state}`} className="h-full w-full object-cover" loading="lazy" draggable="false" />
    );
  return (
    <div className={`relative aspect-[400/260] select-none overflow-hidden rounded-3xl bg-ice ${className}`}>
      <div className="absolute inset-0">{layer('after')}</div>
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>{layer('before')}</div>
      <span className="absolute left-3 top-3 rounded-full bg-navy/80 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">{t('gallery.before')}</span>
      <span className="absolute right-3 top-3 rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-navy">{t('gallery.after')}</span>
      <div className="pointer-events-none absolute inset-y-0 w-0.5 bg-white shadow-[0_0_0_1px_rgba(0,59,128,.2)]" style={{ left: `${pos}%` }}>
        <span className="absolute left-1/2 top-1/2 grid h-11 w-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-royal shadow-card ring-2 ring-electric/40">
          <MoveHorizontal className="h-5 w-5" aria-hidden="true" />
        </span>
      </div>
      <label htmlFor={id} className="sr-only">{t('gallery.drag')}</label>
      <input
        id={id}
        type="range"
        min="0"
        max="100"
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
      />
    </div>
  );
}
