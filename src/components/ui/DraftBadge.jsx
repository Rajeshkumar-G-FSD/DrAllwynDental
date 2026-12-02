import { FileClock } from 'lucide-react';

export default function DraftBadge({ children, className = '' }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-[11px] font-semibold text-amber-800 ring-1 ring-amber-200 ${className}`}>
      <FileClock className="h-3.5 w-3.5" aria-hidden="true" />
      {children}
    </span>
  );
}
