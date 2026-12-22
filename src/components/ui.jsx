import { cuspedArchPath, MarigoldStrand } from '../art/kit';

/* ---------- decorative overlays ---------- */
export function ArchFrame({ fill = '#f4ead6', band = '#1f6b6b', gold = '#d9a93f' }) {
  return (
    <svg className="arch-frame" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      <path fillRule="evenodd" fill={fill} d={`M-1 -1H101V101H-1Z ${cuspedArchPath(6, 5, 88, 97, 6, 0.36)}`} />
      <path d={cuspedArchPath(4.2, 3.4, 91.6, 98.6, 6, 0.36)} fill="none" stroke={band} strokeWidth="5" vectorEffect="non-scaling-stroke" />
      <path d={cuspedArchPath(6, 5, 88, 97, 6, 0.36)} fill="none" stroke={gold} strokeWidth="3" vectorEffect="non-scaling-stroke" />
      <path d={cuspedArchPath(2.4, 1.6, 95.2, 100, 6, 0.36)} fill="none" stroke={gold} strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

export function SideGarlands({ colors }) {
  const strands = (
    <svg viewBox="0 0 60 520" className="garland-svg" aria-hidden="true">
      <MarigoldStrand x={16} y={0} len={480} r={9} colors={colors} delay={0} />
      <MarigoldStrand x={40} y={0} len={380} r={8} colors={[...colors].reverse()} delay={0.4} />
    </svg>
  );
  return (
    <>
      <div className="garland left">{strands}</div>
      <div className="garland right">{strands}</div>
    </>
  );
}

export function Curtains() {
  const drape = (
    <svg viewBox="0 0 100 300" preserveAspectRatio="none" className="curtain-svg" aria-hidden="true">
      <defs>
        <linearGradient id="curtain-fold" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#6e0f22" />
          <stop offset="0.2" stopColor="#c8344f" />
          <stop offset="0.4" stopColor="#8e1b2e" />
          <stop offset="0.6" stopColor="#c8344f" />
          <stop offset="0.8" stopColor="#8e1b2e" />
          <stop offset="1" stopColor="#5e0f1e" />
        </linearGradient>
      </defs>
      <path d="M0 0 H100 C80 60 40 120 30 170 C40 190 30 230 0 260Z" fill="url(#curtain-fold)" />
      <path d="M0 0 H100" stroke="#e6b754" strokeWidth="6" />
      <path d="M22 160 C36 166 44 176 36 186" stroke="#e6b754" strokeWidth="5" fill="none" vectorEffect="non-scaling-stroke" />
    </svg>
  );
  return (
    <>
      <div className="curtain left">{drape}</div>
      <div className="curtain right">{drape}</div>
    </>
  );
}

/* ---------- icons ---------- */
export const Icon = {
  pin: (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
      <path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  ),
  calendar: (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M3 10h18M8 3v4M16 3v4" />
    </svg>
  ),
  share: (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" aria-hidden="true">
      <circle cx="18" cy="5" r="2.5" />
      <circle cx="6" cy="12" r="2.5" />
      <circle cx="18" cy="19" r="2.5" />
      <path d="M8.2 10.8l7.6-4.4M8.2 13.2l7.6 4.4" />
    </svg>
  ),
  whatsapp: (
    <svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor" aria-hidden="true">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z" />
    </svg>
  ),
  pause: (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
      <rect x="6" y="5" width="4" height="14" rx="1" />
      <rect x="14" y="5" width="4" height="14" rx="1" />
    </svg>
  ),
  play: (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
      <path d="M8 5.5v13a1 1 0 0 0 1.5.9l10-6.5a1 1 0 0 0 0-1.7l-10-6.5A1 1 0 0 0 8 5.5z" />
    </svg>
  ),
  down: (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
      <path d="M6 9l6 6 6-6" />
    </svg>
  ),
};
