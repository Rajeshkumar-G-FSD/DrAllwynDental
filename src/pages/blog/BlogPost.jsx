import { Link, useParams } from 'react-router-dom';
import { ArrowRight, Clock, Info, ShieldAlert, UserRound } from 'lucide-react';
import Seo from '../../components/seo/Seo.jsx';
import Breadcrumbs from '../../components/ui/Breadcrumbs.jsx';
import Picture from '../../components/ui/Picture.jsx';
import DraftBadge from '../../components/ui/DraftBadge.jsx';
import BlogCard from '../../components/ui/BlogCard.jsx';
import BookingCTA from '../../components/ui/BookingCTA.jsx';
import { RevealGroup } from '../../components/ui/Reveal.jsx';
import { isPostVisible, postBySlug, visiblePosts } from '../../data/blog.js';
import { isTreatmentVisible, treatmentBySlug } from '../../data/treatments/index.js';
import { useLanguage } from '../../hooks/useLanguage.jsx';
import { articleSchema, breadcrumbSchema } from '../../utils/seo.js';
import { formatDate } from '../../utils/format.js';
import NotFound from '../NotFound.jsx';

function Block({ b }) {
  if (b.h) return <h2>{b.h}</h2>;
  if (b.p) return <p>{b.p}</p>;
  if (b.ul) return <ul>{b.ul.map((i) => <li key={i}>{i}</li>)}</ul>;
  if (b.note) {
    return (
      <p className="!my-6 flex gap-3 rounded-2xl bg-ice p-5 text-navy ring-1 ring-royal-100">
        <Info className="mt-0.5 h-5 w-5 shrink-0 text-royal" aria-hidden="true" />
        <span>{b.note}</span>
      </p>
    );
  }
  return null;
}

export default function BlogPost() {
  const { slug } = useParams();
  const { t, lang } = useLanguage();
  const post = postBySlug(slug);
  if (!isPostVisible(post)) return <NotFound />;
  const crumbs = [{ to: '/', label: t('common.home') }, { to: '/blog', label: t('nav.blog') }, { to: post.path, label: post.title }];
  const related = visiblePosts().filter((p) => p.slug !== post.slug && p.category === post.category).concat(visiblePosts().filter((p) => p.slug !== post.slug && p.category !== post.category)).slice(0, 3);
  const relTreatments = (post.related || []).map(treatmentBySlug).filter(isTreatmentVisible);
  return (
    <>
      <Seo title={post.title} description={post.excerpt} type="article" image={`/images/photos/${post.image}-1280.jpg`} jsonLd={[breadcrumbSchema(crumbs), articleSchema(post)]} />
      <article>
        <header className="bg-gradient-to-b from-ice to-white pb-10 pt-8">
          <div className="container max-w-4xl">
            <Breadcrumbs items={crumbs} />
            <p className="pill mt-8">{post.category}</p>
            <h1 className="mt-5 text-3xl font-extrabold leading-tight md:text-5xl text-balance">{post.title}</h1>
            <p className="mt-5 text-lg">{post.excerpt}</p>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-body/90">
              <span className="inline-flex items-center gap-2"><UserRound className="h-4 w-4 text-royal" aria-hidden="true" />{post.author.name}</span>
              <span className="inline-flex items-center gap-2"><Clock className="h-4 w-4 text-royal" aria-hidden="true" />{post.readMins} {t('common.minutes')}</span>
              <span>{t('common.updated')}: <time dateTime={post.date}>{formatDate(post.date, lang)}</time></span>
              {post.review === 'pending' ? <DraftBadge>{t('common.pendingReview')}</DraftBadge> : <span className="font-semibold text-emerald-700">Medically reviewed by {post.review.by} on {formatDate(post.review.date, lang)}</span>}
            </div>
          </div>
        </header>
        <div className="container max-w-4xl">
          <Picture name={post.image} priority sizes="(min-width: 1024px) 900px, 100vw" className="block overflow-hidden rounded-[2rem] shadow-card" imgClassName="aspect-[16/8] w-full object-cover" />
          {lang === 'ta' && <p className="mt-6 rounded-2xl bg-ice p-4 text-sm text-royal">{t('common.tamilPending')}</p>}
          <div className="prose-dental mx-auto mt-10 max-w-3xl">
            {post.body.map((b, i) => <Block key={i} b={b} />)}
          </div>
          {relTreatments.length > 0 && (
            <div className="mx-auto mt-10 max-w-3xl rounded-3xl bg-navy-gradient p-7 text-white">
              <p className="font-heading text-lg font-bold">{t('common.relatedTreatments')}</p>
              <ul className="mt-4 flex flex-wrap gap-3">
                {relTreatments.map((r) => (
                  <li key={r.slug}><Link to={r.path} className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold hover:bg-white hover:text-navy">{r.name} <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link></li>
                ))}
              </ul>
            </div>
          )}
          <aside className="mx-auto mt-8 flex max-w-3xl gap-3 rounded-2xl bg-silver-100 p-5 text-sm ring-1 ring-silver-200" aria-label="Medical disclaimer">
            <ShieldAlert className="h-5 w-5 shrink-0 text-royal" aria-hidden="true" />
            <p>This article is general information and not a substitute for professional advice. Please consult a dentist about your own situation. <Link to="/medical-disclaimer" className="font-semibold text-electric-dark underline">{t('footer.disclaimer')}</Link></p>
          </aside>
        </div>
      </article>
      {related.length > 0 && (
        <section className="section" aria-labelledby="rel-articles">
          <div className="container">
            <h2 id="rel-articles" className="text-3xl font-extrabold">{t('common.related')}</h2>
            <RevealGroup className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => <BlogCard key={p.slug} post={p} />)}
            </RevealGroup>
          </div>
        </section>
      )}
      <BookingCTA />
    </>
  );
}
