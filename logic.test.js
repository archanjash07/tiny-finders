import test from 'node:test';
import assert from 'node:assert/strict';
import { MAX_TRIES, judgeTap, nextIndex, targetFor } from './logic.js';

const box = [0.4, 0.4, 0.2, 0.2];
const hit = (tries) => judgeTap(tries, 0.5, 0.5, box);
const miss = (tries) => judgeTap(tries, 0.1, 0.1, box);

test('child gets 3 chances', () => assert.equal(MAX_TRIES, 3));
test('correct tap wins on each chance', () => {
  for (const t of [3, 2, 1]) assert.equal(hit(t).result, 'won');
});
test('first and second misses keep the round going', () => {
  assert.deepEqual(miss(3), { tries: 2, result: null });
  assert.deepEqual(miss(2), { tries: 1, result: null });
});
test('third miss loses, so the object is outlined', () =>
  assert.deepEqual(miss(1), { tries: 0, result: 'lost' }));
test('tap just outside the edge is forgiven, farther is not', () => {
  assert.equal(judgeTap(3, 0.39, 0.5, box).result, 'won');
  assert.equal(judgeTap(3, 0.35, 0.5, box).result, null);
});
test('next picture follows, and the last wraps to the first', () => {
  assert.equal(nextIndex(0, 3), 1);
  assert.equal(nextIndex(2, 3), 0);
});
test('a different object is asked on each visit to a picture', () => {
  const s = [{ targets: ['a', 'b'] }, { targets: ['c', 'd'] }];
  assert.deepEqual([0, 1, 2, 3, 4].map((r) => targetFor(r, s)), ['a', 'c', 'b', 'd', 'a']);
});
