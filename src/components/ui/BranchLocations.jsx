import { Clock, MapPin, Navigation, Phone } from 'lucide-react';
import clinic, { branchDirections, branchMapEmbed, telHref } from '../../config/clinic.js';
import { useLanguage } from '../../hooks/useLanguage.jsx';
import { RevealGroup, RevealItem } from './Reveal.jsx';

/** One card per clinic branch: Google Map, address, phone, hours note, directions/call. */
export default function BranchLocations({ headingLevel: H = 'h3' }) {
  const { t, pick } = useLanguage();
  if (!clinic.branches?.length) return null;
  return (
    <RevealGroup className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {clinic.branches.map((b, i) => (
        <RevealItem as="article" key={b.id} className="card flex flex-col overflow-hidden" aria-labelledby={`branch-${b.id}`}>
          <div className="relative h-64 bg-ice">
            <iframe
              title={`Map: ${clinic.name} – ${b.name} branch`}
              src={branchMapEmbed(b)}
              className="h-full w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
            <span className="pointer-events-none absolute bottom-4 left-4 rounded-full bg-navy px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white shadow-soft">
              Branch {i + 1}
            </span>
          </div>
          <div className="flex flex-1 flex-col p-6">
            <H id={`branch-${b.id}`} className="text-lg font-bold">{pick(b, 'name')}</H>
            <ul className="mt-4 flex-1 space-y-3 text-sm">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-royal" aria-hidden="true" />
                <address className="not-italic">{b.lines.map((l) => <span key={l} className="block">{l}</span>)}</address>
              </li>
              {b.phone && (
                <li className="flex gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-royal" aria-hidden="true" />
                  <a href={telHref(b.phone)} className="font-semibold text-navy hover:text-electric-dark">{b.phone}</a>
                </li>
              )}
              {b.hoursNote && (
                <li className="flex gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-royal" aria-hidden="true" />
                  <span>{pick(b, 'hoursNote')}</span>
                </li>
              )}
            </ul>
            <div className="mt-6 flex flex-wrap gap-2">
              <a href={branchDirections(b)} target="_blank" rel="noopener noreferrer" className="btn-primary !px-5 !py-2.5">
                <Navigation className="h-4 w-4" aria-hidden="true" /> {t('common.getDirections')}
              </a>
              {b.phone && (
                <a href={telHref(b.phone)} className="btn-light !px-5 !py-2.5">
                  <Phone className="h-4 w-4" aria-hidden="true" /> {t('common.callNow')}
                </a>
              )}
            </div>
          </div>
        </RevealItem>
      ))}
    </RevealGroup>
  );
}
