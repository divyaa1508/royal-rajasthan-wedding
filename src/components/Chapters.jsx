import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useLang } from '../i18n';
import { Curtains, Icon } from './ui';
import ShagunModal from './ShagunModal';
import { namesBurst, petalShower, fireworks, loveBurst } from '../utils/celebrate';
import {
  HeroPhoto, NamesPhoto, FamilyPhoto, EVENT_PHOTOS, TahukoPhoto, PetPhoto, CountdownPhoto, ClosingPhoto,
} from '../art/photoScenes';

/* ---------- small helpers ---------- */
const Ornament = ({ light }) => (
  <svg className={`ornament rv ${light ? 'light' : ''}`} viewBox="0 0 240 24" aria-hidden="true">
    <path d="M0 12 H92 M148 12 H240" stroke="currentColor" strokeWidth="1" />
    <circle cx="88" cy="12" r="2" fill="currentColor" />
    <circle cx="152" cy="12" r="2" fill="currentColor" />
    <path d="M120 2 C126 8 126 16 120 22 C114 16 114 8 120 2Z M120 22 C110 20 104 14 102 8 C110 9 116 14 120 22Z M120 22 C130 20 136 14 138 8 C130 9 124 14 120 22Z" fill="currentColor" />
  </svg>
);

/** Gold gradient text with a shadow that works on light & dark backgrounds */
const Gold = ({ as: Tag = 'h2', className = '', children }) => (
  <Tag className={`gold ${className}`}>
    <span className="gold-text">{children}</span>
  </Tag>
);

/** Letter-by-letter typing (Hindi/Gujarati matras safe) */
function Typewriter({ text, run, delay = 0, speed = 120 }) {
  const parts = useMemo(() => {
    if (typeof Intl !== 'undefined' && Intl.Segmenter) {
      return [...new Intl.Segmenter(undefined, { granularity: 'grapheme' }).segment(text)].map((s) => s.segment);
    }
    return [...text];
  }, [text]);
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!run) {
      setN(0);
      return undefined;
    }
    let i = 0;
    let timer = setTimeout(function tick() {
      i += 1;
      setN(i);
      if (i < parts.length) timer = setTimeout(tick, speed);
    }, delay);
    return () => clearTimeout(timer);
  }, [run, parts, delay, speed]);

  const typing = run && n < parts.length;
  return (
    <>
      {parts.slice(0, n).join('')}
      {typing && <span className="caret">|</span>}
      <span className="tw-rest">{parts.slice(n).join('')}</span>
    </>
  );
}

/* ================= COPIES (text for each scene) ================= */

function HeroCopy({ data, next }) {
  const { t } = useLang();
  return (
    <>
      <div className="block scrim">
        {data.invocation.map((line, i) => (
          <p key={i} className="invocation rv">
            {t(line)}
          </p>
        ))}
        <Gold as="h1" className="hero-title rv">
          {t(data.hero.tagline)}
        </Gold>
        <p className="hero-sub rv">{t(data.hero.subtitle)}</p>
        {data.hero.journey && t(data.hero.journey) && <p className="hero-journey rv">✦ {t(data.hero.journey)} ✦</p>}
      </div>
      <button type="button" className="pill-btn scroll-btn rv" onClick={next}>
        {t(data.labels.scroll)} <span className="bounce">{Icon.down}</span>
      </button>
    </>
  );
}

/** Chapter saamne aane par ek baar celebration chalao */
function useCelebrate(on, fn, delay = 0) {
  useEffect(() => {
    if (!on) return undefined;
    const id = setTimeout(fn, delay);
    return () => clearTimeout(id);
  }, [on]); // eslint-disable-line react-hooks/exhaustive-deps
}

function NamesCopy({ data, on }) {
  const { t, longDate } = useLang();
  const groom = t(data.groom.name);
  const bride = t(data.bride.name);
  const gDelay = 350;
  const wDelay = gDelay + groom.length * 120 + 200;
  const bDelay = wDelay + 400;
  // naam type ho jaane ke baad phool + sunehri confetti
  useCelebrate(
    on,
    () => {
      namesBurst();
      petalShower(2200);
    },
    bDelay + bride.length * 120 + 250,
  );
  return (
    <div className="block scrim names-block">
      <Gold className="couple-name">
        <Typewriter text={groom} run={on} delay={gDelay} />
      </Gold>
      <p className={`weds fade-late ${on ? 'show' : ''}`} style={{ transitionDelay: `${wDelay}ms` }}>
        {t(data.labels.weds)}
      </p>
      <Gold className="couple-name">
        <Typewriter text={bride} run={on} delay={bDelay} />
      </Gold>
      <p className="names-date fade-late-2">{longDate(data.wedding.date)}</p>
    </div>
  );
}

function FamilyCopy({ data }) {
  const { t } = useLang();
  return (
    <>
      <div className="family-cards">
        {[
          ['groom', data.groom],
          ['bride', data.bride],
        ].map(([k, p]) => (
          <div key={k} className={`frame-card rv ${k}`}>
            <span className="frame-label">{t(data.labels[k])}</span>
            <h3>{t(p.name)}</h3>
            <p>{t(p.parents)}</p>
          </div>
        ))}
      </div>
      <div className="blessing-banner rv">{t(data.blessings)}</div>
    </>
  );
}

function EventCopy({ ev, labels, onSave, on, extras }) {
  const { t, longDate, timeParts } = useLang();
  const tp = timeParts(ev.time);
  // Jaan par aatishbaazi, Lagna par phoolon ki varsha
  useCelebrate(
    on,
    () => {
      if (ev.scene === 'jaan') fireworks(5);
      else if (ev.highlight) petalShower(3200);
    },
    700,
  );
  const live = ev.highlight && extras?.liveStreamUrl;
  return (
    <div className="block scrim event-block">
      {ev.highlight && <span className="tag rv">✦ {t(labels.theWedding)} ✦</span>}
      {tp && (
        <p className="event-time rv">
          {tp.before && <small>{tp.period}</small>}
          <span>{tp.main}</span>
          {!tp.before && <small>{tp.period}</small>}
        </p>
      )}
      <h2 className="event-title rv">{t(ev.title)}</h2>
      <p className="event-date rv">{longDate(ev.date)}</p>
      {ev.note && <p className="event-note rv">{t(ev.note)}</p>}
      <p className="event-venue rv">{t(ev.venue)}</p>
      <div className="event-actions rv">
        {ev.mapUrl && (
          <a className="pill-btn" href={ev.mapUrl} target="_blank" rel="noopener noreferrer">
            {Icon.pin} {t(ev.mapLabel) || t(labels.directions)}
          </a>
        )}
        <button type="button" className="pill-btn ghost" onClick={() => onSave(ev)}>
          {Icon.calendar} {t(labels.saveDate)}
        </button>
        {live && (
          <a className="pill-btn live-btn" href={extras.liveStreamUrl} target="_blank" rel="noopener noreferrer">
            <span className="live-dot" /> {t(labels.watchLive)}
          </a>
        )}
      </div>
    </div>
  );
}

function TahukoCopy({ data }) {
  const { t, lang } = useLang();
  // bhasha hamesha Gujarati: sirf lipi badalti hai
  const scriptLang = lang === 'en' ? 'en' : lang;
  return (
    <div className="letter rv">
      <h2 className="letter-title" lang={scriptLang}>
        {t(data.message.heading)}
      </h2>
      <Ornament />
      <p className="letter-body" lang={scriptLang}>
        {t(data.message.body)}
      </p>
      <p className="letter-sign" lang={scriptLang}>
        {t(data.message.signedBy)}
      </p>
      <div className="nimantrak">
        <span>{t(data.nimantrak.label)}</span>
        <p>{t(data.nimantrak.names)}</p>
      </div>
    </div>
  );
}

function PetCopy({ data }) {
  const { t } = useLang();
  const p = data.pet;
  return (
    <div className="block scrim pet-block">
      <span className="tag rv">🐾 {t(p.heading)}</span>
      <h2 className="pet-title rv">{t(p.title)}</h2>
      <p className="pet-sub rv">{t(p.subtitle)}</p>
      <p className="pet-body rv">{t(p.body)}</p>
      <p className="pet-sign rv">{t(p.signedBy)}</p>
    </div>
  );
}

function calc(target) {
  const diff = Math.max(0, target - Date.now());
  return {
    done: diff === 0,
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff / 3600000) % 24),
    mins: Math.floor((diff / 60000) % 60),
    secs: Math.floor((diff / 1000) % 60),
  };
}

function CountdownCopy({ data, on }) {
  const { t, num, at, longDate, timeText } = useLang();
  useCelebrate(on, () => fireworks(3), 900);
  const target = at(data.wedding.date, data.wedding.time).getTime();
  const [c, setC] = useState(() => calc(target));
  useEffect(() => {
    const id = setInterval(() => setC(calc(target)), 1000);
    return () => clearInterval(id);
  }, [target]);

  return (
    <div className="block scrim cd-block">
      <Gold className="cd-title rv">{t(data.countdown.heading)}</Gold>
      <Ornament light />
      {c.done ? (
        <p className="cd-done rv">{t(data.countdown.finished)}</p>
      ) : (
        <div className="cd-grid rv">
          {['days', 'hours', 'mins', 'secs'].map((k) => {
            const v = num(String(c[k]).padStart(2, '0'));
            return (
              <div key={k} className="cd-unit">
                <div className="cd-box">
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.span
                      key={v}
                      initial={{ y: '-70%', opacity: 0 }}
                      animate={{ y: '0%', opacity: 1 }}
                      exit={{ y: '70%', opacity: 0 }}
                      transition={{ duration: 0.45 }}
                    >
                      {v}
                    </motion.span>
                  </AnimatePresence>
                </div>
                <span className="cd-label">{t(data.labels[k])}</span>
              </div>
            );
          })}
        </div>
      )}
      <p className="cd-when rv">
        {longDate(data.wedding.date)} · {timeText(data.wedding.time)}
      </p>
    </div>
  );
}

function ClosingCopy({ data, onRsvp, onCalendar, onShare, on }) {
  const { t } = useLang();
  const [shagunOpen, setShagunOpen] = useState(false);
  const ex = data.extras || {};
  useCelebrate(on, () => petalShower(2600), 900);
  return (
    <div className="block scrim closing-block">
      <p className="closing-msg rv">{t(data.closing.message)}</p>
      <Ornament light />
      <p className="closing-sign rv">{t(data.closing.signOff)}</p>
      <Gold className="closing-families rv">{t(data.closing.families)}</Gold>
      <div className="closing-actions rv">
        <button
          type="button"
          className="pill-btn whatsapp"
          onClick={() => {
            loveBurst();
            onRsvp();
          }}
        >
          {Icon.whatsapp} {t(data.labels.rsvp)}
        </button>
        <button type="button" className="pill-btn gold-btn" onClick={onCalendar}>
          {Icon.calendar} {t(data.labels.calendar)}
        </button>
        <button type="button" className="pill-btn ghost-light" onClick={onShare}>
          {Icon.share} {t(data.labels.share)}
        </button>
      </div>
      {(ex.liveStreamUrl || ex.photoAlbumUrl || ex.shagun?.upiId) && (
        <div className="extra-links rv">
          {ex.liveStreamUrl && (
            <a className="chip-btn" href={ex.liveStreamUrl} target="_blank" rel="noopener noreferrer">
              <span className="live-dot" /> {t(data.labels.watchLive)}
            </a>
          )}
          {ex.photoAlbumUrl && (
            <a className="chip-btn" href={ex.photoAlbumUrl} target="_blank" rel="noopener noreferrer">
              📷 {t(data.labels.photoAlbum)}
            </a>
          )}
          {ex.shagun?.upiId && (
            <button type="button" className="chip-btn" onClick={() => setShagunOpen(true)}>
              🪔 {t(data.labels.shagun)}
            </button>
          )}
        </div>
      )}
      {shagunOpen && <ShagunModal data={data} onClose={() => setShagunOpen(false)} />}
    </div>
  );
}

/* ================= CHAPTER LIST =================
   Asli photos (Udaipur + Jaipur) par animated scenes.
   origin = camera kis jagah zoom karke agle scene me jata hai. */
const EVENT_META = {
  haldi: { bg: '#e9d6b8', tone: 'light', origin: '68% 40%' },
  mameru: { bg: '#e8d8d0', tone: 'light', origin: '50% 70%' },
  havan: { bg: '#5a2a3a', tone: 'dark', origin: '50% 58%' },
  bhojan: { bg: '#0d1030', tone: 'dark', origin: '50% 64%' },
  jaan: { bg: '#3a1c2a', tone: 'dark', origin: '50% 58%' },
  lagna: { bg: '#c98a6a', tone: 'dark', origin: '62% 55%' },
};

export function buildChapters(data, { onSave, onRsvp, onCalendar, onShare }) {
  return [
    { key: 'hero', Art: HeroPhoto, bg: '#c98a5a', tone: 'dark', origin: '50% 64%', Copy: (p) => <HeroCopy data={data} {...p} /> },
    { key: 'names', Art: NamesPhoto, bg: '#b98a7a', tone: 'dark', origin: '58% 52%', Copy: (p) => <NamesCopy data={data} {...p} /> },
    { key: 'family', Art: FamilyPhoto, bg: '#c9b48e', tone: 'dark', origin: '50% 55%', overlay: <Curtains />, Copy: (p) => <FamilyCopy data={data} {...p} /> },
    ...data.events.map((ev, i) => {
      const m = EVENT_META[ev.scene] || EVENT_META.haldi;
      return {
        key: `ev${i}`,
        Art: EVENT_PHOTOS[ev.scene] || EVENT_PHOTOS.haldi,
        bg: m.bg,
        tone: m.tone,
        origin: m.origin,
        Copy: (p) => <EventCopy ev={ev} labels={data.labels} extras={data.extras} onSave={onSave} {...p} />,
      };
    }),
    { key: 'tahuko', Art: TahukoPhoto, bg: '#e6ddd0', tone: 'light', origin: '34% 42%', Copy: (p) => <TahukoCopy data={data} {...p} /> },
    { key: 'pet', Art: PetPhoto, bg: '#e8d8d0', tone: 'light', origin: '50% 66%', Copy: (p) => <PetCopy data={data} {...p} /> },
    { key: 'countdown', Art: CountdownPhoto, bg: '#0d1030', tone: 'dark', origin: '50% 64%', Copy: (p) => <CountdownCopy data={data} {...p} /> },
    {
      key: 'closing',
      Art: ClosingPhoto,
      bg: '#2a1530',
      tone: 'dark',
      Copy: (p) => <ClosingCopy data={data} onRsvp={onRsvp} onCalendar={onCalendar} onShare={onShare} {...p} />,
    },
  ];
}