import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import en from '../locales/en.js';
import ta from '../locales/ta.js';

const dictionaries = { en, ta };
const LanguageContext = createContext(null);
const STORAGE_KEY = 'ad-lang';

function lookup(dict, path) {
  return path.split('.').reduce((o, k) => (o == null ? undefined : o[k]), dict);
}

export function LanguageProvider({ children }) {
  // Always start in English so prerendered HTML and hydration match,
  // then switch to the visitor's saved preference.
  const [lang, setLang] = useState('en');

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved && dictionaries[saved]) setLang(saved);
    } catch { /* storage unavailable */ }
  }, []);

  useEffect(() => {
    if (typeof document !== 'undefined') document.documentElement.lang = lang === 'ta' ? 'ta' : 'en';
  }, [lang]);

  const changeLanguage = useCallback((next) => {
    setLang(next);
    try { window.localStorage.setItem(STORAGE_KEY, next); } catch { /* ignore */ }
  }, []);

  const t = useCallback(
    (path) => {
      const v = lookup(dictionaries[lang], path);
      return v === undefined ? lookup(en, path) ?? path : v;
    },
    [lang],
  );

  /** Pick a localised field from a data object: pick(item, 'name') → item.nameTa in Tamil if present. */
  const pick = useCallback((obj, field) => {
    if (!obj) return '';
    if (lang === 'ta' && obj[`${field}Ta`]) return obj[`${field}Ta`];
    return obj[field];
  }, [lang]);

  const value = useMemo(() => ({ lang, setLang: changeLanguage, t, pick }), [lang, changeLanguage, t, pick]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used inside LanguageProvider');
  return ctx;
}
