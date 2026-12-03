// Quipu: pendant cords hang from a main cord; knots record numbers in base ten. Clusters of single
// knots mark tens and hundreds, a long knot with n turns marks the units, an empty place is zero.
// A top cord carries the sum of the pendants. Numbers are generated; the sum is computed.
import { rng, f1 } from "./rng.js";

export const meta = {
  slug: "quipu",
  title: "Quipu",
  origin: "Knotenschnüre der Inka, Andenraum, bis ins 16. Jahrhundert",
  rules: [
    "Hängeschnüre an einer Hauptschnur",
    "Position ist die Stelle, Knotenzahl die Ziffer",
    "Einer als Langknoten, die Summe auf der Deckschnur",
  ],
  seeded: true,
};
const DYES = ["#b5793a", "#7a4a2a", "#c9a46a", "#5d6b3a", "#9c3b2b", "#d8c7a3", "#4b3b2e"];
const INK = "#2a211a";

function singles(x, y, n) {
  let s = "";
  const top = y - ((n - 1) * 3.4) / 2;
  for (let i = 0; i < n; i++)
    s += `<ellipse cx="${x}" cy="${f1(top + i * 3.4)}" rx="3.3" ry="2" fill="${INK}"/>`;
  return s;
}
function units(x, y, n) {
  if (n === 0) return "";
  if (n === 1)
    return `<circle cx="${x}" cy="${y - 2.6}" r="2.6" fill="none" stroke="${INK}" stroke-width="1.6"/><circle cx="${x}" cy="${y + 2.6}" r="2.6" fill="none" stroke="${INK}" stroke-width="1.6"/>`;
  const len = 5 + n * 2.6;
  let turns = "";
  for (let i = 1; i < n; i++)
    turns += `<path d="M${x - 3} ${f1(y - len / 2 + i * 2.6 + 1)}l6 -2" stroke="#e9dfc9" stroke-width=".9"/>`;
  return `<rect x="${x - 3.3}" y="${f1(y - len / 2)}" width="6.6" height="${f1(len)}" rx="3" fill="${INK}"/>${turns}`;
}

export function draw({ seed = 9 } = {}) {
  const r = rng(seed);
  const M = 116;
  const values = Array.from({ length: 9 }, () => Math.floor(r() * 96) + 3);
  const total = values.reduce((a, b) => a + b, 0);
  let cords = "";
  values.forEach((v, i) => {
    const x = 44 + i * 33;
    const c = DYES[i % DYES.length];
    const sway = (r() - 0.5) * 8;
    cords += `<path d="M${x} ${M}Q${f1(x + sway)} 200 ${f1(x + sway * 0.6)} 266" stroke="${c}" stroke-width="3.2" fill="none" stroke-linecap="round"/>`;
    cords += singles(x, 156, Math.floor(v / 10)) + units(x, 212, v % 10);
    cords += `<text x="${x}" y="286" text-anchor="middle" font-family="Geist Mono, monospace" font-size="10.5" fill="#3d342b">${v}</text>`;
  });
  const tx = 360;
  const h = Math.floor(total / 100);
  const t = Math.floor(total / 10) % 10;
  const u = total % 10;
  const top = `<path d="M${tx} ${M}V16" stroke="#9c3b2b" stroke-width="3.2" stroke-linecap="round"/>${singles(tx, 96, h)}${singles(tx, 64, t)}${units(tx, 34, u)}
    <text x="${tx - 12}" y="${M + 18}" text-anchor="end" font-family="Geist Mono, monospace" font-size="10.5" fill="#3d342b">Σ ${total}</text>`;
  return `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="300" fill="#f1e9d6"/>
    ${cords}${top}
    <path d="M20 ${M}Q200 ${M - 8} 384 ${M}" stroke="#6b4a2a" stroke-width="6" fill="none" stroke-linecap="round"/></svg>`;
}
