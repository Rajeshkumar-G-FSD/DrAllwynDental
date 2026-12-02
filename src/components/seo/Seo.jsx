import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import clinic from '../../config/clinic.js';
import { absoluteUrl, pageTitle } from '../../utils/seo.js';

/**
 * Per-page SEO: unique title & description, canonical URL, Open Graph,
 * Twitter card and JSON-LD structured data.
 */
export default function Seo({ title, description, image = '/images/og-default.jpg', type = 'website', jsonLd = [], noindex = false, path }) {
  const { pathname } = useLocation();
  const canonical = absoluteUrl(path ?? pathname);
  const fullTitle = pageTitle(title);
  const img = image.startsWith('http') ? image : `${clinic.siteUrl}${image}`;
  const schemas = (Array.isArray(jsonLd) ? jsonLd : [jsonLd]).filter(Boolean);
  // Review deployments (drafts visible) are never indexed by search engines.
  const robots = noindex || clinic.showDrafts ? 'noindex, follow' : 'index, follow, max-image-preview:large';

  return (
    <Helmet prioritizeSeoTags>
      <title>{fullTitle}</title>
      {description && <meta name="description" content={description} />}
      <meta name="robots" content={robots} />
      <link rel="canonical" href={canonical} />
      <meta property="og:site_name" content={clinic.name} />
      <meta property="og:type" content={type} />
      <meta property="og:title" content={fullTitle} />
      {description && <meta property="og:description" content={description} />}
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={img} />
      <meta property="og:locale" content="en_IN" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      {description && <meta name="twitter:description" content={description} />}
      <meta name="twitter:image" content={img} />
      {clinic.analytics.googleSiteVerification && <meta name="google-site-verification" content={clinic.analytics.googleSiteVerification} />}
      {schemas.map((s, i) => (
        <script key={i} type="application/ld+json">{JSON.stringify(s)}</script>
      ))}
    </Helmet>
  );
}
