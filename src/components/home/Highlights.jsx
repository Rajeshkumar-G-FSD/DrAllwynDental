import { ClipboardList, Languages, ShieldCheck, Users } from 'lucide-react';
import clinic from '../../config/clinic.js';
import { useLanguage } from '../../hooks/useLanguage.jsx';
import { RevealGroup, RevealItem } from '../ui/Reveal.jsx';

const ICONS = [ClipboardList, ShieldCheck, Users, Languages];

/**
 * Clinic highlights. Uses verified statistics from clinic.verified.highlights
 * when supplied; otherwise shows non-numerical service commitments.
 */
export default function Highlights() {
  const { t, pick } = useLanguage();
  const verified = clinic.verified.highlights;
  return (
    <section id="highlights" className="relative z-10 -mt-14 scroll-mt-28" aria-label="Clinic highlights">
      <div className="container">
        <RevealGroup className="glass grid gap-px overflow-hidden rounded-[2rem] bg-silver-200/60 shadow-card sm:grid-cols-2 lg:grid-cols-4">
          {(verified.length ? verified : t('highlights')).map((h, i) => {
            const Icon = ICONS[i % ICONS.length];
            return (
              <RevealItem key={i} className="flex items-start gap-4 bg-white/90 p-6">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-ice text-royal ring-1 ring-royal-100">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-heading text-base font-bold text-navy">{h.value ? `${h.value} ${pick(h, 'label')}` : h.title}</p>
                  {h.text && <p className="mt-1 text-sm text-body/90">{h.text}</p>}
                </div>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </div>
    </section>
  );
}
