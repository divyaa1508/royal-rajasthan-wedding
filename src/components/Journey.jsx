import { memo, useEffect, useMemo, useRef, useState } from 'react';

// Scene ka SVG sirf ek baar banta hai: scroll par dobara render nahi hota
const LayerBody = memo(function LayerBody({ c }) {
  return (
    <>
      <div className="layer-art">
        <c.Art />
      </div>
      {c.overlay && <div className="layer-overlay">{c.overlay}</div>}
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

/* Auto-play: har scene kitne second padhne ke liye ruke (dheemi drift) */
const READ_SECONDS = { hero: 3, names: 5.5, family: 6, tahuko: 12, pet: 6, countdown: 5 };
const READ_DEFAULT = 5; // baaki scenes (functions)
const TRAVEL_SECONDS = 2.8; // ek scene se agle tak camera ka safar
const RESUME_AFTER = 4000; // user ne chhua to itne ms baad auto-play phir chale

export default function Journey({ chapters, ready, autoplay = false, onAutoEnd }) {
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

    let lastY = window.scrollY;
    const onScroll = () => {
      // tez scroll (camera zoom) ke dauraan scene ki chhoti animations rok do: GPU free rahe.
      // auto-play ki dheemi drift me animations chalti rehti hain.
      const dy = Math.abs(window.scrollY - lastY);
      lastY = window.scrollY;
      if (dy > 5 && stage) {
        if (!stage.classList.contains('is-moving')) stage.classList.add('is-moving');
        clearTimeout(stopTimer);
        stopTimer = setTimeout(() => stage.classList.remove('is-moving'), 220);
      }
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

  /* ================= AUTO-PLAY =================
     Reference jaisa: har scene par text padhne ke liye dheemi drift,
     phir tez camera zoom se agla scene. User scroll/touch kare to ruk jata hai,
     thodi der baad phir chalta hai. Aakhri scene par khatam. */
  const onAutoEndRef = useRef(onAutoEnd);
  onAutoEndRef.current = onAutoEnd;
  const startedOnce = useRef(false);

  useEffect(() => {
    if (!ready || !autoplay) return undefined;
    const now0 = performance.now();
    let holdUntil = now0 + (startedOnce.current ? 400 : 2500);
    startedOnce.current = true;
    let last = now0;
    let y = window.scrollY;
    let raf = 0;
    const maxY = () => document.documentElement.scrollHeight - window.innerHeight;
    const readTime = (i) => READ_SECONDS[chapters[i].key] || READ_DEFAULT;
    const hold = () => {
      holdUntil = performance.now() + RESUME_AFTER;
    };
    const keys = new Set(['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', ' ', 'Home', 'End']);
    const onKey = (e) => keys.has(e.key) && hold();

    const step = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (now < holdUntil) {
        y = window.scrollY;
        raf = requestAnimationFrame(step);
        return;
      }
      if (Math.abs(window.scrollY - y) > 3) y = window.scrollY; // kisi aur ne scroll kiya
      const p = y / seg;
      const i = Math.min(N - 1, Math.floor(p));
      const t = p - i;
      if ((i === N - 1 && t >= 0.32) || y >= maxY() - 1) {
        onAutoEndRef.current?.();
        return;
      }
      // padhne wali speed: t 0.1 → 0.45 tak readTime second me
      const vRead = (0.35 * seg) / readTime(i);
      let v = vRead;
      let u = -1;
      if (t >= 0.45) u = (t - 0.45) / 0.65;
      else if (t < 0.1 && i > 0) u = (t + 0.55) / 0.65;
      if (u >= 0 && i < N - 1) {
        // camera safar: dheere shuru, beech me tez, dheere ruke (sine curve)
        const vRead2 = Math.min(vRead, (0.35 * seg) / readTime(Math.min(N - 1, i + 1)));
        const D = 0.65 * seg;
        const peak = vRead2 + (D / TRAVEL_SECONDS - vRead2) * (Math.PI / 2);
        v = vRead2 + (peak - vRead2) * Math.sin(Math.PI * Math.min(1, u));
      }
      y = Math.min(maxY(), y + v * dt);
      window.scrollTo({ top: y, behavior: 'instant' });
      raf = requestAnimationFrame(step);
    };

    raf = requestAnimationFrame(step);
    window.addEventListener('wheel', hold, { passive: true });
    window.addEventListener('touchstart', hold, { passive: true });
    window.addEventListener('touchmove', hold, { passive: true });
    window.addEventListener('mousedown', hold);
    window.addEventListener('keydown', onKey);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('wheel', hold);
      window.removeEventListener('touchstart', hold);
      window.removeEventListener('touchmove', hold);
      window.removeEventListener('mousedown', hold);
      window.removeEventListener('keydown', onKey);
    };
  }, [ready, autoplay, seg, N, chapters]);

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
