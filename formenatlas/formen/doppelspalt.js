// Double slit: a plane wave hits two slits, two circular waves spread behind them and overlap.
// Where crests meet crests the screen is bright, where crests meet troughs it stays dark. The
// pattern on the screen is computed from the drawn geometry: path difference for the fringes, slit
// width for the envelope. The seed picks the colour, and with it the wavelength.
import { rng, f1 } from "./rng.js";

export const meta = {
  slug: "doppelspalt",
  title: "Doppelspalt",
  origin: "Thomas Young, 1801; mit einzelnen Elektronen Tonomura, 1989",
  rules: [
    "Zwei Wellen aus zwei Spalten überlagern sich",
    "Hell, wo der Wegunterschied ein Vielfaches der Wellenlänge ist",
    "Längere Wellen, breitere Streifen",
  ],
  seeded: true,
};

const LIGHT = [
  [450, 8, "#5b7cfa"],
  [532, 9.5, "#46c75a"],
  [650, 11.5, "#f0524f"],
];

export function draw({ seed = 14 } = {}) {
  const r = rng(seed);
  r();
  const [nm, lam, col] = LIGHT[Math.floor(r() * LIGHT.length)];
  const bx = 110;
  const d = 34;
  const a = 5;
  const sy = [150 - d / 2, 150 + d / 2];
  const sx = 300;
  let plane = "";
  for (let x = bx - lam; x > 10; x -= lam) plane += `M${f1(x)} 30V270`;
  let rings = "";
  for (const y of sy)
    for (let k = 1; k * lam < 260; k++)
      rings += `<circle cx="${bx}" cy="${y}" r="${f1(k * lam)}"/>`;
  // Intensity on the screen from the actual distances to both slits.
  const I = (y) => {
    const d1 = Math.hypot(sx - bx, y - sy[0]);
    const d2 = Math.hypot(sx - bx, y - sy[1]);
    const sin = (y - 150) / Math.hypot(sx - bx, y - 150);
    const b = (Math.PI * a * sin) / lam;
    const env = b === 0 ? 1 : (Math.sin(b) / b) ** 2;
    return Math.cos((Math.PI * (d1 - d2)) / lam) ** 2 * env;
  };
  let band = "";
  let curve = "";
  for (let y = 20; y <= 280; y += 1) {
    const v = I(y);
    band += `<rect x="${sx + 4}" y="${y - 0.5}" width="14" height="1.2" fill="${col}" opacity="${v.toFixed(2)}"/>`;
    curve += `${y === 20 ? "M" : "L"}${f1(sx + 26 + v * 64)} ${y}`;
  }
  return `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="300" fill="#0d1117"/>
    <defs><clipPath id="fa-doppelspalt-room"><rect x="${bx}" y="0" width="${sx - bx}" height="300"/></clipPath></defs>
    <path d="${plane}" stroke="${col}" stroke-width="1.2" opacity="0.7"/>
    <g fill="none" stroke="${col}" stroke-width="1" opacity="0.5" clip-path="url(#fa-doppelspalt-room)">${rings}</g>
    <path d="M${bx} 20V${sy[0] - a / 2}M${bx} ${sy[0] + a / 2}V${sy[1] - a / 2}M${bx} ${sy[1] + a / 2}V280" stroke="#c9d1d9" stroke-width="4"/>
    <path d="M${sx} 20V280" stroke="#c9d1d9" stroke-width="2"/>${band}
    <path d="M${sx + 26} 20V280" stroke="#3b434d" stroke-width="0.8"/>
    <path d="${curve}" fill="none" stroke="#c9d1d9" stroke-width="1.2"/>
    <text x="14" y="292" font-family="Source Sans 3, sans-serif" font-size="10" fill="#8b949e">λ = ${nm} nm, Massstab frei</text></svg>`;
}
