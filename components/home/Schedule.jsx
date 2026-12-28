import Link from 'next/link';

/** @typedef {ReturnType<typeof import('../../lib/programme').buildProgramme>[number]} Day */

/** Headline facts for one day, all derived from the published timetable. */
function summarise(day) {
  const parallel = day.slots.filter(s => s.kind === 'sessions');
  return {
    joint: day.slots.find(s => s.kind === 'plenary'),
    sessionCount: parallel.flatMap(s => s.cells).filter(Boolean).length,
    firstStart: parallel[0].start,
    hasEmerging: parallel.some(s => s.emerging),
    social: day.slots.find(s => s.kind === 'break' && s.note),
  };
}

function DaySummary({ day }) {
  const { joint, sessionCount, firstStart, hasEmerging, social } = summarise(day);
  return (
    <li className="prog-day reveal">
      <p className="prog-date">{day.longLabel}</p>
      {joint && (
        <>
          <h3 className="prog-title">{joint.session.title}</h3>
          <p className="prog-who">Joint session with {joint.session.speaker}, {joint.start}</p>
        </>
      )}
      <ul className="prog-facts">
        <li>{sessionCount} sessions to choose from, starting at {firstStart}</li>
        {hasEmerging && <li>Emerging Voices sessions before lunch</li>}
        {social && <li>{social.label}. {social.note}.</li>}
      </ul>
    </li>
  );
}

/** Homepage programme highlights. The full timetable is on /programme. @param {{ days: Day[] }} props */
export default function Schedule({ days }) {
  return (
    <section className="dark-section" id="schedule" aria-labelledby="schedule-hl">
      <div className="section-wrap">
        <div className="eyebrow reveal">Programme</div>
        <h2
          className="reveal"
          id="schedule-hl"
          style={{ fontSize: 'clamp(2.5rem,5vw,5.5rem)', fontWeight: 300, fontStyle: 'italic', lineHeight: 1, letterSpacing: '-.02em', color: '#fff', marginBottom: '1.5rem' }}
        >
          Three days, one<br />extraordinary journey
        </h2>
        <p className="prog-intro reveal">
          Choose your own sessions through the day, then join everyone in Room 1 each afternoon.
        </p>
        <ul className="prog-days">
          {days.map(day => <DaySummary day={day} key={day.label} />)}
        </ul>
        <p className="prog-more reveal"><Link href="/programme" className="btn-gold">See the full programme</Link></p>
      </div>
    </section>
  );
}
