import test from 'node:test';
import assert from 'node:assert/strict';
import { FixedStepClock } from '../src/engine/core/FixedStepClock.js';

function createHarness(options = {}) {
  const updates = [];
  const renders = [];
  const clock = new FixedStepClock({
    update: (delta, time) => updates.push({ delta, time }),
    render: (frame) => renders.push(frame),
    ...options,
  });
  return { clock, updates, renders };
}

test('el primer frame inicializa el reloj sin simular', () => {
  const { clock, updates, renders } = createHarness();
  clock.tick(1000);
  assert.equal(updates.length, 0);
  assert.equal(renders.length, 1);
  assert.equal(renders[0].alpha, 1);
});

test('acumula pasos fijos y conserva interpolación', () => {
  const { clock, updates, renders } = createHarness();
  clock.tick(0);
  clock.tick(25);
  assert.equal(updates.length, 1);
  assert.ok(Math.abs(updates[0].delta - 1 / 60) < 1e-12);
  assert.ok(Math.abs(renders.at(-1).alpha - 0.5) < 1e-12);
});

test('una pausa larga queda limitada para evitar espiral de muerte', () => {
  const { clock, updates, renders } = createHarness({ maxFrameSeconds: 0.2, maxSteps: 3 });
  clock.tick(0);
  clock.tick(5000);
  assert.equal(updates.length, 3);
  assert.ok(clock.droppedSteps >= 1);
  assert.equal(renders.at(-1).frameSeconds, 0.2);
  assert.equal(renders.at(-1).rawFrameSeconds, 5);
});

test('el tiempo nunca retrocede si el timestamp disminuye', () => {
  const { clock, updates } = createHarness();
  clock.tick(1000);
  clock.tick(900);
  assert.equal(updates.length, 0);
});
