import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { Lang, translations, getNested, isRtl } from './translations';

type I18nCtx = {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: string, params?: Record<string, string | number>) => string;
};

const I18nContext = createContext<I18nCtx | null>(null);

export const I18nProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Lang>(() => {
    const saved = localStorage.getItem('lang') as Lang | null;
    return saved || 'fr';
  });

  const setLang = (l: Lang) => {
    localStorage.setItem('lang', l);
    setLangState(l);
  };

  useEffect(() => {
    const html = document.documentElement;
    html.lang = lang;
    html.dir = isRtl(lang) ? 'rtl' : 'ltr';
  }, [lang]);

  const t = useMemo(() => {
    const interpolate = (str: string, params?: Record<string, string | number>) =>
      str.replace(/\{\{\s*(\w+)\s*\}\}/g, (_m, p1) =>
        params && p1 in params ? String(params[p1]) : ''
      );
    return (key: string, params?: Record<string, string | number>) => {
      const raw = getNested(translations[lang], key) || key;
      return params ? interpolate(raw, params) : raw;
    };
  }, [lang]);

  const value = useMemo(() => ({ lang, setLang, t }), [lang, t]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
};

export const useI18n = () => {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used within I18nProvider');
  return ctx;
};
