import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { INTERVIEWS, interviewLd } from '../lib/interviews.js';

const speakersSource = readFileSync(new URL('../lib/speakers.js', import.meta.url), 'utf8');

test('every interview belongs to a listed speaker and has a unique video', () => {
  Object.keys(INTERVIEWS).forEach(slug => assert.ok(speakersSource.includes(`"slug": "${slug}"`), slug));
  const ids = Object.values(INTERVIEWS).map(video => video.id);
  ids.forEach(id => assert.match(id, /^[\w-]{11}$/));
  assert.equal(new Set(ids).size, ids.length);
});

test('describes an interview for search engines', () => {
  const ld = interviewLd({ id: 'abcdefghijk', seconds: 90, date: '2026-10-23' }, 'Test Speaker');
  assert.equal(ld.duration, 'PT90S');
  assert.equal(ld.embedUrl, 'https://www.youtube-nocookie.com/embed/abcdefghijk');
});
