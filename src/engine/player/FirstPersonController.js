export class FirstPersonController {
  constructor(camera, {
    walkSpeed = 3,
    sprintSpeed = 5,
    sensitivity = 0.0018,
    radius = 0.34,
    collisionVolumes = [],
    bounds = { minX: -13.5, maxX: 13.5, minZ: -17.5, maxZ: 11.5 },
  } = {}) {
    this.camera = camera;
    this.walkSpeed = walkSpeed;
    this.sprintSpeed = sprintSpeed;
    this.sensitivity = sensitivity;
    this.radius = radius;
    this.collisionVolumes = collisionVolumes;
    this.bounds = bounds;

    this.camera.rotation.order = 'YXZ';
    this.yaw = this.camera.rotation.y;
    this.pitch = this.camera.rotation.x;
  }

  update(deltaSeconds, input) {
    const [lookX, lookY] = input.consumeLookDelta();
    this.yaw -= lookX * this.sensitivity;
    this.pitch -= lookY * this.sensitivity;
    this.pitch = Math.max(-1.45, Math.min(1.45, this.pitch));

    this.camera.rotation.x = this.pitch;
    this.camera.rotation.y = this.yaw;
    this.camera.rotation.z = 0;

    const forward = Number(input.isDown('KeyW')) - Number(input.isDown('KeyS'));
    const strafe = Number(input.isDown('KeyD')) - Number(input.isDown('KeyA'));
    if (forward === 0 && strafe === 0) return;

    const length = Math.hypot(forward, strafe);
    const normalizedForward = forward / length;
    const normalizedStrafe = strafe / length;
    const sin = Math.sin(this.yaw);
    const cos = Math.cos(this.yaw);

    const directionX = -sin * normalizedForward + cos * normalizedStrafe;
    const directionZ = -cos * normalizedForward - sin * normalizedStrafe;
    const sprinting = input.isDown('ShiftLeft') || input.isDown('ShiftRight');
    const distance = (sprinting ? this.sprintSpeed : this.walkSpeed) * deltaSeconds;

    this.move(directionX * distance, directionZ * distance);
  }

  move(deltaX, deltaZ) {
    const position = this.camera.position;
    const candidateX = this.clampX(position.x + deltaX);
    if (!this.collides(candidateX, position.z)) position.x = candidateX;

    const candidateZ = this.clampZ(position.z + deltaZ);
    if (!this.collides(position.x, candidateZ)) position.z = candidateZ;
  }

  collides(x, z) {
    const radiusSquared = this.radius * this.radius;
    return this.collisionVolumes.some((volume) => {
      const closestX = Math.max(volume.minX, Math.min(x, volume.maxX));
      const closestZ = Math.max(volume.minZ, Math.min(z, volume.maxZ));
      const deltaX = x - closestX;
      const deltaZ = z - closestZ;
      return deltaX * deltaX + deltaZ * deltaZ < radiusSquared;
    });
  }

  clampX(value) {
    return Math.max(this.bounds.minX + this.radius, Math.min(value, this.bounds.maxX - this.radius));
  }

  clampZ(value) {
    return Math.max(this.bounds.minZ + this.radius, Math.min(value, this.bounds.maxZ - this.radius));
  }
}
