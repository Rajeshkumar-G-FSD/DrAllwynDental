import { FileWarning } from 'lucide-react';
import Seo from '../../components/seo/Seo.jsx';
import PageHero from '../../components/ui/PageHero.jsx';
import { policies } from '../../data/policies.js';
import { useLanguage } from '../../hooks/useLanguage.jsx';
import { breadcrumbSchema } from '../../utils/seo.js';
import { formatDate } from '../../utils/format.js';

export default function PolicyPage({ pageId }) {
  const { t, lang } = useLanguage();
  const page = policies[pageId];
  const crumbs = [{ to: '/', label: t('common.home') }, { to: `/${pageId}`, label: page.title }];
  return (
    <>
      <Seo title={page.title} description={page.seo} jsonLd={breadcrumbSchema(crumbs)} />
      <PageHero breadcrumbs={crumbs} title={page.title} sub={`${t('common.updated')}: ${formatDate(page.updated, lang)}`} />
      <section className="pb-20">
        <div className="container max-w-3xl">
          <p className="mb-8 flex gap-3 rounded-2xl bg-amber-50 p-5 text-sm text-amber-900 ring-1 ring-amber-200">
            <FileWarning className="h-5 w-5 shrink-0" aria-hidden="true" />
            Draft for review – this policy must be reviewed and approved by the clinic and its legal adviser before publication. Items in [square brackets] need completing.
          </p>
          <div className="prose-dental">
            {page.body.map((b, i) => {
              if (b.h) return <h2 key={i}>{b.h}</h2>;
              if (b.ul) return <ul key={i}>{b.ul.map((x) => <li key={x}>{x}</li>)}</ul>;
              return <p key={i}>{b.p}</p>;
            })}
          </div>
        </div>
      </section>
    </>
  );
}
