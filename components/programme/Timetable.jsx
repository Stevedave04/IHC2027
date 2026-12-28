'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';

/** @typedef {ReturnType<typeof import('../../lib/programme').buildProgramme>[number]} Day */

function SpeakerLink({ cell }) {
  return (
    <Link prefetch={false} href={`/speakers/${cell.slug}`}>{cell.speaker}</Link>
  );
}

function SlotTime({ slot, children }) {
  return (
    <div className="slot-time">
      <span className="slot-start">{slot.start}</span>
      {slot.end && <span className="slot-end">to {slot.end}</span>}
      {children}
    </div>
  );
}

function SessionCard({ cell, untitled }) {
  return (
    <article className={`sess-card${untitled ? ' is-untitled' : ''}`}>
      <p className="sess-room">{cell.room}</p>
      <h3 className="sess-title">{cell.title}</h3>
      <p className="sess-speaker"><SpeakerLink cell={cell} /></p>
    </article>
  );
}

function Slot({ slot }) {
  if (slot.kind === 'break') {
    const social = Boolean(slot.note);
    return (
      <li className={`sched-slot is-break${social ? ' is-social' : ''}`}>
        <SlotTime slot={slot} />
        <p className="slot-break">
          {slot.label}
          {social && <span>{slot.note}</span>}
        </p>
      </li>
    );
  }

  if (slot.kind === 'plenary') {
    return (
      <li className="sched-slot is-plenary">
        <SlotTime slot={slot} />
        <article className="sess-plenary">
          <p className="sess-room">Joint session · All together in {slot.session.room}</p>
          <h3 className="sess-title">{slot.session.title}</h3>
          <p className="sess-speaker"><SpeakerLink cell={slot.session} /></p>
        </article>
      </li>
    );
  }

  return (
    <li className="sched-slot">
      <SlotTime slot={slot}>
        {slot.emerging && <span className="slot-tag">Emerging Voices</span>}
      </SlotTime>
      {slot.cells.map((cell, i) =>
        cell
          ? <SessionCard key={cell.slug} cell={cell} untitled={cell.title.endsWith('to be announced')} />
          : <div key={`empty-${i}`} className="sess-empty" aria-hidden="true" />,
      )}
    </li>
  );
}

/** @param {{ days: Day[] }} props */
export default function Timetable({ days: DAYS }) {
  const [active, setActive] = useState(0);
  const tabRefs = useRef([]);

  const onKey = (e, i) => {
    let to = null;
    if (e.key === 'ArrowRight') to = (i + 1) % DAYS.length;
    else if (e.key === 'ArrowLeft') to = (i - 1 + DAYS.length) % DAYS.length;
    else if (e.key === 'Home') to = 0;
    else if (e.key === 'End') to = DAYS.length - 1;
    if (to !== null) {
      e.preventDefault();
      setActive(to);
      tabRefs.current[to]?.focus();
    }
  };

  return (
    <>
      <div className="schedule-tabs" role="tablist" aria-label="Conference days">
        {DAYS.map((day, i) => (
          <button
            key={day.label}
            type="button"
            ref={el => (tabRefs.current[i] = el)}
            id={`d${i + 1}-tab`}
            className={`sched-tab${i === active ? ' active' : ''}`}
            role="tab"
            aria-selected={i === active}
            aria-controls={`d${i + 1}`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            onKeyDown={e => onKey(e, i)}
          >
            <span className="tab-day">{day.dayWord}</span>{day.short}
          </button>
        ))}
      </div>

      {DAYS.map((day, i) => (
        <div
          key={day.label}
          className={`schedule-panel${i === active ? ' active' : ''}`}
          id={`d${i + 1}`}
          role="tabpanel"
          aria-labelledby={`d${i + 1}-tab`}
          style={{ '--rooms': day.rooms.length }}
        >
          <h2 className="sr-only">{day.longLabel}</h2>
          <div className="sched-head" aria-hidden="true">
            <span>Time</span>
            {day.rooms.map(r => (
              <span key={r.name}>{r.name}{r.note && <em>{r.note}</em>}</span>
            ))}
          </div>
          <ol className="sched-grid">
            {day.slots.map(slot => <Slot slot={slot} key={slot.start + slot.kind} />)}
          </ol>
        </div>
      ))}
    </>
  );
}
