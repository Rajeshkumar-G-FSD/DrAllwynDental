import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { CalendarDays, MapPin, Phone, RotateCcw, User } from 'lucide-react';
import clinic, { branchWhatsApp, telHref } from '../../config/clinic.js';
import { useLanguage } from '../../hooks/useLanguage.jsx';
import { categories, treatmentsInCategory } from '../../data/treatments/index.js';
import { dentalIssues } from '../../data/dentalIssues.js';
import { appointmentsEnabled, submitAppointment } from '../../services/api.js';
import { trackEvent } from '../../services/analytics.js';
import { formatDate, todayISO } from '../../utils/format.js';
import { WhatsAppIcon } from '../ui/BrandIcons.jsx';
import { ErrorMessage, SuccessMessage } from './FormStatus.jsx';

const MOBILE_RE = /^(?:\+?91[\s-]?)?[6-9]\d{4}[\s-]?\d{5}$/;

function FieldLabel({ htmlFor, Icon, children }) {
  return (
    <label htmlFor={htmlFor} className="field-label inline-flex items-center gap-1.5">
      <Icon className="h-4 w-4 text-royal" aria-hidden="true" /> {children} *
    </label>
  );
}

function buildMessage(v, branch) {
  return [
    `Hello ${clinic.name} – ${branch.name} branch,`,
    'I would like to book an appointment.',
    '',
    `Name: ${v.name.trim()}`,
    `Mobile: ${v.mobile.trim()}`,
    `Branch: ${branch.name}`,
    `Dental problem: ${v.issue}`,
    `Preferred date: ${formatDate(v.date, 'en')}`,
    v.time && `Preferred time: ${v.time}`,
    '',
    '(Sent from the website)',
  ].filter((l) => l !== false && l !== undefined && l !== null).join('\n');
}

/**
 * Appointment booking: name, mobile, branch, dental problem, date (+ optional
 * time). Submitting opens WhatsApp addressed to the selected branch with the
 * details pre-filled. If an appointment API is configured, the request is also
 * sent there (in the background).
 */
export default function AppointmentForm({ compact = false, prefill = {}, idPrefix = 'appt' }) {
  const { t, pick, lang } = useLanguage();
  const [params] = useSearchParams();
  const [sent, setSent] = useState(null); // { url, branch }
  const branches = clinic.branches || [];
  const {
    register, handleSubmit, reset, formState: { errors },
  } = useForm({
    mode: 'onTouched',
    defaultValues: {
      name: '', mobile: '', time: '', company: '',
      branch: prefill.branch || params.get('branch') || (branches.length === 1 ? branches[0].id : ''),
      issue: prefill.issue || params.get('treatment') || '',
    },
  });

  const onSubmit = (data) => {
    if (data.company) return; // honeypot – silently drop bots
    const branch = branches.find((b) => b.id === data.branch);
    const number = branchWhatsApp(branch);
    if (!branch || !number) { setSent({ branch, url: null }); return; }
    const url = `https://wa.me/${number}?text=${encodeURIComponent(buildMessage(data, branch))}`;
    const win = window.open(url, '_blank', 'noopener');
    if (!win) window.location.href = url; // popup blocked – open in the same tab
    trackEvent('whatsapp_appointment', { branch: branch.id, issue: data.issue });
    if (appointmentsEnabled()) {
      // Also keep a record for the clinic (Firestore / API). WhatsApp is the
      // patient-facing channel, so a storage failure does not block booking.
      submitAppointment({
        name: data.name.trim(), mobile: data.mobile.trim(), branchId: branch.id, branch: branch.name,
        issue: data.issue, date: data.date, time: data.time, channel: 'whatsapp', language: lang,
      }).catch((e) => console.warn('Appointment record not saved:', e?.message));
    }
    setSent({ url, branch });
  };

  const id = (n) => `${idPrefix}-${n}`;

  if (sent?.url) {
    return (
      <SuccessMessage
        title={t('form.waOpenedTitle')}
        text={t('form.waOpenedText').replace('{branch}', pick(sent.branch, 'name'))}
        action={
          <div className="mt-4 flex flex-wrap gap-2">
            <a href={sent.url} target="_blank" rel="noopener noreferrer" className="btn-whatsapp !py-2"><WhatsAppIcon className="h-4 w-4" /> {t('form.waRetry')}</a>
            <button type="button" className="btn-light !py-2" onClick={() => { setSent(null); reset(); }}><RotateCcw className="h-4 w-4" aria-hidden="true" /> {t('form.another')}</button>
          </div>
        }
      />
    );
  }

  const req = { required: t('form.required') };
  const err = (name) => errors[name] && <p className="field-error" id={id(`${name}-error`)}>{errors[name].message}</p>;
  const aria = (name) => ({ 'aria-invalid': errors[name] ? 'true' : 'false', 'aria-describedby': errors[name] ? id(`${name}-error`) : undefined });

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5" aria-label={t('form.title')}>
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label htmlFor={id('company')}>Company</label>
        <input id={id('company')} tabIndex={-1} autoComplete="off" {...register('company')} />
      </div>

      <div className={`grid gap-5 ${compact ? 'sm:grid-cols-2' : 'md:grid-cols-2'}`}>
        <div>
          <FieldLabel htmlFor={id('name')} Icon={User}>{t('form.fullName')}</FieldLabel>
          <input id={id('name')} className="field" autoComplete="name" {...aria('name')}
            {...register('name', { ...req, validate: (v) => v.trim().length >= 2 || t('form.required'), maxLength: 80 })} />
          {err('name')}
        </div>
        <div>
          <FieldLabel htmlFor={id('mobile')} Icon={Phone}>{t('form.mobile')}</FieldLabel>
          <input id={id('mobile')} type="tel" inputMode="tel" placeholder="98XXX XXXXX" className="field" autoComplete="tel" {...aria('mobile')}
            {...register('mobile', { ...req, pattern: { value: MOBILE_RE, message: t('form.invalidMobile') } })} />
          {err('mobile')}
        </div>

        <fieldset className={compact ? 'sm:col-span-2' : 'md:col-span-2'} {...aria('branch')}>
          <legend className="field-label inline-flex items-center gap-1.5"><MapPin className="h-4 w-4 text-royal" aria-hidden="true" /> {t('form.branch')} *</legend>
          <div className={`grid gap-3 ${compact ? '' : 'sm:grid-cols-3'}`}>
            {branches.map((b) => (
              <label key={b.id} className="group relative flex cursor-pointer gap-3 rounded-2xl border border-silver-200 bg-white p-4 text-sm transition hover:border-electric/50 has-[:checked]:border-electric has-[:checked]:bg-ice has-[:checked]:ring-4 has-[:checked]:ring-electric/15">
                <input type="radio" value={b.id} className="mt-0.5 h-4 w-4 shrink-0 accent-royal" {...register('branch', { required: t('form.branchPlaceholder') })} />
                <span>
                  <span className="block font-bold text-navy">{pick(b, 'name')}</span>
                  <span className="mt-0.5 block text-xs leading-relaxed text-body">{b.lines[0]}{b.lines.length > 1 && `, ${b.lines[b.lines.length - (b.lines[b.lines.length - 1].startsWith('Plus code') ? 2 : 1)]}`}</span>
                </span>
              </label>
            ))}
          </div>
          {err('branch')}
        </fieldset>

        <div>
          <label htmlFor={id('issue')} className="field-label">{t('form.issue')} *</label>
          <select id={id('issue')} className="field" {...aria('issue')} {...register('issue', { required: t('form.issuePlaceholder') })}>
            <option value="">{t('form.issuePlaceholder')}</option>
            <optgroup label={t('form.commonIssues')}>
              {dentalIssues.map((i) => <option key={i.value} value={i.value}>{lang === 'ta' ? i.ta : i.en}</option>)}
            </optgroup>
            {categories.map((c) => {
              const items = treatmentsInCategory(c.id);
              if (!items.length) return null;
              return (
                <optgroup key={c.id} label={`${t('form.treatmentsGroup')} – ${pick(c, 'name')}`}>
                  {items.map((it) => <option key={it.slug} value={it.name}>{pick(it, 'name')}</option>)}
                </optgroup>
              );
            })}
          </select>
          {err('issue')}
        </div>
        <div>
          <FieldLabel htmlFor={id('date')} Icon={CalendarDays}>{t('form.date')}</FieldLabel>
          <input id={id('date')} type="date" min={todayISO()} className="field" {...aria('date')}
            {...register('date', { ...req, validate: (v) => v >= todayISO() || t('form.invalidDate') })} />
          {err('date')}
        </div>
        <div className={compact ? 'sm:col-span-2' : 'md:col-span-2'}>
          <span className="field-label">{t('form.timeOptional')} <span className="font-normal text-body/70">({t('form.optional')})</span></span>
          <div className="flex flex-wrap gap-2" role="radiogroup" aria-label={t('form.timeOptional')}>
            {['Morning', 'Afternoon', 'Evening'].map((w) => (
              <label key={w} className="cursor-pointer rounded-full border border-silver-200 px-4 py-2 text-sm font-semibold text-navy transition hover:border-electric/50 has-[:checked]:border-electric has-[:checked]:bg-ice">
                <input type="radio" value={w} className="sr-only" {...register('time')} />
                {t(`form.${w.toLowerCase()}`)}
              </label>
            ))}
          </div>
        </div>
      </div>

      {sent && !sent.url && (
        <ErrorMessage title={t('form.errorTitle')} text={t('form.waUnavailable')}>
          {clinic.phonePrimary && <a href={telHref(clinic.phonePrimary)} className="mt-2 inline-flex items-center gap-2 font-semibold underline"><Phone className="h-4 w-4" aria-hidden="true" />{clinic.phonePrimary}</a>}
        </ErrorMessage>
      )}

      <button type="submit" className="btn-whatsapp w-full !py-3.5 text-base sm:w-auto sm:!px-8">
        <WhatsAppIcon className="h-5 w-5" /> {t('form.submitWa')}
      </button>
      <p className="text-xs leading-relaxed text-body/80">{t('form.waNote')} {t('form.messageHint')}</p>
    </form>
  );
}
