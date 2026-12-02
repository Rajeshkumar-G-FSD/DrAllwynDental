import { Link } from 'react-router-dom';
import clinic from '../../config/clinic.js';

/**
 * Horizontal lockup: the crown-and-tooth emblem cropped from the supplied logo,
 * next to the clinic name set in the logo's colours. Replace with an official
 * horizontal logo file when available.
 */
export default function Logo({ light = false, compact = false }) {
  return (
    <Link to="/" className="group flex items-center gap-2.5" aria-label={`${clinic.name} – home`}>
      <img
        src={clinic.logo.emblem}
        alt=""
        width="44"
        height="49"
        className={`h-11 w-auto transition-transform duration-500 group-hover:scale-105 ${light ? 'rounded-xl bg-white/95 p-0.5' : ''}`}
      />
      {!compact && (
        <span className="flex flex-col leading-none">
          <span className={`font-heading text-[17px] font-extrabold tracking-[0.04em] ${light ? 'text-white' : 'text-royal'}`} style={{ fontVariant: 'small-caps' }}>
            DR ALLWYN
          </span>
          <span className={`mt-1 flex items-center gap-1.5 font-heading text-[10.5px] font-bold tracking-[0.42em] ${light ? 'text-cyan-brand' : 'text-electric-dark'}`}>
            <span className={`h-px w-3 ${light ? 'bg-cyan-brand' : 'bg-electric'}`} aria-hidden="true" />
            DENTAL
          </span>
        </span>
      )}
    </Link>
  );
}
