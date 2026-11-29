/** Shared silhouette so the WebGL sculpture and the CSS fallback read as one object. */
export function plateScale(index: number, count: number): number {
  const t = index / (count - 1)
  return 0.58 + 0.42 * Math.pow(Math.abs(Math.cos(t * Math.PI * 1.35 - 0.15)), 0.8)
}
