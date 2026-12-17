export class FixedStepClock {
  constructor({
    stepSeconds = 1 / 60,
    maxFrameSeconds = 0.1,
    maxSteps = 5,
    update,
    render,
  } = {}) {
    if (typeof update !== 'function' || typeof render !== 'function') {
      throw new TypeError('FixedStepClock necesita callbacks update y render.');
    }

    this.stepSeconds = stepSeconds;
    this.maxFrameSeconds = maxFrameSeconds;
    this.maxSteps = maxSteps;
    this.update = update;
    this.render = render;
    this.previousTimeMs = null;
    this.accumulator = 0;
    this.simulationTime = 0;
    this.droppedSteps = 0;
  }

  reset(nowMs = null) {
    this.previousTimeMs = nowMs;
    this.accumulator = 0;
  }

  tick(nowMs) {
    if (this.previousTimeMs === null) {
      this.previousTimeMs = nowMs;
      this.render({ alpha: 1, frameSeconds: 0, rawFrameSeconds: 0, simulationTime: this.simulationTime });
      return;
    }

    const rawFrameSeconds = Math.max(0, (nowMs - this.previousTimeMs) / 1000);
    const frameSeconds = Math.min(rawFrameSeconds, this.maxFrameSeconds);
    this.previousTimeMs = nowMs;
    this.accumulator += frameSeconds;

    let steps = 0;
    while (this.accumulator >= this.stepSeconds && steps < this.maxSteps) {
      this.update(this.stepSeconds, this.simulationTime);
      this.simulationTime += this.stepSeconds;
      this.accumulator -= this.stepSeconds;
      steps += 1;
    }

    if (this.accumulator >= this.stepSeconds) {
      const skipped = Math.floor(this.accumulator / this.stepSeconds);
      this.droppedSteps += skipped;
      this.accumulator -= skipped * this.stepSeconds;
    }

    this.render({
      alpha: this.accumulator / this.stepSeconds,
      frameSeconds,
      rawFrameSeconds,
      simulationTime: this.simulationTime,
    });
  }
}
