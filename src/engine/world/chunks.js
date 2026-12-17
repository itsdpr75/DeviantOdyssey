export const CHUNK_SIZE_METERS = 16;

export function worldToChunkCoordinate(value, chunkSize = CHUNK_SIZE_METERS) {
  return Math.floor(value / chunkSize);
}

export function chunkKey(x, y, z) {
  return `${x},${y},${z}`;
}

export function parseChunkKey(key) {
  const parts = key.split(',').map(Number);
  if (parts.length !== 3 || parts.some((part) => !Number.isSafeInteger(part))) {
    throw new TypeError(`Clave de chunk inválida: ${key}`);
  }
  return parts;
}

export function chunkOrigin(x, y, z, chunkSize = CHUNK_SIZE_METERS) {
  return [x * chunkSize, y * chunkSize, z * chunkSize];
}

export function worldToChunkPosition(position, chunkSize = CHUNK_SIZE_METERS) {
  const chunk = position.map((value) => worldToChunkCoordinate(value, chunkSize));
  const origin = chunkOrigin(...chunk, chunkSize);
  return {
    chunk,
    local: position.map((value, index) => value - origin[index]),
    key: chunkKey(...chunk),
  };
}
