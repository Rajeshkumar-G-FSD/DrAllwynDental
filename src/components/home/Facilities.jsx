import clinic from '../../config/clinic.js';
import { facilities } from '../../data/facilities.js';
import { useLanguage } from '../../hooks/useLanguage.jsx';
import { getIcon } from '../../utils/icons.js';
import SectionHeading from '../ui/SectionHeading.jsx';
import Picture from '../ui/Picture.jsx';
import DraftBadge from '../ui/DraftBadge.jsx';
import Reveal, { RevealGroup, RevealItem } from '../ui/Reveal.jsx';

export const visibleFacilities = () => facilities.filter((f) => f.verified || clinic.showDrafts);

export default function Facilities({ withHeading = true }) {
  const { t, pick } = useLanguage();
  const list = visibleFacilities();
  if (!list.length) return null;
  return (
    <section className="section relative overflow-hidden bg-ice/60" aria-label={t('facilities.eyebrow')}>
      <div className="container grid items-center gap-12 lg:grid-cols-[.9fr_1.1fr]">
        <Reveal className="relative">
          <div className="grid grid-cols-2 gap-4">
            <Picture name="clinic-room" sizes="(min-width: 1024px) 22vw, 50vw" className="col-span-2 block overflow-hidden rounded-[2rem] shadow-card" imgClassName="aspect-[16/10] w-full object-cover" />
            <Picture name="digital-scan" sizes="(min-width: 1024px) 18vw, 50vw" className="block overflow-hidden rounded-[1.5rem] shadow-card" imgClassName="aspect-square w-full object-cover" />
            <Picture name="xray-review" sizes="(min-width: 1024px) 18vw, 50vw" className="block overflow-hidden rounded-[1.5rem] shadow-card" imgClassName="aspect-square w-full object-cover" />
          </div>
          <p className="mt-3 text-[11px] text-body/70">Representative photography – to be replaced with photographs of the clinic.</p>
        </Reveal>
        <div>
          {withHeading && <SectionHeading align="left" eyebrow={t('facilities.eyebrow')} title1={t('facilities.title1')} title2={t('facilities.title2')} />}
          <RevealGroup as="ul" className="mt-8 grid gap-4 sm:grid-cols-2">
            {list.map((f) => {
              const Icon = getIcon(f.icon);
              return (
                <RevealItem as="li" key={f.id} className="rounded-2xl bg-white p-5 shadow-card ring-1 ring-silver-200/70">
                  <div className="flex items-center gap-3">
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-ice text-royal"><Icon className="h-5 w-5" aria-hidden="true" /></span>
                    <h3 className="text-[15px] font-bold">{pick(f, 'title')}</h3>
                  </div>
                  <p className="mt-3 text-sm">{pick(f, 'text')}</p>
                  {!f.verified && <DraftBadge className="mt-3">{t('common.pendingVerification')}</DraftBadge>}
                </RevealItem>
              );
            })}
          </RevealGroup>
        </div>
      </div>
    </section>
  );
}
