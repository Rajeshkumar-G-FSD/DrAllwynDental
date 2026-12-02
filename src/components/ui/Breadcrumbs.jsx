import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

export default function Breadcrumbs({ items, light = false }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className={`flex flex-wrap items-center gap-1.5 text-xs font-medium ${light ? 'text-white/80' : 'text-body/80'}`}>
        {items.map((it, i) => {
          const last = i === items.length - 1;
          return (
            <li key={it.to} className="flex items-center gap-1.5">
              {i > 0 && <ChevronRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />}
              {last ? (
                <span aria-current="page" className={light ? 'text-white' : 'text-royal'}>{it.label}</span>
              ) : (
                <Link to={it.to} className="inline-flex items-center gap-1 hover:text-electric-dark">
                  {i === 0 && <Home className="h-3.5 w-3.5" aria-hidden="true" />}
                  {it.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
