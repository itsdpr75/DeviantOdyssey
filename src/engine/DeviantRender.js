import { FixedStepClock } from './core/FixedStepClock.js';
import { InputManager } from './input/InputManager.js';
import { FirstPersonController } from './player/FirstPersonController.js';
import { createWebGPUContext } from './render/createWebGPUContext.js';
import { createDiagnosticScene } from './render/createDiagnosticScene.js';

export class DeviantRender {
  constructor({
    canvas,
    onStatus = () => {},
    onStats = () => {},
    onLockChange = () => {},
    onInputError = () => {},
  }) {
    if (!canvas) throw new TypeError('DeviantRender necesita un canvas.');

    this.canvas = canvas;
    this.onStatus = onStatus;
    this.onStats = onStats;
    this.onLockChange = onLockChange;
    this.onInputError = onInputError;
    this.renderer = null;
    this.diagnostics = null;
    this.diagnosticScene = null;
    this.input = null;
    this.player = null;
    this.clock = null;
    this.running = false;
    this.lastStatsTime = 0;
    this.framesSinceStats = 0;
    this.resizeObserver = new ResizeObserver(() => this.resize());
  }

  async initialize() {
    this.onStatus('Solicitando adaptador WebGPU…');
    const { renderer, diagnostics } = await createWebGPUContext(this.canvas);
    this.renderer = renderer;
    this.diagnostics = diagnostics;

    this.onStatus('Construyendo escena diagnóstica…');
    this.diagnosticScene = createDiagnosticScene();
    this.input = new InputManager(this.canvas, {
      onLockChange: this.onLockChange,
      onError: this.onInputError,
    });
    this.player = new FirstPersonController(this.diagnosticScene.camera, {
      collisionVolumes: this.diagnosticScene.collisionVolumes,
      bounds: this.diagnosticScene.bounds,
    });
    this.clock = new FixedStepClock({
      update: (delta, time) => {
        this.player.update(delta, this.input);
        this.diagnosticScene.update(delta, time);
      },
      render: (frame) => this.render(frame),
    });

    this.resizeObserver.observe(this.canvas);
    this.resize();
    this.onStatus('Compilando materiales y sombras…');
    await this.renderer.compileAsync(this.diagnosticScene.scene, this.diagnosticScene.camera);
    this.onStatus('DeviantRender operativo');
    return this.diagnostics;
  }

  resize() {
    if (!this.renderer || !this.diagnosticScene) return;
    const width = Math.max(1, this.canvas.clientWidth);
    const height = Math.max(1, this.canvas.clientHeight);
    this.renderer.setSize(width, height, false);
    this.diagnosticScene.resize(width, height);
  }

  start() {
    if (!this.renderer || this.running) return;
    this.running = true;
    void this.renderer.setAnimationLoop((timeMs) => this.clock.tick(timeMs));
  }

  render({ rawFrameSeconds }) {
    const { scene, camera } = this.diagnosticScene;
    this.renderer.render(scene, camera);

    this.framesSinceStats += 1;
    this.lastStatsTime += rawFrameSeconds;
    if (this.lastStatsTime >= 1) {
      this.onStats({
        fps: Math.round(this.framesSinceStats / this.lastStatsTime),
        calls: this.renderer.info.render.drawCalls,
        triangles: this.renderer.info.render.triangles,
        droppedSteps: this.clock.droppedSteps,
        position: camera.position.toArray(),
        yaw: this.player.yaw,
        pitch: this.player.pitch,
      });
      this.framesSinceStats = 0;
      this.lastStatsTime = 0;
    }
  }

  async dispose() {
    this.running = false;
    this.resizeObserver.disconnect();
    this.input?.dispose();
    this.input = null;
    this.player = null;
    if (this.renderer) {
      await this.renderer.setAnimationLoop(null);
      this.diagnosticScene?.dispose();
      await this.renderer.dispose();
    }
    this.renderer = null;
    this.diagnosticScene = null;
    this.clock = null;
  }
}
