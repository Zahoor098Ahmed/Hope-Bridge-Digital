/** Deterministic shuffle (mulberry32) so the order stays stable for one visit. seed 0 = keep original order. */
export function shuffled<T>(items: readonly T[], seed: number): T[] {
  const a = [...items];
  if (!seed) return a;
  let s = seed >>> 0;
  const rnd = () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** A fresh non-zero seed per page visit (call inside useEffect so server and client markup match). */
export const newSeed = () => (Math.floor(Math.random() * 2 ** 31) | 1) >>> 0;
