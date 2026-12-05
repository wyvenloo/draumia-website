export type Point = { x: number; y: number };

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

export function normalizePointer(value: number, size: number) {
  if (size <= 0) return 0;
  return clamp((value / size) * 2 - 1, -1, 1);
}

export function pointerLayerOffset(point: Point, amplitude: number): Point {
  return { x: point.x * amplitude, y: point.y * amplitude };
}

export function trackOffset(progress: number, overflow: number) {
  const boundedProgress = clamp(progress, 0, 1);
  if (boundedProgress === 0) return 0;
  return -boundedProgress * Math.max(overflow, 0);
}

export function focusEnvelope(progress: number) {
  return 1 - Math.abs(clamp(progress, 0, 1) * 2 - 1);
}

export function boundedOffset(progress: number, amplitude: number) {
  const safeAmplitude = Math.max(0, amplitude);
  return (clamp(progress, 0, 1) * 2 - 1) * safeAmplitude;
}

export function activeFocusIndex(
  centers: number[],
  viewportSize: number,
  focusRatio = 0.58,
) {
  if (!centers.length || viewportSize <= 0) return -1;
  const focus = viewportSize * clamp(focusRatio, 0, 1);
  return centers.reduce((best, center, index) =>
    Math.abs(center - focus) < Math.abs(centers[best] - focus) ? index : best, 0);
}
