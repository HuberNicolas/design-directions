// Marbled paper, computed like ink on size: every drop pushes all earlier ink outward
// (p' = c + (p − c)·√(1 + r²/|p − c|²)), then a stylus is drawn back and forth and a fine comb
// across. The maps keep area and never tear, so the ink stays one sheet. After Jaffer and Lu, 2012.
import { rng } from "./rng.js";

export const meta = {
  slug: "marmorpapier",
  title: "Marmorpapier",
  origin: "Ebru aus dem Osmanischen Reich, in Europa ab dem 17. Jahrhundert als Vorsatzpapier",
  rules: [
    "Jeder neue Tropfen schiebt alle älteren Farben weg",
    "Stift und Kamm verziehen die Farbe, sie reisst nie",
    "Kein Bogen gleicht dem anderen",
  ],
  seeded: true,
};

const PALETTES = [
  ["#1f2f5a", "#b8862f", "#8e2a2a", "#efe6d2", "#2f4f3f"],
  ["#233a52", "#c9a24a", "#e9dfca", "#6b2f3a", "#1b1b1b"],
  ["#4a2a4f", "#d9b65c", "#2b5a6b", "#f0e8d6", "#9a3b2a"],
];

export function draw({ seed = 3 } = {}) {
  const r = rng(seed);
  r();
  const pal = PALETTES[Math.floor(r() * PALETTES.length)];
  const N = 48;
  const shapes = [];
  const drop = (cx, cy, rad, c) => {
    const r2 = rad * rad;
    for (const s of shapes)
      for (const p of s.pts) {
        const dx = p[0] - cx;
        const dy = p[1] - cy;
        const f = Math.sqrt(1 + r2 / (dx * dx + dy * dy));
        p[0] = cx + dx * f;
        p[1] = cy + dy * f;
      }
    const pts = Array.from({ length: N }, (_, i) => {
      const a = (i / N) * Math.PI * 2;
      return [cx + rad * Math.cos(a), cy + rad * Math.sin(a)];
    });
    shapes.push({ c, pts });
  };
  // Drops fall again and again on the same spots, so each spot becomes a set of rings.
  const style = Math.floor(r() * 3);
  const layers = style === 0 ? 2 : 5;
  const spots = [];
  for (let gy = 0; gy < 4; gy++)
    for (let gx = 0; gx < 5; gx++)
      spots.push([gx * 100 - 10 + r() * 60, gy * 100 - 20 + r() * 60, r()]);
  for (let l = 0; l < layers; l++)
    for (const [x, y, k] of spots) {
      const rad = style === 0 ? 46 + r() * 8 : 24 + r() * 6;
      drop(x, y, rad, pal[(l + Math.floor(k * 5)) % pal.length]);
    }
  // Refine edges that stretched, so deformed outlines stay smooth.
  const refine = () => {
    for (const s of shapes) {
      const out = [];
      const n = s.pts.length;
      for (let i = 0; i < n; i++) {
        const a = s.pts[i];
        const b = s.pts[(i + 1) % n];
        out.push(a);
        const d = Math.hypot(b[0] - a[0], b[1] - a[1]);
        const m = Math.min(12, Math.floor(d / 3));
        for (let j = 1; j <= m; j++) {
          const t = j / (m + 1);
          out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]);
        }
      }
      s.pts = out;
    }
  };
  const move = (fn) => {
    refine();
    for (const s of shapes) for (const p of s.pts) fn(p);
  };
  // Stylus: vertical strokes, alternating up and down (gel-git).
  const sx = 30 + r() * 14;
  const z1 = 18 + r() * 14;
  const c1 = 0.9;
  if (style > 0)
    for (let k = 0, x = -sx / 2; x < 440; k++, x += sx) {
      const dir = k % 2 ? 1 : -1;
      move((p) => {
        p[1] += dir * z1 * Math.pow(c1, Math.abs(p[0] - x));
      });
    }
  // Comb: fine horizontal tines, all in one direction.
  const sy = 9 + r() * 6;
  const z2 = 3 + r() * 3;
  if (style > 1)
    move((p) => {
      const m = ((p[1] % sy) + sy) % sy;
      const d = Math.min(m, sy - m);
      p[0] += z2 * Math.pow(0.7, d);
    });
  // Drop points closer than a pixel to the last one kept, and shapes that left the sheet.
  const path = (pts) => {
    let last = null;
    const kept = pts.filter((p) => {
      if (last && Math.abs(p[0] - last[0]) + Math.abs(p[1] - last[1]) < 2) return false;
      last = p;
      return true;
    });
    return "M" + kept.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join("L") + "Z";
  };
  const vein = style === 0 ? ` stroke="${pal[4]}" stroke-width="0.8"` : "";
  const seen = (s) => s.pts.some((p) => p[0] > -2 && p[0] < 402 && p[1] > -2 && p[1] < 302);
  const body = shapes
    .filter(seen)
    .map((s) => `<path d="${path(s.pts)}" fill="${s.c}"${vein}/>`)
    .join("");
  return `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg"><defs><clipPath id="fa-marmor-clip"><rect width="400" height="300"/></clipPath></defs><rect width="400" height="300" fill="${pal[3]}"/><g clip-path="url(#fa-marmor-clip)">${body}</g></svg>`;
}
