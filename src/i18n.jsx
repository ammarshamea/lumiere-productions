import { createContext, useContext, useLayoutEffect, useMemo, useState } from 'react';
import { root } from './lib/env.js';

/* Two languages: Arabic (default, right-to-left) and English.
   tr(ar, en) picks between two things written in place; t(pair) reads a
   [Arabic, English] pair from data.js. */

const LangContext = createContext(null);

export function LangProvider({ children }) {
  // index.html has already put the saved language on <html>, before the first paint
  const [lang, setLang] = useState(() => (root.lang === 'en' ? 'en' : 'ar'));

  useLayoutEffect(() => {
    root.lang = lang;
    root.dir = lang === 'en' ? 'ltr' : 'rtl';
  }, [lang]);

  const value = useMemo(() => {
    const en = lang === 'en';
    return {
      lang,
      en,
      tr: (ar, english) => (en ? english : ar),
      t: pair => pair[en ? 1 : 0],
      toggle() {
        const next = en ? 'ar' : 'en';
        try { localStorage.setItem('lumiere-lang', next); } catch (e) { /* storage may be unavailable */ }
        setLang(next);
      },
    };
  }, [lang]);

  return <LangContext value={value}>{children}</LangContext>;
}

export const useLang = () => useContext(LangContext);
