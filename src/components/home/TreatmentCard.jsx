import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage.jsx';
import { categoryById } from '../../data/treatments/index.js';
import { getIcon } from '../../utils/icons.js';
import { RevealItem } from '../ui/Reveal.jsx';

/** Service card styled after the reference design: icon, title, short text, arrow button. */
export default function TreatmentCard({ item, to, icon, title, text }) {
  const { pick } = useLanguage();
  const Icon = getIcon(icon || categoryById[item?.category]?.icon);
  const href = to || item.path;
  const name = title || pick(item, 'name');
  return (
    <RevealItem className="h-full">
      <Link
        to={href}
        className="group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-white/80 p-6 shadow-card ring-1 ring-silver-200/80 backdrop-blur transition-all duration-500 hover:-translate-y-1.5 hover:shadow-glow hover:ring-electric/30"
      >
        <span className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-ice transition-transform duration-500 group-hover:scale-150" aria-hidden="true" />
        <span className="relative grid h-14 w-14 place-items-center rounded-2xl bg-white text-royal shadow-soft ring-1 ring-royal-100 transition-colors duration-500 group-hover:bg-royal group-hover:text-white">
          <Icon className="h-7 w-7" strokeWidth={1.6} aria-hidden="true" />
        </span>
        <h3 className="relative mt-6 text-lg font-bold">{name}</h3>
        <p className="relative mt-2 flex-1 text-sm leading-relaxed text-body/90">{text || pick(item, 'summary')}</p>
        <span className="relative mt-5 grid h-10 w-10 place-items-center self-end rounded-full bg-white text-navy shadow-soft ring-1 ring-silver-200 transition-all duration-500 group-hover:bg-navy group-hover:text-white">
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
          <span className="sr-only">{name}</span>
        </span>
      </Link>
    </RevealItem>
  );
}
