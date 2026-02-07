import React, { useState, useEffect } from 'react';
import Logo from './Logo';
import AuthButtons from './AuthButtons';
import GlobalSearch from './GlobalSearch';
import { UserCircleIcon } from './icons/UserCircleIcon';
import LanguageSwitcher from './LanguageSwitcher';
import { SettingsService, getDefaultFinalExamLink } from '../services/settingsService';
import { useI18n } from '../i18n/I18nProvider';
const Header: React.FC = () => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [showInstall, setShowInstall] = useState(false);
  const [finalExamUrl, setFinalExamUrl] = useState<string | undefined>(undefined);
  const [finalExamLabel, setFinalExamLabel] = useState<string | undefined>(undefined);
  const [showFinalExam, setShowFinalExam] = useState<boolean>(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key === 'k') {
        event.preventDefault();
        setIsSearchOpen(true);
      }
      if (event.key === 'Escape') {
        setIsSearchOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  // Load dynamic settings for the "Final Exam" external link
  useEffect(() => {
    let mounted = true;
    const svc = new SettingsService();
    (async () => {
      const settings = await svc.getSettings();
      let url = settings?.final_exam_link;
      let label = settings?.final_exam_label;
      let visible = settings?.show_final_exam_btn;
      if (!url || url.trim() === '') {
        const fb = getDefaultFinalExamLink();
        url = fb.url;
        label = label || fb.label;
      }
      if (mounted) {
        setFinalExamUrl(url);
        setFinalExamLabel(label);
        setShowFinalExam(Boolean(visible ?? !!url));
      }
    })();
    return () => { mounted = false; };
  }, []);

  useEffect(() => {
    const handler = (e: any) => {
      // Prevent the mini-info bar from appearing on mobile
      e.preventDefault();
      setDeferredPrompt(e);
      setShowInstall(true);
    };
    window.addEventListener('beforeinstallprompt', handler as EventListener);
    return () => {
      window.removeEventListener('beforeinstallprompt', handler as EventListener);
    };
  }, []);

  

  const isIos = () => {
    const ua = window.navigator.userAgent.toLowerCase();
    return /iphone|ipad|ipod/.test(ua);
  };

  const isInStandaloneMode = () => ('standalone' in window.navigator && (window.navigator as any).standalone);

  const isInstalled = () => {
    try {
      return (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || (('standalone' in window.navigator) && (window.navigator as any).standalone);
    } catch (e) {
      return false;
    }
  };

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    window.location.hash = path;
  };

  const getProfilePath = () => {
    const role = localStorage.getItem('userRole');
    if (role === 'admin') return '#/admin/profile';
    if (role === 'employee') return '#/employee/profile';
    if (role === 'prof') return '#/prof/profile';
    return '#/profile';
  };

  const userRole = localStorage.getItem('userRole');

  const { t } = useI18n();

  return (
    <>
      <header className="container mx-auto px-6 py-8 flex justify-between items-center">
        <div className="flex items-center gap-4">
          <a href="#/" onClick={(e) => handleNav(e, '#/')} aria-label="Go to homepage">
            <Logo className="  text-pistachio-dark" />
          </a>
          {/* Student header shortcuts: Courses and Revisions */}
          {userRole === 'student' && (
            <nav className="hidden md:flex items-center gap-4 ml-4">
              <a href="#/courses" onClick={(e) => handleNav(e, '#/courses')} className="text-slate-700 hover:text-pistachio-dark font-medium">{t('nav.courses')}</a>
              <a href="#/revisions" onClick={(e) => handleNav(e, '#/revisions')} className="text-slate-700 hover:text-pistachio-dark font-medium">{t('nav.revisions')}</a>
              <a href="#/examens-testdaf" onClick={(e) => handleNav(e, '#/examens-testdaf')} className="text-slate-700 hover:text-pistachio-dark font-medium">{t('nav.examensTestDaF')}</a>
              {showFinalExam && finalExamUrl && (
                <a href={finalExamUrl} target="_blank" rel="noopener noreferrer" className="text-red-600 hover:text-red-700 font-semibold">
                  {finalExamLabel || t('nav.finalExamLink')}
                </a>
              )}
            </nav>
          )}
          {userRole !== 'student' && (
            <nav className="hidden md:flex items-center gap-4 ml-4">
              <a href="#/examens-testdaf" onClick={(e) => handleNav(e, '#/examens-testdaf')} className="text-slate-700 hover:text-pistachio-dark font-medium">{t('nav.examensTestDaF')}</a>
              {showFinalExam && finalExamUrl && (
                <a href={finalExamUrl} target="_blank" rel="noopener noreferrer" className="text-red-600 hover:text-red-700 font-semibold">
                  {finalExamLabel || t('nav.finalExamLink')}
                </a>
              )}
              {/* Settings link for admin/employee */}
              {(userRole === 'admin' || userRole === 'employee') && (
                <a href="#/admin/settings-test" onClick={(e) => handleNav(e, '#/admin/settings-test')} className="text-slate-700 hover:text-pistachio-dark font-medium">
                  {t('nav.settings') || 'Paramètres'}
                </a>
              )}
            </nav>
          )}
        </div>
  <div className="flex items-center gap-3">
          <LanguageSwitcher />
          {/* Mobile quick link: Examens TestDaF */}
          <a
            href="#/examens-testdaf"
            onClick={(e) => handleNav(e, '#/examens-testdaf')}
            className="md:hidden inline-flex items-center px-2 py-1 text-sm font-medium text-slate-700 hover:text-pistachio-dark"
          >
            {t('nav.examensTestDaF')}
          </a>
          {/* Mobile quick link: Final Exam external link (if enabled) */}
          {showFinalExam && finalExamUrl && (
            <a
              href={finalExamUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="md:hidden inline-flex items-center px-2 py-1 text-sm font-semibold text-red-600 hover:text-red-700"
            >
              {finalExamLabel || t('nav.finalExamLink')}
            </a>
          )}
          {/* Mobile-only profile icon */}
          <a
            href={getProfilePath()}
            onClick={(e) => handleNav(e, getProfilePath())}
            className="md:hidden inline-flex items-center justify-center text-slate-600 hover:text-pistachio-dark"
            aria-label="Go to profile"
          >
            <UserCircleIcon className="w-7 h-7" />
          </a>
          {/* iOS hint: when beforeinstallprompt isn't available show a small hint to add to home screen */}
          {isIos() && !isInStandaloneMode() && !showInstall && (
            <div className="md:hidden ml-2 text-sm text-slate-600">
              <span>To install on iPhone: open the <span className="font-semibold">Share</span> menu, then choose <span className="font-semibold">Add to Home Screen</span>.</span>
            </div>
          )}
          <AuthButtons onSearchClick={() => setIsSearchOpen(true)} />
          {/* Install button (appears when PWA install is available) */}
          {showInstall && !isInstalled() && (
            <button
              type="button"
              onClick={async () => {
                if (!deferredPrompt) return;
                try {
                  deferredPrompt.prompt();
                  const choiceResult = await deferredPrompt.userChoice;
                  // Hide the install button after a choice
                  setShowInstall(false);
                  setDeferredPrompt(null);
                  // Optionally track choiceResult.outcome ('accepted'|'dismissed')
                } catch (err) {
                  // ignore
                }
              }}
              className="hidden md:inline-flex ml-2 items-center gap-2 px-3 py-1.5 bg-pistachio-dark text-white rounded-md hover:bg-pistachio-600"
              aria-label="Install app"
            >
              {t('nav.installApp')}
            </button>
          )}
          
        </div>
      </header>
      <GlobalSearch isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </>
  );
};

export default Header;