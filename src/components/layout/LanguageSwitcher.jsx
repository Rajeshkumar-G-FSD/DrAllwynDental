import { Languages } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage.jsx';

export default function LanguageSwitcher({ className = '', compact = false }) {
  const { lang, setLang } = useLanguage();
  return (
    <div className={`inline-flex items-center rounded-full ${compact ? 'bg-white/10 p-0.5 ring-1 ring-white/15' : 'bg-ice p-1 ring-1 ring-royal-100'} ${className}`} role="group" aria-label="Choose language / மொழியைத் தேர்ந்தெடுக்கவும்">
      <Languages className={`mx-1.5 h-4 w-4 ${compact ? 'text-cyan-brand' : 'text-royal'}`} aria-hidden="true" />
      {[
        { id: 'en', label: 'EN', full: 'English' },
        { id: 'ta', label: 'தமிழ்', full: 'Tamil' },
      ].map((l) => (
        <button
          key={l.id}
          type="button"
          onClick={() => setLang(l.id)}
          aria-pressed={lang === l.id}
          aria-label={l.full}
          className={`rounded-full px-2.5 py-1 text-xs font-bold transition ${lang === l.id ? (compact ? 'bg-cyan-brand text-navy' : 'bg-royal text-white shadow-soft') : (compact ? 'text-white/85 hover:text-white' : 'text-royal hover:bg-white')}`}
        >
          {l.label}
        </button>
      ))}
    </div>
  );
}
