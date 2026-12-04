// Solar spectrum with Fraunhofer absorption lines: the continuous rainbow from 380 to 700 nm,
// crossed by dark lines where elements in the Sun's atmosphere absorb light.
export const meta = {
  slug: "spektrallinien",
  title: "Spektrallinien",
  origin: "Joseph von Fraunhofer, Sonnenspektrum, 1814",
  rules: [
    "Wellenlänge von links nach rechts, Violett bis Rot",
    "Dunkle Linien an festen Stellen, mit Buchstaben benannt",
    "Breite und Schwärze zeigen die Stärke",
  ],
};

// Fraunhofer lines in nm (B to K; A at 759 nm lies outside the visible band shown).
const LINES = [
  ["B", 686.7, 1.2],
  ["C", 656.3, 1.6],
  ["D", 589.3, 2.2],
  ["E", 527.0, 1.2],
  ["b", 517.3, 1.4],
  ["F", 486.1, 1.6],
  ["G", 430.8, 1.4],
  ["H", 396.8, 2.4],
  ["K", 393.4, 2.4],
];

// Approximate visible colour for a wavelength (after Dan Bruton's piecewise mapping).
function rgb(l) {
  let r = 0;
  let g = 0;
  let b = 0;
  if (l < 440) [r, g, b] = [(440 - l) / 60, 0, 1];
  else if (l < 490) [r, g, b] = [0, (l - 440) / 50, 1];
  else if (l < 510) [r, g, b] = [0, 1, (510 - l) / 20];
  else if (l < 580) [r, g, b] = [(l - 510) / 70, 1, 0];
  else if (l < 645) [r, g, b] = [1, (645 - l) / 65, 0];
  else [r, g, b] = [1, 0, 0];
  const f = l < 420 ? 0.35 + (0.65 * (l - 380)) / 40 : l > 680 ? 0.35 + (0.65 * (700 - l)) / 20 : 1;
  const c = (v) => Math.round(255 * Math.pow(v * f, 0.8));
  return `rgb(${c(r)},${c(g)},${c(b)})`;
}

const X0 = 20;
const X1 = 380;
const x = (l) => X0 + ((l - 380) / 320) * (X1 - X0);

export function draw() {
  let band = "";
  for (let px = X0; px < X1; px += 1)
    band += `<rect x="${px}" y="100" width="1.2" height="100" fill="${rgb(380 + ((px - X0) / (X1 - X0)) * 320)}"/>`;
  const lines = LINES.map(
    ([, l, w]) =>
      `<rect x="${(x(l) - w / 2).toFixed(1)}" y="100" width="${w}" height="100" fill="#0d0d0d"/>`,
  ).join("");
  const labels = LINES.filter(([n]) => n !== "K")
    .map(
      ([n, l]) =>
        // b and E lie 10 nm apart: b leans left of its line, E right, so they never touch.
        `<text x="${(x(l) + (n === "b" ? -2 : n === "E" ? 2 : 0)).toFixed(1)}" y="88" text-anchor="${n === "b" ? "end" : n === "E" ? "start" : "middle"}" font-family="Crimson Pro, serif" font-size="15" fill="#1d1d1b">${n === "H" ? "H K" : n}</text>`,
    )
    .join("");
  let axis = "";
  for (let l = 400; l <= 700; l += 50)
    axis += `<path d="M${x(l).toFixed(1)} 204v6" stroke="#55524b"/><text x="${x(l).toFixed(1)}" y="224" text-anchor="middle" font-family="Geist Mono, monospace" font-size="10" fill="#55524b">${l}</text>`;
  return `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="300" fill="#f4f1ea"/>${band}${lines}${labels}${axis}
    <text x="380" y="244" text-anchor="end" font-family="Source Sans 3, sans-serif" font-size="11" fill="#55524b">Wellenlänge in nm</text></svg>`;
}
