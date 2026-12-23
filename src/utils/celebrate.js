/* =====================================================================
   Celebration effects: "canvas-confetti" plugin se
   - phool / genda ki pankhudiyon ki varsha
   - sunehri confetti
   - aatishbaazi
   Sab "reduce motion" setting walo ke liye apne aap band.
   ===================================================================== */
import confetti from 'canvas-confetti';

// canvas: text ke upar, top bar ke neeche (zIndex 30)
const fire = (opts) => confetti({ zIndex: 30, disableForReducedMotion: true, ...opts });

const GOLD = ['#f8dc8c', '#d9a93f', '#fff1c2', '#e8b04b'];
const MARIGOLD = ['#f59e1b', '#f7b733', '#e8572b', '#ffcf5a'];
const ROSE = ['#c81d4e', '#e8345a', '#f28aa0', '#ffd1dc'];

let petal;
let heart;
const shapes = () => {
  if (!petal && confetti.shapeFromPath) {
    petal = confetti.shapeFromPath({ path: 'M5 0 C9 3 9 9 5 12 C1 9 1 3 5 0Z' });
    heart = confetti.shapeFromPath({ path: 'M6 11 C-4 4 2 -2 6 2 C10 -2 16 4 6 11Z' });
  }
  return petal ? [petal, 'circle'] : ['circle'];
};

/** Naam aane par: dono taraf se sunehri + phool ki dhaar */
export function namesBurst() {
  const s = shapes();
  const base = { particleCount: 55, spread: 70, startVelocity: 48, ticks: 260, gravity: 0.9, scalar: 1.1, shapes: s };
  fire({ ...base, angle: 60, origin: { x: 0, y: 0.75 }, colors: [...GOLD, ...ROSE] });
  fire({ ...base, angle: 120, origin: { x: 1, y: 0.75 }, colors: [...GOLD, ...MARIGOLD] });
  setTimeout(() => {
    fire({ particleCount: 40, spread: 120, startVelocity: 30, origin: { x: 0.5, y: 0.35 }, colors: GOLD, shapes: ['star'], scalar: 0.9, ticks: 220 });
  }, 350);
}

/** Upar se dheere girti pankhudiyan (kuch second tak) */
export function petalShower(ms = 2600) {
  const s = shapes();
  const end = Date.now() + ms;
  let n = 0;
  (function frame() {
    n += 1;
    if (n % 3 === 0)
      fire({
      particleCount: 1,
      startVelocity: 0,
      ticks: 380,
      gravity: 0.45,
      drift: (Math.random() - 0.5) * 0.8,
      origin: { x: Math.random(), y: -0.05 },
      colors: [...MARIGOLD, ...ROSE],
      shapes: s,
      scalar: 1.2,
    });
    if (Date.now() < end) requestAnimationFrame(frame);
  })();
}

/** Aatishbaazi: kuch dhamake alag jagah */
export function fireworks(count = 4) {
  const colorsSet = [GOLD, ROSE, ['#7ad7ff', '#c6a2ff', '#ffffff'], MARIGOLD];
  for (let i = 0; i < count; i++) {
    setTimeout(() => {
      fire({
        particleCount: 70,
        spread: 360,
        startVelocity: 26,
        ticks: 120,
        gravity: 0.6,
        decay: 0.92,
        scalar: 0.85,
        // beech me, text ke neeche khuli jagah par
        origin: { x: 0.25 + Math.random() * 0.5, y: 0.45 + Math.random() * 0.18 },
        colors: colorsSet[i % colorsSet.length],
        shapes: ['star', 'circle'],
      });
    }, i * 650);
  }
}

/** Dil (hearts) + sunehri: RSVP / closing ke liye */
export function loveBurst() {
  shapes();
  fire({
    particleCount: 60,
    spread: 100,
    startVelocity: 38,
    origin: { x: 0.5, y: 0.7 },
    colors: [...ROSE, ...GOLD],
    shapes: heart ? [heart, 'circle'] : ['circle'],
    scalar: 1.4,
    ticks: 240,
  });
}
