import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLang, LANGS } from '../i18n';
import { cuspedArchPath, Toran, MarigoldStrand } from '../art/kit';

/* Pehli screen: Udaipur City Palace ke nakkashidaar darwaze.
   Language chuno → darwaze khulte hain. */
export default function Gate({ data, onOpen }) {
  const { t, setLang, lang } = useLang();
  const [opening, setOpening] = useState(false);
  const [gone, setGone] = useState(false);

  const choose = (code) => {
    if (opening) return;
    setLang(code);
    setOpening(true);
    onOpen?.();
    setTimeout(() => setGone(true), 2400);
  };

  // language button dabaye bina scroll / swipe kare to bhi gate khul jaye
  useEffect(() => {
    if (opening) return undefined;
    let startY = null;
    const onWheel = (e) => {
      if (e.deltaY > 10) choose(lang);
    };
    const onStart = (e) => {
      startY = e.touches[0].clientY;
    };
    const onMove = (e) => {
      if (startY !== null && startY - e.touches[0].clientY > 40) {
        startY = null;
        choose(lang);
      }
    };
    window.addEventListener('wheel', onWheel, { passive: true });
    window.addEventListener('touchstart', onStart, { passive: true });
    window.addEventListener('touchmove', onMove, { passive: true });
    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onStart);
      window.removeEventListener('touchmove', onMove);
    };
  }); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <AnimatePresence>
      {!gone && (
        <motion.div className={`gate ${opening ? 'is-opening' : ''}`} exit={{ opacity: 0 }} transition={{ duration: 0.9 }}>
          <div className="gate-light" />
          {['left', 'right'].map((side) => (
            <div key={side} className={`door door-${side}`}>
              <div className="door-panel" />
              <div className="door-panel small" />
              <span className="door-ring" />
            </div>
          ))}

          <svg className="gate-arch" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="gate-stone" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#f6e6cf" />
                <stop offset="0.55" stopColor="#efc3b4" />
                <stop offset="1" stopColor="#d98f86" />
              </linearGradient>
            </defs>
            <path fillRule="evenodd" fill="url(#gate-stone)" d={`M-1 -1H101V101H-1Z ${cuspedArchPath(9, 12, 82, 89, 6, 0.36)}`} />
            <path d={cuspedArchPath(9, 12, 82, 89, 6, 0.36)} fill="none" stroke="#d9a93f" strokeWidth="3" vectorEffect="non-scaling-stroke" />
            <path d={cuspedArchPath(6.5, 9, 87, 92, 6, 0.36)} fill="none" stroke="#1f6b6b" strokeWidth="4" vectorEffect="non-scaling-stroke" />
            <path d={cuspedArchPath(4.6, 7, 90.8, 94, 6, 0.36)} fill="none" stroke="#d9a93f" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
          </svg>
          <svg className="gate-toran" viewBox="0 0 400 70" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
            <Toran x1={-20} x2={420} y={6} swags={5} sag={28} r={7} />
          </svg>
          <div className="gate-garland left">
            <svg viewBox="0 0 30 420" aria-hidden="true"><MarigoldStrand x={15} y={0} len={400} r={8} /></svg>
          </div>
          <div className="gate-garland right">
            <svg viewBox="0 0 30 420" aria-hidden="true"><MarigoldStrand x={15} y={0} len={400} r={8} delay={0.5} /></svg>
          </div>

          <AnimatePresence>
            {!opening && (
              <motion.div
                className="gate-center"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.1 }}
                transition={{ duration: 0.8 }}
              >
                <p className="gate-invocation">{t(data.invocation[0])}</p>
                <div className="seal">
                  <span>{data.gate.monogram.left}</span>
                  <i>&amp;</i>
                  <span>{data.gate.monogram.right}</span>
                </div>
                <p className="gate-text">{t(data.gate.text)}</p>
                <p className="gate-choose">{t(data.gate.chooseLanguage)}</p>
                <div className="gate-langs">
                  {LANGS.map((l) => (
                    <button key={l.code} type="button" className={`gate-lang ${lang === l.code ? 'active' : ''}`} onClick={() => choose(l.code)} lang={l.code}>
                      {l.label}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
