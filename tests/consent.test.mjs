import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ACCEPTED, DECLINED, readChoice, saveChoice } from '../lib/consent.js';

const DAY = 86400000;
const makeStorage = () => {
  const data = new Map();
  return { getItem: k => data.get(k) ?? null, setItem: (k, v) => data.set(k, v) };
};

test('remembers each choice', () => {
  [ACCEPTED, DECLINED].forEach(choice => {
    const storage = makeStorage();
    saveChoice(storage, choice);
    assert.equal(readChoice(storage), choice);
  });
});

test('asks when nothing is saved, and again after six months', () => {
  const storage = makeStorage();
  assert.equal(readChoice(storage), null);
  saveChoice(storage, ACCEPTED, 0);
  assert.equal(readChoice(storage, 179 * DAY), ACCEPTED);
  assert.equal(readChoice(storage, 181 * DAY), null);
});

test('never treats damaged or blocked storage as consent', () => {
  const value = text => ({ getItem: () => text });
  assert.equal(readChoice(null), null);
  assert.equal(readChoice(value('nonsense')), null);
  assert.equal(readChoice(value('{"choice":"accepted"}')), null);
  assert.equal(readChoice(value(JSON.stringify({ choice: 'yes', at: Date.now() }))), null);
  assert.doesNotThrow(() => saveChoice(null, ACCEPTED));
});
