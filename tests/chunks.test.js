import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CHUNK_SIZE_METERS,
  chunkKey,
  chunkOrigin,
  parseChunkKey,
  worldToChunkCoordinate,
  worldToChunkPosition,
} from '../src/engine/world/chunks.js';

test('los chunks usan coordenadas cúbicas y floor también en negativos', () => {
  assert.equal(worldToChunkCoordinate(0), 0);
  assert.equal(worldToChunkCoordinate(CHUNK_SIZE_METERS - 0.001), 0);
  assert.equal(worldToChunkCoordinate(CHUNK_SIZE_METERS), 1);
  assert.equal(worldToChunkCoordinate(-0.001), -1);
  assert.equal(worldToChunkCoordinate(-CHUNK_SIZE_METERS), -1);
});

test('la conversión mundo → chunk conserva coordenadas locales y altura', () => {
  const result = worldToChunkPosition([17, -1, 33]);
  assert.deepEqual(result.chunk, [1, -1, 2]);
  assert.deepEqual(result.local, [1, 15, 1]);
  assert.equal(result.key, '1,-1,2');
});

test('las claves son reversibles y validadas', () => {
  assert.equal(chunkKey(-2, 4, 9), '-2,4,9');
  assert.deepEqual(parseChunkKey('-2,4,9'), [-2, 4, 9]);
  assert.deepEqual(chunkOrigin(-2, 4, 9), [-32, 64, 144]);
  assert.throws(() => parseChunkKey('1,dos,3'), TypeError);
});
