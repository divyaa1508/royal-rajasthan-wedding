import { memo, useEffect, useMemo, useRef, useState } from 'react';

// Scene ka SVG sirf ek baar banta hai: scroll par dobara render nahi hota
const LayerBody = memo(function LayerBody({ c }) {
  return (
    <>
      <div className="layer-art">
        <c.Art />
      </div>
      {c.overlay && <div className="layer-overlay">{c.overlay}</div>}
      {c.place}
    </>
  );
});

/* =====================================================================
   JOURNEY: "video jaisa" scroll engine
   Ek fixed stage par saare scenes ek ke upar ek rakhe hain.
   Scroll karne par camera current scene ke darwaze/arch me zoom karta hai,
   scene fade hota hai aur peeche se agla scene saamne aata hai.
   Har scene ka text bhi scroll ke hisaab se fade in / out hota hai.
   ===================================================================== */

const SEG = 1.6; // ek scene = 1.6 screen jitna scroll

const smooth = (a, b, x) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

export default function Journey({ chapters, ready }) {
  const layers = useRef([]);
  const copies = useRef([]);
  const stageRef = useRef(null);
  const N = chapters.length;
  const [vh, setVh] = useState(() => window.innerHeight);
  const [active, setActive] = useState(0);
  const seg = Math.round(vh * SEG);

  // mobile address-bar ke chhote resize ignore karo (jump na ho)
  useEffect(() => {
    let w = window.innerWidth;
    let h = window.innerHeight;
    const onResize = () => {
      if (window.innerWidth !== w || Math.abs(window.innerHeight - h) > 160) {
        w = window.innerWidth;
        h = window.innerHeight;
        setVh(h);
      }
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    let raf = 0;
    let lastIdx = -1;
    let cur = -1; // smooth (inertia wala) camera position
    let stopTimer = 0;
    const stage = stageRef.current;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // sirf badli hui value hi DOM me likho (kam kaam = smooth scroll)
    const cache = new Map();
    const set = (el, prop, val) => {
      let c = cache.get(el);
      if (!c) cache.set(el, (c = {}));
      if (c[prop] !== val) {
        c[prop] = val;
        el.style[prop] = val;
      }
    };

    const target = () => Math.min(N - 1 + 0.999, Math.max(0, window.scrollY / seg));

    const frame = () => {
      raf = 0;
      const goal = target();
      if (cur < 0 || reduce) cur = goal;
      else cur += (goal - cur) * 0.16;
      if (Math.abs(goal - cur) < 0.0004) cur = goal;
      render(cur);
      if (cur !== goal) raf = requestAnimationFrame(frame);
    };

    const render = (pos) => {
      for (let i = 0; i < N; i++) {
        const el = layers.current[i];
        const cp = copies.current[i];
        if (!el || !cp) continue;
        const t = pos - i;
        const isLast = i === N - 1;
        const visible = t > -1 && (t < 1 || isLast);
        set(el, 'display', visible ? 'block' : 'none');
        if (!visible) {
          set(cp, 'display', 'none');
          continue;
        }

        // ---- scene camera ----
        let scale = 1;
        let op = 1;
        if (t < 0) {
          scale = 1 + 0.1 * t; // peeche wala scene: 0.9 → 1
        } else if (isLast) {
          scale = 1 + 0.05 * Math.min(1, t);
        } else if (t < 0.6) {
          scale = 1 + 0.06 * (t / 0.6); // dheere se aage
        } else {
          const k = (t - 0.6) / 0.4;
          scale = 1.06 + k * k * 3.4; // darwaze me zoom
          op = 1 - smooth(0.72, 0.98, t);
        }
        set(el, 'transform', `scale(${scale.toFixed(4)})`);
        set(el, 'opacity', op.toFixed(3));

        // ---- text ----
        let co;
        if (t < 0) co = 0;
        else if (i === 0) co = 1 - smooth(0.46, 0.6, t);
        else if (isLast) co = smooth(0.02, 0.16, t);
        else co = smooth(0.02, 0.16, t) * (1 - smooth(0.46, 0.6, t));
        set(cp, 'display', co > 0.002 ? 'flex' : 'none');
        set(cp, 'opacity', co.toFixed(3));
        set(cp, 'transform', `translateY(${((1 - co) * (t < 0.3 ? 26 : -26)).toFixed(1)}px)`);
        set(cp, 'pointerEvents', co > 0.6 ? 'auto' : 'none');
      }
      const idx = Math.min(N - 1, Math.floor(pos));
      if (idx !== lastIdx) {
        lastIdx = idx;
        setActive(idx);
      }
    };

    const onScroll = () => {
      // scroll ke dauraan scene ki chhoti animations rok do: GPU free rahe
      if (stage && !stage.classList.contains('is-moving')) stage.classList.add('is-moving');
      clearTimeout(stopTimer);
      stopTimer = setTimeout(() => stage && stage.classList.remove('is-moving'), 220);
      if (!raf) raf = requestAnimationFrame(frame);
    };

    frame();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
      clearTimeout(stopTimer);
    };
  }, [seg, N]);

  const goTo = useMemo(
    () => (i) => window.scrollTo({ top: Math.round((i + 0.25) * seg), behavior: 'smooth' }),
    [seg],
  );

  const total = (N - 1) * seg + vh + Math.round(seg * 0.4);

  return (
    <div className="journey" style={{ height: total }}>
      <div className="stage" ref={stageRef} aria-hidden="true">
        {chapters.map((c, i) => (
          <div
            key={c.key}
            ref={(el) => (layers.current[i] = el)}
            className={`layer ${active === i ? 'is-front' : ''}`}
            style={{ '--bg': c.bg, transformOrigin: c.origin || '50% 60%', zIndex: N - i }}
          >
            <LayerBody c={c} />
          </div>
        ))}
      </div>

      {chapters.map((c, i) => {
        const on = ready && active === i;
        return (
          <section
            key={c.key}
            ref={(el) => (copies.current[i] = el)}
            className={`copy tone-${c.tone} copy-${c.key} ${on ? 'is-in' : ''}`}
            aria-hidden={!on}
          >
            <c.Copy on={on} next={() => goTo(i + 1)} />
          </section>
        );
      })}
    </div>
  );
}
