// Four-colour halftone: a smooth picture (a lit sphere on a graded ground) split into cyan,
// magenta, yellow and black, each screened as dots on its own grid angle (C 15°, M 75°, Y 0°,
// K 45°). Dot area equals tone. Near, the rosettes show; at a distance the dots mix into colour.
import { rng, f1 } from "./rng.js";

export const meta = {
  slug: "halbton",
  title: "Halbtonraster",
  origin: "Autotypie, Georg Meisenbach 1882; Vierfarbendruck ab etwa 1900",
  rules: [
    "Tonwert gleich Punktfläche",
    "Jede Farbe ihr eigener Winkel: C 15°, M 75°, Y 0°, K 45°",
    "Aus der Nähe Rosetten, aus der Ferne Farbe",
  ],
  seeded: true,
};

export function draw({ seed = 23 } = {}) {
  const r = rng(seed);
  r();
  const sx = 120 + r() * 160;
  const sy = 120 + r() * 60;
  const R = 70 + r() * 30;
  const hue = Math.floor(r() * 3);
  // Picture as RGB in 0..1: background gradient, a shaded sphere with a highlight and a shadow.
  const base = [
    [0.86, 0.18, 0.14],
    [0.12, 0.36, 0.72],
    [0.95, 0.72, 0.1],
  ][hue];
  const bg = (x, y) => {
    const t = y / 300;
    return [0.93 - 0.2 * t, 0.95 - 0.12 * t, 0.98 - 0.04 * t];
  };
  const pic = (x, y) => {
    const dx = (x - sx) / R;
    const dy = (y - sy) / R;
    const d2 = dx * dx + dy * dy;
    if (d2 < 1) {
      const nz = Math.sqrt(1 - d2);
      const lam = Math.max(0, -0.5 * dx - 0.6 * dy + 0.62 * nz);
      const spec = Math.pow(Math.max(0, lam), 18);
      return base.map((c) => Math.min(1, c * (0.18 + 0.9 * lam) + spec * 0.8));
    }
    const shx = (x - sx - R * 0.35) / (R * 1.1);
    const shy = (y - sy - R * 0.95) / (R * 0.28);
    const sh = Math.max(0, 1 - Math.sqrt(shx * shx + shy * shy));
    return bg(x, y).map((c) => c * (1 - 0.55 * sh));
  };
  const cmyk = ([R1, G, B]) => {
    const k = 1 - Math.max(R1, G, B);
    if (k >= 0.999) return [0, 0, 0, 1];
    return [(1 - R1 - k) / (1 - k), (1 - G - k) / (1 - k), (1 - B - k) / (1 - k), k * 0.85];
  };
  const step = 9;
  const inks = [
    ["#00a0e0", 15],
    ["#e4007c", 75],
    ["#ffe600", 0],
    ["#1a1a1a", 45],
  ];
  const layers = inks.map(([color, angle], ch) => {
    const a = (angle * Math.PI) / 180;
    const ca = Math.cos(a);
    const sa = Math.sin(a);
    let dots = "";
    for (let u = -260; u < 260; u += step)
      for (let v = -260; v < 260; v += step) {
        const x = 200 + u * ca - v * sa;
        const y = 150 + u * sa + v * ca;
        if (x < -4 || x > 404 || y < -4 || y > 304) continue;
        const val = cmyk(pic(x, y))[ch];
        const rad = step * Math.sqrt(val / Math.PI) * 1.05;
        if (rad > 0.6) dots += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(rad)}"/>`;
      }
    return `<g fill="${color}" style="mix-blend-mode:multiply">${dots}</g>`;
  });
  return `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="300" fill="#fff"/><g style="isolation:isolate">${layers.join("")}</g></svg>`;
}
