/**
 * ============================================================================
 *  CLINIC CONFIGURATION – the single place to edit clinic information.
 * ============================================================================
 *
 *  RULE: never invent details. Anything set to `null` (or an empty array) is
 *  automatically hidden across the website – header bar, footer, contact page,
 *  floating buttons, structured data and WhatsApp/call actions.
 *
 *  Fill each value only once the clinic has confirmed it.
 */

const env = import.meta.env || {};

export const clinic = {
  name: 'DR ALLWYN DENTAL',
  shortName: 'Dr Allwyn Dental',
  tagline: 'Healthy Smile, Confident You',
  taglineTa: 'ஆரோக்கியமான புன்னகை, நம்பிக்கையான நீங்கள்',

  logo: {
    full: '/logo.webp', // square logo as supplied by the clinic
    emblem: '/images/brand/emblem-160.webp', // crown + tooth crop of the same logo
    emblemLarge: '/images/brand/emblem-640.webp',
    emblemLargeAvif: '/images/brand/emblem-640.avif',
  },

  // ---- Contact ------------------------------------------------------------
  // Use international format for phone numbers, e.g. '+91 98765 43210'.
  // From the clinic's Google Business listings (Edayankattuvalasu and Vellode branches).
  phonePrimary: '+91 96261 99129',
  phoneAlternate: '+91 63815 20830',
  // WhatsApp number in international format WITHOUT '+' or spaces, e.g. '919876543210'.
  whatsapp: null,
  email: null,

  // ---- Address ------------------------------------------------------------
  address: {
    street: null, // e.g. 'No. 12, Example Street'
    area: null, // e.g. 'Perundurai Road'
    city: 'Erode',
    state: 'Tamil Nadu',
    postalCode: null,
    country: 'India',
    countryCode: 'IN',
  },
  geo: { lat: null, lng: null },

  // ---- Branches -----------------------------------------------------------
  // Clinic locations, taken from the clinic's Google Maps listings.
  // `mapQuery` is what Google Maps searches for (embed + directions). For best
  // accuracy, replace it with the exact place name or "Share → Embed a map" URL
  // (`mapEmbedUrl`) once confirmed. `hoursNote` is shown as-is – full opening
  // hours are still to be confirmed by the clinic.
  branches: [
    {
      id: 'edayankattuvalasu',
      name: 'Edayankattuvalasu (Mettur Road)',
      nameTa: 'இடையன்காட்டுவலசு (மேட்டூர் சாலை)',
      lines: ['1st Floor, Seniappa Complex, 14-A, Mettur Road', 'Opposite Adayar Anandha Bhavan, Municipal Colony', 'Edayankattuvalasu, Erode, Tamil Nadu 638011'],
      street: '1st Floor, Seniappa Complex, 14-A, Mettur Road, Municipal Colony, Edayankattuvalasu',
      postalCode: '638011',
      phone: '+91 96261 99129',
      // WhatsApp number that receives appointment requests for this branch
      // (international format, digits only). Confirm with the clinic.
      whatsapp: '919626199129',
      hoursNote: 'Closes 9:00 PM (as listed on Google)',
      hoursNoteTa: 'இரவு 9:00 மணிக்கு மூடப்படும் (கூகுள் பட்டியலின்படி)',
      mapQuery: 'Allwyn Dental and Cosmetic Clinic, Seniappa Complex, 14-A, Mettur Rd, Edayankattuvalasu, Erode 638011',
      mapEmbedUrl: null,
    },
    {
      id: 'vellode',
      name: 'Vellode',
      nameTa: 'வெள்ளோடு',
      lines: ['First Floor, VTR Complex, Mariyamman Kovil', 'Opposite Vellode, above Iyangar Bakery', 'Erode, Tamil Nadu 638112'],
      street: 'First Floor, VTR Complex, Mariyamman Kovil, above Iyangar Bakery, Vellode',
      postalCode: '638112',
      phone: '+91 63815 20830',
      whatsapp: '916381520830',
      hoursNote: 'Closes 8:30 PM (as listed on Google)',
      hoursNoteTa: 'இரவு 8:30 மணிக்கு மூடப்படும் (கூகுள் பட்டியலின்படி)',
      mapQuery: 'Allwyn Dental and Cosmetic Clinic, VTR Complex, Vellode, Erode 638112',
      mapEmbedUrl: null,
    },
    {
      id: 'bp-agraharam',
      name: 'B P Agraharam (Bhavani Main Road)',
      nameTa: 'பி.பி. அக்ரஹாரம் (பவானி மெயின் ரோடு)',
      lines: ['Bhavani Main Road, B P Agraharam', 'Erode, Tamil Nadu 638005', 'Plus code: 9P94+CRC'],
      street: 'Bhavani Main Road, B P Agraharam',
      postalCode: '638005',
      phone: null,
      whatsapp: null, // not listed yet – requests go to the main branch number (see branchWhatsApp)
      hoursNote: null,
      hoursNoteTa: null,
      mapQuery: '9P94+CRC Erode, Tamil Nadu 638005',
      mapEmbedUrl: null,
    },
  ],

  // Google Maps "Share → Embed a map" src URL (iframe src). Hidden when null.
  googleMapsEmbedUrl: null,
  // Google Maps link used for "Get Directions". Hidden when null.
  googleMapsUrl: null,
  // Google Business Profile – link to read all reviews, and the "write a review" link.
  googleReviewsUrl: null,
  googleWriteReviewUrl: null,

  // ---- Business hours -----------------------------------------------------
  // Leave as an empty array until confirmed. Example entry:
  //   { days: 'Monday – Saturday', daysTa: 'திங்கள் – சனி', open: '09:30', close: '20:00',
  //     dayOfWeek: ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'] }
  //   { days: 'Sunday', daysTa: 'ஞாயிறு', closed: true, dayOfWeek: ['Sunday'] }
  businessHours: [],

  // Online appointment time slots (minutes between slots). Slots are generated
  // from businessHours; until hours are configured, patients pick a
  // preferred time-of-day window instead.
  appointmentSlotMinutes: 30,

  // Set true ONLY if the clinic confirms emergency availability outside hours.
  emergencyAvailable24x7: false,

  // ---- Social media (hidden when null) -----------------------------------
  social: {
    instagram: null,
    facebook: null,
    youtube: null,
  },

  // ---- Verified facts – leave null until confirmed -------------------------
  // These power the "clinic highlights" strip. Nothing is displayed unless set.
  verified: {
    establishedYear: null, // e.g. 2015
    highlights: [], // e.g. [{ value: '10+', label: 'Years of practice', labelTa: '...' }]
    awards: [],
    priceRange: null, // schema.org priceRange, e.g. '₹₹'
  },

  // ---- Services confirmation ----------------------------------------------
  // Invisalign is a registered trademark of Align Technology. Set to true ONLY
  // if the clinic is an authorised Invisalign provider. Until then the site
  // uses the generic term "clear aligners".
  invisalignProvider: false,

  // ---- Integrations -------------------------------------------------------
  siteUrl: (env.VITE_SITE_URL || 'https://www.example.com').replace(/\/$/, ''),
  showDrafts: String(env.VITE_SHOW_DRAFTS ?? 'true') === 'true',
  appointmentApiUrl: env.VITE_APPOINTMENT_API_URL || null,
  contactApiUrl: env.VITE_CONTACT_API_URL || null,
  analytics: {
    ga4Id: env.VITE_GA4_ID || null,
    googleSiteVerification: env.VITE_GOOGLE_SITE_VERIFICATION || null,
  },
  captchaSiteKey: env.VITE_CAPTCHA_SITE_KEY || null,

  // ---- Footer credit (set `show: false` to hide) --------------------------
  credit: { show: true, text: 'Designed & Developed by DataZync', url: 'https://www.datazync.com', label: 'www.datazync.com' },
};

// ---- Derived helpers ------------------------------------------------------
export const telHref = (num) => (num ? `tel:${num.replace(/[^\d+]/g, '')}` : null);
export const hasPhone = () => Boolean(clinic.phonePrimary);
export const hasWhatsApp = () => Boolean(clinic.whatsapp);

export function whatsappLink(message = '') {
  if (!clinic.whatsapp) return null;
  const text = message ? `?text=${encodeURIComponent(message)}` : '';
  return `https://wa.me/${clinic.whatsapp}${text}`;
}

export function formatAddress(a = clinic.address) {
  return [a.street, a.area, a.city, a.state, a.postalCode, a.country].filter(Boolean).join(', ');
}

export const branchMapEmbed = (b) => b.mapEmbedUrl || `https://maps.google.com/maps?q=${encodeURIComponent(b.mapQuery)}&z=16&output=embed`;
export const branchDirections = (b) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(b.mapQuery)}`;

/** WhatsApp number for a branch; falls back to the clinic number, then to the first branch that has one. */
export function branchWhatsApp(b) {
  return b?.whatsapp || clinic.whatsapp || clinic.branches.find((x) => x.whatsapp)?.whatsapp || null;
}

export const isAddressComplete = () => Boolean(clinic.address.street && clinic.address.postalCode);

export default clinic;
