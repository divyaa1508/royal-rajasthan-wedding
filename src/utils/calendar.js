// .ics file banata hai: Android, iPhone, Outlook, Google Calendar sab me khulta hai
const pad = (n) => String(n).padStart(2, '0');

function icsStamp(d) {
  return (
    d.getUTCFullYear() +
    pad(d.getUTCMonth() + 1) +
    pad(d.getUTCDate()) +
    'T' +
    pad(d.getUTCHours()) +
    pad(d.getUTCMinutes()) +
    pad(d.getUTCSeconds()) +
    'Z'
  );
}

const esc = (s = '') =>
  String(s).replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/,/g, '\\,').replace(/;/g, '\\;');

/** events: [{ title, venue, note, mapUrl, date, time, durationMinutes }] (already translated strings) */
export function downloadICS(events, coupleLabel, fileName = 'wedding.ics') {
  const vevents = events.map((ev, i) => {
    const start = new Date(`${ev.date}T${ev.time || '09:00'}:00+05:30`);
    const end = new Date(start.getTime() + (ev.durationMinutes || 120) * 60000);
    return [
      'BEGIN:VEVENT',
      `UID:${ev.date}-${i}-${Date.now()}@wedding-invite`,
      `DTSTAMP:${icsStamp(new Date())}`,
      `DTSTART:${icsStamp(start)}`,
      `DTEND:${icsStamp(end)}`,
      `SUMMARY:${esc(`${ev.title} · ${coupleLabel}`)}`,
      `LOCATION:${esc(ev.venue)}`,
      `DESCRIPTION:${esc([ev.note, ev.mapUrl].filter(Boolean).join('\n'))}`,
      'BEGIN:VALARM',
      'TRIGGER:-PT2H',
      'ACTION:DISPLAY',
      `DESCRIPTION:${esc(ev.title)}`,
      'END:VALARM',
      'END:VEVENT',
    ].join('\r\n');
  });

  const body = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Royal Udaipur Wedding Invite//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    ...vevents,
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([body], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}
