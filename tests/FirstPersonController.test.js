import test from 'node:test';
import assert from 'node:assert/strict';
import { FirstPersonController } from '../src/engine/player/FirstPersonController.js';

function createCamera() {
  return {
    position: { x: 0, y: 1.75, z: 0, toArray() { return [this.x, this.y, this.z]; } },
    rotation: { order: 'XYZ', x: 0, y: 0, z: 0 },
  };
}

function createInput(keys = [], look = [0, 0]) {
  const pressed = new Set(keys);
  return {
    isDown: (code) => pressed.has(code),
    consumeLookDelta: () => {
      const delta = [...look];
      look = [0, 0];
      return delta;
    },
  };
}

test('W avanza hacia la dirección de cámara y Shift corre', () => {
  const camera = createCamera();
  const controller = new FirstPersonController(camera, { walkSpeed: 3, sprintSpeed: 6 });
  controller.update(0.5, createInput(['KeyW']));
  assert.ok(Math.abs(camera.position.z + 1.5) < 1e-12);
  controller.update(0.5, createInput(['KeyW', 'ShiftLeft']));
  assert.ok(Math.abs(camera.position.z + 4.5) < 1e-12);
  assert.equal(camera.position.y, 1.75);
});

test('el movimiento diagonal se normaliza', () => {
  const camera = createCamera();
  const controller = new FirstPersonController(camera, { walkSpeed: 3 });
  controller.update(1, createInput(['KeyW', 'KeyD']));
  const distance = Math.hypot(camera.position.x, camera.position.z);
  assert.ok(Math.abs(distance - 3) < 1e-12);
});

test('las columnas detienen el avance pero permiten deslizarse', () => {
  const camera = createCamera();
  camera.position.z = 2;
  const controller = new FirstPersonController(camera, {
    walkSpeed: 10,
    radius: 0.5,
    collisionVolumes: [{ minX: -0.5, maxX: 0.5, minZ: -0.5, maxZ: 0.5 }],
  });
  controller.update(0.1, createInput(['KeyW']));
  assert.equal(camera.position.z, 1);
  controller.update(0.1, createInput(['KeyD']));
  assert.equal(camera.position.x, 1);
});

test('el ratón modifica yaw/pitch y limita la inclinación', () => {
  const camera = createCamera();
  const controller = new FirstPersonController(camera, { sensitivity: 0.01 });
  controller.update(1 / 60, createInput([], [10, -20]));
  assert.equal(controller.yaw, -0.1);
  assert.equal(controller.pitch, 0.2);
  controller.update(1 / 60, createInput([], [0, -1000]));
  assert.equal(controller.pitch, 1.45);
  assert.equal(camera.rotation.z, 0);
});
