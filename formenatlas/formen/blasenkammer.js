// Bubble chamber photograph: charged particles leave trails of bubbles, the magnetic field bends
// them, slow electrons curl into tight spirals, pairs curl in opposite directions.
import { rng, f1 } from "./rng.js";

export const meta = {
  slug: "blasenkammer",
  title: "Blasenkammer",
  origin: "Donald Glaser, 1952; grosse Kammern am CERN und in Berkeley",
  rules: [
    "Spuren aus Bläschen, nicht aus Linien",
    "Krümmung zeigt Ladung und Impuls",
    "Energieverlust zieht die Bahn zur Spirale",
  ],
  seeded: true,
};

function track(r, x, y, a, k, dk, n, step = 2.6) {
  let d = "";
  for (let i = 0; i < n; i++) {
    if (x < -5 || x > 405 || y < -5 || y > 305) break;
    if (r() > 0.12) d += `M${f1(x)} ${f1(y)}h0`;
    a += k;
    k *= 1 + dk;
    x += Math.cos(a) * step;
    y += Math.sin(a) * step;
  }
  return d;
}

export function draw({ seed = 13 } = {}) {
  const r = rng(seed);
  let d = "";
  const beams = [];
  for (let i = 0; i < 7; i++) {
    const y = 30 + i * 38 + (r() - 0.5) * 16;
    const k = (r() - 0.5) * 0.0008;
    beams.push([y, k]);
    d += track(r, 0, y, 0, k, 0, 200);
  }
  for (let v = 0; v < 3; v++) {
    const [by] = beams[1 + Math.floor(r() * 5)];
    const vx = 90 + r() * 220;
    const vy = by;
    const prongs = 3 + Math.floor(r() * 3);
    for (let p = 0; p < prongs; p++) {
      const a = (r() - 0.5) * 2.2;
      const k = (r() < 0.5 ? -1 : 1) * (0.004 + r() * 0.02);
      d += track(r, vx, vy, a, k, 0.002 + r() * 0.01, 260);
    }
  }
  const px = 120 + r() * 160;
  const py = 120 + r() * 60;
  const pa = r() * Math.PI * 2;
  d += track(r, px, py, pa, 0.03, 0.012, 300, 2.2) + track(r, px, py, pa, -0.03, 0.012, 300, 2.2);
  let fid = "";
  for (let i = 1; i < 4; i++)
    for (let j = 1; j < 3; j++)
      fid += `<path d="M${i * 100 - 5} ${j * 100}h10M${i * 100} ${j * 100 - 5}v10" stroke="#8c8f88" stroke-width="1"/>`;
  return `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="300" fill="#e6e4dc"/>${fid}
    <path d="${d}" stroke="#1d1e1c" stroke-width="1.9" stroke-linecap="round" fill="none"/></svg>`;
}
