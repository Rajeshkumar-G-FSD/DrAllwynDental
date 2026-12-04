import clinic from '../config/clinic.js';

export function AdminShell({ children }) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-ice via-white to-royal-100/60">
      <div className="absolute -left-40 -top-40 h-96 w-96 rounded-full bg-electric/10 blur-3xl" aria-hidden="true" />
      <div className="absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-cyan-brand/10 blur-3xl" aria-hidden="true" />
      <div className="relative">{children}</div>
    </div>
  );
}

export function BrandMark({ size = 'lg' }) {
  const big = size === 'lg';
  return (
    <div className={`flex ${big ? 'flex-col' : ''} items-center gap-3 text-center`}>
      <picture>
        <source type="image/avif" srcSet={clinic.logo.emblemLargeAvif} />
        <img src={clinic.logo.emblemLarge} alt="" width="572" height="640" className={big ? 'h-24 w-auto drop-shadow-[0_15px_25px_rgba(0,59,128,0.25)]' : 'h-10 w-auto'} />
      </picture>
      <div className={big ? '' : 'text-left leading-tight'}>
        <p className={`font-heading font-extrabold tracking-wide text-royal ${big ? 'text-2xl' : 'text-base'}`} style={{ fontVariant: 'small-caps' }}>{clinic.name}</p>
        <p className={`font-heading font-bold uppercase tracking-[0.3em] text-electric-dark ${big ? 'mt-1 text-xs' : 'text-[10px]'}`}>Admin Panel</p>
      </div>
    </div>
  );
}

