import {
  useUid, seeded, cuspedArchPath, mehrabPath, archPath, CityPalace, JagMandir, Palace, Chhatri, Dome, Jharokha,
  MarigoldStrand, Toran, Diya, Flame, Deepstambh, Rangoli, Kalash, Banana, Floor, Birds, Lantern, Firework,
  Stars, Lake, Peacock, RoyalElephant, SafaCat,
} from './kit';
import { AmberFortScene, HawaMahalStreetScene, PatrikaGateScene, JalMahalScene } from './jaipur';

export { AmberFortScene, HawaMahalStreetScene, PatrikaGateScene, JalMahalScene };

/* Saare scenes: viewBox 1000x1000, "xMidYMax slice".
   Phone par beech ka hissa (x ≈ 270–730) poora dikhta hai, desktop par pura. */

const Svg = ({ children, label }) => (
  <svg className="art" viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMax slice" role="img" aria-label={label}>
    {children}
  </svg>
);

/* ===================================================================
   1. HERO: approach to Udaipur City Palace across Lake Pichola
   =================================================================== */
export function HeroScene() {
  const u = useUid();
  const L = (y) => 440 - 340 * ((y - 700) / 300);
  const R = (y) => 560 + 340 * ((y - 700) / 300);
  const lamps = [0.1, 0.27, 0.5, 0.78, 1.08].map((t) => ({ t, y: 700 + 300 * t }));
  return (
    <Svg label="City Palace, Udaipur at sunset">
      <defs>
        <linearGradient id={u('sky')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4b2a6a" />
          <stop offset="0.32" stopColor="#a8487c" />
          <stop offset="0.58" stopColor="#ef8d7c" />
          <stop offset="0.78" stopColor="#ffcf98" />
          <stop offset="1" stopColor="#ffe6bc" />
        </linearGradient>
        <clipPath id={u('water')}>
          <rect x="-300" y="700" width="1600" height="300" />
        </clipPath>
      </defs>
      <rect x="-300" y="0" width="1600" height="720" fill={`url(#${u('sky')})`} />
      <Stars n={16} h={220} seed={3} />
      <circle cx="500" cy="560" r="340" fill="url(#g-sun)" opacity="0.9" />
      <circle cx="500" cy="560" r="175" fill="#fff0cc" opacity="0.7" />
      <Birds x={300} y={330} s={1.4} />
      <Birds x={600} y={280} s={1} className="anim-birds slow" />

      <path d="M-300 700 V650 Q-100 570 90 630 Q200 660 300 640 L700 640 Q800 600 920 630 Q1100 660 1300 620 V700Z" fill="#8e4f78" opacity="0.5" />
      <Lake y={690} top="#f5b48c" bottom="#5a3a6e" id={u('lake')} />
      <g clipPath={`url(#${u('water')})`} opacity="0.28">
        <g transform="translate(0 1396) scale(1 -1)">
          <CityPalace cx={500} by={700} fill="#f7e8d2" shade="#cfa486" />
        </g>
      </g>

      <CityPalace cx={500} by={700} fill="#f7e8d2" shade="#cfa486" win="#9a6a5a" />
      <Toran x1={460} x2={540} y={612} swags={2} sag={10} r={4} />
      <circle cx="500" cy="660" r="40" fill="url(#g-glow)" />

      {/* causeway & red carpet */}
      <path d={`M440 700 L560 700 L${R(1000)} 1000 L${L(1000)} 1000Z`} fill="#f1dcc0" />
      {[0.08, 0.2, 0.36, 0.56, 0.8].map((t) => {
        const y = 700 + 300 * t;
        return <line key={t} x1={L(y)} y1={y} x2={R(y)} y2={y} stroke="#d9b896" strokeWidth={1 + t * 2} />;
      })}
      <path d="M440 700 L100 1000" stroke="#c9a27e" strokeWidth="6" />
      <path d="M560 700 L900 1000" stroke="#c9a27e" strokeWidth="6" />
      <path d="M484 700 L516 700 L690 1000 L310 1000Z" fill="#b3123b" />
      <path d="M484 700 L310 1000 M516 700 L690 1000" stroke="#f3c24a" strokeWidth="6" />
      <path d="M492 700 L360 1000 M508 700 L640 1000" stroke="#f3c24a" strokeWidth="1.6" opacity="0.7" />

      {lamps.map(({ t, y }, i) => (
        <g key={i}>
          <Deepstambh x={L(y) + 18 * t} y={y} s={0.25 + 0.9 * t} delay={i * 0.2} />
          <Deepstambh x={R(y) - 18 * t} y={y} s={0.25 + 0.9 * t} delay={i * 0.2 + 0.1} />
        </g>
      ))}

      {/* marigold bushes at the water edge */}
      {[[60, 985], [150, 975], [850, 975], [940, 985]].map(([x, y], i) => (
        <g key={i}>
          <ellipse cx={x} cy={y} rx="70" ry="34" fill="#2f6b33" />
          {Array.from({ length: 9 }).map((_, k) => (
            <circle key={k} cx={x - 50 + ((k * 37) % 100)} cy={y - 18 + ((k * 13) % 26)} r="11" fill={k % 2 ? '#f59e1b' : '#ffc23a'} />
          ))}
        </g>
      ))}

      <Toran x1={-120} x2={1120} y={-4} swags={8} sag={50} r={11} />
    </Svg>
  );
}

/* ===================================================================
   2. NAMES: through a cusped arch to Jag Mandir on Lake Pichola
   =================================================================== */
export function NamesScene() {
  const u = useUid();
  return (
    <Svg label="Jag Mandir island palace on Lake Pichola">
      <defs>
        <linearGradient id={u('sky')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0f3a46" />
          <stop offset="0.55" stopColor="#24706f" />
          <stop offset="1" stopColor="#9fd0bd" />
        </linearGradient>
        <clipPath id={u('water')}>
          <rect x="-300" y="690" width="1600" height="130" />
        </clipPath>
      </defs>
      <rect x="-300" y="0" width="1600" height="700" fill={`url(#${u('sky')})`} />
      <Stars n={24} h={300} seed={8} />
      <circle cx="760" cy="200" r="34" fill="#fff6dc" opacity="0.9" />
      <path d="M-300 690 Q-60 620 180 660 Q330 640 420 668 L580 668 Q720 630 860 660 Q1080 630 1300 680 V700 H-300Z" fill="#1d5a5a" />
      <Lake y={688} h={140} top="#7fbcae" bottom="#1d4f52" id={u('lake')} shimmer="#e6fff6" />
      <JagMandir cx={500} by={694} s={0.95} />
      <g clipPath={`url(#${u('water')})`} opacity="0.3">
        <g transform="translate(0 1386) scale(1 -1)">
          <JagMandir cx={500} by={694} s={0.95} />
        </g>
      </g>
      {/* shikara */}
      <g className="anim-boat">
        <path d="M250 760 q40 12 80 0 l-6 8 q-34 8 -68 0z" fill="#3a1a2e" />
        <rect x="276" y="742" width="26" height="16" fill="#b3123b" />
        <path d="M272 742 h34 l-4 -6 h-26z" fill="#f3c24a" />
      </g>

      {/* marble terrace with balustrade */}
      <Floor y0={820} c1="#f6f1e6" c2="#2c7a78" depth={240} />
      <rect x="-300" y="800" width="1600" height="22" fill="#efe6d4" />
      <rect x="-300" y="796" width="1600" height="6" fill="#c9b48e" />
      {Array.from({ length: 42 }).map((_, i) => (
        <path key={i} d={archPath(-300 + i * 38 + 8, 776, 22, 24)} fill="#e9dfca" stroke="#c9b48e" strokeWidth="1.2" />
      ))}

      {/* lotus fountain */}
      <g>
        <ellipse cx="500" cy="918" rx="170" ry="40" fill="#1f5f63" />
        <ellipse cx="500" cy="910" rx="170" ry="40" fill="url(#g-gold)" />
        <ellipse cx="500" cy="908" rx="154" ry="32" fill="#57b8b2" />
        {[-120, -60, 60, 120].map((dx, i) => (
          <path key={dx} className="anim-jet" style={{ animationDelay: `${i * 0.3}s` }}
            d={`M500 870 Q${500 + dx * 0.5} ${800} ${500 + dx} 900`} stroke="#e9fbff" strokeWidth="3" fill="none" opacity="0.8" />
        ))}
        {Array.from({ length: 10 }).map((_, i) => {
          const a = -170 + i * 18;
          return (
            <ellipse key={i} cx="500" cy="874" rx="12" ry="34" fill={i % 2 ? '#f6a6c0' : '#ee7ea6'}
              transform={`rotate(${a + 90} 500 896)`} />
          );
        })}
        <ellipse cx="500" cy="884" rx="18" ry="10" fill="#ffd45a" />
      </g>
      {[330, 400, 600, 670].map((x, i) => (
        <Diya key={x} x={x} y={i % 3 ? 975 : 965} s={1.6} delay={i * 0.25} />
      ))}
    </Svg>
  );
}

/* ===================================================================
   3. FAMILY: Mor Chowk (peacock courtyard), City Palace Udaipur
   =================================================================== */
export function MorChowkScene() {
  const u = useUid();
  return (
    <Svg label="Mor Chowk peacock courtyard">
      <defs>
        <pattern id={u('mosaic')} width="28" height="28" patternUnits="userSpaceOnUse">
          <rect width="28" height="28" fill="#0f4f5e" />
          <path d="M14 2 L26 14 L14 26 L2 14Z" fill="#13667a" />
          <circle cx="14" cy="14" r="3" fill="#1d8a9a" />
          <circle cx="0" cy="0" r="2" fill="#d9a93f" />
          <circle cx="28" cy="28" r="2" fill="#d9a93f" />
        </pattern>
        <pattern id={u('niche')} width="22" height="22" patternUnits="userSpaceOnUse">
          <rect width="22" height="22" fill="#0b3f4c" />
          <circle cx="11" cy="11" r="6" fill="none" stroke="#1d8a9a" strokeWidth="1.4" />
          <circle cx="11" cy="11" r="1.6" fill="#e6b754" />
        </pattern>
      </defs>
      <rect x="-300" y="0" width="1600" height="800" fill={`url(#${u('mosaic')})`} />
      <rect x="-300" y="90" width="1600" height="44" fill="#7a1f35" />
      <rect x="-300" y="86" width="1600" height="6" fill="#e6b754" />
      <rect x="-300" y="132" width="1600" height="6" fill="#e6b754" />
      {Array.from({ length: 40 }).map((_, i) => (
        <path key={i} d={archPath(-300 + i * 40 + 10, 98, 20, 30)} fill="#f3d58c" opacity="0.85" />
      ))}

      {/* central & side niches */}
      {[[260, 180, 480, 620], [40, 300, 180, 500], [780, 300, 180, 500]].map(([x, y, w, h], i) => (
        <g key={i}>
          <path d={cuspedArchPath(x - 14, y - 14, w + 28, h + 14, 5)} fill="#e6b754" />
          <path d={cuspedArchPath(x - 6, y - 6, w + 12, h + 6, 5)} fill="#1f8a70" />
          <path d={cuspedArchPath(x, y, w, h, 5)} fill={`url(#${u('niche')})`} />
        </g>
      ))}
      <path d={cuspedArchPath(330, 260, 340, 540, 5)} fill="#0a3340" opacity="0.6" />

      <Floor y0={800} c1="#efe7d2" c2="#1f5f63" depth={220} />
      <rect x="-300" y="794" width="1600" height="10" fill="#e6b754" />

      {/* pedestals + peacocks */}
      {[[372, false], [628, true]].map(([x, flip]) => (
        <g key={x}>
          <ellipse cx={x} cy="900" rx="50" ry="13" fill="#5e0f1e" />
          <rect x={x - 46} y="850" width="92" height="50" fill="#a8193a" />
          <rect x={x - 46} y="858" width="92" height="7" fill="#e6b754" />
          <rect x={x - 46} y="884" width="92" height="7" fill="#e6b754" />
          <ellipse cx={x} cy="850" rx="48" ry="11" fill="#c8344f" />
          <Peacock x={x} y={848} s={0.92} flip={flip} />
        </g>
      ))}
      {[455, 500, 545].map((x, i) => (
        <Diya key={x} x={x} y={i === 1 ? 905 : 895} s={1.5} delay={i * 0.3} />
      ))}
    </Svg>
  );
}

/* ===================================================================
   EVENT SCENES
   =================================================================== */
function ArchDoor({ wall, frame = '#f6ead2', inner = '#fff6df', border = '#d9a93f', x = 250, y = 110, w = 500, h = 700 }) {
  return (
    <g>
      <rect x="-300" y="0" width="1600" height="1000" fill={wall} />
      <path d={cuspedArchPath(x - 40, y - 34, w + 80, h + 34, 6)} fill={border} />
      <path d={cuspedArchPath(x - 30, y - 24, w + 60, h + 24, 6)} fill={frame} />
      <path d={cuspedArchPath(x - 6, y - 4, w + 12, h + 4, 6)} fill={border} />
      <path d={cuspedArchPath(x, y, w, h, 6)} fill={inner} />
    </g>
  );
}

function WallPattern({ id, color, dot }) {
  return (
    <defs>
      <pattern id={id} width="60" height="60" patternUnits="userSpaceOnUse">
        <rect width="60" height="60" fill={color} />
        <path d="M30 8 C38 18 38 26 30 34 C22 26 22 18 30 8Z" fill={dot} opacity="0.5" />
        <circle cx="0" cy="0" r="3" fill={dot} opacity="0.5" />
        <circle cx="60" cy="60" r="3" fill={dot} opacity="0.5" />
      </pattern>
    </defs>
  );
}

export function HaldiScene() {
  const u = useUid();
  return (
    <Svg label="Haveli courtyard prepared for Ganesh Sthapna and Haldi">
      <WallPattern id={u('wall')} color="#f0b93a" dot="#d98a1a" />
      <ArchDoor wall={`url(#${u('wall')})`} inner="#fff4d6" frame="#fbe3a8" />
      {/* marigold strands */}
      {[268, 300, 700, 732].map((x, i) => (
        <MarigoldStrand key={x} x={x} y={330} len={i % 3 ? 300 : 380} r={9} delay={i * 0.3} />
      ))}

      <Floor y0={810} c1="#e07c3e" c2="#c45e26" depth={240} />
      {/* chowki with kalash, haldi & kumkum */}
      <rect x="380" y="760" width="240" height="20" fill="#b3123b" />
      <path d="M380 780 h240 l-10 40 h-220z" fill="#8e1b2e" />
      <rect x="380" y="756" width="240" height="6" fill="#f3c24a" />
      <Kalash x={500} y={760} s={1.6} />
      {[[420, '#ffc61a'], [580, '#d6162f']].map(([x, c]) => (
        <g key={x}>
          <ellipse cx={x} cy="756" rx="30" ry="8" fill="url(#g-brass)" />
          <ellipse cx={x} cy="750" rx="22" ry="9" fill={c} />
        </g>
      ))}
      <g stroke="#c81d4e" strokeWidth="6" fill="none" strokeLinecap="round" opacity="0.85" transform="translate(0 110)">
        <path d="M500 440 V500 M470 470 H530 M500 440 H530 M530 470 V500 M500 500 H470 M470 470 V440" />
        {[[485, 455], [515, 455], [485, 485], [515, 485]].map(([x, y]) => (
          <circle key={`${x}${y}`} cx={x} cy={y} r="3" fill="#c81d4e" stroke="none" />
        ))}
      </g>
      <Deepstambh x={320} y={840} s={1.2} />
      <Deepstambh x={680} y={840} s={1.2} delay={0.4} />
      <Rangoli cx={500} cy={920} r={190} />
      {[300, 380, 620, 700].map((x, i) => (
        <Diya key={x} x={x} y={i % 3 ? 960 : 950} s={1.6} delay={i * 0.2} />
      ))}
    </Svg>
  );
}

export function MameruScene() {
  const u = useUid();
  const chhab = (x, y, colors) => (
    <g>
      {colors.map((c, i) => (
        <rect key={i} x={x - 50 + i * 3} y={y - 22 - i * 14} width={100 - i * 6} height="14" rx="3" fill={c} stroke="#f3c24a" strokeWidth="1.5" />
      ))}
      <path d={`M${x - 70} ${y - 10} L${x + 70} ${y - 10} L${x + 56} ${y + 20} L${x - 56} ${y + 20}Z`} fill="url(#g-brass)" />
      <path d={`M${x - 70} ${y - 10} H${x + 70}`} stroke="#8a5a14" strokeWidth="2" />
    </g>
  );
  return (
    <Svg label="Painted lane in old Udaipur with Mameru gifts">
      <WallPattern id={u('wall')} color="#f2a6b6" dot="#d9607d" />
      <ArchDoor wall={`url(#${u('wall')})`} inner="#fde6ea" frame="#f6d6dc" border="#1f8a70" />
      {/* painted elephant murals on the lane wall */}
      {[[130, 560, 1], [870, 560, -1]].map(([x, y, d]) => (
        <g key={x} transform={`translate(${x} ${y}) scale(${0.5 * d} 0.5)`} opacity="0.9">
          <ellipse cx="-20" cy="-130" rx="120" ry="80" fill="none" stroke="#fff" strokeWidth="8" />
          <circle cx="100" cy="-160" r="58" fill="none" stroke="#fff" strokeWidth="8" />
          <path d="M140 -130 C165 -100 160 -50 146 -14" stroke="#fff" strokeWidth="8" fill="none" />
          <path d="M-90 -60 v60 M-50 -60 v60 M50 -60 v60 M86 -60 v60" stroke="#fff" strokeWidth="10" />
          <path d="M-100 -190 C-40 -215 20 -215 60 -196 L66 -110 C20 -96 -80 -96 -120 -110Z" fill="#f3c24a" opacity="0.8" />
        </g>
      ))}
      {[268, 300, 700, 732].map((x, i) => (
        <MarigoldStrand key={x} x={x} y={330} len={i % 3 ? 280 : 360} r={9} colors={['#fff8ec', '#f6f1e4', '#c81d4e', '#fff8ec']} delay={i * 0.3} />
      ))}

      <Floor y0={810} c1="#f4d9d9" c2="#d88a9a" depth={240} />
      {/* mameru patara (decorated gift chest) */}
      <g>
        <rect x="410" y="690" width="180" height="110" rx="6" fill="#b3123b" />
        <path d="M410 700 Q500 630 590 700 Z" fill="#c8344f" />
        <path d="M410 700 Q500 630 590 700" stroke="#f3c24a" strokeWidth="6" fill="none" />
        <rect x="410" y="700" width="180" height="10" fill="#f3c24a" />
        <rect x="410" y="784" width="180" height="10" fill="#f3c24a" />
        {[440, 500, 560].map((x) => (
          <g key={x}>
            <rect x={x - 4} y="700" width="8" height="94" fill="#f3c24a" />
            <circle cx={x} cy="747" r="12" fill="#1f8a70" stroke="#f3c24a" strokeWidth="3" />
          </g>
        ))}
        <rect x="488" y="712" width="24" height="18" rx="3" fill="url(#g-brass)" />
        <path d="M600 800 l20 0 l-4 10 h-12z M380 800 l20 0 l-4 10 h-12z" fill="#8a5a14" />
      </g>
      {chhab(372, 880, ['#c81d4e', '#1f8a70', '#f59e1b'])}
      {chhab(628, 880, ['#6b3fa0', '#e8345a', '#f3c24a'])}
      {chhab(500, 950, ['#e8345a', '#f3c24a', '#1f8a70', '#c81d4e'])}
      <Diya x={300} y={975} s={1.6} />
      <Diya x={700} y={975} s={1.6} delay={0.3} />
    </Svg>
  );
}

export function HavanScene() {
  const u = useUid();
  const planets = [
    ['#ffb02e', 0], ['#f3f0e6', 40], ['#d6162f', 80], ['#1f8a3a', 120], ['#ffd45a', 160],
    ['#f6f1ff', 200], ['#2a3f8c', 240], ['#6b3fa0', 280], ['#7a5a3a', 320],
  ];
  return (
    <Svg label="Grahshanti havan with navgraha">
      <WallPattern id={u('wall')} color="#f8e7c6" dot="#e0b46a" />
      <rect x="-300" y="0" width="1600" height="1000" fill={`url(#${u('wall')})`} />
      {/* pillars */}
      {[220, 780].map((x) => (
        <g key={x}>
          <rect x={x - 26} y="120" width="52" height="700" fill="#f3e2c2" />
          <rect x={x - 32} y="120" width="64" height="18" fill="#d9a93f" />
          <rect x={x - 32} y="800" width="64" height="20" fill="#d9a93f" />
          <rect x={x - 6} y="138" width="12" height="662" fill="#e8cf9e" />
          <path d={`M${x} 150 v40`} stroke="#8a5a14" strokeWidth="2" />
          <path d={`M${x - 14} 190 h28 l-4 -18 h-20z`} fill="url(#g-brass)" className="anim-bell" style={{ transformOrigin: `${x}px 150px` }} />
        </g>
      ))}
      <rect x="-300" y="0" width="1600" height="30" fill="#c8553d" />
      <Toran x1={-60} x2={1060} y={30} swags={7} sag={30} r={9} />
      {[200, 260, 740, 800].map((x, i) => (
        <MarigoldStrand key={x} x={x} y={160} len={300 + (i % 2) * 60} r={9} delay={i * 0.2} />
      ))}

      <Floor y0={790} c1="#f2dcb4" c2="#d9a96a" depth={240} />
      {/* navgraha */}
      {planets.map(([c, a], i) => {
        const r = (a * Math.PI) / 180;
        return (
          <g key={i} className="anim-orb" style={{ animationDelay: `${i * 0.3}s` }}>
            <circle cx={500 + Math.cos(r) * 190} cy={690 + Math.sin(r) * 70} r="17" fill={c} stroke="#fff" strokeOpacity="0.6" strokeWidth="2" />
          </g>
        );
      })}
      {/* havan kund */}
      <path d="M380 860 L620 860 L600 830 L400 830Z" fill="#d9793f" />
      <path d="M400 830 L600 830 L585 806 L415 806Z" fill="#f0b93a" />
      <path d="M415 806 L585 806 L572 786 L428 786Z" fill="#c81d4e" />
      {[400, 440, 480, 520, 560, 600].map((x) => (
        <circle key={x} cx={x} cy="845" r="5" fill="#fff4dc" />
      ))}
      <path d="M440 786 L560 786 L520 770 L480 770Z" fill="#6b3a24" />
      <g className="anim-fire">
        <path d="M500 560 C540 620 580 660 560 730 C550 770 450 770 440 730 C420 660 470 630 500 560Z" fill="#f05a1a" />
        <path d="M500 610 C530 650 550 690 536 736 C528 760 472 760 464 736 C450 690 480 660 500 610Z" fill="#ffb02e" />
        <path d="M500 660 C516 690 524 714 516 740 C510 754 490 754 484 740 C476 714 488 690 500 660Z" fill="#fff3b0" />
      </g>
      <circle cx="500" cy="720" r="160" fill="url(#g-glow)" opacity="0.7" />
      <Kalash x={330} y={860} s={1.6} />
      <Kalash x={670} y={860} s={1.6} />
      <Banana x={170} y={900} s={1.6} />
      <Banana x={830} y={900} s={1.6} flip />
      <Rangoli cx={500} cy={950} r={200} colors={['#d9793f', '#1f8a70', '#fff4dc', '#f59e1b', '#c81d4e']} />
    </Svg>
  );
}

export function BhojanScene() {
  const u = useUid();
  return (
    <Svg label="Dinner terrace on Lake Pichola at night">
      <defs>
        <linearGradient id={u('sky')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0c1030" />
          <stop offset="0.7" stopColor="#2b2358" />
          <stop offset="1" stopColor="#5a3266" />
        </linearGradient>
        <clipPath id={u('water')}>
          <rect x="-300" y="600" width="1600" height="200" />
        </clipPath>
      </defs>
      <rect x="-300" y="0" width="1600" height="620" fill={`url(#${u('sky')})`} />
      <Stars n={40} h={420} seed={11} />
      <circle cx="790" cy="150" r="40" fill="#fff4d6" />
      <circle cx="804" cy="140" r="36" fill="#1a1840" opacity="0.4" />
      <Lake y={600} h={220} top="#3a2a5a" bottom="#0f0d26" id={u('lake')} shimmer="#ffd27a" />
      <CityPalace cx={500} by={604} s={0.78} fill="#e9d3b4" shade="#9a7058" win="#4a3040" lit="#ffcf6a" />
      <g clipPath={`url(#${u('water')})`} opacity="0.35">
        <g transform="translate(0 1208) scale(1 -1)">
          <CityPalace cx={500} by={604} s={0.78} fill="#e9d3b4" shade="#9a7058" win="#4a3040" lit="#ffcf6a" />
        </g>
      </g>
      {/* fairy lights */}
      {[0, 1].map((k) => (
        <g key={k}>
          <path d={`M-300 ${40 + k * 40} Q500 ${160 + k * 40} 1300 ${40 + k * 40}`} stroke="#3a2a1a" strokeWidth="1.5" fill="none" />
          {Array.from({ length: 30 }).map((_, i) => {
            const t = i / 29;
            const x = -300 + 1600 * t;
            const y = 40 + k * 40 + 240 * t * (1 - t) * 1;
            return <circle key={i} cx={x} cy={y} r="4" fill={i % 2 ? '#ffd45a' : '#ffb02e'} className="anim-twinkle" style={{ animationDelay: `${(i % 5) * 0.3}s` }} />;
          })}
        </g>
      ))}
      {[[300, '#c81d4e'], [420, '#f59e1b'], [580, '#1f8a70'], [700, '#c81d4e']].map(([x, c], i) => (
        <Lantern key={x} x={x} y={100} len={60 + (i % 2) * 40} s={1.3} color={c} delay={i * 0.4} />
      ))}

      {/* terrace */}
      <Floor y0={800} c1="#5a3a2a" c2="#3e271c" depth={220} />
      <rect x="-300" y="790" width="1600" height="14" fill="#c9a27e" />
      {/* bajot + thali */}
      <path d="M360 880 H640 L620 900 H380Z" fill="#7a3a1a" />
      <rect x="370" y="900" width="14" height="40" fill="#5a2a10" />
      <rect x="616" y="900" width="14" height="40" fill="#5a2a10" />
      <ellipse cx="500" cy="872" rx="120" ry="30" fill="url(#g-brass)" />
      <ellipse cx="500" cy="868" rx="104" ry="24" fill="#f3d58c" />
      {[[450, 860, '#f59e1b'], [500, 852, '#d6162f'], [550, 860, '#7f9a3e'], [470, 880, '#fff4dc'], [530, 880, '#c9902c']].map(([x, y, c], i) => (
        <g key={i}>
          <ellipse cx={x} cy={y} rx="18" ry="6" fill="url(#g-brass)" />
          <ellipse cx={x} cy={y - 2} rx="14" ry="4" fill={c} />
        </g>
      ))}
      {[[250, '#c81d4e'], [750, '#1f8a70']].map(([x, c]) => (
        <g key={x}>
          <rect x={x - 70} y="900" width="140" height="40" rx="18" fill={c} />
          <rect x={x - 70} y="912" width="140" height="6" fill="#f3c24a" />
        </g>
      ))}
      {[330, 670].map((x, i) => <Diya key={x} x={x} y={960} s={1.6} delay={i * 0.3} />)}
    </Svg>
  );
}

export function LagnaScene() {
  const u = useUid();
  const pillar = (x, top, bottom, front) => (
    <g>
      <rect x={x - (front ? 14 : 10)} y={top} width={front ? 28 : 20} height={bottom - top} fill="url(#g-gold)" />
      {front && <MarigoldStrand x={x} y={top + 20} len={bottom - top - 60} r={8} sway={false} leaf={false} />}
    </g>
  );
  return (
    <Svg label="Wedding mandap on the shore of Lake Pichola facing Jag Mandir">
      <defs>
        <linearGradient id={u('sky')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffd9c2" />
          <stop offset="0.6" stopColor="#ffe9d4" />
          <stop offset="1" stopColor="#fff3e2" />
        </linearGradient>
      </defs>
      <rect x="-300" y="0" width="1600" height="680" fill={`url(#${u('sky')})`} />
      <circle cx="220" cy="260" r="60" fill="#fff6e0" />
      <Birds x={620} y={240} s={1.2} color="#9a6a7a" />
      <path d="M-300 660 Q-60 600 200 640 Q400 610 560 640 Q760 600 1000 640 Q1150 630 1300 650 V680 H-300Z" fill="#c9a3b0" opacity="0.6" />
      <Lake y={668} h={160} top="#c6dde0" bottom="#7aa6b0" id={u('lake')} shimmer="#fff" />
      <JagMandir cx={500} by={672} s={0.55} />

      <Floor y0={820} c1="#fff4e6" c2="#f2c9b8" depth={240} />
      {/* petal aisle */}
      <path d="M470 820 L530 820 L660 1000 L340 1000Z" fill="#f6b7c4" opacity="0.7" />
      {/* mandap */}
      {pillar(340, 630, 840, false)}
      {pillar(660, 630, 840, false)}
      <path d="M260 630 Q500 520 740 630Z" fill="#f59e1b" />
      <path d="M280 630 Q500 545 720 630Z" fill="#ffc23a" />
      <path d="M310 630 Q500 570 690 630Z" fill="#c81d4e" />
      <Dome cx={500} by={578} r={22} fill="#f3c24a" />
      <rect x="250" y="626" width="500" height="20" fill="url(#g-gold)" />
      <Toran x1={250} x2={750} y={646} swags={5} sag={18} r={7} />
      {/* agni kund */}
      <path d="M440 880 H560 L548 860 H452Z" fill="#c81d4e" />
      <path d="M452 860 H548 L540 846 H460Z" fill="#f3c24a" />
      <Flame x={500} y={846} s={2.6} />
      {/* seats */}
      {[400, 600].map((x) => (
        <g key={x}>
          <path d={`M${x - 46} 880 V820 Q${x} 790 ${x + 46} 820 V880Z`} fill="#b3123b" />
          <rect x={x - 52} y="870" width="104" height="22" rx="6" fill="#d6304f" />
          <path d={`M${x - 46} 820 Q${x} 790 ${x + 46} 820`} stroke="#f3c24a" strokeWidth="4" fill="none" />
        </g>
      ))}
      {/* matli (pot tower) */}
      {[0, 1, 2, 3].map((k) => (
        <ellipse key={k} cx="740" cy={930 - k * 28} rx={30 - k * 4} ry={16 - k * 2} fill={k % 2 ? '#f3c24a' : '#c0602c'} stroke="#8a3a14" strokeWidth="1.5" />
      ))}
      {pillar(260, 630, 960, true)}
      {pillar(740, 630, 960, true)}
      <Kalash x={260} y={990} s={1.4} />
      <Kalash x={740} y={990} s={1.4} />
    </Svg>
  );
}

/* ===================================================================
   PET: MAX in a jharokha, Pink City wall
   =================================================================== */
export function PetScene() {
  const u = useUid();
  return (
    <Svg label="MAX the cat wearing a safa">
      <WallPattern id={u('wall')} color="#f2b8a6" dot="#e48a72" />
      <ArchDoor wall={`url(#${u('wall')})`} inner="#fff2ea" frame="#fbe0d6" border="#c04f5e" x={240} y={120} w={520} h={720} />
      <Floor y0={840} c1="#f7d9cc" c2="#e9a996" depth={220} />
      <ellipse cx="500" cy="960" rx="190" ry="34" fill="#8e1b2e" />
      <path d="M310 960 Q500 880 690 960 Q500 1000 310 960Z" fill="#c8344f" />
      <path d="M320 958 Q500 890 680 958" stroke="#f3c24a" strokeWidth="5" fill="none" />
      {[310, 690].map((x) => (
        <g key={x}>
          <circle cx={x} cy="962" r="9" fill="#f3c24a" />
          <path d={`M${x} 970 v22`} stroke="#f3c24a" strokeWidth="4" />
        </g>
      ))}
      <g className="anim-breathe" style={{ transformOrigin: '500px 950px' }}>
        <SafaCat x={500} y={950} s={1.5} />
      </g>
      <Diya x={300} y={1000} s={1.6} />
      <Diya x={700} y={1000} s={1.6} delay={0.3} />
    </Svg>
  );
}

/* ===================================================================
   CLOSING: Gangaur Ghat at night with diyas
   =================================================================== */
export function GhatScene() {
  const u = useUid();
  const shikhara = (cx, by, w, h) => (
    <g>
      <rect x={cx - w / 2} y={by - h * 0.32} width={w} height={h * 0.32} fill="#dcb892" />
      <path d={`M${cx - w / 2 + 2} ${by - h * 0.32} C${cx - w / 2} ${by - h * 0.75} ${cx - w * 0.15} ${by - h * 0.9} ${cx} ${by - h} C${cx + w * 0.15} ${by - h * 0.9} ${cx + w / 2} ${by - h * 0.75} ${cx + w / 2 - 2} ${by - h * 0.32}Z`} fill="#ecd1ad" />
      <path d={`M${cx} ${by - h} v-16`} stroke="#d9a93f" strokeWidth="3" />
      <path d={`M${cx} ${by - h - 16} l16 5 l-16 5z`} fill="#e8572b" />
      <path d={mehrabPath(cx - 12, by - 40, 24, 40)} fill="#ffcf73" />
    </g>
  );
  return (
    <Svg label="Gangaur Ghat with floating diyas">
      <defs>
        <linearGradient id={u('sky')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0d0b26" />
          <stop offset="0.7" stopColor="#2e1c4a" />
          <stop offset="1" stopColor="#6a3058" />
        </linearGradient>
      </defs>
      <rect x="-300" y="0" width="1600" height="800" fill={`url(#${u('sky')})`} />
      <Stars n={40} h={560} seed={29} />
      <circle cx="800" cy="130" r="34" fill="#fff4d6" />
      <g transform="translate(0 200)">
      {/* far bank: palace silhouette */}
      <g opacity="0.55">
        <CityPalace cx={140} by={560} s={0.5} fill="#5a3a5a" shade="#3a2440" win="#2a1a30" lit="#ffcf6a" gate={false} />
      </g>
      <rect x="-300" y="540" width="1600" height="40" fill="#c39b7a" />
      {shikhara(330, 540, 80, 170)}
      {shikhara(500, 540, 110, 230)}
      {shikhara(670, 540, 80, 160)}
      <Chhatri cx={410} by={540} w={46} fill="#dcb892" shade="#9c6f55" />
      <Chhatri cx={590} by={540} w={46} fill="#dcb892" shade="#9c6f55" />
      {Array.from({ length: 8 }).map((_, i) => (
        <rect key={i} x="-300" y={580 + i * 22} width="1600" height="22" fill={i % 2 ? '#b38866' : '#c69d7a'} />
      ))}
      {Array.from({ length: 22 }).map((_, i) => (
        <Diya key={i} x={-40 + (i % 11) * 108 + (i > 10 ? 54 : 0)} y={i > 10 ? 690 : 646} s={1.3} delay={(i % 6) * 0.2} />
      ))}
      </g>
      <Lake y={956} h={80} top="#3a2048" bottom="#0c0a1e" id={u('lake')} shimmer="#ffcf73" />
      {Array.from({ length: 9 }).map((_, i) => {
        const x = 300 + ((i * 97) % 420);
        const y = 974 + ((i * 13) % 20);
        return (
          <g key={i} className="anim-bob" style={{ animationDelay: `${i * 0.35}s` }}>
            <path d={`M${x - 14} ${y} q14 10 28 0 l-4 6 q-10 5 -20 0z`} fill="#3d7a3a" />
            <Flame x={x} y={y - 2} s={1.2} delay={i * 0.15} />
          </g>
        );
      })}
    </Svg>
  );
}

export const EVENT_SCENES = {
  haldi: HaldiScene,
  mameru: HawaMahalStreetScene,
  havan: HavanScene,
  bhojan: BhojanScene,
  jaan: AmberFortScene,
  lagna: LagnaScene,
};
