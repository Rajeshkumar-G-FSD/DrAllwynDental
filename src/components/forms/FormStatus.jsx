import { AlertCircle, CheckCircle2 } from 'lucide-react';

export function SuccessMessage({ title, text, action }) {
  return (
    <div role="status" aria-live="polite" className="rounded-3xl bg-emerald-50 p-6 ring-1 ring-emerald-200">
      <div className="flex gap-4">
        <CheckCircle2 className="h-7 w-7 shrink-0 text-emerald-600" aria-hidden="true" />
        <div>
          <p className="font-heading text-lg font-bold text-emerald-900">{title}</p>
          <p className="mt-1 text-sm text-emerald-900/80">{text}</p>
          {action}
        </div>
      </div>
    </div>
  );
}

export function ErrorMessage({ title, text, children }) {
  return (
    <div role="alert" className="rounded-2xl bg-red-50 p-5 ring-1 ring-red-200">
      <div className="flex gap-3">
        <AlertCircle className="h-5 w-5 shrink-0 text-red-600" aria-hidden="true" />
        <div className="text-sm text-red-900">
          <p className="font-bold">{title}</p>
          <p className="mt-1">{text}</p>
          {children}
        </div>
      </div>
    </div>
  );
}
