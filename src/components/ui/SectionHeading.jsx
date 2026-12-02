import Reveal from './Reveal.jsx';

export default function SectionHeading({ eyebrow, title1, title2, sub, align = 'center', as: H = 'h2', className = '', light = false }) {
  const center = align === 'center';
  return (
    <Reveal className={`${center ? 'mx-auto text-center' : ''} max-w-3xl ${className}`}>
      {eyebrow && (
        <p className={`eyebrow ${center ? 'justify-center' : ''} ${light ? '!text-cyan-brand' : ''}`}>
          <span className={`h-px w-8 ${light ? 'bg-cyan-brand/60' : 'bg-royal/40'}`} aria-hidden="true" />
          {eyebrow}
          {center && <span className={`h-px w-8 ${light ? 'bg-cyan-brand/60' : 'bg-royal/40'}`} aria-hidden="true" />}
        </p>
      )}
      <H className={`mt-4 text-3xl font-extrabold leading-tight md:text-[2.6rem] md:leading-[1.15] text-balance ${light ? '!text-white' : ''}`}>
        {title1}{' '}
        {title2 && <span className={light ? 'text-cyan-brand' : 'accent-text'}>{title2}</span>}
      </H>
      {sub && <p className={`mt-4 text-base md:text-lg ${light ? 'text-white/75' : 'text-body/90'}`}>{sub}</p>}
    </Reveal>
  );
}
