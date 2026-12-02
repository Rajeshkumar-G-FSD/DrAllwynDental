/**
 * Smile gallery – genuine before/after cases ONLY, published with the
 * patient's written consent. Never use stock or AI-generated images as
 * treatment results.
 *
 * Example:
 * { id: 'case-001', category: 'teeth-alignment', title: 'Crowding corrected with clear aligners',
 *   before: '/images/gallery/case-001-before.webp', after: '/images/gallery/case-001-after.webp',
 *   consent: true, note: 'Treatment duration: 14 months' }
 */
export const galleryCategories = [
  { id: 'all', label: 'All', labelTa: 'அனைத்தும்' },
  { id: 'dental-implants', label: 'Dental Implants', labelTa: 'பல் இம்ப்ளாண்ட்' },
  { id: 'teeth-alignment', label: 'Teeth Alignment', labelTa: 'பல் சீரமைப்பு' },
  { id: 'cosmetic-dentistry', label: 'Cosmetic Dentistry', labelTa: 'அழகியல் பல் மருத்துவம்' },
  { id: 'smile-makeover', label: 'Smile Makeover', labelTa: 'ஸ்மைல் மேக்ஓவர்' },
  { id: 'teeth-whitening', label: 'Teeth Whitening', labelTa: 'பற்களை வெண்மையாக்குதல்' },
];

export const galleryCases = [];

/**
 * Demonstration items – drawn illustrations (not photographs) that show how the
 * comparison slider works. Shown only in draft/review mode and always labelled.
 */
export const demoCases = [
  { id: 'demo-align', category: 'teeth-alignment', title: 'How the comparison slider works – alignment', demo: 'align' },
  { id: 'demo-white', category: 'teeth-whitening', title: 'How the comparison slider works – shade', demo: 'whiten' },
  { id: 'demo-gap', category: 'cosmetic-dentistry', title: 'How the comparison slider works – gap', demo: 'gap' },
  { id: 'demo-implant', category: 'dental-implants', title: 'How the comparison slider works – missing tooth', demo: 'implant' },
];
