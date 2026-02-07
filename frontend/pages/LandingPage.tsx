import React from 'react';
import CourseTypeCard from '../components/CourseTypeCard';
import { InPersonCourseIcon } from '../components/icons/InPersonCourseIcon';
import { OnlineCourseIcon } from '../components/icons/OnlineCourseIcon';
import { RevisionIcon } from '../components/icons/RevisionIcon';
import { useI18n } from '../i18n/I18nProvider';
import meta from '../metadata.json';
import { translations } from '../i18n/translations';

const LandingPage: React.FC = () => {
  const { t, lang } = useI18n();
  const [deferredPrompt, setDeferredPrompt] = React.useState<any>(null);
  const [showIosModal, setShowIosModal] = React.useState(false);
  const [showAndroidModal, setShowAndroidModal] = React.useState(false);

  const isIos = () => {
    const ua = window.navigator.userAgent.toLowerCase();
    return /iphone|ipad|ipod/.test(ua);
  };

  const isInStandaloneMode = () => ('standalone' in window.navigator && (window.navigator as any).standalone);

  const isInstalled = () => {
    try {
      const media = (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches);
      const nav = (('standalone' in window.navigator) && (window.navigator as any).standalone);
      const recorded = localStorage.getItem('pwa_installed') === '1' || (window as any).__pwaInstalled === true;
      return !!(media || nav || recorded);
    } catch (e) {
      return false;
    }
  };

  const isAndroid = () => {
    const ua = window.navigator.userAgent.toLowerCase();
    return /android/.test(ua);
  };

  const isXiaomi = () => {
    const ua = window.navigator.userAgent.toLowerCase();
    return /mi |xiaomi|redmi|poco|surya/.test(ua);
  };

  React.useEffect(() => {
    const onBeforeInstallPrompt = (e: any) => {
      e.preventDefault();
      setDeferredPrompt(e);
      // expose for debugging helpers
      (window as any).__deferredPWAInstall = e;
      (window as any).__hasBeforeInstallPrompt = true;
    };
    window.addEventListener('beforeinstallprompt', onBeforeInstallPrompt as EventListener);
    const onAppInstalled = () => {
      try { localStorage.setItem('pwa_installed', '1'); (window as any).__pwaInstalled = true; } catch {}
    };
    window.addEventListener('appinstalled', onAppInstalled as EventListener);
    return () => window.removeEventListener('beforeinstallprompt', onBeforeInstallPrompt as EventListener);
  }, []);

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    window.location.hash = path;
  };

  const handleInstallClick = async () => {
    // Record debug timestamp so the helper can show attempts
    try { const ts = Date.now().toString(); localStorage.setItem('lastInstallClicked', ts); (window as any).__lastInstallClicked = ts; } catch {}
    const prompt = (window as any).__deferredPWAInstall || deferredPrompt;
    if (!prompt) {
      // No deferred prompt available. Show platform-specific instructions.
      if (isIos()) {
        setShowIosModal(true);
        return;
      }
      if (isAndroid()) {
        // On many Android OEM browsers (Xiaomi, etc.) the install prompt isn't exposed.
        setShowAndroidModal(true);
        return;
      }
      // Generic fallback
      alert(t('install.notAvailable'));
      return;
    }

    try {
      prompt.prompt();
      const choiceResult = await prompt.userChoice;
      // Clear saved prompt regardless of the result
      setDeferredPrompt(null);
      (window as any).__deferredPWAInstall = null;
      if (choiceResult.outcome === 'accepted') {
        console.log('User accepted the PWA install');
      } else {
        console.log('User dismissed the PWA install');
      }
    } catch (err) {
      console.warn('Install prompt failed:', err);
      setDeferredPrompt(null);
      (window as any).__deferredPWAInstall = null;
      alert(t('install.promptFailed', { error: String(err) }));
    }
  };

  return (
    <div className="container mx-auto px-6 py-8">
      <div className="mt-12 text-center">
        <h1 
          className="text-4xl md:text-6xl font-extrabold text-slate-900 mb-4" 
          style={{ animationDelay: '0.4s' }}
        >
          {t('landing.title')}
        </h1>
        <p 
          className="max-w-2xl mx-auto text-lg text-slate-600 mb-8"
          style={{ animationDelay: '0.6s' }}
        >
          {t('landing.subtitle')}
        </p>

        <div className="mb-12" style={{ animationDelay: '0.7s' }}>
            {/* Show Install App button on all devices; on iOS it will open the iOS instructions modal */}
            {(!isInstalled() && !isXiaomi()) && (
              <button
                onClick={handleInstallClick}
                className="inline-block px-6 py-3 text-lg font-semibold text-white bg-pistachio-dark rounded-full hover:bg-lime-900 shadow-lg hover:shadow-xl transition-all duration-300"
              >
                {t('landing.installButton')}
              </button>
            )}
        </div>

        {/* iOS: show a clickable hint that opens an English install steps popup */}
        {/* {isIos() && !isInStandaloneMode() && !isInstalled() && (
          <div className="mt-4 text-center text-sm text-slate-600">
            <button
              onClick={() => setShowIosModal(true)}
              className="underline text-pistachio-dark"
              aria-label="How to install on iPhone"
            >
              How to install on iPhone
            </button>
          </div>
        )} */}

        {showIosModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
            <div className="bg-white dark:bg-slate-800 rounded-lg p-6 max-w-md mx-4">
              <h2 className="text-lg font-semibold mb-3">{t('install.iosTitle', { app: (meta as any).name })}</h2>
              <p className="text-sm text-slate-700 dark:text-slate-300 mb-3">{t('install.iosIntro')}</p>
              <ol className="list-decimal list-inside mb-4 text-sm text-slate-700 dark:text-slate-300">
                {(translations as any)[lang].install.iosSteps.map((s: string, i: number) => (
                  <li key={i}>{s}</li>
                ))}
              </ol>
              <div className="flex justify-end gap-2">
                <button
                  onClick={() => setShowIosModal(false)}
                  className="px-4 py-2 bg-gray-200 rounded"
                >
                  {t('install.close')}
                </button>
              </div>
            </div>
          </div>
        )}

        {showAndroidModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
            <div className="bg-white dark:bg-slate-800 rounded-lg p-6 max-w-md mx-4">
              <h2 className="text-lg font-semibold mb-3">{t('install.androidTitle', { app: (meta as any).name })}</h2>
              <p className="text-sm text-slate-700 dark:text-slate-300 mb-3">{t('install.androidIntro')}</p>
              <ol className="list-decimal list-inside mb-4 text-sm text-slate-700 dark:text-slate-300">
                {(translations as any)[lang].install.androidSteps.map((s: string, i: number) => (
                  <li key={i}>{s}</li>
                ))}
              </ol>
              {isXiaomi() && (
                <div className="mb-3 p-2 bg-yellow-50 border border-yellow-200 text-sm text-slate-700">{(translations as any)[lang].install.androidXiaomiNote}</div>
              )}
              <div className="flex justify-end gap-2">
                <button
                  onClick={() => setShowAndroidModal(false)}
                  className="px-4 py-2 bg-gray-200 rounded"
                >
                  {t('install.close')}
                </button>
              </div>
            </div>
          </div>
        )}

        <div 
          className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto"
          style={{ animationDelay: '0.8s' }}
        >
          <a href="#/courses/in-person" onClick={(e) => handleNav(e, '#/courses/in-person')} className="block">
            <CourseTypeCard
              icon={<InPersonCourseIcon className="h-12 w-12 mb-4 text-pistachio-dark" />}
              title={t('landing.cards.inPerson.title')}
              description={t('landing.cards.inPerson.desc')}
            />
          </a>
          <a href="#/courses/online" onClick={(e) => handleNav(e, '#/courses/online')} className="block">
            <CourseTypeCard
              icon={<OnlineCourseIcon className="h-12 w-12 mb-4 text-pistachio-dark" />}
              title={t('landing.cards.online.title')}
              description={t('landing.cards.online.desc')}
            />
          </a>
          <a href="#/revisions" onClick={(e) => handleNav(e, '#/revisions')} className="block">
            <CourseTypeCard
              icon={<RevisionIcon className="h-12 w-12 mb-4 text-pistachio-dark" />}
              title={t('landing.cards.revisions.title')}
              description={t('landing.cards.revisions.desc')}
            />
          </a>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;