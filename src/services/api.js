/**
 * Backend integration for appointment and contact requests.
 *
 * Configure VITE_APPOINTMENT_API_URL / VITE_CONTACT_API_URL. Endpoints receive
 * a JSON POST and must return HTTP 2xx only when the request has been stored
 * or delivered. The UI shows success ONLY on a 2xx response.
 *
 * Spam protection: a hidden honeypot field (`company`) is sent; the backend
 * should reject submissions where it is non-empty. If VITE_CAPTCHA_SITE_KEY is
 * set, include and verify a captcha token server-side.
 *
 * Firebase: when VITE_FIREBASE_* is configured (and no custom URL is set),
 * requests are stored in Firestore – `appointments` and `enquiries`.
 *
 * Example backends: a serverless function (Vercel/Netlify Functions) that
 * emails the clinic, Formspree, Google Apps Script, or a clinic CRM webhook.
 */
import clinic from '../config/clinic.js';
import { addRecord, firebaseEnabled } from '../config/firebase.js';

export class NotConfiguredError extends Error {
  constructor() { super('Endpoint not configured'); this.name = 'NotConfiguredError'; }
}

async function postJSON(url, payload, { timeoutMs = 15000 } = {}) {
  if (!url) throw new NotConfiguredError();
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ ...payload, submittedAt: new Date().toISOString(), source: 'website' }),
      signal: controller.signal,
    });
    if (!res.ok) throw new Error(`Request failed with status ${res.status}`);
    return res.headers.get('content-type')?.includes('application/json') ? await res.json() : {};
  } finally {
    clearTimeout(timer);
  }
}

const clean = (obj) => Object.fromEntries(Object.entries(obj).filter(([, v]) => v !== undefined && v !== ''));

export const appointmentsEnabled = () => Boolean(clinic.appointmentApiUrl || firebaseEnabled());

export function submitAppointment(data) {
  if (clinic.appointmentApiUrl) return postJSON(clinic.appointmentApiUrl, { type: 'appointment', ...data });
  if (firebaseEnabled()) return addRecord('appointments', clean(data));
  return Promise.reject(new NotConfiguredError());
}

export function submitContact(data) {
  if (clinic.contactApiUrl) return postJSON(clinic.contactApiUrl, { type: 'contact', ...data });
  if (firebaseEnabled()) return addRecord('enquiries', clean(data));
  return Promise.reject(new NotConfiguredError());
}
