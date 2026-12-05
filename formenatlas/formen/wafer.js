// Wafer map: a silicon wafer with a notch, only whole dies inside the edge exclusion, each die
// coloured by its test bin. Failures come in patterns, as in a fab: an edge ring, a scratch and a
// cluster. The reticle field (several dies exposed at once) shows as a heavier grid.
import { rng, f1 } from "./rng.js";

export const meta = {
  slug: "wafer",
  title: "Wafer-Karte",
  origin: "Halbleiterfertigung, Wafer-Test seit den 1960er-Jahren",
  rules: [
    "Nur ganze Chips innerhalb des Randausschlusses",
    "Die Kerbe zeigt die Kristallrichtung",
    "Fehler kommen in Mustern: Rand, Kratzer, Haufen",
  ],
  seeded: true,
  note: "Messwerte erfunden",
};

const BINS = [
  ["Gut", "#4f9a6a"],
  ["Leckstrom", "#e0a43a"],
  ["Funktion", "#c8463a"],
  ["Parametrisch", "#7a5aa8"],
];

export function draw({ seed = 67 } = {}) {
  const r = rng(seed);
  r();
  const cx = 160;
  const cy = 150;
  const R = 132;
  const edge = R - 6;
  const dw = 14 + Math.floor(r() * 3) * 2;
  const dh = dw + (r() < 0.5 ? 0 : 4);
  const fx = 3;
  const fy = 2;
  const ox = (r() - 0.5) * dw;
  const oy = (r() - 0.5) * dh;
  // Scratch: a line across, cluster: a blob.
  const sa = r() * Math.PI;
  const so = (r() - 0.5) * R;
  const kx = cx + (r() - 0.5) * R;
  const ky = cy + (r() - 0.5) * R;
  const kr = 18 + r() * 18;
  let dies = "";
  let good = 0;
  let total = 0;
  for (let j = -12; j <= 12; j++)
    for (let i = -12; i <= 12; i++) {
      const x = cx + ox + i * dw;
      const y = cy + oy + j * dh;
      const corners = [
        [x, y],
        [x + dw, y],
        [x, y + dh],
        [x + dw, y + dh],
      ];
      if (!corners.every(([px, py]) => Math.hypot(px - cx, py - cy) < edge)) continue;
      const mx = x + dw / 2 - cx;
      const my = y + dh / 2 - cy;
      const d = Math.hypot(mx, my);
      let bin = 0;
      if (d > edge - dw * 1.6 && r() < 0.45) bin = 1;
      if (Math.abs(mx * Math.sin(sa) - my * Math.cos(sa) - so) < dw * 0.6) bin = 2;
      if (Math.hypot(mx + cx - kx, my + cy - ky) < kr && r() < 0.8) bin = 3;
      if (bin === 0 && r() < 0.03) bin = 2;
      total++;
      if (!bin) good++;
      dies += `<rect x="${f1(x + 0.6)}" y="${f1(y + 0.6)}" width="${dw - 1.2}" height="${dh - 1.2}" fill="${BINS[bin][1]}"/>`;
    }
  let reticle = "";
  for (let i = -12; i <= 12; i += fx) reticle += `M${f1(cx + ox + i * dw)} 0V300`;
  for (let j = -12; j <= 12; j += fy) reticle += `M0 ${f1(cy + oy + j * dh)}H320`;
  const legend = BINS.map(
    ([name, c], i) =>
      `<rect x="306" y="${104 + i * 22}" width="12" height="12" fill="${c}"/><text x="324" y="${114 + i * 22}" font-family="Source Sans 3, sans-serif" font-size="11" fill="#2a2d31">${name}</text>`,
  ).join("");
  return `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="300" fill="#eef0f2"/>
    <defs><clipPath id="fa-wafer-clip"><circle cx="${cx}" cy="${cy}" r="${R}"/></clipPath></defs>
    <circle cx="${cx}" cy="${cy}" r="${R}" fill="#c9ced6" stroke="#8a929c" stroke-width="1.2"/>
    <circle cx="${cx}" cy="${cy}" r="${edge}" fill="none" stroke="#a7aeb7" stroke-dasharray="3 3"/>
    ${dies}<path d="${reticle}" stroke="#2a2d31" stroke-width="0.9" clip-path="url(#fa-wafer-clip)"/>
    <path d="M${cx - 6} ${cy + R + 1}L${cx} ${cy + R - 7}L${cx + 6} ${cy + R + 1}Z" fill="#eef0f2" stroke="#8a929c"/>
    ${legend}
    <text x="306" y="60" font-family="Source Sans 3, sans-serif" font-weight="700" font-size="22" fill="#2a2d31">${Math.round((100 * good) / total)} %</text>
    <text x="306" y="76" font-family="Source Sans 3, sans-serif" font-size="10" fill="#5a6068">Ausbeute</text><text x="306" y="88" font-family="Source Sans 3, sans-serif" font-size="10" fill="#5a6068">${total} Chips</text></svg>`;
}
