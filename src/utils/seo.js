import clinic, { formatAddress } from '../config/clinic.js';

export const absoluteUrl = (path = '/') => `${clinic.siteUrl}${path === '/' ? '' : path}` || clinic.siteUrl;

export const pageTitle = (title) => (title ? `${title} | ${clinic.name}, Erode` : `${clinic.name} | Dental Clinic in Erode, Tamil Nadu`);

const DAY_ORDER = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

/** Dentist + LocalBusiness structured data. Only includes confirmed fields. */
export function dentistSchema() {
  const a = clinic.address;
  const schema = {
    '@context': 'https://schema.org',
    '@type': ['Dentist', 'LocalBusiness'],
    '@id': `${clinic.siteUrl}/#dentist`,
    name: clinic.name,
    slogan: clinic.tagline,
    url: clinic.siteUrl,
    logo: `${clinic.siteUrl}${clinic.logo.full}`,
    image: `${clinic.siteUrl}/images/og-default.jpg`,
    address: {
      '@type': 'PostalAddress',
      ...(a.street && { streetAddress: [a.street, a.area].filter(Boolean).join(', ') }),
      addressLocality: a.city,
      addressRegion: a.state,
      ...(a.postalCode && { postalCode: a.postalCode }),
      addressCountry: a.countryCode,
    },
    areaServed: { '@type': 'City', name: 'Erode' },
  };
  if (clinic.phonePrimary) schema.telephone = clinic.phonePrimary;
  if (clinic.email) schema.email = clinic.email;
  if (clinic.geo.lat && clinic.geo.lng) schema.geo = { '@type': 'GeoCoordinates', latitude: clinic.geo.lat, longitude: clinic.geo.lng };
  if (clinic.googleMapsUrl) schema.hasMap = clinic.googleMapsUrl;
  if (clinic.verified.priceRange) schema.priceRange = clinic.verified.priceRange;
  const sameAs = Object.values(clinic.social).filter(Boolean);
  if (sameAs.length) schema.sameAs = sameAs;
  const open = clinic.businessHours.filter((h) => !h.closed && h.open && h.close);
  if (open.length) {
    schema.openingHoursSpecification = open.map((h) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: (h.dayOfWeek || []).filter((d) => DAY_ORDER.includes(d)),
      opens: h.open,
      closes: h.close,
    }));
  }
  return schema;
}

/** One Dentist entry per branch (local SEO for each location). */
export function branchSchemas() {
  return (clinic.branches || []).map((b) => ({
    '@context': 'https://schema.org',
    '@type': 'Dentist',
    '@id': `${clinic.siteUrl}/#branch-${b.id}`,
    name: `${clinic.name} – ${b.name}`,
    parentOrganization: { '@id': `${clinic.siteUrl}/#dentist` },
    url: `${clinic.siteUrl}/contact`,
    image: `${clinic.siteUrl}/images/og-default.jpg`,
    ...(b.phone && { telephone: b.phone }),
    address: {
      '@type': 'PostalAddress',
      streetAddress: b.street,
      addressLocality: 'Erode',
      addressRegion: 'Tamil Nadu',
      postalCode: b.postalCode,
      addressCountry: 'IN',
    },
    hasMap: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(b.mapQuery)}`,
  }));
}

export function breadcrumbSchema(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.label,
      item: absoluteUrl(it.to),
    })),
  };
}

export function faqSchema(faqs) {
  if (!faqs?.length) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
}

export function medicalProcedureSchema(t) {
  return {
    '@context': 'https://schema.org',
    '@type': 'MedicalProcedure',
    name: t.name,
    description: t.summary,
    url: absoluteUrl(t.path),
    howPerformed: (t.steps || []).join('. '),
    procedureType: 'https://schema.org/TherapeuticProcedure',
  };
}

export function articleSchema(p) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: p.title,
    description: p.excerpt,
    datePublished: p.date,
    dateModified: p.date,
    author: { '@type': 'Organization', name: clinic.name },
    publisher: { '@type': 'Organization', name: clinic.name, logo: { '@type': 'ImageObject', url: `${clinic.siteUrl}${clinic.logo.full}` } },
    image: `${clinic.siteUrl}/images/photos/${p.image}-1280.jpg`,
    mainEntityOfPage: absoluteUrl(p.path),
  };
}

export { formatAddress };
