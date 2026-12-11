/**
 * Deterministic helpers for the cut-paper world. Same seed, same tear, so the
 * server and client render identical SVG (no hydration drift).
 */
export function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** A torn horizontal edge across a 1000-wide box; the paper fills below the tear. */
export function tornEdgePath(seed: number, depth = 26, step = 14) {
  const r = rng(seed);
  let d = `M0 ${depth}`;
  for (let x = 0; x <= 1000; x += step * (0.6 + r() * 0.8)) {
    d += ` L${x.toFixed(1)} ${(r() * depth).toFixed(1)}`;
  }
  d += ` L1000 ${depth * 0.5} L1000 100 L0 100 Z`;
  return d;
}

/** A paper strip with torn left and right ends (viewBox 1000 x 100). */
export function stripPath(seed: number) {
  const r = rng(seed);
  const pts: string[] = [];
  pts.push(`M${(r() * 14).toFixed(1)} 0`);
  for (let x = 40; x < 960; x += 60 + r() * 60) pts.push(`L${x.toFixed(1)} ${(r() * 3).toFixed(1)}`);
  pts.push(`L${(986 + r() * 14).toFixed(1)} 0`);
  for (let y = 8; y < 100; y += 6 + r() * 8) pts.push(`L${(984 + r() * 16).toFixed(1)} ${y.toFixed(1)}`);
  pts.push(`L${(986 + r() * 14).toFixed(1)} 100`);
  for (let x = 960; x > 40; x -= 60 + r() * 60) pts.push(`L${x.toFixed(1)} ${(97 + r() * 3).toFixed(1)}`);
  pts.push(`L${(r() * 14).toFixed(1)} 100`);
  for (let y = 92; y > 8; y -= 6 + r() * 8) pts.push(`L${(r() * 16).toFixed(1)} ${y.toFixed(1)}`);
  return pts.join(' ') + ' Z';
}

/** The flat gouache set, in the order letters and flyers take them. */
export const GOUACHE = ['#F4451E', '#7B57F0', '#3EA83E', '#1C7FE2', '#EE1F8A', '#FF6A00'] as const;
