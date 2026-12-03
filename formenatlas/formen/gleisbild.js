// Track diagram of a relay interlocking (Spurplanstellwerk): a dark tiled panel, tracks as lines,
// the set route lit yellow, an occupied section red, signals as small lamps.
export const meta = {
  slug: "gleisbild",
  title: "Gleisbild",
  origin: "Spurplan-Stelltisch, Relaisstellwerke ab den 1950er-Jahren",
  rules: [
    "Gleise im Raster der Stelltisch-Kacheln",
    "Fahrstrasse gelb, besetzt rot, frei grau",
    "Signale als Lampen am Gleisende",
  ],
};

const T = 25; // tile size
export function draw() {
  let tiles = "";
  for (let x = 0; x < 400; x += T)
    for (let y = 0; y < 300; y += T)
      tiles += `<rect x="${x + 1}" y="${y + 1}" width="${T - 2}" height="${T - 2}" fill="#45494d"/>`;
  const grey = "#bfc4c8";
  const tracks = [
    ["M0 112.5H400", grey],
    ["M0 187.5H400", grey],
    ["M100 112.5L175 187.5", grey],
    ["M225 187.5L300 112.5", grey],
    ["M125 262.5H275L300 237.5", grey],
    ["M75 187.5L150 262.5", grey],
  ];
  const route = "M0 112.5H100L175 187.5H400";
  const occupied = "M275 112.5H375";
  const signals = [
    [60, 100, "#3ccf6e"],
    [340, 175, "#e23b2e"],
    [200, 250, "#e23b2e"],
    [60, 175, "#3ccf6e"],
  ];
  return `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="300" fill="#2b2e31"/>${tiles}
    ${tracks.map(([d, c]) => `<path d="${d}" stroke="${c}" stroke-width="5" fill="none"/>`).join("")}
    <path d="${route}" stroke="#ffd23c" stroke-width="5" fill="none"/>
    <path d="${occupied}" stroke="#e23b2e" stroke-width="5" fill="none"/>
    ${signals.map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="5" fill="${c}" stroke="#111" stroke-width="1.5"/>`).join("")}
    ${[
      [25, 88, "1"],
      [25, 212, "2"],
      [175, 286, "3"],
    ]
      .map(
        ([x, y, n]) =>
          `<rect x="${x}" y="${y - 12}" width="22" height="16" fill="#1f2124"/><text x="${x + 11}" y="${y}" text-anchor="middle" font-family="Geist Mono, monospace" font-size="11" fill="#e8eaec">${n}</text>`,
      )
      .join("")}
  </svg>`;
}
