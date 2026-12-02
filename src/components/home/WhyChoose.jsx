import { BadgeCheck, ClipboardList, HandHeart, Leaf, MapPin, Users } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage.jsx';
import SectionHeading from '../ui/SectionHeading.jsx';
import { RevealGroup, RevealItem } from '../ui/Reveal.jsx';

const ICONS = [BadgeCheck, ClipboardList, HandHeart, Leaf, Users, MapPin];

export default function WhyChoose() {
  const { t } = useLanguage();
  return (
    <section className="section relative bg-gradient-to-b from-white to-ice/60" aria-label={t('why.eyebrow')}>
      <div className="container">
        <SectionHeading eyebrow={t('why.eyebrow')} title1={t('why.title1')} title2={t('why.title2')} />
        <RevealGroup className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {t('why.items').map((it, i) => {
            const Icon = ICONS[i];
            return (
              <RevealItem key={it.title} className="card group flex gap-5 p-6 transition hover:-translate-y-1 hover:shadow-glow">
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-brand-gradient text-white shadow-glow transition-transform duration-500 group-hover:rotate-6">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-lg font-bold">{it.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed">{it.text}</p>
                </div>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </div>
    </section>
  );
}
