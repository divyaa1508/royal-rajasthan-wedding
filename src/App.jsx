import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import data from './data/weddingData';
import { useLang } from './i18n';
import { downloadICS, googleCalendarUrl, isApple } from './utils/calendar';
import { GlobalDefs } from './art/kit';
import Gate from './components/Gate';
import TopBar from './components/TopBar';
import Petals from './components/Petals';
import Journey from './components/Journey';
import { buildChapters } from './components/Chapters';

export default function App() {
  const { t, lang } = useLang();
  const [opened, setOpened] = useState(false);
  const [toast, setToast] = useState('');
  // auto-play (reference jaisa apne aap chalne wala scroll)
  const reduceMotion = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const [auto, setAuto] = useState(data.autoPlay !== false && !reduceMotion);
  const toggleAuto = () => {
    if (!auto) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (window.scrollY >= max - 4) window.scrollTo({ top: 0, behavior: 'instant' }); // khatam ho gaya tha to shuru se
    }
    setAuto((a) => !a);
  };
  const [flash, setFlash] = useState(0);
  const firstLang = useRef(true);

  useEffect(() => {
    document.title = t(data.pageTitle);
    if (firstLang.current) firstLang.current = false;
    else setFlash((f) => f + 1);
  }, [lang]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    document.body.style.overflow = opened ? '' : 'hidden';
    if (!opened) window.scrollTo(0, 0);
  }, [opened]);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2600);
  };

  const handleOpen = () => {
    setTimeout(() => setOpened(true), 1500);
  };

  // handlers hamesha latest language use karein, par chapters sirf ek baar bane
  const handlers = useRef({});
  const couple = `${t(data.groom.name)} & ${t(data.bride.name)}`;
  const translateEvent = (ev) => ({ ...ev, title: t(ev.title), venue: t(ev.venue), note: t(ev.note) });
  handlers.current = {
    onRsvp: () => {
      const url = `https://wa.me/${data.rsvp.whatsappNumber}?text=${encodeURIComponent(t(data.rsvp.whatsappMessage))}`;
      window.open(url, '_blank', 'noopener');
    },
    onCalendar: () => {
      downloadICS(data.events.map(translateEvent), couple, data.calendarFileName);
      showToast(t(data.labels.calendarSaved));
    },
    onSave: (ev) => {
      // Android / computer: seedha Google Calendar; iPhone: .ics file
      if (!isApple()) {
        window.open(googleCalendarUrl(translateEvent(ev), couple), '_blank', 'noopener');
        return;
      }
      downloadICS([translateEvent(ev)], couple, `${t(ev.title).replace(/[\\/:*?"<>|\s]+/g, '-')}.ics`);
      showToast(t(data.labels.calendarSaved));
    },
    onShare: async () => {
      const shareData = { title: t(data.pageTitle), text: `${couple}: ${t(data.hero.tagline)}`, url: window.location.href };
      try {
        if (navigator.share) await navigator.share(shareData);
        else {
          await navigator.clipboard.writeText(window.location.href);
          showToast(t(data.labels.copied));
        }
      } catch {
        /* user cancelled */
      }
    },
  };

  const chapters = useMemo(
    () =>
      buildChapters(data, {
        onRsvp: () => handlers.current.onRsvp(),
        onCalendar: () => handlers.current.onCalendar(),
        onSave: (ev) => handlers.current.onSave(ev),
        onShare: () => handlers.current.onShare(),
      }),
    [],
  );

  return (
    <>
      <GlobalDefs />
      <Gate data={data} onOpen={handleOpen} />
      {opened && <TopBar auto={auto} onToggleAuto={toggleAuto} labels={data.labels} />}
      <Petals active={opened} />

      <main>
        <Journey chapters={chapters} ready={opened} autoplay={auto} onAutoEnd={() => setAuto(false)} />
      </main>

      <AnimatePresence>
        {flash > 0 && (
          <motion.div key={flash} className="lang-flash" initial={{ opacity: 0.85 }} animate={{ opacity: 0 }} transition={{ duration: 0.7 }} />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {toast && (
          <motion.div className="toast" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }}>
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
