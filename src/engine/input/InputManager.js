const CONTROL_KEYS = new Set([
  'KeyW',
  'KeyA',
  'KeyS',
  'KeyD',
  'ShiftLeft',
  'ShiftRight',
]);

export class InputManager {
  constructor(canvas, { onLockChange = () => {}, onError = () => {} } = {}) {
    this.canvas = canvas;
    this.onLockChange = onLockChange;
    this.onError = onError;
    this.keys = new Set();
    this.lookDeltaX = 0;
    this.lookDeltaY = 0;
    this.abortController = new AbortController();

    const options = { signal: this.abortController.signal };
    canvas.addEventListener('click', () => void this.requestPointerLock(), options);
    document.addEventListener('pointerlockchange', () => this.handleLockChange(), options);
    document.addEventListener('pointerlockerror', () => {
      this.onError(new Error('El navegador rechazó la captura del ratón.'));
    }, options);
    document.addEventListener('mousemove', (event) => this.handleMouseMove(event), options);
    window.addEventListener('keydown', (event) => this.handleKey(event, true), options);
    window.addEventListener('keyup', (event) => this.handleKey(event, false), options);
    window.addEventListener('blur', () => this.clear(), options);
  }

  get isLocked() {
    return document.pointerLockElement === this.canvas;
  }

  async requestPointerLock() {
    if (this.isLocked) return;
    try {
      await this.canvas.requestPointerLock();
    } catch (error) {
      this.onError(error instanceof Error ? error : new Error(String(error)));
    }
  }

  handleLockChange() {
    this.clear();
    this.onLockChange(this.isLocked);
  }

  handleMouseMove(event) {
    if (!this.isLocked) return;
    this.lookDeltaX += event.movementX;
    this.lookDeltaY += event.movementY;
  }

  handleKey(event, pressed) {
    if (!CONTROL_KEYS.has(event.code)) return;
    if (!this.isLocked) {
      this.keys.delete(event.code);
      return;
    }
    event.preventDefault();
    if (pressed) this.keys.add(event.code);
    else this.keys.delete(event.code);
  }

  isDown(code) {
    return this.keys.has(code);
  }

  consumeLookDelta() {
    const delta = [this.lookDeltaX, this.lookDeltaY];
    this.lookDeltaX = 0;
    this.lookDeltaY = 0;
    return delta;
  }

  clear() {
    this.keys.clear();
    this.consumeLookDelta();
  }

  dispose() {
    this.abortController.abort();
    this.clear();
    if (this.isLocked) document.exitPointerLock();
  }
}
