import { SPEAKERS, DAY_LABELS } from './speakers';

/**
 * Day-by-day timetable for the homepage programme. Session times and rooms
 * live on each speaker in lib/speakers.js; this file adds the room layout,
 * breaks and social events from the published programme (December 2026).
 *
 * @typedef {{ name: string, note: string }} Room
 * @typedef {{ slug: string, speaker: string, title: string, room: string }} Cell
 * @typedef {{ start: string, end: string }} Span  end is empty for open-ended rows
 * @typedef {Span & ({ kind: 'sessions', emerging: boolean, cells: Array<Cell|null> }
 *   | { kind: 'plenary', session: Cell }
 *   | { kind: 'break', label: string, note: string })} Slot
 */

const ROOMS_3 = [
  { name: 'Room 1', note: 'Main room' },
  { name: 'Room 2', note: '' },
  { name: 'Room 3', note: '' },
];

/** Non-session rows. `at` is minutes after midnight, used only for ordering. */
const DAY_PLAN = Object.freeze({
  1: {
    rooms: [...ROOMS_3, { name: 'Room 4', note: 'Morning only' }],
    extras: [
      { at: 680, start: '11.20am', end: '11.45am', label: 'Break', note: '' },
      { at: 795, start: '1.15pm', end: '2.30pm', label: 'Lunch', note: '' },
    ],
  },
  2: {
    rooms: ROOMS_3,
    extras: [
      { at: 650, start: '10.50am', end: '11.15am', label: 'Break', note: '' },
      { at: 785, start: '1.05pm', end: '2.30pm', label: 'Lunch', note: '' },
      { at: 1200, start: 'Evening', end: '', label: 'IHC Gala Dinner and evening entertainment', note: 'Included with the Full 3 Day Pass' },
    ],
  },
  3: {
    rooms: ROOMS_3,
    extras: [
      { at: 680, start: '11.20am', end: '11.45am', label: 'Break', note: '' },
      { at: 795, start: '1.15pm', end: '2.30pm', label: 'Lunch', note: '' },
    ],
  },
});

const UNTITLED = 'Session title to be announced';

/** @returns {Cell} */
const toCell = sp => ({ slug: sp.slug, speaker: sp.name, title: sp.session || UNTITLED, room: sp.room });

/** @param {1|2|3} day @returns {Array<Slot & { at: number }>} */
function sessionSlots(day, rooms) {
  const byStart = new Map();
  SPEAKERS.filter(sp => sp.day === day && sp.startMin !== null).forEach(sp => {
    byStart.set(sp.startMin, [...(byStart.get(sp.startMin) || []), sp]);
  });
  return [...byStart.entries()].map(([at, group]) => {
    const { start, end } = group[0];
    const plenary = group.find(sp => sp.keynote);
    if (plenary) return { at, kind: 'plenary', start, end, session: toCell(plenary) };
    const cells = rooms.map(r => {
      const sp = group.find(g => g.room === r.name);
      return sp ? toCell(sp) : null;
    });
    return { at, kind: 'sessions', start, end, emerging: group.some(sp => sp.emerging), cells };
  });
}

/** Serialisable programme for the client Schedule tabs. */
export const buildProgramme = () => [1, 2, 3].map(day => {
  const { rooms, extras } = DAY_PLAN[day];
  const slots = sessionSlots(day, rooms)
    .concat(extras.map(x => ({ ...x, kind: 'break' })))
    .sort((a, b) => a.at - b.at)
    .map(({ at, ...slot }) => slot);
  return {
    label: `Day ${['One', 'Two', 'Three'][day - 1]}: ${DAY_LABELS[day].short}`,
    dayWord: `Day ${['One', 'Two', 'Three'][day - 1]}: `,
    short: DAY_LABELS[day].short,
    longLabel: DAY_LABELS[day].long,
    rooms,
    slots,
  };
});
