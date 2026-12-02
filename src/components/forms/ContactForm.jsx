import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { Loader2, Send } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage.jsx';
import { NotConfiguredError, submitContact } from '../../services/api.js';
import { ErrorMessage, SuccessMessage } from './FormStatus.jsx';

const MOBILE_RE = /^(?:\+?91[\s-]?)?[6-9]\d{4}[\s-]?\d{5}$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function ContactForm() {
  const { t } = useLanguage();
  const [status, setStatus] = useState({ state: 'idle' });
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm({ mode: 'onTouched', defaultValues: { company: '' } });

  const onSubmit = async (data) => {
    if (data.company) return;
    try {
      const { company, ...payload } = data;
      await submitContact(payload);
      setStatus({ state: 'success' });
      reset();
    } catch (err) {
      setStatus({ state: 'error', notConfigured: err instanceof NotConfiguredError });
    }
  };

  if (status.state === 'success') return <SuccessMessage title={t('form.successTitle')} text={t('contactForm.success')} />;

  const req = { required: t('form.required') };
  const err = (n) => errors[n] && <p className="field-error" id={`c-${n}-error`}>{errors[n].message}</p>;
  const aria = (n) => ({ 'aria-invalid': errors[n] ? 'true' : 'false', 'aria-describedby': errors[n] ? `c-${n}-error` : undefined });

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5" aria-label={t('contactForm.title')}>
      <div className="absolute -left-[9999px]" aria-hidden="true"><input tabIndex={-1} autoComplete="off" {...register('company')} /></div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="c-name" className="field-label">{t('form.fullName')} *</label>
          <input id="c-name" className="field" autoComplete="name" {...aria('name')} {...register('name', req)} />
          {err('name')}
        </div>
        <div>
          <label htmlFor="c-mobile" className="field-label">{t('form.mobile')} *</label>
          <input id="c-mobile" type="tel" className="field" autoComplete="tel" {...aria('mobile')} {...register('mobile', { ...req, pattern: { value: MOBILE_RE, message: t('form.invalidMobile') } })} />
          {err('mobile')}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="c-email" className="field-label">{t('form.email')} <span className="font-normal text-body/70">({t('form.optional')})</span></label>
          <input id="c-email" type="email" className="field" autoComplete="email" {...aria('email')} {...register('email', { validate: (v) => !v || EMAIL_RE.test(v) || t('form.invalidEmail') })} />
          {err('email')}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="c-subject" className="field-label">{t('contactForm.subject')} *</label>
          <input id="c-subject" className="field" {...aria('subject')} {...register('subject', { ...req, maxLength: 120 })} />
          {err('subject')}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="c-message" className="field-label">{t('contactForm.message')} *</label>
          <textarea id="c-message" rows={4} maxLength={1000} className="field resize-none" {...aria('message')} {...register('message', { ...req, maxLength: 1000 })} />
          <p className="mt-1.5 text-xs text-body/70">{t('form.messageHint')}</p>
          {err('message')}
        </div>
      </div>
      <label className="flex items-start gap-3 text-sm">
        <input type="checkbox" className="mt-1 h-4 w-4 shrink-0 accent-royal" {...aria('consent')} {...register('consent', req)} />
        <span>{t('form.consent')} <Link to="/privacy-policy" className="font-semibold text-electric-dark underline">{t('footer.privacy')}</Link></span>
      </label>
      {err('consent')}
      {status.state === 'error' && <ErrorMessage title={t('form.errorTitle')} text={status.notConfigured ? t('form.notConfigured') : t('form.genericError')} />}
      <button type="submit" className="btn-brand !px-7 !py-3.5" disabled={isSubmitting}>
        {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : <Send className="h-4 w-4" aria-hidden="true" />}
        {isSubmitting ? t('form.submitting') : t('contactForm.submit')}
      </button>
    </form>
  );
}
