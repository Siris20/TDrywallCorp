import { useTranslation } from 'react-i18next';

export default function Preguntas() {
  const { t } = useTranslation();
  const questions = t('preguntas.questions', { returnObjects: true });

  return (
    <div className="bg-td-white dark:bg-td-dark text-slate-900 dark:text-slate-100 font-display transition-colors duration-300">
      <main className="flex flex-1 justify-center pt-32 pb-12 px-6">
        <div className="layout-content-container flex flex-col max-w-[800px] flex-1">
          <div className="flex flex-col gap-4 mb-10 text-center md:text-left">
            <h1 className="text-slate-900 dark:text-slate-100 text-4xl md:text-5xl font-black leading-tight tracking-[-0.033em]">
              {t('preguntas.title')}
            </h1>
            <p className="text-slate-600 dark:text-slate-400 text-lg font-normal leading-normal max-w-2xl">
              {t('preguntas.description')}
            </p>
          </div>

          <div className="flex flex-col gap-4">
            {questions.map((item, index) => (
              <details
                className="group flex flex-col rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 transition-all duration-300 overflow-hidden"
                key={item.question}
                open={index === 0}
              >
                <summary className="flex cursor-pointer items-center justify-between gap-6 p-6 select-none list-none">
                  <p className="text-slate-900 dark:text-slate-100 text-lg font-semibold leading-normal">
                    {item.question}
                  </p>
                  <div className="text-td-green transition-transform duration-300 group-open:rotate-180">
                    <span className="material-symbols-outlined">expand_more</span>
                  </div>
                </summary>
                <div className="px-6 pb-6 text-slate-600 dark:text-slate-400 text-base leading-relaxed border-t border-slate-100 dark:border-slate-800 pt-4">
                  {item.answer}
                </div>
              </details>
            ))}
          </div>

          <div className="mt-16">
            <div className="flex flex-col items-center gap-6 rounded-2xl border-2 border-td-green/20 bg-td-green/5 p-8 text-center md:flex-row md:text-left md:justify-between">
              <div className="flex flex-col gap-2">
                <p className="text-slate-900 dark:text-slate-100 text-xl font-bold">{t('preguntas.cta.title')}</p>
                <p className="text-slate-600 dark:text-slate-400 text-base font-normal">{t('preguntas.cta.description')}</p>
              </div>
              <button className="flex min-w-[180px] cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-xl h-12 px-6 bg-td-green text-white text-base font-bold transition-transform hover:scale-105 active:scale-95 shadow-lg shadow-td-green/20">
                <span className="material-symbols-outlined">chat</span>
                <span>{t('preguntas.cta.button')}</span>
              </button>
            </div>
          </div>

          <div className="mt-12 rounded-xl overflow-hidden h-48 relative border border-slate-200 dark:border-slate-800">
            <iframe
              className="w-full h-full border-0"
              src="https://www.openstreetmap.org/export/embed.html?bbox=-122.55%2C37.25%2C-120.95%2C38.05&layer=mapnik&marker=37.7974%2C-121.2161"
              title={t('preguntas.coverage.mapTitle')}
              loading="lazy"
            />
            <div className="absolute inset-x-0 bottom-0 flex justify-center p-3 pointer-events-none">
              <div className="bg-white/90 dark:bg-slate-900/90 backdrop-blur px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 shadow-sm">
                <p className="text-sm font-semibold flex items-center gap-2">
                  <span className="material-symbols-outlined text-td-green text-sm">location_on</span>
                  {t('preguntas.coverage.label')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
