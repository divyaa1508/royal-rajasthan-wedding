/* =====================================================================
   PHOTO SCENES: asli Udaipur / Jaipur photos + upar animated effects
   - Photo ka frame screen ko "cover" karta hai (phone par poori screen),
     desktop par beech me photo aur peeche usi ka blur.
   - Effects ke coordinates photo ke % me hain, isliye har screen par
     sahi jagah par rehte hain (jheel par chamak, aasman me panchhi...).
   - Har scene par halka "Ken Burns" camera move chalta rehta hai.
   ===================================================================== */
import palaceSunset from '../assets/photos/palace-sunset.jpg';
import palaceSunsetTiny from '../assets/photos/palace-sunset-tiny.jpg';
import lakeWindow from '../assets/photos/lake-window.jpg';
import lakeWindowTiny from '../assets/photos/lake-window-tiny.jpg';
import cityPalace from '../assets/photos/city-palace-elephants.jpg';
import cityPalaceTiny from '../assets/photos/city-palace-elephants-tiny.jpg';
import archLake from '../assets/photos/arch-lake-palace.jpg';
import archLakeTiny from '../assets/photos/arch-lake-palace-tiny.jpg';
import hawaMahal from '../assets/photos/hawa-mahal.jpg';
import hawaMahalTiny from '../assets/photos/hawa-mahal-tiny.jpg';
import { Deepstambh, Diya, MarigoldStrand, Toran, cuspedArchPath } from './kit';

/* Desktop: photo ek nakkashidaar mehraab (arch) ke andar */
const ARCH_D = cuspedArchPath(0, 0, 100, 100, 7, 0.22);
const ARCH_OUT_D = cuspedArchPath(-1.6, -1.2, 103.2, 102.4, 7, 0.22);
const ARCH_MASK = `url("data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100' preserveAspectRatio='none'><path d='${ARCH_D}' fill='#000'/></svg>`,
)}")`;

/* Phone: poori screen par mahal ka darwaza (reference jaisa).
   viewBox 0..100 screen ko stretch karta hai: andar ki opening + bahar ki kinaar */
const P_IN_D = cuspedArchPath(5, 3.4, 90, 98, 7, 0.2);
const P_MID_D = cuspedArchPath(3, 2.3, 94, 99, 7, 0.2);
const P_OUT_D = cuspedArchPath(0.8, 1.1, 98.4, 100, 7, 0.2);
const P_WALL_MASK = `url("data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100' preserveAspectRatio='none'><path fill-rule='evenodd' d='M0 0H100V100H0Z ${P_IN_D}' fill='#000'/></svg>`,
)}")`;

/* photo: src, chhota blur version, aspect ratio, horizontal focus (phone crop) */
export const PHOTOS = {
  palace: { src: palaceSunset, tiny: palaceSunsetTiny, ar: 736 / 1104, fx: 50, alt: 'Lake palace at sunset, Udaipur' },
  window: { src: lakeWindow, tiny: lakeWindowTiny, ar: 736 / 981, fx: 52, alt: 'Jharokha window over Lake Pichola, Udaipur' },
  city: { src: cityPalace, tiny: cityPalaceTiny, ar: 736 / 981, fx: 50, alt: 'City Palace with elephants, Udaipur' },
  arch: { src: archLake, tiny: archLakeTiny, ar: 736 / 1308, fx: 50, alt: 'Carved arch framing Lake Palace, Udaipur' },
  hawa: { src: hawaMahal, tiny: hawaMahalTiny, ar: 736 / 1296, fx: 50, alt: 'Hawa Mahal with pigeons, Jaipur' },
};

/* Saari photos pehle se download + decode kar lo, taaki scene badalte waqt jhatka na aaye */
if (typeof window !== 'undefined') {
  const warm = () =>
    Object.values(PHOTOS).forEach(({ src }) => {
      const im = new Image();
      im.src = src;
      im.decode?.().catch(() => {});
    });
  if ('requestIdleCallback' in window) window.requestIdleCallback(warm, { timeout: 1500 });
  else setTimeout(warm, 600);
}

/* din ka samay → photo ka rang */
const MOODS = {
  day: { filter: 'saturate(1.08) contrast(1.03)', wash: null },
  warm: { filter: 'saturate(1.18) contrast(1.04) sepia(0.12)', wash: 'linear-gradient(180deg, rgba(255,190,90,0.18), rgba(255,140,60,0.1))' },
  dusk: { filter: 'sepia(0.32) saturate(1.35) brightness(0.82) hue-rotate(-10deg)', wash: 'linear-gradient(180deg, rgba(120,40,90,0.35), rgba(255,120,40,0.18) 60%, rgba(40,10,40,0.4))' },
  night: { filter: 'brightness(0.5) saturate(1.3) contrast(1.12) hue-rotate(-14deg)', wash: 'linear-gradient(180deg, rgba(10,14,60,0.62), rgba(30,20,80,0.35) 55%, rgba(5,5,25,0.55))' },
};

const rnd = (seed) => {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
};

/* ---------------- effects ---------------- */

/** Jheel / paani par chalti chamak */
function Shimmer({ top, height, strength = 0.5 }) {
  return (
    <div className="fx-shimmer" style={{ top: `${top}%`, height: `${height}%`, opacity: strength }}>
      <span className="anim-shimmer-a" />
      <span className="anim-shimmer-b" />
    </div>
  );
}

/** Sooraj / roshni ki chamak + ghoomti kirne */
function SunGlow({ x, y, size = 60, color = '255,200,120', rays = true }) {
  return (
    <div className="fx-sun" style={{ left: `${x}%`, top: `${y}%`, width: `${size}%`, '--c': color }}>
      <span className="fx-sun-core anim-pulse" />
      {rays && <span className="fx-sun-rays anim-rays" />}
    </div>
  );
}

/** Udte panchhi (pankh hilte hue) */
function FlyingBirds({ count = 7, top = 10, spread = 20, color = '#3a2a2a', seed = 3, scale = 1 }) {
  const r = rnd(seed);
  return (
    <div className="fx-birds" style={{ top: `${top}%`, height: `${spread}%` }}>
      {Array.from({ length: count }, (_, i) => {
        const y = r() * 100;
        const dur = 14 + r() * 10;
        const delay = -r() * dur;
        const s = (0.55 + r() * 0.7) * scale;
        const flap = 0.35 + r() * 0.25;
        return (
          <span key={i} className="fx-bird anim-fly" style={{ top: `${y}%`, animationDuration: `${dur}s`, animationDelay: `${delay}s` }}>
            <svg viewBox="0 0 24 10" style={{ width: `${26 * s}px` }} aria-hidden="true">
              <path className="anim-flap" style={{ animationDuration: `${flap}s` }} d="M0 5 Q6 -1 12 5 Q18 -1 24 5 Q18 2 12 7 Q6 2 0 5Z" fill={color} />
            </svg>
          </span>
        );
      })}
    </div>
  );
}

/** Chamakte sone ke kan (sparkles) */
function Sparkles({ count = 18, top = 0, height = 60, seed = 7, color = '#ffe3a0' }) {
  const r = rnd(seed);
  return (
    <div className="fx-layer" style={{ top: `${top}%`, height: `${height}%` }}>
      {Array.from({ length: count }, (_, i) => (
        <i
          key={i}
          className="fx-sparkle anim-sparkle"
          style={{
            left: `${r() * 100}%`,
            top: `${r() * 100}%`,
            animationDelay: `${-r() * 4}s`,
            animationDuration: `${2.4 + r() * 2.6}s`,
            transform: `scale(${0.5 + r() * 0.9})`,
            '--c': color,
          }}
        />
      ))}
    </div>
  );
}

/** Raat ka aasman: taare */
function StarField({ count = 40, height = 40, seed = 11 }) {
  const r = rnd(seed);
  return (
    <div className="fx-layer" style={{ top: 0, height: `${height}%` }}>
      {Array.from({ length: count }, (_, i) => (
        <i
          key={i}
          className="fx-star anim-twinkle"
          style={{ left: `${r() * 100}%`, top: `${r() * 100}%`, animationDelay: `${-r() * 3}s`, width: `${1 + r() * 2}px`, height: `${1 + r() * 2}px` }}
        />
      ))}
    </div>
  );
}

/** Udti aasmani laaltein (sky lanterns) */
function SkyLanterns({ count = 7, seed = 5, from = 70 }) {
  const r = rnd(seed);
  return (
    <div className="fx-layer" style={{ top: 0, height: '100%' }}>
      {Array.from({ length: count }, (_, i) => {
        const dur = 16 + r() * 12;
        return (
          <span
            key={i}
            className="fx-lantern anim-rise"
            style={{ left: `${8 + r() * 84}%`, top: `${from + r() * 20}%`, animationDuration: `${dur}s`, animationDelay: `${-r() * dur}s`, '--s': 0.6 + r() * 0.7, '--dx': `${-20 + r() * 40}px` }}
          />
        );
      })}
    </div>
  );
}

/** Mahal ki khidkiyon me jalti roshni (raat) */
function WindowGlow({ spots, seed = 9 }) {
  const r = rnd(seed);
  return (
    <div className="fx-layer" style={{ top: 0, height: '100%' }}>
      {spots.map(([x, y, w, h], i) => (
        <i key={i} className="fx-glow anim-flicker" style={{ left: `${x}%`, top: `${y}%`, width: `${w}%`, height: `${h}%`, animationDelay: `${-r() * 3}s` }} />
      ))}
    </div>
  );
}

/** Paani par tairte diye: [x%, y%, size(px)] */
function FloatingDiyas({ items }) {
  return (
    <div className="fx-layer" style={{ top: 0, height: '100%' }}>
      {items.map(([x, y, s = 34], i) => (
        <span key={i} className="fx-item" style={{ left: `${x}%`, top: `${y}%`, width: `${s}px` }}>
          <span className="fx-diya-glow anim-pulse" style={{ animationDelay: `${i * -0.6}s` }} />
          <svg viewBox="-20 -34 40 44" className="anim-bob" style={{ animationDelay: `${i * -0.7}s` }} aria-hidden="true">
            <Diya x={0} y={0} s={1} delay={i * 0.2} />
          </svg>
        </span>
      ))}
    </div>
  );
}

/** Ek aatishbaazi ka dhamaka: rays + chingaariyan */
function Burst({ color, rays = 26 }) {
  return (
    <svg className="fw-burst" viewBox="-100 -100 200 200" aria-hidden="true">
      {Array.from({ length: rays }, (_, i) => {
        const a = (i / rays) * Math.PI * 2;
        const c = Math.cos(a);
        const s = Math.sin(a);
        const col = i % 3 === 0 ? '#fffbe8' : color;
        return (
          <g key={i}>
            <line x1={c * 14} y1={s * 14} x2={c * 74} y2={s * 74} stroke={col} strokeWidth="2.2" strokeLinecap="round" opacity="0.9" />
            <circle cx={c * 84} cy={s * 84} r="3.4" fill={col} />
            <circle cx={c * 60} cy={s * 60} r="1.8" fill="#fff" opacity="0.85" />
          </g>
        );
      })}
      <circle r="9" fill="#fffbe8" />
    </svg>
  );
}

/** Aatishbaazi: [x%, y%, size(px), color, delay]
    neeche se rocket upar jaata hai → chamakta dhamaka → glow → girti chingaariyan */
function Fireworks({ items }) {
  return (
    <div className="fx-layer" style={{ top: 0, height: '100%' }}>
      {items.map(([x, y, s, c, d], i) => (
        <span
          key={i}
          className="fw"
          style={{ left: `${x}%`, top: `${y}%`, width: `${s}px`, height: `${s}px`, '--c': c, '--d': `${d}s` }}
        >
          <i className="fw-rocket anim-fw-rocket" />
          <i className="fw-glow anim-fw-glow" />
          <span className="fw-spin anim-fw-burst">
            <Burst color={c} />
          </span>
          <span className="fw-spin fw-inner anim-fw-burst2">
            <Burst color="#fff3c4" rays={14} />
          </span>
        </span>
      ))}
    </div>
  );
}

/** Upar latakta toran + side me genda phool ki ladiyan */
function Garlands() {
  return (
    <svg className="fx-garlands" viewBox="0 0 1000 420" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
      <Toran x1={-30} x2={1030} y={-4} swags={6} sag={46} r={11} />
      {[165, 215, 785, 835].map((x, i) => (
        <MarigoldStrand key={x} x={x} y={10} len={i % 3 === 0 ? 340 : 240} r={10} delay={i * 0.4} />
      ))}
    </svg>
  );
}

/** Imarat par se guzarti sunehri roshni ki patti */
function LightSweep() {
  return (
    <div className="fx-layer" style={{ top: 0, height: '100%' }}>
      <span className="fx-sweep anim-sweep" />
    </div>
  );
}

/** Dheere udta kohra / dhundh */
function Mist({ top = 60, height = 25, color = '255,236,214' }) {
  return <div className="fx-mist anim-mist" style={{ top: `${top}%`, height: `${height}%`, '--c': color }} />;
}

/* ---------------- desktop side decor ---------------- */

/** Latakti laalten (jhoolti hui) */
function HangingLantern({ x, len, color, delay }) {
  return (
    <div className="hl anim-swing" style={{ left: `${x}%`, height: `${len}%`, animationDelay: `${delay}s` }}>
      <span className="hl-string" />
      <svg className="hl-lamp" viewBox="-30 -8 60 70" aria-hidden="true">
        <circle cx="0" cy="22" r="28" fill="url(#g-glow)" className="anim-glow" />
        <path d="M-6 -4 H6 L9 2 H-9Z" fill="#d9a93f" />
        <path d="M-10 2 H10 L15 10 C20 20 20 30 15 38 L10 44 H-10 L-15 38 C-20 30 -20 20 -15 10Z" fill={color} />
        <path d="M-15 10 H15 M-18 24 H18 M-15 38 H15" stroke="#f3d58c" strokeWidth="1.6" />
        <path d="M-4 12 V36 M4 12 V36" stroke="#ffe7a8" strokeWidth="1" opacity="0.6" />
        <path d="M0 44 V54" stroke="#d9a93f" strokeWidth="1.6" />
        <circle cx="0" cy="56" r="2.6" fill="#d9a93f" />
      </svg>
    </div>
  );
}

const SIDE_LANTERNS = [
  [7, 30, '#8e1b2e', 0],
  [17, 18, '#1f6b6b', 0.8],
  [26, 34, '#c25a1a', 1.6],
  [74, 34, '#c25a1a', 0.4],
  [83, 18, '#1f6b6b', 1.2],
  [93, 30, '#8e1b2e', 2.0],
];

/** Photo ke dono taraf: jaali, laaltein, chamak (sirf badi screen par dikhta hai) */
function SideDecor() {
  return (
    <div className="ph-side" aria-hidden="true">
      <div className="ph-jaali" />
      {SIDE_LANTERNS.map(([x, len, c, d]) => (
        <HangingLantern key={x} x={x} len={len} color={c} delay={d} />
      ))}
      <Sparkles count={26} top={0} height={100} seed={91} />
    </div>
  );
}

/** Mehraab ki sunehri kinaar + dono taraf genda phool ki ladi */
function ArchBorder() {
  return (
    <>
      <svg className="ph-border" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <path d={ARCH_OUT_D} fill="none" stroke="#3b0d19" strokeWidth="10" vectorEffect="non-scaling-stroke" opacity="0.55" />
        <path d={ARCH_OUT_D} fill="none" stroke="#1f6b6b" strokeWidth="6" vectorEffect="non-scaling-stroke" />
        <path d={ARCH_OUT_D} fill="none" stroke="#e9c46a" strokeWidth="2" vectorEffect="non-scaling-stroke" />
        <path d={ARCH_D} fill="none" stroke="#f6dc95" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
      </svg>
      {['left', 'right'].map((side) => (
        <svg key={side} className={`ph-strand ph-strand-${side}`} viewBox="0 0 30 430" preserveAspectRatio="xMidYMin meet" aria-hidden="true">
          <MarigoldStrand x={15} y={0} len={380} r={8} delay={side === 'left' ? 0 : 0.7} />
        </svg>
      ))}
    </>
  );
}

/** Phone ka darwaza: jaali wali deewar, nakkashidaar kinaar, khambon par
 *  gende ki maala aur neeche pital ke deepstambh. Photo iske andar dikhti hai. */
function PhoneArch() {
  return (
    <div className="pa" aria-hidden="true">
      <div className="pa-wall" style={{ '--wall': P_WALL_MASK }} />
      <svg className="pa-border" viewBox="0 0 100 100" preserveAspectRatio="none">
        <path d={`${P_OUT_D} ${P_IN_D}`} fillRule="evenodd" fill="#1f6b6b" />
        <path d={`${P_MID_D} ${P_IN_D}`} fillRule="evenodd" fill="#f8ecd2" />
        <path d={P_OUT_D} fill="none" stroke="#3b0d19" strokeWidth="5" vectorEffect="non-scaling-stroke" opacity="0.5" />
        <path d={P_OUT_D} fill="none" stroke="#e9c46a" strokeWidth="2" vectorEffect="non-scaling-stroke" />
        <path d={P_MID_D} fill="none" stroke="#d9a93f" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
        <path d={P_IN_D} fill="none" stroke="#b07d1f" strokeWidth="3" vectorEffect="non-scaling-stroke" />
        <path d={P_IN_D} fill="none" stroke="#f6dc95" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
      </svg>
      {['left', 'right'].map((side) => (
        <svg key={side} className={`pa-strand pa-strand-${side}`} viewBox="0 0 30 430" preserveAspectRatio="xMidYMin meet">
          <MarigoldStrand x={15} y={0} len={380} r={8} delay={side === 'left' ? 0 : 0.7} />
        </svg>
      ))}
      {['left', 'right'].map((side, i) => (
        <svg key={side} className={`pa-lamp pa-lamp-${side}`} viewBox="-30 -168 60 176">
          <Deepstambh x={0} y={0} s={1} delay={i * 0.5} />
        </svg>
      ))}
    </div>
  );
}

/* ---------------- main ---------------- */

/**
 * PhotoScene
 * photo: PHOTOS key, mood: day|warm|dusk|night, fx: effects list,
 * shade: 'dark' | 'light' (text ke peeche upar se gradient)
 */
export function PhotoScene({ photo, mood = 'day', shade = 'dark', fx = [], kb = 'in', fxPos }) {
  const p = PHOTOS[photo];
  const m = MOODS[mood] || MOODS.day;
  return (
    <div className="ph" style={{ '--ar': p.ar, '--fx': `${fxPos ?? p.fx}%` }}>
      <div className="ph-backdrop" style={{ backgroundImage: `url(${p.tiny})`, filter: `${m.filter} blur(28px)` }} />
      <SideDecor />
      <div className="ph-frame">
        <div className="ph-clip" style={{ '--arch': ARCH_MASK }}>
          <div className={`ph-move anim-kb-${kb}`}>
            <img className="ph-img" src={p.src} alt={p.alt} style={{ filter: m.filter }} draggable="false" decoding="async" />
            {m.wash && <div className="ph-wash" style={{ background: m.wash }} />}
            {fx}
          </div>
        </div>
        <ArchBorder />
      </div>
      <div className={`ph-shade ph-shade-${shade}`} />
      <PhoneArch />
    </div>
  );
}

export const FX = { Shimmer, SunGlow, FlyingBirds, Sparkles, StarField, SkyLanterns, WindowGlow, FloatingDiyas, Fireworks, Garlands, Mist, LightSweep };
