import { useId } from 'react';

/* =====================================================================
   ART KIT: Udaipur / Rajasthani illustration building blocks (pure SVG)
   ===================================================================== */

export function useUid() {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '');
  return (name) => `${name}-${id}`;
}

export function seeded(seed = 7) {
  let s = seed;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

/* ---------- shapes ---------- */
export const domePath = (cx, by, r) =>
  `M${cx - r} ${by} C${cx - r} ${by - r * 0.95} ${cx - r * 0.3} ${by - r * 1.15} ${cx} ${by - r * 1.9} C${cx + r * 0.3} ${by - r * 1.15} ${cx + r} ${by - r * 0.95} ${cx + r} ${by} Z`;

export const archPath = (x, y, w, h) =>
  `M${x} ${y + h} V${y + w / 2} A${w / 2} ${w / 2} 0 0 1 ${x + w} ${y + w / 2} V${y + h} Z`;

export const mehrabPath = (x, y, w, h) =>
  `M${x} ${y + h} V${y + h * 0.42} C${x} ${y + h * 0.18} ${x + w * 0.32} ${y + h * 0.1} ${x + w / 2} ${y} C${x + w * 0.68} ${y + h * 0.1} ${x + w} ${y + h * 0.18} ${x + w} ${y + h * 0.42} V${y + h} Z`;

const bez = (p0, p1, p2, p3, t) => {
  const m = 1 - t;
  return [
    m * m * m * p0[0] + 3 * m * m * t * p1[0] + 3 * m * t * t * p2[0] + t * t * t * p3[0],
    m * m * m * p0[1] + 3 * m * m * t * p1[1] + 3 * m * t * t * p2[1] + t * t * t * p3[1],
  ];
};

/** Udaipur style cusped (multifoil) arch outline */
export function cuspedArchPath(x, y, w, h, lobes = 5, spring = 0.42) {
  const sy = y + h * spring;
  const L = [[x, sy], [x, y + h * 0.16], [x + w * 0.3, y + h * 0.07], [x + w / 2, y]];
  const R = [[x + w / 2, y], [x + w * 0.7, y + h * 0.07], [x + w, y + h * 0.16], [x + w, sy]];
  const pts = [];
  for (let i = 0; i <= lobes; i++) pts.push(bez(...L, i / lobes));
  for (let i = 1; i <= lobes; i++) pts.push(bez(...R, i / lobes));
  let d = `M${x} ${y + h} L${x} ${sy}`;
  for (let i = 1; i < pts.length; i++) {
    const [ax, ay] = pts[i - 1];
    const [bx, by] = pts[i];
    const r = Math.hypot(bx - ax, by - ay) * 0.56;
    d += ` A${r.toFixed(2)} ${r.toFixed(2)} 0 0 1 ${bx.toFixed(2)} ${by.toFixed(2)}`;
  }
  return `${d} L${x + w} ${y + h} Z`;
}

/* ---------- architecture ---------- */
export function Dome({ cx, by, r, fill, finial = '#d9a93f', stroke }) {
  return (
    <g>
      <path d={domePath(cx, by, r)} fill={fill} stroke={stroke} strokeWidth={stroke ? 1 : 0} />
      <line x1={cx} y1={by - r * 1.9} x2={cx} y2={by - r * 2.4} stroke={finial} strokeWidth={Math.max(0.6, r * 0.1)} />
      <circle cx={cx} cy={by - r * 2.45} r={Math.max(0.6, r * 0.09)} fill={finial} />
    </g>
  );
}

export function Chhatri({ cx, by, w, fill, shade }) {
  const ph = w * 0.55;
  const pw = Math.max(0.8, w * 0.1);
  return (
    <g>
      <rect x={cx - w / 2} y={by - 1.5} width={w} height={1.5} fill={shade} />
      <rect x={cx - w / 2 + pw * 0.3} y={by - ph} width={pw} height={ph} fill={fill} />
      <rect x={cx - pw / 2} y={by - ph} width={pw} height={ph} fill={fill} />
      <rect x={cx + w / 2 - pw * 1.3} y={by - ph} width={pw} height={ph} fill={fill} />
      <rect x={cx - w * 0.62} y={by - ph - w * 0.08} width={w * 1.24} height={w * 0.08} fill={shade} />
      <Dome cx={cx} by={by - ph - w * 0.08} r={w * 0.42} fill={fill} />
    </g>
  );
}

/** Projecting jharokha balcony */
export function Jharokha({ x, y, w, fill = '#f6e7cf', shade = '#c9a27e', win = '#7b4a3a', lit }) {
  const h = w * 0.62;
  const ww = w * 0.22;
  return (
    <g>
      <path d={`M${x + w * 0.1} ${y + h} h${w * 0.8} l${-w * 0.12} ${w * 0.16} h${-w * 0.56} z`} fill={shade} />
      <rect x={x} y={y} width={w} height={h} fill={fill} />
      {[0.14, 0.39, 0.64].map((k) => (
        <path key={k} d={archPath(x + w * k, y + h * 0.2, ww, h * 0.7)} fill={lit || win} />
      ))}
      <path d={`M${x - w * 0.08} ${y + 1} Q${x + w / 2} ${y - h * 0.55} ${x + w * 1.08} ${y + 1} Z`} fill={fill} stroke={shade} strokeWidth="0.8" />
      <circle cx={x + w / 2} cy={y - h * 0.3} r={Math.max(0.8, w * 0.04)} fill="#d9a93f" />
    </g>
  );
}

/** Generic palace block with rows of arched windows */
export function Palace({
  x, by, w, h, fill, shade, win = '#7b4a3a', lit = null,
  rows = 2, cols = 6, domes = [], chhatris = [], seed = 3, crenel = true, litChance = 0.45,
}) {
  const rnd = seeded(seed);
  const top = by - h;
  const rowH = h / rows;
  const ww = (w / cols) * 0.42;
  const cells = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const cx = x + (w / cols) * (c + 0.5);
      const wy = top + rowH * r + rowH * 0.28;
      const isLit = lit && rnd() < litChance;
      cells.push(<path key={`${r}-${c}`} d={archPath(cx - ww / 2, wy, ww, rowH * 0.55)} fill={isLit ? lit : win} />);
    }
  }
  const merlons = [];
  if (crenel) {
    const n = Math.max(4, Math.round(w / 7));
    for (let i = 0; i < n; i++) {
      merlons.push(<path key={i} d={archPath(x + (w / n) * i + 0.6, top - 3.4, (w / n) * 0.6, 3.4)} fill={fill} />);
    }
  }
  return (
    <g>
      <rect x={x} y={top} width={w} height={h} fill={fill} />
      <rect x={x + w * 0.84} y={top} width={w * 0.16} height={h} fill={shade} opacity="0.35" />
      {Array.from({ length: rows }).map((_, r) => (
        <rect key={r} x={x - 1.2} y={top + rowH * r} width={w + 2.4} height={Math.max(1, rowH * 0.06)} fill={shade} />
      ))}
      {cells}
      {merlons}
      {domes.map((d, i) => (
        <Dome key={`d${i}`} cx={x + w * d.at} by={top - 0.2} r={d.r} fill={fill} />
      ))}
      {chhatris.map((c, i) => (
        <Chhatri key={`c${i}`} cx={x + w * c.at} by={top} w={c.w} fill={fill} shade={shade} />
      ))}
    </g>
  );
}

/** Udaipur City Palace facade. Origin = base centre. ~440 wide, ~330 tall at s=1 */
export function CityPalace({ cx, by, s = 1, fill = '#f4e4cc', shade = '#c79f82', win = '#8a5a50', lit = null, gate = true }) {
  return (
    <g transform={`translate(${cx} ${by}) scale(${s})`}>
      <Palace x={-222} by={0} w={46} h={190} fill={fill} shade={shade} win={win} lit={lit} rows={5} cols={1} seed={2} domes={[{ at: 0.5, r: 15 }]} />
      <Palace x={176} by={0} w={46} h={190} fill={fill} shade={shade} win={win} lit={lit} rows={5} cols={1} seed={4} domes={[{ at: 0.5, r: 15 }]} />
      <Palace x={-178} by={0} w={108} h={150} fill={fill} shade={shade} win={win} lit={lit} rows={4} cols={4} seed={6}
        chhatris={[{ at: 0.2, w: 16 }, { at: 0.8, w: 16 }]} />
      <Palace x={70} by={0} w={108} h={150} fill={fill} shade={shade} win={win} lit={lit} rows={4} cols={4} seed={8}
        chhatris={[{ at: 0.2, w: 16 }, { at: 0.8, w: 16 }]} />
      <Palace x={-72} by={0} w={144} h={232} fill={fill} shade={shade} win={win} lit={lit} rows={6} cols={5} seed={10}
        domes={[{ at: 0.5, r: 30 }]} chhatris={[{ at: 0.1, w: 20 }, { at: 0.9, w: 20 }]} />
      <Jharokha x={-60} y={-150} w={36} fill={fill} shade={shade} win={win} lit={lit} />
      <Jharokha x={24} y={-150} w={36} fill={fill} shade={shade} win={win} lit={lit} />
      <Jharokha x={-20} y={-196} w={40} fill={fill} shade={shade} win={win} lit={lit} />
      <Jharokha x={-160} y={-106} w={30} fill={fill} shade={shade} win={win} lit={lit} />
      <Jharokha x={130} y={-106} w={30} fill={fill} shade={shade} win={win} lit={lit} />
      {gate && (
        <g>
          <path d={cuspedArchPath(-34, -92, 68, 92, 4)} fill={shade} />
          <path d={cuspedArchPath(-27, -84, 54, 84, 4)} fill={lit ? '#ffcf73' : '#6b3a30'} />
        </g>
      )}
      <rect x={-226} y={-6} width={452} height={8} fill={shade} />
    </g>
  );
}

/** Jag Mandir island palace. Origin = base centre, ~380 wide */
export function JagMandir({ cx, by, s = 1, fill = '#fbf1e2', shade = '#c9a68c', win = '#8a5a50', lit = null }) {
  return (
    <g transform={`translate(${cx} ${by}) scale(${s})`}>
      <rect x={-200} y={-10} width={400} height={12} fill={shade} />
      <Palace x={-180} by={-10} w={360} h={34} fill={fill} shade={shade} win={win} lit={lit} rows={1} cols={18} seed={12}
        chhatris={[{ at: 0.03, w: 18 }, { at: 0.97, w: 18 }, { at: 0.3, w: 14 }, { at: 0.7, w: 14 }]} />
      <Palace x={-50} by={-44} w={100} h={30} fill={fill} shade={shade} win={win} lit={lit} rows={1} cols={5} seed={14} crenel={false} />
      <Dome cx={0} by={-74} r={26} fill={fill} />
      <Chhatri cx={-38} by={-74} w={14} fill={fill} shade={shade} />
      <Chhatri cx={38} by={-74} w={14} fill={fill} shade={shade} />
      {/* stone elephants at the ghat */}
      {[-150, -110, 110, 150].map((x) => (
        <g key={x} transform={`translate(${x} -10) scale(${x < 0 ? 0.12 : -0.12} 0.12)`}>
          <ElephantShape fill={fill} />
        </g>
      ))}
      <circle cx={-210} cy={-18} r={14} fill="#355146" />
      <circle cx={214} cy={-20} r={16} fill="#355146" />
    </g>
  );
}

/* ---------- festive decor ---------- */
const MARIGOLD = ['#f59e1b', '#ffc23a', '#f07d16', '#ffd45a'];

export function MarigoldStrand({ x, y, len, r = 7, colors = MARIGOLD, leaf = true, sway = true, delay = 0 }) {
  const n = Math.max(2, Math.floor(len / (r * 1.6)));
  return (
    <g className={sway ? 'anim-garland' : undefined} style={{ animationDelay: `${delay}s` }}>
      <line x1={x} y1={y} x2={x} y2={y + len} stroke="#2f6b33" strokeWidth="1" />
      {Array.from({ length: n }).map((_, i) => (
        <g key={i}>
          <circle cx={x + (i % 2 ? 0.8 : -0.8)} cy={y + i * r * 1.6} r={r} fill={colors[i % colors.length]} />
          <circle cx={x + (i % 2 ? 0.8 : -0.8) - r * 0.3} cy={y + i * r * 1.6 - r * 0.3} r={r * 0.35} fill="#fff1b8" opacity="0.5" />
        </g>
      ))}
      {leaf && (
        <g transform={`translate(${x} ${y + n * r * 1.6})`}>
          <path d={`M0 0 C${r * 1.6} ${r * 1.2} ${r * 0.8} ${r * 3.4} 0 ${r * 4}C${-r * 0.8} ${r * 3.4} ${-r * 1.6} ${r * 1.2} 0 0Z`} fill="#2f8a3a" />
        </g>
      )}
    </g>
  );
}

/** Horizontal festoon (toran) of marigold swags with mango leaves */
export function Toran({ x1, x2, y, swags = 4, sag = 26, r = 6, leaves = true }) {
  const seg = (x2 - x1) / swags;
  const beads = [];
  const leafs = [];
  for (let s = 0; s < swags; s++) {
    const n = Math.round(seg / (r * 1.5));
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      const bx = x1 + seg * s + seg * t;
      const by = y + sag * 4 * t * (1 - t);
      beads.push(<circle key={`${s}-${i}`} cx={bx} cy={by} r={r} fill={MARIGOLD[(i + s) % MARIGOLD.length]} />);
    }
    if (leaves) {
      const lx = x1 + seg * (s + 1);
      leafs.push(
        <g key={`l${s}`}>
          <path d={`M${lx} ${y} C${lx + r * 1.4} ${y + r * 2} ${lx + r * 0.6} ${y + r * 5} ${lx} ${y + r * 6}C${lx - r * 0.6} ${y + r * 5} ${lx - r * 1.4} ${y + r * 2} ${lx} ${y}Z`} fill="#2f8a3a" />
          <circle cx={lx} cy={y} r={r * 1.1} fill="#c81d4e" />
        </g>,
      );
    }
  }
  return (
    <g>
      {leafs}
      {beads}
      <circle cx={x1} cy={y} r={r * 1.1} fill="#c81d4e" />
    </g>
  );
}

export function Flame({ x, y, s = 1, delay = 0 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle cx="0" cy="-6" r="16" fill="url(#g-glow)" className="anim-glow" style={{ animationDelay: `${delay}s` }} />
      <g className="anim-flame" style={{ animationDelay: `${delay}s` }}>
        <path d="M0 -16 C4 -10 6 -5 4 -1 C2.5 2 -2.5 2 -4 -1 C-6 -5 -4 -10 0 -16Z" fill="#ffb02e" />
        <path d="M0 -10 C2 -7 2.6 -4 1.6 -1.6 C0.8 0 -0.8 0 -1.6 -1.6 C-2.6 -4 -2 -7 0 -10Z" fill="#fff3b0" />
      </g>
    </g>
  );
}

export function Diya({ x, y, s = 1, delay = 0 }) {
  return (
    <g>
      <g transform={`translate(${x} ${y}) scale(${s})`}>
        <path d="M-12 0 Q0 10 12 0 L9 -4 H-9Z" fill="#b5532a" />
        <path d="M-12 0 Q0 10 12 0" fill="none" stroke="#e8a34f" strokeWidth="1.4" />
        <ellipse cx="0" cy="-4" rx="9" ry="2" fill="#7a3417" />
      </g>
      <Flame x={x} y={y - 4 * s} s={s} delay={delay} />
    </g>
  );
}

/** Brass deepstambh lamp stand. Origin = base. ~150 tall at s=1 */
export function Deepstambh({ x, y, s = 1, delay = 0 }) {
  return (
    <g>
      <g transform={`translate(${x} ${y}) scale(${s})`}>
        <ellipse cx="0" cy="0" rx="22" ry="6" fill="#8a5a14" />
        <path d="M-18 0 Q0 -14 18 0Z" fill="url(#g-brass)" />
        <rect x="-3" y="-128" width="6" height="122" fill="url(#g-brass)" />
        {[-40, -80].map((yy) => (
          <ellipse key={yy} cx="0" cy={yy} rx="7" ry="3" fill="#d9a93f" />
        ))}
        <path d="M-22 -128 Q0 -116 22 -128 L18 -134 H-18Z" fill="url(#g-brass)" />
        <ellipse cx="0" cy="-134" rx="18" ry="3.5" fill="#f3d58c" />
      </g>
      <Flame x={x - 8 * s} y={y - 134 * s} s={s * 0.9} delay={delay} />
      <Flame x={x + 8 * s} y={y - 134 * s} s={s * 0.9} delay={delay + 0.3} />
      <Flame x={x} y={y - 136 * s} s={s} delay={delay + 0.15} />
    </g>
  );
}

export function Rangoli({ cx, cy, r, colors = ['#c81d4e', '#f59e1b', '#1f8a70', '#fff4dc', '#6b3fa0'], squash = 0.36 }) {
  const rings = [1, 0.8, 0.6, 0.42, 0.24];
  return (
    <g transform={`translate(${cx} ${cy}) scale(1 ${squash})`}>
      <circle r={r * 1.04} fill="#fff4dc" />
      {rings.map((k, i) => (
        <circle key={k} r={r * k} fill={colors[i % colors.length]} />
      ))}
      {Array.from({ length: 16 }).map((_, i) => {
        const a = (i / 16) * Math.PI * 2;
        return (
          <ellipse key={i} cx={Math.cos(a) * r * 0.7} cy={Math.sin(a) * r * 0.7} rx={r * 0.1} ry={r * 0.05}
            transform={`rotate(${(a * 180) / Math.PI} ${Math.cos(a) * r * 0.7} ${Math.sin(a) * r * 0.7})`} fill="#fff4dc" />
        );
      })}
      {Array.from({ length: 8 }).map((_, i) => {
        const a = (i / 8) * Math.PI * 2;
        return <ellipse key={`p${i}`} cx={Math.cos(a) * r * 0.33} cy={Math.sin(a) * r * 0.33} rx={r * 0.08} ry={r * 0.08} fill="#ffd45a" />;
      })}
      <circle r={r * 0.1} fill="#c81d4e" />
    </g>
  );
}

/** Kalash with coconut. Origin = base centre, ~70 tall at s=1 */
export function Kalash({ x, y, s = 1, metal = 'url(#g-copper)' }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g fill="#2f8a3a">
        <path d="M0 -52 C-10 -60 -22 -60 -28 -54 C-20 -50 -10 -50 0 -52Z" />
        <path d="M0 -52 C10 -60 22 -60 28 -54 C20 -50 10 -50 0 -52Z" />
        <path d="M0 -52 C-6 -64 -14 -68 -20 -68 C-14 -60 -8 -56 0 -52Z" />
        <path d="M0 -52 C6 -64 14 -68 20 -68 C14 -60 8 -56 0 -52Z" />
      </g>
      <ellipse cx="0" cy="-62" rx="9" ry="11" fill="#8a4a1e" />
      <path d="M-5 -70 q5 -5 10 0" stroke="#5a2c10" fill="none" strokeWidth="1.4" />
      <path d="M-14 -50 H14 L11 -44 C26 -36 26 -8 12 0 H-12 C-26 -8 -26 -36 -11 -44Z" fill={metal} />
      <path d="M-20 -26 H20" stroke="#c81d4e" strokeWidth="3" />
      <path d="M0 -34 l2 4 4 .5 -3 3 .8 4 -3.8 -2 -3.8 2 .8 -4 -3 -3 4 -.5z" fill="#c81d4e" />
    </g>
  );
}

/** Banana plant. Origin = base */
export function Banana({ x, y, s = 1, flip = false }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <path d="M-6 0 L-4 -120 L4 -120 L6 0Z" fill="#7f9a3e" />
      {[
        'M0 -118 C30 -160 80 -170 110 -150 C80 -150 40 -140 0 -110Z',
        'M0 -118 C-30 -165 -80 -175 -105 -150 C-75 -152 -40 -140 0 -110Z',
        'M0 -120 C10 -170 40 -205 70 -210 C50 -190 25 -160 2 -114Z',
        'M0 -120 C-10 -172 -38 -205 -62 -214 C-46 -190 -24 -160 -2 -114Z',
        'M0 -100 C30 -120 70 -110 92 -86 C64 -96 34 -100 0 -92Z',
        'M0 -100 C-30 -122 -70 -112 -92 -88 C-64 -98 -34 -100 0 -92Z',
      ].map((d, i) => (
        <path key={i} d={d} fill={i % 2 ? '#3f9a3c' : '#2f8a3a'} stroke="#1f6b2a" strokeWidth="0.8" />
      ))}
    </g>
  );
}

/** Perspective checker floor */
export function Floor({ y0, y1 = 1000, c1, c2, base, vx = 500, depth = 260, cols = 14, rows = 7, x0 = -300, x1 = 1300 }) {
  const vy = y0 - depth;
  const xAt = (xb, y) => vx + (xb - vx) * ((y - vy) / (y1 - vy));
  const ys = Array.from({ length: rows + 1 }, (_, k) => y0 + (y1 - y0) * Math.pow(k / rows, 1.6));
  const step = (x1 - x0) / cols;
  const cells = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if ((r + c) % 2) continue;
      const xa = x0 + step * c;
      const xb = xa + step;
      const ya = ys[r];
      const yb = ys[r + 1];
      cells.push(
        <path key={`${r}-${c}`} d={`M${xAt(xa, ya)} ${ya} L${xAt(xb, ya)} ${ya} L${xAt(xb, yb)} ${yb} L${xAt(xa, yb)} ${yb}Z`} fill={c2} />,
      );
    }
  }
  return (
    <g>
      <rect x="-300" y={y0} width="1600" height={y1 - y0 + 5} fill={base || c1} />
      {cells}
      <rect x="-300" y={y0} width="1600" height={(y1 - y0) * 0.25} fill="url(#g-floorfade)" />
    </g>
  );
}

export function Birds({ x = 0, y = 0, s = 1, color = '#5a2a52', className = 'anim-birds' }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g className={className} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round">
        <path d="M0 0 q6 -6 12 0 q6 -6 12 0" />
        <path d="M34 -14 q5 -5 10 0 q5 -5 10 0" />
        <path d="M18 -28 q4 -4 8 0 q4 -4 8 0" />
        <path d="M60 4 q4 -4 8 0 q4 -4 8 0" />
      </g>
    </g>
  );
}

export function Lantern({ x, y, len = 60, s = 1, color = '#c81d4e', delay = 0 }) {
  return (
    <g className="anim-lantern" style={{ animationDelay: `${delay}s`, transformOrigin: `${x}px ${y}px` }}>
      <line x1={x} y1={y} x2={x} y2={y + len} stroke="#7a4a1a" strokeWidth="1" />
      <g transform={`translate(${x} ${y + len}) scale(${s})`}>
        <circle cx="0" cy="16" r="26" fill="url(#g-glow)" />
        <path d="M-8 0 H8 L12 6 C16 14 16 22 12 28 L8 32 H-8 L-12 28 C-16 22 -16 14 -12 6Z" fill={color} />
        <path d="M-12 6 H12 M-14 17 H14 M-12 28 H12" stroke="#f3d58c" strokeWidth="1.4" />
        <rect x="-5" y="-3" width="10" height="4" fill="#d9a93f" />
        <path d="M0 32 v8" stroke="#d9a93f" strokeWidth="1.5" />
        <circle cx="0" cy="42" r="2" fill="#d9a93f" />
      </g>
    </g>
  );
}

export function Firework({ cx, cy, r = 60, color = '#ffd45a', delay = 0, rays = 16 }) {
  return (
    <g className="anim-firework" style={{ animationDelay: `${delay}s`, transformOrigin: `${cx}px ${cy}px` }}>
      {Array.from({ length: rays }).map((_, i) => {
        const a = (i / rays) * Math.PI * 2;
        return (
          <g key={i}>
            <line x1={cx + Math.cos(a) * r * 0.25} y1={cy + Math.sin(a) * r * 0.25} x2={cx + Math.cos(a) * r * 0.9} y2={cy + Math.sin(a) * r * 0.9}
              stroke={color} strokeWidth="2" strokeLinecap="round" />
            <circle cx={cx + Math.cos(a) * r} cy={cy + Math.sin(a) * r} r="2.6" fill={color} />
          </g>
        );
      })}
    </g>
  );
}

export function Stars({ n = 30, h = 400, seed = 5 }) {
  const rnd = seeded(seed);
  return (
    <g>
      {Array.from({ length: n }).map((_, i) => (
        <circle key={i} cx={rnd() * 1000} cy={rnd() * h} r={rnd() > 0.8 ? 2 : 1.1} fill="#fff6dc"
          className="anim-twinkle" style={{ animationDelay: `${(i % 9) * 0.4}s` }} />
      ))}
    </g>
  );
}

/** Lake water band with shimmer */
export function Lake({ y, h = 1000, top = '#f0a868', bottom = '#2a2a55', id, shimmer = '#ffe2b0', seed = 3 }) {
  const rnd = seeded(seed);
  return (
    <g>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={top} />
          <stop offset="1" stopColor={bottom} />
        </linearGradient>
      </defs>
      <rect x="-300" y={y} width="1600" height={h} fill={`url(#${id})`} />
      {Array.from({ length: 26 }).map((_, i) => (
        <rect key={i} x={rnd() * 1000} y={y + 8 + rnd() * Math.min(h, 300)} width={20 + rnd() * 50} height="2" rx="1"
          fill={shimmer} opacity="0.35" className="anim-shimmer" style={{ animationDelay: `${(i % 7) * 0.35}s` }} />
      ))}
    </g>
  );
}

/* ---------- creatures ---------- */
/** Elephant body silhouette (used small for statues, big for the baraat). Faces right, origin at feet. */
export function ElephantShape({ fill = '#9a96a6', dark = '#7d7989' }) {
  return (
    <g>
      <rect x="-100" y="-80" width="34" height="80" rx="10" fill={dark} />
      <rect x="40" y="-80" width="34" height="80" rx="10" fill={dark} />
      <ellipse cx="-20" cy="-130" rx="120" ry="80" fill={fill} />
      <rect x="-70" y="-90" width="36" height="90" rx="12" fill={fill} />
      <rect x="62" y="-90" width="36" height="90" rx="12" fill={fill} />
      <circle cx="100" cy="-160" r="58" fill={fill} />
      <path d="M135 -140 C165 -110 162 -50 146 -14 C142 -4 150 2 158 -4 L162 4 C146 16 124 6 128 -16 C140 -56 138 -100 110 -124Z" fill={fill} />
      <path d="M-138 -140 C-150 -110 -150 -80 -146 -60" stroke={fill} strokeWidth="6" fill="none" strokeLinecap="round" />
    </g>
  );
}

export function Peacock({ x, y, s = 1, flip = false }) {
  const feathers = Array.from({ length: 9 }).map((_, i) => {
    const a = (200 + i * 8.5) * (Math.PI / 180);
    const len = 170 - Math.abs(i - 4) * 6;
    const ex = Math.cos(a) * len;
    const ey = Math.sin(a) * len * -0.55 + 40;
    return { ex, ey, i };
  });
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      {/* train */}
      {feathers.map(({ ex, ey, i }) => (
        <g key={i}>
          <path d={`M-6 -60 Q${ex * 0.5} ${-60 + (ey + 60) * 0.3} ${ex} ${ey}`} stroke="#1f7a4f" strokeWidth="10" fill="none" strokeLinecap="round" />
          <path d={`M-6 -60 Q${ex * 0.5} ${-60 + (ey + 60) * 0.3} ${ex} ${ey}`} stroke="#39a66a" strokeWidth="3" fill="none" strokeLinecap="round" />
          <ellipse cx={ex} cy={ey} rx="11" ry="9" fill="#e2b83c" />
          <ellipse cx={ex} cy={ey} rx="7" ry="6" fill="#1aa59b" />
          <ellipse cx={ex} cy={ey} rx="3.6" ry="3.2" fill="#1b2f7a" />
        </g>
      ))}
      {/* legs */}
      <path d="M-4 -30 L-8 0 M8 -30 L10 0" stroke="#b07d4a" strokeWidth="3.5" strokeLinecap="round" />
      {/* body */}
      <path d="M-28 -50 C-30 -78 -8 -96 14 -92 C30 -88 34 -64 24 -44 C16 -30 -20 -28 -28 -50Z" fill="url(#g-peacock)" />
      <path d="M-24 -52 C-20 -70 -4 -78 10 -72 C2 -60 -8 -48 -24 -52Z" fill="#c99a5a" opacity="0.9" />
      {/* neck & head */}
      <path d="M6 -86 C4 -110 10 -132 22 -146" stroke="#1d4fb8" strokeWidth="14" fill="none" strokeLinecap="round" />
      <circle cx="24" cy="-150" r="10" fill="#1d4fb8" />
      <path d="M32 -152 L46 -148 L32 -145Z" fill="#7a5a3a" />
      <circle cx="27" cy="-152" r="2.6" fill="#fff" />
      <circle cx="27.6" cy="-152" r="1.2" fill="#111" />
      {[-12, -4, 4].map((dx, i) => (
        <g key={i}>
          <line x1="22" y1="-158" x2={22 + dx} y2="-176" stroke="#1d4fb8" strokeWidth="1.2" />
          <circle cx={22 + dx} cy="-178" r="2.6" fill="#1aa59b" />
        </g>
      ))}
    </g>
  );
}

/** Decorated baraat elephant with jhool, painted face and chhatra. Faces right, origin at feet. ~330 tall */
export function RoyalElephant({ x, y, s = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ElephantShape fill="#9c98aa" dark="#7f7b8f" />
      {/* ear */}
      <path d="M60 -200 C30 -200 26 -140 40 -110 C60 -96 84 -116 86 -150 C88 -180 80 -200 60 -200Z" fill="#8a8698" />
      <path d="M58 -186 C42 -180 40 -142 48 -124" stroke="#c81d4e" strokeWidth="3" fill="none" />
      {/* painted face */}
      <path d="M100 -205 L122 -175 L100 -150 L80 -175Z" fill="#f3b33d" />
      <path d="M100 -196 L114 -175 L100 -158 L86 -175Z" fill="#c81d4e" />
      {[[140, -110], [146, -80], [148, -50], [130, -130], [118, -140]].map(([cx, cy], i) => (
        <g key={i}>
          <circle cx={cx} cy={cy} r="5" fill="#f28aa0" />
          <circle cx={cx} cy={cy} r="2" fill="#ffd45a" />
        </g>
      ))}
      <circle cx="118" cy="-168" r="4" fill="#2a2030" />
      <path d="M124 -120 C140 -112 150 -112 160 -122" stroke="#fffaf0" strokeWidth="6" fill="none" strokeLinecap="round" />
      {/* jhool (caparison) */}
      <path d="M-120 -190 C-60 -215 20 -215 60 -196 L66 -100 C20 -86 -80 -86 -128 -100Z" fill="#b3123b" />
      <path d="M-128 -100 C-80 -86 20 -86 66 -100" stroke="#f3c24a" strokeWidth="9" fill="none" />
      {Array.from({ length: 12 }).map((_, i) => (
        <circle key={i} cx={-122 + i * 16} cy={-88 + Math.sin(i / 11 * Math.PI) * 8} r="4.5" fill="#f3c24a" />
      ))}
      <path d="M-90 -170 Q-30 -150 30 -170 M-90 -140 Q-30 -120 30 -140" stroke="#f3c24a" strokeWidth="2.5" fill="none" />
      {[-60, -20, 20].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy="-155" r="9" fill="#1f8a70" />
          <circle cx={cx} cy="-155" r="4" fill="#f3c24a" />
        </g>
      ))}
      {/* anklets */}
      {[-83, -52, 57, 80].map((cx) => (
        <rect key={cx} x={cx - 19} y="-18" width="38" height="7" rx="3" fill="#f3c24a" />
      ))}
      {/* howdah + chhatra */}
      <path d="M-70 -206 H30 L22 -250 H-62Z" fill="url(#g-brass)" />
      <path d="M-66 -232 H26" stroke="#b3123b" strokeWidth="5" />
      <line x1="-20" y1="-250" x2="-20" y2="-318" stroke="#8a5a14" strokeWidth="4" />
      <path d="M-82 -306 Q-20 -360 42 -306Z" fill="#b3123b" />
      <path d="M-82 -306 Q-20 -296 42 -306" stroke="#f3c24a" strokeWidth="4" fill="none" />
      {Array.from({ length: 9 }).map((_, i) => (
        <line key={i} x1={-80 + i * 15.5} y1="-304" x2={-80 + i * 15.5} y2="-292" stroke="#f3c24a" strokeWidth="2.5" />
      ))}
      <circle cx="-20" cy="-336" r="5" fill="#f3c24a" />
    </g>
  );
}

/** Ginger cat MAX wearing a Rajasthani safa. Origin = base centre, ~260 tall */
export function SafaCat({ x, y, s = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M48 -20 C100 -10 110 -70 80 -80 C70 -82 66 -72 76 -66 C92 -56 80 -26 50 -34Z" fill="#e39a4c" />
      <ellipse cx="0" cy="-60" rx="58" ry="64" fill="#efa95a" />
      <ellipse cx="0" cy="-46" rx="34" ry="44" fill="#fbe3c0" />
      <ellipse cx="-24" cy="-4" rx="18" ry="10" fill="#fbe3c0" />
      <ellipse cx="24" cy="-4" rx="18" ry="10" fill="#fbe3c0" />
      {/* head */}
      <path d="M-50 -170 L-40 -222 L-10 -186Z" fill="#efa95a" />
      <path d="M50 -170 L40 -222 L10 -186Z" fill="#efa95a" />
      <path d="M-44 -180 L-38 -208 L-22 -188Z" fill="#f6b8b0" />
      <path d="M44 -180 L38 -208 L22 -188Z" fill="#f6b8b0" />
      <ellipse cx="0" cy="-148" rx="56" ry="48" fill="#efa95a" />
      {[-34, -24].map((yy) => (
        <path key={yy} d={`M-56 ${yy - 120} h14 M56 ${yy - 120} h-14`} stroke="#c97a2e" strokeWidth="3" strokeLinecap="round" />
      ))}
      <ellipse cx="0" cy="-130" rx="28" ry="20" fill="#fbe3c0" />
      {/* happy eyes */}
      <path d="M-30 -150 q8 -9 16 0" stroke="#3a2418" strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d="M14 -150 q8 -9 16 0" stroke="#3a2418" strokeWidth="4" fill="none" strokeLinecap="round" />
      <ellipse cx="-34" cy="-134" rx="8" ry="5" fill="#f6a3a0" opacity="0.7" />
      <ellipse cx="34" cy="-134" rx="8" ry="5" fill="#f6a3a0" opacity="0.7" />
      <path d="M-5 -136 h10 l-5 6z" fill="#e5737a" />
      <path d="M0 -130 q-6 8 -12 4 M0 -130 q6 8 12 4" stroke="#3a2418" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      <path d="M-20 -132 h-36 M-20 -126 l-34 6 M20 -132 h36 M20 -126 l34 6" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" />
      {/* safa */}
      <path d="M-58 -168 C-60 -214 60 -214 58 -168 C40 -180 -40 -180 -58 -168Z" fill="#e8342f" />
      <path d="M-56 -178 C-30 -196 30 -196 56 -178" stroke="#ffc23a" strokeWidth="6" fill="none" />
      <path d="M-50 -192 C-24 -208 24 -208 50 -192" stroke="#f07d16" strokeWidth="5" fill="none" />
      <path d="M-40 -202 C-18 -214 18 -214 40 -202" stroke="#ffc23a" strokeWidth="4" fill="none" />
      <path d="M50 -176 C78 -170 86 -140 80 -110 C72 -130 64 -150 46 -164Z" fill="#e8342f" />
      <circle cx="0" cy="-196" r="8" fill="#1f8a70" stroke="#f3c24a" strokeWidth="3" />
      <path d="M0 -204 C-4 -226 6 -240 16 -244 C10 -232 8 -218 4 -204Z" fill="#f3f0e6" />
      <circle cx="0" cy="-196" r="3" fill="#fff" />
      {/* necklace */}
      <path d="M-34 -108 Q0 -88 34 -108" stroke="#f3c24a" strokeWidth="4" fill="none" />
      <circle cx="0" cy="-96" r="6" fill="#c81d4e" stroke="#f3c24a" strokeWidth="2" />
    </g>
  );
}

/** Global gradients referenced as url(#g-...) by all scenes. Render once. */
export function GlobalDefs() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
      <defs>
        <linearGradient id="g-brass" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#8a5a14" />
          <stop offset="0.35" stopColor="#f3d58c" />
          <stop offset="0.6" stopColor="#d9a93f" />
          <stop offset="1" stopColor="#7a4a10" />
        </linearGradient>
        <linearGradient id="g-copper" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#7a3417" />
          <stop offset="0.4" stopColor="#e98a4c" />
          <stop offset="0.65" stopColor="#c0602c" />
          <stop offset="1" stopColor="#6b2a10" />
        </linearGradient>
        <radialGradient id="g-glow">
          <stop offset="0" stopColor="#fff2b0" stopOpacity="0.95" />
          <stop offset="0.4" stopColor="#ffc15a" stopOpacity="0.45" />
          <stop offset="1" stopColor="#ff8a3d" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="g-sun">
          <stop offset="0" stopColor="#fff6da" />
          <stop offset="0.55" stopColor="#ffe3a6" stopOpacity="0.95" />
          <stop offset="1" stopColor="#ffb27a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="g-peacock" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2f6fe0" />
          <stop offset="1" stopColor="#123a8c" />
        </linearGradient>
        <linearGradient id="g-floorfade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#000" stopOpacity="0.25" />
          <stop offset="1" stopColor="#000" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="g-gold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff1c2" />
          <stop offset="0.5" stopColor="#e6b754" />
          <stop offset="1" stopColor="#a8741f" />
        </linearGradient>
      </defs>
    </svg>
  );
}
