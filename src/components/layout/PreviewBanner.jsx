import clinic from '../../config/clinic.js';
import { useLanguage } from '../../hooks/useLanguage.jsx';

/** Visible reminder that draft content is being shown (review deployments only). */
export default function PreviewBanner() {
  const { t } = useLanguage();
  if (!clinic.showDrafts) return null;
  return (
    <div className="bg-amber-50 px-4 py-2 text-center text-[12px] font-medium text-amber-900 ring-1 ring-amber-200">
      {t('common.previewBanner')}
    </div>
  );
}
