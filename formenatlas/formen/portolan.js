// Portolan chart: sixteen wind roses on a circle around a central rose, each sending out
// 32 rhumb lines; principal winds black, half winds green, quarter winds red. The coast and
// harbour names are invented; names stand at right angles to the coast, written inland.
import { rng, f1 } from "./rng.js";

export const meta = {
  slug: "portolan",
  title: "Portolankarte",
  origin: "Portolankarten des Mittelmeers, ab dem 13. Jahrhundert",
  rules: [
    "32 Windrichtungen ab 16 Rosen auf einem Kreis",
    "Hauptwinde schwarz, Halbwinde grün, Viertelwinde rot",
    "Ortsnamen senkrecht zur Küste, landeinwärts",
  ],
  seeded: true,
  note: "Küste und Ortsnamen erfunden",
};
const NAMES = [
  "Porto Sal",
  "Cavo Bru",
  "Lamira",
  "S. Cosma",
  "Tarsena",
  "Molara",
  "Capo Vel",
  "Rivola",
  "Ancisa",
  "Belforte",
];

export function draw({ seed = 10 } = {}) {
  const r = rng(seed);
  const cx = 200;
  const cy = 150;
  const RR = 120;
  const centres = [
    [cx, cy],
    ...Array.from({ length: 16 }, (_, i) => [
      cx + RR * Math.cos((i * Math.PI) / 8),
      cy + RR * Math.sin((i * Math.PI) / 8),
    ]),
  ];
  const col = (k) => (k % 4 === 0 ? "#3b2a1a" : k % 2 === 0 ? "#3f7a3a" : "#b03a2e");
  let lines = { "#3b2a1a": "", "#3f7a3a": "", "#b03a2e": "" };
  for (const [x, y] of centres)
    for (let k = 0; k < 32; k++) {
      const a = (k * Math.PI) / 16;
      lines[col(k)] +=
        `M${f1(x)} ${f1(y)}L${f1(x + 520 * Math.cos(a))} ${f1(y + 520 * Math.sin(a))}`;
    }
  const lineSvg = Object.entries(lines)
    .map(([c, d]) => `<path d="${d}" stroke="${c}" stroke-width="0.45" opacity=".75"/>`)
    .join("");
  // Coast: a ragged line across the upper part, land above it.
  const coast = [];
  let y = 70 + r() * 30;
  for (let x = -10; x <= 410; x += 6) {
    y += (r() - 0.5) * 10 + Math.sin(x / 37 + seed) * 1.5;
    y = Math.max(30, Math.min(130, y));
    coast.push([x, y]);
  }
  const coastD = coast.map(([x, yy]) => `${x} ${f1(yy)}`).join("L");
  let names = "";
  for (let i = 0; i < 7; i++) {
    const idx = 4 + Math.floor(((i + r() * 0.6) * (coast.length - 8)) / 7);
    const [x1, y1] = coast[idx - 1];
    const [x2, y2] = coast[idx + 1];
    const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI - 90;
    const [x, yy] = coast[idx];
    names += `<text transform="translate(${x} ${f1(yy - 3)}) rotate(${f1(a)})" font-family="Crimson Pro, serif" font-style="italic" font-size="9.5" fill="${i % 3 === 0 ? "#b03a2e" : "#3b2a1a"}">${NAMES[(i + seed) % NAMES.length]}</text>`;
  }
  const rose = Array.from({ length: 8 }, (_, i) => {
    const a = (i * Math.PI) / 4 - Math.PI / 2;
    const l = i % 2 === 0 ? 30 : 18;
    const tip = [cx + l * Math.cos(a), cy + l * Math.sin(a)];
    const s1 = [cx + 5 * Math.cos(a - Math.PI / 2), cy + 5 * Math.sin(a - Math.PI / 2)];
    const s2 = [cx + 5 * Math.cos(a + Math.PI / 2), cy + 5 * Math.sin(a + Math.PI / 2)];
    return `<path d="M${cx} ${cy}L${s1.map(f1).join(" ")}L${tip.map(f1).join(" ")}Z" fill="${i % 2 ? "#3f7a3a" : "#3b2a1a"}"/><path d="M${cx} ${cy}L${s2.map(f1).join(" ")}L${tip.map(f1).join(" ")}Z" fill="#efe2c4" stroke="#3b2a1a" stroke-width=".6"/>`;
  }).join("");
  return `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="300" fill="#efe2c4"/>${lineSvg}
    <path d="M-10 -10L${coastD}L410 -10Z" fill="#e6d3ad" stroke="#5a3f22" stroke-width="1.4"/>
    ${names}${rose}<path d="M${cx} ${cy - 34}l-4 -8h8z" fill="#b03a2e"/></svg>`;
}
