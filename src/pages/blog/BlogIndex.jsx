import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import Seo from '../../components/seo/Seo.jsx';
import PageHero from '../../components/ui/PageHero.jsx';
import BlogCard from '../../components/ui/BlogCard.jsx';
import BookingCTA from '../../components/ui/BookingCTA.jsx';
import { RevealGroup } from '../../components/ui/Reveal.jsx';
import { blogCategories, visiblePosts } from '../../data/blog.js';
import { useLanguage } from '../../hooks/useLanguage.jsx';
import { breadcrumbSchema } from '../../utils/seo.js';

export default function BlogIndex() {
  const { t } = useLanguage();
  const [cat, setCat] = useState('all');
  const [q, setQ] = useState('');
  const posts = visiblePosts();
  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    return posts.filter((p) => (cat === 'all' || p.category === cat) && (!term || `${p.title} ${p.excerpt} ${p.category}`.toLowerCase().includes(term)));
  }, [posts, cat, q]);
  const crumbs = [{ to: '/', label: t('common.home') }, { to: '/blog', label: t('nav.blog') }];
  return (
    <>
      <Seo title="Dental Health Blog" description="Dental health articles from DR ALLWYN DENTAL, Erode – oral hygiene, clear aligners, root canal treatment, implants, children's teeth, gum health and dental emergencies." jsonLd={breadcrumbSchema(crumbs)} />
      <PageHero breadcrumbs={crumbs} eyebrow={t('blog.eyebrow')} title={t('blog.title1')} accent={t('blog.title2')} />
      <section className="section pt-2">
        <div className="container">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
              {['all', ...blogCategories()].map((c) => (
                <button key={c} type="button" onClick={() => setCat(c)} aria-pressed={cat === c}
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition ${cat === c ? 'bg-navy text-white' : 'bg-white text-navy ring-1 ring-silver-200 hover:ring-electric/40'}`}>
                  {c === 'all' ? t('common.all') : c}
                </button>
              ))}
            </div>
            <label className="relative block w-full lg:w-80">
              <span className="sr-only">{t('common.search')}</span>
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-body/60" aria-hidden="true" />
              <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t('blog.searchPlaceholder')} className="field !rounded-full !pl-11" />
            </label>
          </div>
          {filtered.length ? (
            <RevealGroup key={`${cat}-${q}`} className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filtered.map((p) => <BlogCard key={p.slug} post={p} />)}
            </RevealGroup>
          ) : (
            <p className="card mt-10 p-10 text-center" role="status">{t('blog.none')}</p>
          )}
        </div>
      </section>
      <BookingCTA />
    </>
  );
}
