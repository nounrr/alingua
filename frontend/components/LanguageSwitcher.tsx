import React, { useState } from 'react';
import { useI18n } from '../i18n/I18nProvider';

const isIos = () => /iphone|ipad|ipod/i.test(navigator.userAgent || '');
const isStandalone = () => {
  try {
    // iOS supports window.navigator.standalone, modern browsers support display-mode
    return (window.navigator as any).standalone === true || window.matchMedia('(display-mode: standalone)').matches;
  } catch (e) {
    return false;
  }
};

const LanguageSwitcher: React.FC<{ className?: string }> = ({ className }) => {
  const { lang, setLang } = useI18n();
  const [open, setOpen] = useState(false);

  const showNative = !(isIos() && isStandalone());

  const languages = [
    { code: 'en', label: 'English' },
    { code: 'fr', label: 'Français' },
    { code: 'ar', label: 'العربية' },
    { code: 'de', label: 'Deutsch' }
  ];

  if (showNative) {
    return (
      <select
        aria-label="Change language"
        className={className || 'border rounded px-2 py-1 text-sm text-slate-700 bg-white'}
        value={lang}
        onChange={(e) => setLang(e.target.value as any)}
      >
        {languages.map(l => <option key={l.code} value={l.code}>{l.label}</option>)}
      </select>
    );
  }

  // Fallback UI for iOS standalone where native <select> often doesn't open
  return (
    <div>
      <button
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen(true)}
        className={className || 'border rounded px-2 py-1 text-sm text-slate-700 bg-white'}
      >
        {languages.find(l => l.code === lang)?.label || lang}
      </button>

      {open && (
        <div role="dialog" aria-modal="true" className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
          <div className="fixed inset-0 bg-black/40" onClick={() => setOpen(false)} />
          <div className="bg-white rounded-t-lg sm:rounded-lg w-full sm:w-auto max-w-md p-4 mx-4 z-10">
            <h3 className="text-lg font-semibold mb-2">Choisir la langue</h3>
            <div className="flex flex-col space-y-2">
              {languages.map(l => (
                <button
                  key={l.code}
                  className={`text-left px-3 py-2 rounded ${l.code === lang ? 'bg-pistachio-light font-semibold' : 'hover:bg-slate-100'}`}
                  onClick={() => { setLang(l.code as any); setOpen(false); }}
                >
                  {l.label}
                </button>
              ))}
            </div>
            <div className="mt-3 text-right">
              <button className="px-3 py-1 text-sm text-slate-600" onClick={() => setOpen(false)}>Fermer</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LanguageSwitcher;
