import { motion, useScroll, useSpring } from 'framer-motion';
import { useLang, LANGS } from '../i18n';
import { Icon } from './ui';

export default function TopBar({ auto, onToggleAuto, labels }) {
  const { lang, setLang, t } = useLang();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const label = t(auto ? labels.autoPause : labels.autoPlay);

  return (
    <>
      <motion.div className="scroll-progress" style={{ scaleX }} />
      <motion.header className="topbar" initial={{ y: -80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.6, duration: 0.6 }}>
        {/* auto-play: apne aap scroll ko roko / chalao */}
        <button type="button" className={`round-btn ${auto ? 'is-auto' : ''}`} onClick={onToggleAuto} aria-label={label} title={label}>
          {auto ? Icon.pause : Icon.play}
        </button>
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
