import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { visiblePosts } from '../../data/blog.js';
import { useLanguage } from '../../hooks/useLanguage.jsx';
import SectionHeading from '../ui/SectionHeading.jsx';
import BlogCard from '../ui/BlogCard.jsx';
import { RevealGroup } from '../ui/Reveal.jsx';

export default function LatestArticles() {
  const { t } = useLanguage();
  const posts = visiblePosts().slice(0, 3);
  if (!posts.length) return null;
  return (
    <section className="section bg-gradient-to-b from-ice/60 to-white" aria-label={t('blog.eyebrow')}>
      <div className="container">
        <SectionHeading eyebrow={t('blog.eyebrow')} title1={t('blog.title1')} title2={t('blog.title2')} />
        <RevealGroup className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((p) => <BlogCard key={p.slug} post={p} />)}
        </RevealGroup>
        <div className="mt-10 text-center">
          <Link to="/blog" className="btn-light">{t('blog.cta')} <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
        </div>
      </div>
    </section>
  );
}
