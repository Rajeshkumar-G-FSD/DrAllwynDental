import { useId, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';

export function AccordionItem({ question, children, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);
  const id = useId();
  return (
    <div className={`rounded-2xl bg-white ring-1 transition-colors ${open ? 'ring-electric/30 shadow-card' : 'ring-silver-200'}`}>
      <h3 className="!text-base">
        <button
          type="button"
          className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-heading text-[15.5px] font-bold text-navy md:px-6"
          aria-expanded={open}
          aria-controls={`${id}-panel`}
          id={`${id}-btn`}
          onClick={() => setOpen((o) => !o)}
        >
          <span>{question}</span>
          <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full transition-all duration-300 ${open ? 'rotate-45 bg-royal text-white' : 'bg-ice text-royal'}`}>
            <Plus className="h-4 w-4" aria-hidden="true" />
          </span>
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={`${id}-panel`}
            role="region"
            aria-labelledby={`${id}-btn`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="px-5 pb-5 text-[15px] leading-relaxed text-body md:px-6">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Accordion({ items, className = '' }) {
  return (
    <div className={`space-y-3 ${className}`}>
      {items.map((it, i) => (
        <AccordionItem key={it.q} question={it.q} defaultOpen={i === 0}>
          {it.a}
        </AccordionItem>
      ))}
    </div>
  );
}
