import test from 'node:test';
import assert from 'node:assert/strict';
import { createRandom, deriveChunkSeed, hashString32 } from '../src/engine/world/seed.js';

test('la semilla de chunk no depende del orden de descubrimiento', () => {
  const first = deriveChunkSeed('mundo-deviant', 4, -2, 7);
  deriveChunkSeed('mundo-deviant', -100, 80, 2);
  const second = deriveChunkSeed('mundo-deviant', 4, -2, 7);
  assert.equal(first, second);
});

test('cada eje y stream aporta a la semilla', () => {
  const base = deriveChunkSeed('semilla', 0, 0, 0);
  assert.notEqual(deriveChunkSeed('semilla', 1, 0, 0), base);
  assert.notEqual(deriveChunkSeed('semilla', 0, 1, 0), base);
  assert.notEqual(deriveChunkSeed('semilla', 0, 0, 1), base);
  assert.notEqual(deriveChunkSeed('semilla', 0, 0, 0, 1), base);
});

test('el PRNG es reproducible y permanece dentro de [0, 1)', () => {
  const randomA = createRandom(hashString32('deviant'));
  const randomB = createRandom('deviant');
  const sequenceA = Array.from({ length: 1000 }, randomA);
  const sequenceB = Array.from({ length: 1000 }, randomB);
  assert.deepEqual(sequenceA, sequenceB);
  assert.ok(sequenceA.every((value) => value >= 0 && value < 1));
  assert.notDeepEqual(sequenceA.slice(0, 4), sequenceA.slice(4, 8));
});
