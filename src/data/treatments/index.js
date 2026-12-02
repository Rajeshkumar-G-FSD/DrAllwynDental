/**
 * Central treatment registry.
 *
 * PUBLISHING WORKFLOW
 * -------------------
 * Every treatment starts as a DRAFT. Drafts are only visible when
 * VITE_SHOW_DRAFTS=true (review mode). Once the clinic confirms that it offers
 * a treatment AND a dentist has approved the wording, add its slug to
 * `APPROVED_TREATMENTS` below. Only approved treatments appear on the public
 * site when VITE_SHOW_DRAFTS=false.
 */
import clinic from '../../config/clinic.js';
import { categories, categoryById } from './categories.js';
import general from './general.js';
import cosmetic from './cosmetic.js';
import orthodontics from './orthodontics.js';
import { restorative, implants } from './restorative-implants.js';
import { paediatric, gums, surgery, additional } from './other.js';

export const APPROVED_TREATMENTS = [
  // e.g. 'dental-check-up-consultation', 'root-canal-treatment'
];

const all = [...general, ...cosmetic, ...orthodontics, ...restorative, ...implants, ...paediatric, ...gums, ...surgery, ...additional];

export const treatments = all.map((t) => {
  const cat = categoryById[t.category];
  return {
    ...cat.defaults,
    ...t,
    status: APPROVED_TREATMENTS.includes(t.slug) ? 'published' : 'draft',
    image: t.image || cat.image,
    path: `/treatments/${t.category}/${t.slug}`,
  };
});

export function isTreatmentVisible(t) {
  if (!t) return false;
  if (t.requiresInvisalignProvider && !clinic.invisalignProvider) return false;
  return t.status === 'published' || clinic.showDrafts;
}

export const visibleTreatments = () => treatments.filter(isTreatmentVisible);

export const treatmentBySlug = (slug) => treatments.find((t) => t.slug === slug);

export const treatmentsInCategory = (catId) => visibleTreatments().filter((t) => t.category === catId);

export const visibleCategories = () => categories.filter((c) => treatmentsInCategory(c.id).length > 0);

export const POPULAR_TREATMENTS = [
  'root-canal-treatment',
  'clear-aligners',
  'single-tooth-implant',
  'teeth-whitening',
  'teeth-cleaning-scaling',
  'smile-makeover',
  'childrens-dental-check-up',
  'gum-disease-treatment',
];

export const popularTreatments = () => POPULAR_TREATMENTS.map(treatmentBySlug).filter(isTreatmentVisible);

export { categories, categoryById };
