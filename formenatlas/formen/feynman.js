// Feynman diagram: electron–positron annihilation into a muon pair via a photon.
// Fermions as straight lines with arrows, the photon as a wavy line, time runs left to right.
export const meta = {
  slug: "feynman",
  title: "Feynman-Diagramm",
  origin: "Richard Feynman, 1948",
  rules: [
    "Fermionen gerade, Pfeil in Richtung der Ladung",
    "Photon als Welle, Gluon als Spirale",
    "Zeit läuft von links nach rechts",
  ],
};

function arrowLine(x1, y1, x2, y2, reverse) {
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI + (reverse ? 180 : 0);
  return `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="#1a1a1a" stroke-width="3"/>
    <path d="M-7 -6L5 0L-7 6Z" fill="#1a1a1a" transform="translate(${mx} ${my}) rotate(${a})"/>`;
}

export function draw() {
  let wave = "M150 150";
  for (let x = 150; x < 250; x += 10) wave += `q2.5 -10 5 0t5 0`;
  const label = (x, y, t) =>
    `<text x="${x}" y="${y}" font-family="Crimson Pro, serif" font-style="italic" font-size="22" fill="#1a1a1a">${t}</text>`;
  return `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="300" fill="#fbfaf6"/>
    ${arrowLine(50, 50, 150, 150, false)}
    ${arrowLine(50, 250, 150, 150, true)}
    ${arrowLine(250, 150, 350, 50, false)}
    ${arrowLine(250, 150, 350, 250, true)}
    <path d="${wave}" fill="none" stroke="#1a1a1a" stroke-width="2.5"/>
    <circle cx="150" cy="150" r="4" fill="#1a1a1a"/><circle cx="250" cy="150" r="4" fill="#1a1a1a"/>
    ${label(30, 42, "e⁻")}${label(30, 278, "e⁺")}${label(352, 42, "μ⁻")}${label(352, 278, "μ⁺")}${label(190, 130, "γ")}
    <path d="M60 290H340" stroke="#888" stroke-width="1.2"/><path d="M332 286l8 4-8 4" fill="none" stroke="#888" stroke-width="1.2"/>
    <text x="200" y="286" text-anchor="middle" font-family="Source Sans 3, sans-serif" font-size="11" fill="#666">Zeit</text></svg>`;
}
