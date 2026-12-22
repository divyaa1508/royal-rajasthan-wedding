import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import data from './data/weddingData';

export const LANGS = [
  { code: 'en', label: 'English', short: 'EN', locale: 'en-GB' },
  { code: 'hi', label: 'हिंदी', short: 'हि', locale: 'hi-IN-u-nu-deva' },
  { code: 'gu', label: 'ગુજરાતી', short: 'ગુ', locale: 'gu-IN-u-nu-gujr' },
];

const DIGITS = {
  hi: '०१२३४५६७८९',
  gu: '૦૧૨૩૪૫૬૭૮૯',
};

const LangCtx = createContext(null);

const STORAGE_KEY = 'wedding-lang';

export function LangProvider({ children }) {
  const [lang, setLangState] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved && LANGS.some((l) => l.code === saved)) return saved;
    } catch {
      /* ignore */
    }
    return data.defaultLanguage || 'en';
  });

  const setLang = useCallback((code) => {
    setLangState(code);
    try {
      localStorage.setItem(STORAGE_KEY, code);
    } catch {
      /* ignore */
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const value = useMemo(() => {
    const locale = LANGS.find((l) => l.code === lang).locale;

    // text picker: string → as is, {en,hi,gu} → current language (fallback en)
    const t = (v) => {
      if (v == null) return '';
      if (typeof v === 'string' || typeof v === 'number') return String(v);
      return v[lang] ?? v.en ?? '';
    };

    const num = (s) => {
      const str = String(s);
      if (!DIGITS[lang]) return str;
      return str.replace(/[0-9]/g, (d) => DIGITS[lang][d]);
    };

    const at = (date, time = '12:00') => new Date(`${date}T${time}:00+05:30`);
    const fmt = (date, opts) => at(date).toLocaleDateString(locale, { timeZone: 'Asia/Kolkata', ...opts });

    const longDate = (date) => fmt(date, { weekday: 'long', day: '2-digit', month: 'long', year: 'numeric' });

    const dateParts = (date) => ({
      day: fmt(date, { day: '2-digit' }),
      month: fmt(date, { month: 'short' }),
      monthLong: fmt(date, { month: 'long' }),
      weekday: fmt(date, { weekday: 'long' }),
      year: fmt(date, { year: 'numeric' }),
    });

    // returns { main: '1:30', period: 'PM', before: false }
    const timeParts = (time) => {
      if (!time) return null;
      const [h, m] = time.split(':').map(Number);
      const hh = h % 12 === 0 ? 12 : h % 12;
      const main = num(`${hh}:${String(m).padStart(2, '0')}`);
      if (lang === 'en') return { main, period: h >= 12 ? 'PM' : 'AM', before: false };
      const periods =
        lang === 'hi' ? ['सुबह', 'दोपहर', 'शाम', 'रात'] : ['સવારે', 'બપોરે', 'સાંજે', 'રાત્રે'];
      const idx = h < 4 ? 3 : h < 12 ? 0 : h < 16 ? 1 : h < 20 ? 2 : 3;
      return { main, period: periods[idx], before: true };
    };

    const timeText = (time) => {
      const p = timeParts(time);
      if (!p) return '';
      return p.before ? `${p.period} ${p.main}` : `${p.main} ${p.period}`;
    };

    return { lang, setLang, t, num, longDate, dateParts, timeParts, timeText, at };
  }, [lang, setLang]);

  return <LangCtx.Provider value={value}>{children}</LangCtx.Provider>;
}

export function useLang() {
  return useContext(LangCtx);
}
