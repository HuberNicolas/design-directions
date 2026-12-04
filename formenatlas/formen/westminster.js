// Westminster seating: government and opposition face each other on two long benches, the chair
// sits at the head, neutral members on the cross benches at the far end. One square per seat,
// parties as solid blocks. Parties and seats invented.
import { rng } from "./rng.js";

export const meta = {
  slug: "westminster",
  title: "Westminster-Bänke",
  origin: "Sitzordnung des britischen Unterhauses; Parlamente nach seinem Vorbild",
  rules: [
    "Regierung und Opposition sitzen sich gegenüber",
    "Ein Quadrat pro Sitz, Fraktionen als Blöcke",
    "Vorsitz am Kopfende, Neutrale auf den Querbänken",
  ],
  seeded: true,
  note: "Fraktionen und Sitze erfunden",
};

const GOV = ["#24508c", "#5b8cc7"];
const OPP = ["#b2332b", "#e0912f", "#3f8a5a", "#7d5aa6"];
const CROSS = "#8a8a84";

const S = 10.6;
const ROWS = 4;

// One bench block: seats fill column by column, ROWS deep, away from the floor.
function block(seats, colours, x0, yFloor, dir) {
  let out = "";
  let k = 0;
  seats.forEach((n, p) => {
    for (let i = 0; i < n; i++, k++) {
      const col = Math.floor(k / ROWS);
      const row = k % ROWS;
      const y = dir < 0 ? yFloor - (row + 1) * S : yFloor + row * S;
      out += `<rect x="${(x0 + col * S).toFixed(1)}" y="${y.toFixed(1)}" width="${S - 1.6}" height="${S - 1.6}" fill="${colours[p]}"/>`;
    }
  });
  return out;
}

export function draw({ seed = 5 } = {}) {
  const r = rng(seed);
  const total = 160;
  const gov = Math.round(total * (0.5 + r() * 0.1));
  const cross = 4 + Math.floor(r() * 6);
  const opp = total - gov - cross;
  const govSplit = r() < 0.5 ? [gov] : [Math.round(gov * 0.82), gov - Math.round(gov * 0.82)];
  const nOpp = 2 + Math.floor(r() * 3);
  const w = Array.from({ length: nOpp }, (_, i) => (i === 0 ? 3 : 0.4 + r()));
  const sw = w.reduce((a, b) => a + b, 0);
  const oppSplit = w.map((x) => Math.floor((x / sw) * opp));
  oppSplit[0] += opp - oppSplit.reduce((a, b) => a + b, 0);
  const cols = Math.ceil(Math.max(gov, opp) / ROWS);
  const X0 = 62;
  const floorW = cols * S;
  const top = 126;
  const bottom = 174;
  const xc = X0 + floorW + 14;
  const crossBlock = Array.from(
    { length: cross },
    (_, i) =>
      `<rect x="${(xc + Math.floor(i / 5) * S).toFixed(1)}" y="${(top + 0.8 + (i % 5) * S).toFixed(1)}" width="${S - 1.6}" height="${S - 1.6}" fill="${CROSS}"/>`,
  ).join("");
  const label = (x, y, t, n) =>
    `<text x="${x}" y="${y}" font-family="Source Sans 3, sans-serif" font-size="11.5" fill="#1d1d1b"><tspan font-weight="700">${t}</tspan> ${n}</text>`;
  return `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="300" fill="#f5f4ef"/>
    <rect x="${X0 - 4}" y="${top}" width="${floorW + 8}" height="${bottom - top}" fill="#e3dfcf"/>
    <rect x="${X0 + floorW / 2 - 22}" y="${top + 14}" width="44" height="16" fill="#cfc8b0"/>
    <rect x="30" y="${top + 12}" width="18" height="20" rx="2" fill="#1d1d1b"/>
    <text x="39" y="${bottom + 14}" text-anchor="middle" font-family="Source Sans 3, sans-serif" font-size="10" fill="#55524b">Vorsitz</text>
    ${block(govSplit, GOV, X0, top, -1)}${block(oppSplit, OPP, X0, bottom, 1)}${crossBlock}
    ${label(X0, top - ROWS * S - 10, "Regierung", gov)}${label(X0, bottom + ROWS * S + 20, "Opposition", opp)}
    <text x="${xc}" y="${top - 6}" font-family="Source Sans 3, sans-serif" font-size="10" fill="#55524b">Quer ${cross}</text>
    <text x="${X0}" y="282" font-family="Source Sans 3, sans-serif" font-size="11" fill="#55524b">${total} Sitze · Mehrheit ${total / 2 + 1}</text></svg>`;
}
