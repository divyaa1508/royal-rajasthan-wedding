import {
  useUid, seeded, archPath, cuspedArchPath, Palace, Chhatri, Dome, Jharokha, Toran, Deepstambh, Floor, Firework, Stars, Lake,
  RoyalElephant, Diya, Birds, MarigoldStrand,
} from './kit';

/* =====================================================================
   JAIPUR scenes: Hawa Mahal, Ganesh Pol (Amber Fort), Patrika Gate,
   Jal Mahal + Nahargarh. viewBox 1000x1000, "xMidYMax slice"
   ===================================================================== */

const Svg = ({ children, label }) => (
  <svg className="art" viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMax slice" role="img" aria-label={label}>
    {children}
  </svg>
);

const PINK = '#e58a72';
const PINK_LIGHT = '#f6b9a0';
const PINK_DARK = '#b8584a';

/** Fort rampart that follows a ridge, with round bastions + chhatris */
function Rampart({ pts, color = '#d9a066', shade = '#a8693f', lit }) {
  const d = pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x} ${y}`).join(' ');
  return (
    <g>
      <path d={d} fill="none" stroke={shade} strokeWidth="16" strokeLinejoin="round" />
      <path d={d} fill="none" stroke={color} strokeWidth="11" strokeLinejoin="round" />
      <path d={d} fill="none" stroke={color} strokeWidth="5" strokeDasharray="5 5" transform="translate(0 -9)" />
      {pts.slice(1, -1).map(([x, y], i) => (
        <g key={i}>
          <rect x={x - 13} y={y - 30} width="26" height="34" rx="6" fill={color} />
          <rect x={x - 16} y={y - 33} width="32" height="5" fill={shade} />
          <Chhatri cx={x} by={y - 33} w={16} fill={color} shade={shade} />
          {lit && <circle cx={x} cy={y - 14} r="3" fill={lit} />}
        </g>
      ))}
    </g>
  );
}

/** White-line painted motif typical of Jaipur's pink walls */
function PinkWallPattern({ id, base = PINK }) {
  return (
    <defs>
      <pattern id={id} width="70" height="70" patternUnits="userSpaceOnUse">
        <rect width="70" height="70" fill={base} />
        <path d="M35 10 C43 20 43 30 35 40 C27 30 27 20 35 10Z" fill="none" stroke="#fff2e6" strokeWidth="1.6" opacity="0.8" />
        <path d="M0 0 L10 10 M70 0 L60 10 M0 70 L10 60 M70 70 L60 60" stroke="#fff2e6" strokeWidth="1.4" opacity="0.6" />
        <circle cx="35" cy="52" r="2.4" fill="#fff2e6" opacity="0.8" />
      </pattern>
    </defs>
  );
}

/** Hawa Mahal facade. Origin = base centre. ~620 wide, ~440 tall at s=1 */
export function HawaFacade({ cx = 500, base = 880, s = 1, night = false }) {
  const tiers = [
    [0, 620, 112, 15],
    [112, 540, 92, 13],
    [204, 450, 82, 11],
    [286, 330, 72, 8],
    [358, 200, 64, 5],
  ];
  const glass = ['#7c3a3a', '#7c3a3a', '#5a7fb0', '#7c3a3a', '#3f8a6a'];
  return (
    <g transform={`translate(${cx} ${base}) scale(${s})`}>
      {tiers.map(([off, w, h, n], ti) => {
        const x0 = -w / 2;
        const bw = w / n;
        const by = -off;
        return (
          <g key={ti}>
            <rect x={x0} y={by - h} width={w} height={h} fill={PINK_DARK} />
            {Array.from({ length: n }).map((_, i) => {
              const x = x0 + bw * i;
              const roof = by - h;
              const lit = night ? (i * 7 + ti * 3) % 3 === 0 : (i * 7 + ti * 3) % 6 === 0;
              return (
                <g key={i}>
                  <rect x={x + 2} y={roof + 10} width={bw - 4} height={h - 10} fill={PINK} />
                  <path d={`M${x} ${roof + 12} Q${x + bw / 2} ${roof - 9} ${x + bw} ${roof + 12} Z`} fill={PINK_LIGHT} />
                  <circle cx={x + bw / 2} cy={roof - 3} r="2.6" fill="#f6d28a" />
                  <path d={archPath(x + bw * 0.24, roof + h * 0.3, bw * 0.52, h * 0.52)} fill={lit ? '#ffd88a' : glass[(i + ti) % glass.length]} />
                  <line x1={x + bw / 2} y1={roof + h * 0.3 + bw * 0.26} x2={x + bw / 2} y2={roof + h * 0.82} stroke={PINK_DARK} strokeWidth="1.4" />
                  <path d={`M${x + bw * 0.24} ${roof + h * 0.58} h${bw * 0.52}`} stroke="#fff2e6" strokeWidth="1" opacity="0.7" />
                  <rect x={x + 1} y={by - h * 0.16} width={bw - 2} height="5" fill={PINK_DARK} />
                  <path d={`M${x + 2} ${by - h * 0.16 + 5} h${bw - 4}`} stroke="#fff2e6" strokeWidth="1" strokeDasharray="2 3" />
                </g>
              );
            })}
          </g>
        );
      })}
      {/* crown */}
      <path d="M-62 -422 Q0 -482 62 -422 Z" fill={PINK_LIGHT} />
      <rect x="-56" y="-426" width="112" height="8" fill={PINK_DARK} />
      <Dome cx={0} by={-450} r={14} fill={PINK_LIGHT} />
      <Chhatri cx={-44} by={-424} w={16} fill={PINK_LIGHT} shade={PINK_DARK} />
      <Chhatri cx={44} by={-424} w={16} fill={PINK_LIGHT} shade={PINK_DARK} />
    </g>
  );
}

/* ===================================================================
   MAMERU: Hawa Mahal street, Jaipur, gift trays on the road
   =================================================================== */
export function HawaMahalStreetScene() {
  const u = useUid();
  const chhab = (x, y, colors) => (
    <g>
      {colors.map((c, i) => (
        <rect key={i} x={x - 50 + i * 3} y={y - 22 - i * 14} width={100 - i * 6} height="14" rx="3" fill={c} stroke="#f3c24a" strokeWidth="1.5" />
      ))}
      <path d={`M${x - 70} ${y - 10} L${x + 70} ${y - 10} L${x + 56} ${y + 20} L${x - 56} ${y + 20}Z`} fill="url(#g-brass)" />
    </g>
  );
  return (
    <Svg label="Hawa Mahal, Jaipur">
      <defs>
        <linearGradient id={u('sky')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7fb8d8" />
          <stop offset="0.55" stopColor="#f3d3c4" />
          <stop offset="1" stopColor="#fbe1cc" />
        </linearGradient>
      </defs>
      <PinkWallPattern id={u('wall')} />
      <rect x="-300" y="0" width="1600" height="900" fill={`url(#${u('sky')})`} />
      {[[90, 140, '#e8345a'], [910, 120, '#f2b632'], [860, 300, '#2f9c95'], [140, 330, '#6b3fa0']].map(([x, y, c], i) => (
        <g key={i} className="anim-kite" style={{ animationDelay: `${i * 0.8}s` }}>
          <path d={`M${x} ${y - 22} L${x + 17} ${y} L${x} ${y + 22} L${x - 17} ${y} Z`} fill={c} />
          <path d={`M${x} ${y - 22} V${y + 22} M${x - 17} ${y} H${x + 17}`} stroke="#fff" strokeWidth="1" opacity="0.7" />
          <path d={`M${x} ${y + 22} q-10 80 ${-50 + i * 25} 240`} fill="none" stroke="#fff" strokeWidth="0.8" opacity="0.6" />
        </g>
      ))}
      <Birds x={400} y={170} s={1.1} color="#7a4a5a" />
      {/* pink compound walls of the old city */}
      <rect x="-300" y="700" width="1600" height="180" fill={`url(#${u('wall')})`} />
      <rect x="-300" y="696" width="1600" height="8" fill={PINK_DARK} />
      {Array.from({ length: 40 }).map((_, i) => (
        <path key={i} d={archPath(-300 + i * 40 + 8, 680, 24, 18)} fill={PINK} />
      ))}
      <HawaFacade cx={500} base={880} s={1} />
      {/* street */}
      <rect x="-300" y="880" width="1600" height="120" fill="#d9b48a" />
      <rect x="-300" y="876" width="1600" height="8" fill="#b88a5a" />
      {chhab(380, 960, ['#c81d4e', '#1f8a70', '#f59e1b'])}
      {chhab(620, 960, ['#6b3fa0', '#e8345a', '#f3c24a'])}
      <Diya x={260} y={985} s={1.6} />
      <Diya x={740} y={985} s={1.6} delay={0.3} />
      <Diya x={500} y={990} s={1.6} delay={0.6} />
    </Svg>
  );
}

/* ===================================================================
   JAAN: Ganesh Pol, Amber Fort (Jaipur) at dusk, elephant, fireworks
   =================================================================== */
function GaneshPol({ cx = 500, base = 820 }) {
  const cream = '#f3dcae';
  const ochre = '#d9a35a';
  const green = '#4f8a4a';
  const red = '#b8323a';
  const x0 = cx - 240;
  return (
    <g>
      {/* flanking fort walls */}
      <rect x="-300" y={base - 170} width={x0 + 300} height="170" fill={ochre} />
      <rect x={cx + 240} y={base - 170} width={1300 - cx - 240} height="170" fill={ochre} />
      {Array.from({ length: 30 }).map((_, i) => (
        <g key={i}>
          <path d={archPath(-300 + i * 36 + 6, base - 186, 22, 16)} fill={ochre} />
          <path d={archPath(-300 + i * 36 + 10, base - 120, 14, 30)} fill="#8a5a2a" opacity="0.6" />
        </g>
      ))}
      {/* main gate body */}
      <rect x={x0} y={base - 400} width="480" height="400" fill={cream} />
      <rect x={x0} y={base - 400} width="480" height="10" fill={ochre} />
      {/* fresco panels */}
      {[x0 + 20, cx + 120].map((px) => (
        <g key={px}>
          <rect x={px} y={base - 230} width="100" height="200" fill={green} />
          <rect x={px + 8} y={base - 222} width="84" height="184" fill="#f6e3b4" />
          {Array.from({ length: 4 }).map((_, r) =>
            Array.from({ length: 3 }).map((__, c) => (
              <g key={`${r}${c}`}>
                <circle cx={px + 22 + c * 28} cy={base - 200 + r * 44} r="11" fill="none" stroke={green} strokeWidth="2.4" />
                <circle cx={px + 22 + c * 28} cy={base - 200 + r * 44} r="4" fill={red} />
              </g>
            )),
          )}
          <path d={cuspedArchPath(px + 20, base - 380, 60, 120, 3)} fill={green} />
          <path d={cuspedArchPath(px + 28, base - 370, 44, 108, 3)} fill="#f6e3b4" />
          <path d={`M${px + 50} ${base - 340} l8 14 l-8 14 l-8 -14z`} fill={red} />
        </g>
      ))}
      {/* central arch with fresco frame */}
      <path d={cuspedArchPath(cx - 108, base - 250, 216, 250, 4)} fill={green} />
      <path d={cuspedArchPath(cx - 96, base - 238, 192, 238, 4)} fill="#f6e3b4" />
      <path d={cuspedArchPath(cx - 82, base - 224, 164, 224, 4)} fill="#3a2418" />
      <path d={cuspedArchPath(cx - 60, base - 190, 120, 190, 4)} fill="#ffcf73" opacity="0.35" />
      <Toran x1={cx - 92} x2={cx + 92} y={base - 196} swags={3} sag={16} r={6} />
      {/* Ganesha motif over the arch */}
      <circle cx={cx} cy={base - 286} r="26" fill="#f07a2c" stroke="#f3c24a" strokeWidth="4" />
      <path d={`M${cx - 8} ${base - 296} q8 -10 16 0 q2 12 -4 18 q-6 6 -2 14`} stroke="#fff4dc" strokeWidth="3.4" fill="none" strokeLinecap="round" />
      {/* upper jaali gallery */}
      <rect x={x0 + 40} y={base - 400} width="400" height="80" fill="#efd29a" />
      {Array.from({ length: 5 }).map((_, i) => {
        const jx = x0 + 60 + i * 76;
        return (
          <g key={i}>
            <path d={archPath(jx, base - 392, 52, 64)} fill="#fff1cf" stroke={green} strokeWidth="3" />
            {[0, 1, 2, 3].map((k) => (
              <line key={k} x1={jx + 6} y1={base - 360 + k * 9} x2={jx + 46} y2={base - 360 + k * 9} stroke={red} strokeWidth="1.2" />
            ))}
            {[0, 1, 2].map((k) => (
              <line key={`v${k}`} x1={jx + 14 + k * 12} y1={base - 368} x2={jx + 14 + k * 12} y2={base - 330} stroke={red} strokeWidth="1.2" />
            ))}
          </g>
        );
      })}
      {/* roof: bangaldar + chhatris */}
      <path d={`M${cx - 70} ${base - 400} Q${cx} ${base - 460} ${cx + 70} ${base - 400}Z`} fill={ochre} />
      <Chhatri cx={x0 + 40} by={base - 400} w={56} fill={cream} shade={ochre} />
      <Chhatri cx={cx + 200} by={base - 400} w={56} fill={cream} shade={ochre} />
      <Dome cx={cx} by={base - 438} r={14} fill={ochre} />
    </g>
  );
}

export function AmberFortScene() {
  const u = useUid();
  return (
    <Svg label="Ganesh Pol, Amber Fort, Jaipur, with a decorated baraat elephant">
      <defs>
        <linearGradient id={u('sky')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1c1440" />
          <stop offset="0.45" stopColor="#6a2c5e" />
          <stop offset="0.75" stopColor="#d9705a" />
          <stop offset="1" stopColor="#f5b07a" />
        </linearGradient>
      </defs>
      <rect x="-300" y="0" width="1600" height="820" fill={`url(#${u('sky')})`} />
      <Stars n={30} h={300} seed={17} />
      <Firework cx={150} cy={210} r={80} color="#ffd45a" />
      <Firework cx={860} cy={170} r={90} color="#f28aa0" delay={0.8} />
      <Firework cx={110} cy={380} r={60} color="#7fe0d0" delay={1.5} />
      <Firework cx={900} cy={360} r={64} color="#ffb02e" delay={2.1} />
      {/* Aravalli ridges + serpentine walls */}
      <path d="M-300 640 Q-120 480 60 540 Q200 580 330 510 Q500 440 670 510 Q800 570 940 500 Q1120 420 1300 540 V820 H-300Z" fill="#5e3248" />
      <Rampart pts={[[-300, 570], [-170, 508], [-40, 546], [90, 520], [210, 550], [330, 518]]} lit="#ffd27a" />
      <Rampart pts={[[670, 518], [790, 552], [910, 510], [1040, 540], [1170, 490], [1300, 550]]} lit="#ffd27a" />
      <GaneshPol cx={500} base={830} />
      <Floor y0={830} c1="#e5bd8a" c2="#cc9a62" depth={220} />
      <RoyalElephant x={492} y={972} s={0.92} />
      {[180, 820].map((x, i) => (
        <Deepstambh key={x} x={x} y={968} s={1.3} delay={i * 0.3} />
      ))}
    </Svg>
  );
}

/* ===================================================================
   TAHUKO: Patrika Gate, Jaipur: corridor of hand-painted arches
   =================================================================== */
export function PatrikaGateScene() {
  const u = useUid();
  const bands = ['#e8457a', '#2f7fc1', '#f2b632', '#1f9a76', '#f07a2c'];
  const arches = [0, 1, 2, 3, 4].map((k) => {
    const f = 1 - k * 0.16;
    const w = 780 * f;
    const h = 940 * f;
    const bottom = 1000 - 260 * (1 - f);
    return { k, f, w, h, x: 500 - w / 2, y: bottom - h, bottom };
  });
  return (
    <Svg label="Patrika Gate, Jaipur">
      <defs>
        <pattern id={u('motif')} width="26" height="26" patternUnits="userSpaceOnUse">
          <circle cx="13" cy="13" r="4" fill="#fff6e6" opacity="0.85" />
          <circle cx="0" cy="0" r="2" fill="#fff6e6" opacity="0.7" />
          <circle cx="26" cy="26" r="2" fill="#fff6e6" opacity="0.7" />
          <path d="M13 3 v4 M13 19 v4 M3 13 h4 M19 13 h4" stroke="#fff6e6" strokeWidth="1.2" opacity="0.7" />
        </pattern>
        <linearGradient id={u('end')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#9fd0e8" />
          <stop offset="1" stopColor="#fbe6cf" />
        </linearGradient>
      </defs>
      <rect x="-300" y="0" width="1600" height="1000" fill={bands[0]} />
      <rect x="-300" y="0" width="1600" height="1000" fill={`url(#${u('motif')})`} />
      {/* receding painted arches, back to front */}
      {[...arches].reverse().map(({ k, w, h, x, y }) => {
        const c = bands[k % bands.length];
        const inner = k === arches.length - 1 ? `url(#${u('end')})` : bands[(k + 1) % bands.length];
        const bw = 46 * (1 - k * 0.16);
        return (
          <g key={k}>
            <path d={cuspedArchPath(x, y, w, h, 6)} fill="#d9a93f" />
            <path d={cuspedArchPath(x + 6, y + 6, w - 12, h - 6, 6)} fill={c} />
            <path d={cuspedArchPath(x + 6, y + 6, w - 12, h - 6, 6)} fill={`url(#${u('motif')})`} />
            <path d={cuspedArchPath(x + bw, y + bw, w - bw * 2, h - bw, 6)} fill="#d9a93f" />
            <path d={cuspedArchPath(x + bw + 5, y + bw + 5, w - bw * 2 - 10, h - bw - 5, 6)} fill={inner} />
          </g>
        );
      })}
      {/* floor */}
      <path d="M-300 1000 L500 760 L1300 1000Z" fill="#f2dcc0" opacity="0.9" />
      <path d="M380 1000 L500 760 L620 1000Z" fill="#c8344f" opacity="0.85" />
      {[160, 840].map((x, i) => (
        <MarigoldStrand key={x} x={x} y={120} len={420} r={10} delay={i * 0.4} />
      ))}
      {[300, 700].map((x, i) => <Diya key={x} x={x} y={975} s={1.8} delay={i * 0.3} />)}
    </Svg>
  );
}

/* ===================================================================
   COUNTDOWN: Jal Mahal on Man Sagar lake, Nahargarh fort above, fireworks
   =================================================================== */
export function JalMahalScene() {
  const u = useUid();
  const rnd = seeded(41);
  const stone = '#e3c89c';
  const shade = '#9a7458';
  const lit = '#ffcf6a';
  const jal = (
    <g>
      <rect x="300" y="770" width="400" height="14" fill={shade} />
      <Palace x={320} by={770} w={360} h={74} fill={stone} shade={shade} win="#3a2840" lit={lit} rows={2} cols={14} seed={51} litChance={0.7} />
      <Palace x={430} by={696} w={140} h={30} fill={stone} shade={shade} win="#3a2840" lit={lit} rows={1} cols={6} seed={52} crenel={false} />
      <Chhatri cx={336} by={696} w={44} fill={stone} shade={shade} />
      <Chhatri cx={664} by={696} w={44} fill={stone} shade={shade} />
      <Chhatri cx={500} by={666} w={40} fill={stone} shade={shade} />
    </g>
  );
  return (
    <Svg label="Jal Mahal and Nahargarh Fort, Jaipur, at night with fireworks">
      <defs>
        <linearGradient id={u('sky')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#080a24" />
          <stop offset="0.7" stopColor="#24204e" />
          <stop offset="1" stopColor="#4a2c5e" />
        </linearGradient>
        <clipPath id={u('water')}>
          <rect x="-300" y="784" width="1600" height="216" />
        </clipPath>
      </defs>
      <rect x="-300" y="0" width="1600" height="800" fill={`url(#${u('sky')})`} />
      <Stars n={50} h={560} seed={23} />
      <Firework cx={200} cy={170} r={90} color="#ffd45a" />
      <Firework cx={800} cy={130} r={100} color="#f28aa0" delay={0.9} />
      <Firework cx={500} cy={80} r={70} color="#7fe0d0" delay={1.7} />
      <Firework cx={880} cy={420} r={60} color="#ffb02e" delay={2.4} />
      <Firework cx={110} cy={440} r={60} color="#c9a6ff" delay={1.2} />
      {Array.from({ length: 12 }).map((_, i) => (
        <g key={i} className="anim-skylantern" style={{ animationDelay: `${i * 0.9}s`, animationDuration: `${12 + rnd() * 8}s` }}>
          <g transform={`translate(${80 + rnd() * 840} 760)`}>
            <circle r="16" fill="url(#g-glow)" />
            <path d="M-6 -8 H6 L8 8 H-8Z" fill="#ffb02e" />
          </g>
        </g>
      ))}
      <path d="M-300 790 Q-100 600 120 660 Q280 700 400 640 Q560 560 720 640 Q860 700 1000 620 Q1160 560 1300 680 V800 H-300Z" fill="#2a1d3c" />
      <Rampart pts={[[-300, 700], [-150, 640], [0, 670], [130, 652], [260, 682], [400, 642]]} color="#6e5a6a" shade="#3a2a40" lit={lit} />
      <Rampart pts={[[600, 640], [720, 650], [850, 690], [980, 628], [1120, 600], [1300, 690]]} color="#6e5a6a" shade="#3a2a40" lit={lit} />
      <Palace x={680} by={650} w={110} h={40} fill="#7d6878" shade="#3a2a40" win="#2a1a30" lit={lit} rows={1} cols={5} seed={53}
        chhatris={[{ at: 0.2, w: 14 }, { at: 0.8, w: 14 }]} litChance={0.8} />
      <Lake y={784} h={216} top="#2a2250" bottom="#0a0a20" id={u('lake')} shimmer="#ffd27a" />
      {jal}
      <g clipPath={`url(#${u('water')})`} opacity="0.35">
        <g transform="translate(0 1568) scale(1 -1)">{jal}</g>
      </g>
      {Array.from({ length: 8 }).map((_, i) => (
        <g key={i} className="anim-bob" style={{ animationDelay: `${i * 0.4}s` }}>
          <Diya x={90 + i * 118} y={880 + (i % 3) * 36} s={1.4} delay={i * 0.2} />
        </g>
      ))}
    </Svg>
  );
}
