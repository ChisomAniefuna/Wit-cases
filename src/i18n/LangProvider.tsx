import { createContext, Fragment, useContext, useEffect, useState, type ReactNode } from 'react';
import { detectLang, LANG_KEY, setCurrentLang, type Lang } from './index';
import { loadCaseTexts, type CaseText } from './caseText';
import './dicts';

interface Ctx { lang: Lang; setLang(l: Lang): void; texts: Record<string, CaseText> }
const LangCtx = createContext<Ctx>({ lang: 'en', setLang: () => {}, texts: {} });
export const useLang = () => useContext(LangCtx);

function initialLang(): Lang {
  let saved: string | null = null;
  try { saved = localStorage.getItem(LANG_KEY); } catch { /* storage blocked */ }
  const browser = typeof navigator !== 'undefined' ? (navigator.languages?.length ? navigator.languages : [navigator.language]) : [];
  return detectLang(saved, browser);
}

/** Holds the player's language, loads that language's case text, and redraws the app when it changes. */
export function LangProvider({ children, initial }: { children: ReactNode; initial?: Lang }) {
  const [lang, setLangState] = useState<Lang>(() => initial ?? initialLang());
  const [texts, setTexts] = useState<Record<string, CaseText> | null>(lang === 'en' ? {} : null);
  setCurrentLang(lang);

  useEffect(() => {
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : lang;
    if (lang === 'en') { setTexts({}); return; }
    let live = true;
    loadCaseTexts(lang).then((t) => { if (live) setTexts(t); }).catch(() => { if (live) setTexts({}); });
    return () => { live = false; };
  }, [lang]);

  const setLang = (l: Lang) => {
    try { localStorage.setItem(LANG_KEY, l); } catch { /* storage blocked */ }
    setTexts(l === 'en' ? {} : null);
    setLangState(l);
  };

  if (!texts) return null;
  return <LangCtx.Provider value={{ lang, setLang, texts }}><Fragment key={lang}>{children}</Fragment></LangCtx.Provider>;
}
