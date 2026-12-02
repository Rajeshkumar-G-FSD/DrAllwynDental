import { Link } from 'react-router-dom';
import { ArrowUpRight, Clock } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage.jsx';
import { formatDate } from '../../utils/format.js';
import Picture from './Picture.jsx';
import DraftBadge from './DraftBadge.jsx';
import { RevealItem } from './Reveal.jsx';

export default function BlogCard({ post }) {
  const { t, lang } = useLanguage();
  return (
    <RevealItem as="article" className="card group flex h-full flex-col overflow-hidden transition hover:-translate-y-1 hover:shadow-glow">
      <Link to={post.path} className="relative block overflow-hidden" tabIndex={-1} aria-hidden="true">
        <Picture name={post.image} alt="" sizes="(min-width: 1024px) 33vw, 100vw" imgClassName="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-105" />
        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold text-royal backdrop-blur">{post.category}</span>
      </Link>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center gap-3 text-xs text-body/80">
          <span className="inline-flex items-center gap-1"><Clock className="h-3.5 w-3.5" aria-hidden="true" /> {post.readMins} {t('common.minutes')}</span>
          <span>{formatDate(post.date, lang)}</span>
        </div>
        <h3 className="mt-3 text-lg font-bold leading-snug">
          <Link to={post.path} className="hover:text-electric-dark">{post.title}</Link>
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed">{post.excerpt}</p>
        <div className="mt-5 flex items-center justify-between gap-3">
          {post.review === 'pending' ? <DraftBadge>{t('common.pendingReview')}</DraftBadge> : <span />}
          <Link to={post.path} className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-ice text-royal transition group-hover:bg-navy group-hover:text-white" aria-label={`${t('common.readMore')}: ${post.title}`}>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </RevealItem>
  );
}
