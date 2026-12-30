/** Speaker interviews on the conference YouTube channel, keyed by speaker slug. */
export const INTERVIEWS = Object.freeze({
  'melissa-tiers': { id: '4GbC6ZH336I', seconds: 704, date: '2026-12-29' },
  'cheryl-elman': { id: 'RaMc6o7h20M', seconds: 1548, date: '2026-12-29' },
  'lily-masco': { id: '9AwQKeYhKA8', seconds: 1169, date: '2026-11-27' },
  'shash-mbrsa': { id: 'z4xaakkFLWM', seconds: 472, date: '2026-11-27' },
  'ayla-oostrom': { id: '_Ig1ud62uoE', seconds: 520, date: '2026-11-27' },
  'adam-cox': { id: 'hb3VR57cTOo', seconds: 1010, date: '2026-11-05' },
  'alexandra-holovitz': { id: 'tLrSmG19D2k', seconds: 910, date: '2026-11-05' },
  'conny-wladkowski': { id: 'yPPvE0is7DY', seconds: 550, date: '2026-11-02' },
  'suzy-elks': { id: 'k_fVmyp6z-c', seconds: 1033, date: '2026-10-29' },
  'robert-cabry-md': { id: '7hd4HjA69vA', seconds: 1022, date: '2026-10-28' },
  'kate-beaven-marks': { id: 'pRiVHFyPyGs', seconds: 824, date: '2026-10-28' },
  'hellen-buttigieg': { id: 'hSw-mBVkG1Q', seconds: 640, date: '2026-10-28' },
  'dr-paulina-trevena': { id: 'qSj0FZp54ok', seconds: 729, date: '2026-10-26' },
  'beverly-pember': { id: '8dH0YoWD5Zg', seconds: 626, date: '2026-10-23' },
  'andy-wood': { id: 'xSMQo4FR-2A', seconds: 395, date: '2026-10-23' },
  'clare-mortimer': { id: '1wL1aKxuaaA', seconds: 994, date: '2026-10-23' },
  'caroline-faulkner': { id: 'wpNc5znrXPM', seconds: 778, date: '2026-10-23' },
  'cormac-colleran': { id: 'U0YpU1qJQZc', seconds: 717, date: '2026-10-23' },
  'stephen-travers': { id: 'Fm4T8JjLg-I', seconds: 620, date: '2026-10-23' },
});

export const INTERVIEW_COUNT = Object.keys(INTERVIEWS).length;

export const minutes = seconds => Math.round(seconds / 60);

/** VideoObject structured data for a speaker's interview. */
export const interviewLd = ({ id, seconds, date }, name) => ({
  '@context': 'https://schema.org',
  '@type': 'VideoObject',
  name: `Interview with ${name}, Irish Hypnotherapy Conference 2027`,
  description: `${name} talks about their session at the Irish Hypnotherapy Conference 2027 in Dublin.`,
  thumbnailUrl: `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`,
  uploadDate: `${date}T00:00:00Z`,
  duration: `PT${seconds}S`,
  embedUrl: `https://www.youtube-nocookie.com/embed/${id}`,
});
