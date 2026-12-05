// Homage to the Square after Josef Albers (series from 1950): three or four squares nested on a
// grid, centred left to right but moved down, so the side margins are two units, the top three and
// the bottom one. Colours of one family next to each other, as Albers studied their interaction.
import { rng, f1 } from "./rng.js";

export const meta = {
  slug: "albers",
  title: "Hommage an das Quadrat",
  origin: "Josef Albers, Serie ab 1950",
  rules: [
    "Drei oder vier Quadrate, ineinander",
    "Waagrecht zentriert, nach unten gerückt: oben drei Teile, seitlich zwei, unten einer",
    "Flache Farben einer Familie, ohne Linien",
  ],
  seeded: true,
  note: "Farben generiert, kein bestimmtes Bild",
};

const hsl = (h, s, l) => `hsl(${f1(((h % 360) + 360) % 360)} ${f1(s)}% ${f1(l)}%)`;

export function draw({ seed = 9 } = {}) {
  const r = rng(seed);
  const four = r() < 0.6;
  const n = four ? 4 : 3;
  const S = 250;
  const X = 200 - S / 2;
  const Y = 25;
  // Unit: four squares on a 20-unit side step by 4 units (2 each side), three squares by 6.
  const u = S / 20;
  const step = four ? 2 : 3;
  const h = r() * 360;
  const drift = (r() < 0.5 ? -1 : 1) * (4 + r() * 14);
  const light = r() < 0.5;
  let out = "";
  for (let i = 0; i < n; i++) {
    const side = S - i * 2 * step * u;
    const x = X + i * step * u;
    const y = Y + i * step * u * 1.5;
    const l = light ? 40 + i * 9 : 76 - i * 10;
    const s = 22 + r() * 30;
    out += `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(side)}" height="${f1(side)}" fill="${hsl(h + i * drift, s, l)}"/>`;
  }
  return `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="300" fill="#e9e7e1"/>${out}</svg>`;
}
