import { Link } from 'react-router-dom';
import { ArrowLeft, Search } from 'lucide-react';
import clinic from '../config/clinic.js';
import Seo from '../components/seo/Seo.jsx';
import { useLanguage } from '../hooks/useLanguage.jsx';

export default function NotFound() {
  const { t } = useLanguage();
  return (
    <>
      <Seo title={t('notFound.title')} description={t('notFound.text')} noindex />
      <section className="relative grid min-h-[70vh] place-items-center overflow-hidden bg-gradient-to-b from-ice to-white px-5 py-20 text-center">
        <div className="relative">
          <div className="relative mx-auto w-fit">
            <p className="font-heading text-[8rem] font-extrabold leading-none text-royal-100 md:text-[11rem]" aria-hidden="true">404</p>
            <img src={clinic.logo.emblem} alt="" width="96" height="108" className="absolute left-1/2 top-1/2 h-24 w-auto -translate-x-1/2 -translate-y-1/2 animate-float" />
          </div>
          <h1 className="mt-4 text-3xl font-extrabold md:text-4xl">{t('notFound.title')}</h1>
          <p className="mx-auto mt-3 max-w-md">{t('notFound.text')}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/" className="btn-primary"><ArrowLeft className="h-4 w-4" aria-hidden="true" /> {t('notFound.home')}</Link>
            <Link to="/treatments" className="btn-light"><Search className="h-4 w-4" aria-hidden="true" /> {t('nav.treatments')}</Link>
          </div>
        </div>
      </section>
    </>
  );
}
