import { motion, useScroll, useSpring } from 'framer-motion';
import { useLang, LANGS } from '../i18n';

export default function TopBar() {
  const { lang, setLang } = useLang();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <>
      <motion.div className="scroll-progress" style={{ scaleX }} />
      <motion.header className="topbar" initial={{ y: -80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.6, duration: 0.6 }}>
        <div className="lang-switch" role="group" aria-label="Language">
          {LANGS.map((l) => (
            <button key={l.code} type="button" lang={l.code} className={lang === l.code ? 'active' : ''} onClick={() => setLang(l.code)} aria-pressed={lang === l.code}>
              {lang === l.code && <motion.span layoutId="lang-pill" className="lang-pill" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
              <span className="lang-label">{l.label}</span>
            </button>
          ))}
        </div>
      </motion.header>
    </>
  );
}
