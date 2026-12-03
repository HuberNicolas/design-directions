// Truchet tiles (Smith's quarter-circle variant): every tile holds two arcs and has only two
// orientations, yet the plane fills with endless meandering paths.
import { rng } from "./rng.js";

export const meta = {
  slug: "truchet",
  title: "Truchet-Kacheln",
  origin: "Sébastien Truchet, 1704; Viertelkreis-Variante C. S. Smith, 1987",
  rules: [
    "Eine Kachel, zwei Lagen",
    "Zwei Viertelkreise verbinden Kantenmitten",
    "Zufall pro Kachel, Ordnung im Ganzen",
  ],
  seeded: true,
};

export function draw({ seed = 12 } = {}) {
  const r = rng(seed);
  const T = 25;
  const h = T / 2;
  let d = "";
  for (let y = 0; y < 300; y += T)
    for (let x = 0; x < 400; x += T) {
      if (r() < 0.5)
        d += `M${x + h} ${y}A${h} ${h} 0 0 1 ${x} ${y + h}M${x + T} ${y + h}A${h} ${h} 0 0 0 ${x + h} ${y + T}`;
      else
        d += `M${x + h} ${y}A${h} ${h} 0 0 0 ${x + T} ${y + h}M${x} ${y + h}A${h} ${h} 0 0 1 ${x + h} ${y + T}`;
    }
  return `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="300" fill="#efe9dc"/><path d="${d}" fill="none" stroke="#1d2433" stroke-width="5.5" stroke-linecap="round"/></svg>`;
}
