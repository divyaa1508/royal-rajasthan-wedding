import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useLang } from '../i18n';
import { ArchFrame, SideGarlands, Curtains, Icon } from './ui';
import {
  HeroScene, NamesScene, MorChowkScene, PetScene, GhatScene, PatrikaGateScene, JalMahalScene, EVENT_SCENES,
} from '../art/scenes';

/* ---------- har scene kis jagah ka hai (Udaipur / Jaipur) ---------- */
const CITY = {
  udaipur: { en: 'Udaipur', hi: 'उदयपुर', gu: 'ઉદયપુર' },
  jaipur: { en: 'Jaipur', hi: 'जयपुर', gu: 'જયપુર' },
};
const PLACES = {
  hero: ['udaipur', { en: 'City Palace & Lake Pichola', hi: 'सिटी पैलेस व पिछोला झील', gu: 'સિટી પેલેસ અને પિછોલા તળાવ' }],
  names: ['udaipur', { en: 'Jag Mandir', hi: 'जग मंदिर', gu: 'જગ મંદિર' }],
  family: ['udaipur', { en: 'Mor Chowk, City Palace', hi: 'मोर चौक, सिटी पैलेस', gu: 'મોર ચોક, સિટી પેલેસ' }],
  haldi: ['udaipur', { en: 'Bagore ki Haveli', hi: 'बागोर की हवेली', gu: 'બાગોર કી હવેલી' }],
  mameru: ['jaipur', { en: 'Hawa Mahal', hi: 'हवा महल', gu: 'હવા મહેલ' }],
  havan: ['jaipur', { en: 'Chandra Mahal', hi: 'चंद्र महल', gu: 'ચંદ્ર મહેલ' }],
  bhojan: ['udaipur', { en: 'Lake Pichola', hi: 'पिछोला झील', gu: 'પિછોલા તળાવ' }],
  jaan: ['jaipur', { en: 'Ganesh Pol, Amber Fort', hi: 'गणेश पोल, आमेर किला', gu: 'ગણેશ પોળ, આમેર કિલ્લો' }],
  lagna: ['udaipur', { en: 'Jag Mandir', hi: 'जग मंदिर', gu: 'જગ મંદિર' }],
  tahuko: ['jaipur', { en: 'Patrika Gate', hi: 'पत्रिका गेट', gu: 'પત્રિકા ગેટ' }],
  pet: ['jaipur', { en: 'Pink City', hi: 'गुलाबी नगरी', gu: 'ગુલાબી નગરી' }],
  countdown: ['jaipur', { en: 'Jal Mahal', hi: 'जल महल', gu: 'જળ મહેલ' }],
  closing: ['udaipur', { en: 'Gangaur Ghat', hi: 'गणगौर घाट', gu: 'ગણગૌર ઘાટ' }],
};

function PlaceChip({ id }) {
  const { t } = useLang();
  const p = PLACES[id];
  if (!p) return null;
  const [city, name] = p;
  return (
    <div className="place-chip" aria-hidden="true">
      <span>📍</span>
      <b>{t(name)}</b>
      <span>·</span>
      <span className={`city-${city}`}>{t(CITY[city])}</span>
    </div>
  );
}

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

function NamesCopy({ data, on }) {
  const { t, longDate } = useLang();
  const groom = t(data.groom.name);
  const bride = t(data.bride.name);
  const gDelay = 350;
  const wDelay = gDelay + groom.length * 120 + 200;
  const bDelay = wDelay + 400;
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

function EventCopy({ ev, labels, onSave }) {
  const { t, longDate, timeParts } = useLang();
  const tp = timeParts(ev.time);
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

function CountdownCopy({ data }) {
  const { t, num, at, longDate, timeText } = useLang();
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

function ClosingCopy({ data, onRsvp, onCalendar, onShare }) {
  const { t } = useLang();
  return (
    <div className="block scrim closing-block">
      <p className="closing-msg rv">{t(data.closing.message)}</p>
      <Ornament light />
      <p className="closing-sign rv">{t(data.closing.signOff)}</p>
      <Gold className="closing-families rv">{t(data.closing.families)}</Gold>
      <div className="closing-actions rv">
        <button type="button" className="pill-btn whatsapp" onClick={onRsvp}>
          {Icon.whatsapp} {t(data.labels.rsvp)}
        </button>
        <button type="button" className="pill-btn gold-btn" onClick={onCalendar}>
          {Icon.calendar} {t(data.labels.calendar)}
        </button>
        <button type="button" className="pill-btn ghost-light" onClick={onShare}>
          {Icon.share} {t(data.labels.share)}
        </button>
      </div>
    </div>
  );
}

/* ================= CHAPTER LIST ================= */
const EVENT_META = {
  haldi: { bg: '#f0b93a', tone: 'light', origin: '50% 70%' },
  mameru: { bg: '#f4c7b8', tone: 'light', origin: '50% 70%' },
  havan: { bg: '#f8e7c6', tone: 'light', origin: '50% 66%' },
  bhojan: { bg: '#1a1840', tone: 'dark', origin: '50% 52%' },
  jaan: { bg: '#3a1c4a', tone: 'dark', origin: '50% 68%' },
  lagna: { bg: '#ffe6d2', tone: 'light', origin: '50% 80%' },
};

export function buildChapters(data, { onSave, onRsvp, onCalendar, onShare }) {
  const list = [
    { key: 'hero', Art: HeroScene, bg: '#7a3a6a', tone: 'dark', origin: '50% 66%', Copy: (p) => <HeroCopy data={data} {...p} /> },
    {
      key: 'names',
      Art: NamesScene,
      bg: '#1d5a5a',
      tone: 'dark',
      origin: '50% 64%',
      overlay: (
        <>
          <ArchFrame />
          <SideGarlands colors={['#fff8ec', '#f6efe0', '#c81d4e', '#fff8ec', '#e8345a']} />
        </>
      ),
      Copy: (p) => <NamesCopy data={data} {...p} />,
    },
    { key: 'family', Art: MorChowkScene, bg: '#0f4f5e', tone: 'dark', origin: '50% 50%', overlay: <Curtains />, Copy: (p) => <FamilyCopy data={data} {...p} /> },
    ...data.events.map((ev, i) => {
      const m = EVENT_META[ev.scene] || EVENT_META.haldi;
      return {
        key: `ev${i}`,
        Art: EVENT_SCENES[ev.scene] || EVENT_SCENES.haldi,
        bg: m.bg,
        tone: m.tone,
        origin: m.origin,
        Copy: (p) => <EventCopy ev={ev} labels={data.labels} onSave={onSave} {...p} />,
      };
    }),
    { key: 'tahuko', Art: PatrikaGateScene, bg: '#f2a6b6', tone: 'light', origin: '50% 62%', Copy: (p) => <TahukoCopy data={data} {...p} /> },
    { key: 'pet', Art: PetScene, bg: '#f2b8a6', tone: 'light', origin: '50% 72%', Copy: (p) => <PetCopy data={data} {...p} /> },
    { key: 'countdown', Art: JalMahalScene, bg: '#0c0d2a', tone: 'dark', origin: '50% 76%', Copy: (p) => <CountdownCopy data={data} {...p} /> },
    {
      key: 'closing',
      Art: GhatScene,
      bg: '#120f2b',
      tone: 'dark',
      Copy: (p) => <ClosingCopy data={data} onRsvp={onRsvp} onCalendar={onCalendar} onShare={onShare} {...p} />,
    },
  ];
  return list.map((c, i) => {
    const id = i >= 3 && i < 3 + data.events.length ? data.events[i - 3].scene : c.key;
    return { ...c, place: <PlaceChip id={id} /> };
  });
}
