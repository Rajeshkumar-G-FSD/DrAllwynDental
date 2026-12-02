import Breadcrumbs from './Breadcrumbs.jsx';
import Picture from './Picture.jsx';
import { Blob, FlowingCurves, Sparkle } from './Curves.jsx';

/** Inner-page hero: breadcrumb, H1, intro, optional photo, decorative curves. */
export default function PageHero({ breadcrumbs, eyebrow, title, accent, sub, image, children, badge }) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-ice via-white to-white pb-14 pt-8 md:pb-20 md:pt-12">
      <Blob className="absolute -left-40 -top-40 h-[420px] w-[420px] opacity-70" color="#DCEBFF" />
      <div className="bg-dots absolute right-0 top-10 h-40 w-56 opacity-60 [mask-image:linear-gradient(to_left,black,transparent)]" aria-hidden="true" />
      <FlowingCurves className="absolute inset-x-0 bottom-0 h-28 w-full opacity-70" />
      <div className="container relative">
        {breadcrumbs && <Breadcrumbs items={breadcrumbs} />}
        <div className={`mt-8 grid items-center gap-10 ${image ? 'lg:grid-cols-[1.1fr_.9fr]' : ''}`}>
          <div className="fade-up">
            {eyebrow && <p className="pill">{eyebrow}</p>}
            {badge && <div className="mt-3">{badge}</div>}
            <h1 className="mt-5 text-4xl font-extrabold leading-[1.1] md:text-5xl lg:text-[3.4rem] text-balance">
              {title} {accent && <span className="accent-text">{accent}</span>}
            </h1>
            {sub && <p className="mt-5 max-w-2xl text-base leading-relaxed md:text-lg">{sub}</p>}
            {children && <div className="mt-7">{children}</div>}
          </div>
          {image && (
            <div className="fade-up relative" style={{ animationDelay: '120ms' }}>
              <div className="absolute -inset-3 rotate-2 rounded-[2.5rem] bg-brand-gradient opacity-15" aria-hidden="true" />
              <Picture name={image} priority sizes="(min-width: 1024px) 40vw, 100vw" className="relative block overflow-hidden rounded-[2.2rem] shadow-card" imgClassName="aspect-[4/3] w-full object-cover" />
              <Sparkle className="absolute -right-2 -top-3 h-7 w-7 text-cyan-brand" />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
