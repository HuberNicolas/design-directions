// Tile map of the 26 Swiss cantons for a popular vote: one square per canton in rough geographic
// position, colour by yes share, and the cantons' majority counted with half-cantons as halves.
import { rng } from "./rng.js";

export const meta = {
  slug: "kantonskarte",
  title: "Abstimmungskarte",
  origin: "Kachelkarte der 26 Kantone; Volks- und Ständemehr seit 1848",
  rules: [
    "Eine gleich grosse Kachel pro Kanton, Lage nur ungefähr",
    "Farbe nach Ja-Anteil, Mitte bei 50 %",
    "Ständemehr: sechs Kantone zählen halb",
  ],
  seeded: true,
  note: "Resultate erfunden",
};

// [abbreviation, column, row]
const TILES = [
  ["BS", 3, 0],
  ["SH", 5, 0],
  ["TG", 6, 0],
  ["JU", 2, 1],
  ["BL", 3, 1],
  ["AG", 4, 1],
  ["ZH", 5, 1],
  ["AR", 6, 1],
  ["AI", 7, 1],
  ["NE", 1, 2],
  ["SO", 2, 2],
  ["LU", 3, 2],
  ["ZG", 4, 2],
  ["SZ", 5, 2],
  ["SG", 6, 2],
  ["FR", 1, 3],
  ["BE", 2, 3],
  ["OW", 3, 3],
  ["NW", 4, 3],
  ["UR", 5, 3],
  ["GL", 6, 3],
  ["GR", 7, 3],
  ["GE", 0, 4],
  ["VD", 1, 4],
  ["VS", 3, 4],
  ["TI", 5, 4],
];
const HALF = new Set(["OW", "NW", "BS", "BL", "AR", "AI"]);

// Diverging scale: orange for no, teal for yes, pale at 50 %.
function colour(p) {
  const t = Math.max(-1, Math.min(1, (p - 50) / 22));
  const mix = (a, b, k) => a.map((v, i) => Math.round(v + (b[i] - v) * k));
  const mid = [238, 234, 224];
  const c = t >= 0 ? mix(mid, [20, 104, 96], t) : mix(mid, [184, 82, 24], -t);
  return [`rgb(${c.join(",")})`, Math.abs(t) > 0.55];
}
const half = (v) => `${Math.floor(v)}${v % 1 ? "½" : ""}`;

export function draw({ seed = 8 } = {}) {
  const r = rng(seed);
  const bias = (r() - 0.5) * 16;
  const S = 42;
  const X = 32;
  const Y = 26;
  let yes = 0;
  let no = 0;
  const tiles = TILES.map(([k, c, row]) => {
    const p = Math.max(
      22,
      Math.min(78, 50 + bias + (c - 3.5) * (r() - 0.3) * 3 + (r() - 0.5) * 22),
    );
    const w = HALF.has(k) ? 0.5 : 1;
    if (p >= 50) yes += w;
    else no += w;
    const [fill, dark] = colour(p);
    const ink = dark ? "#ffffff" : "#1d1d1b";
    const x = X + c * (S + 2);
    const y = Y + row * (S + 2);
    return `<rect x="${x}" y="${y}" width="${S}" height="${S}" rx="3" fill="${fill}"/>
      <text x="${x + S / 2}" y="${y + 19}" text-anchor="middle" font-family="Inter Tight, sans-serif" font-weight="700" font-size="12.5" fill="${ink}">${k}</text>
      <text x="${x + S / 2}" y="${y + 33}" text-anchor="middle" font-family="Geist Mono, monospace" font-size="10" fill="${ink}">${Math.round(p)}%</text>`;
  }).join("");
  return `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="300" fill="#faf8f3"/>${tiles}
    <text x="${X}" y="${Y + 5 * (S + 2) + 22}" font-family="Source Sans 3, sans-serif" font-size="13" fill="#1d1d1b">Ständemehr: <tspan font-weight="700">${half(yes)} Ja</tspan> zu ${half(no)} Nein</text></svg>`;
}
