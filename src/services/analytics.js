/**
 * Privacy-conscious GA4 loader. Nothing is loaded unless a measurement ID is
 * configured AND the visitor has accepted analytics cookies.
 */
import clinic from '../config/clinic.js';

const CONSENT_KEY = 'ad-consent';
let loaded = false;

export const analyticsEnabled = () => Boolean(clinic.analytics.ga4Id);

export function getConsent() {
  try { return window.localStorage.getItem(CONSENT_KEY); } catch { return null; }
}

export function setConsent(value) {
  try { window.localStorage.setItem(CONSENT_KEY, value); } catch { /* ignore */ }
  if (value === 'granted') loadAnalytics();
}

export function loadAnalytics() {
  const id = clinic.analytics.ga4Id;
  if (loaded || !id || typeof window === 'undefined' || getConsent() !== 'granted') return;
  loaded = true;
  const s = document.createElement('script');
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', id, { anonymize_ip: true, send_page_view: false });
}

export function trackPageView(path) {
  if (loaded && window.gtag) window.gtag('event', 'page_view', { page_path: path });
}

export function trackEvent(name, params = {}) {
  if (loaded && window.gtag) window.gtag('event', name, params);
}
