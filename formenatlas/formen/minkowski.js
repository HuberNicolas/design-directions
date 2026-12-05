// Minkowski diagram: time up, space across, light at 45°. The light cone splits spacetime into
// future, past and elsewhere, which no signal reaches. A second observer moving at speed β has
// axes tilted towards the light line by the same angle; the hyperbolae mark one unit of time and
// space for every observer. The seed sets β.
import { rng, f1 } from "./rng.js";

export const meta = {
  slug: "minkowski",
  title: "Minkowski-Diagramm",
  origin: "Hermann Minkowski, Raum und Zeit, Vortrag in Köln, 1908",
  rules: [
    "Zeit nach oben, Raum zur Seite, Licht unter 45°",
    "Was ausserhalb des Kegels liegt, ist weder früher noch später",
    "Bewegte Achsen kippen zur Lichtlinie hin",
  ],
  seeded: true,
};

const INK = "#1d2430";

export function draw({ seed = 18 } = {}) {
  const r = rng(seed);
  r();
  const beta = 0.25 + r() * 0.4;
  const cx = 200;
  const cy = 152;
  const U = 62;
  const S = 134;
  const P = (x, t) => `${f1(cx + x * U)} ${f1(cy - t * U)}`;
  // Unit hyperbolae t² − x² = 1 (time) and x² − t² = 1 (space), both branches.
  let hyp = "";
  for (const s of [1, -1]) {
    let a = "";
    let b = "";
    for (let u = -1.25; u <= 1.25 + 1e-9; u += 0.05) {
      a += `${u === -1.25 ? "M" : "L"}${P(Math.sinh(u), s * Math.cosh(u))}`;
      b += `${u === -1.25 ? "M" : "L"}${P(s * Math.cosh(u), Math.sinh(u))}`;
    }
    hyp += a + b;
  }
  const g = 1 / Math.sqrt(1 - beta * beta);
  // Boosted axes: ct' through (β, 1), x' through (1, β); unit marks where they meet the hyperbolae.
  const len = 2.1;
  const axT = `M${P(-beta * len, -len)}L${P(beta * len, len)}`;
  const axX = `M${P(-len, -beta * len)}L${P(len, beta * len)}`;
  const tick = (x, t) =>
    `<circle cx="${f1(cx + x * U)}" cy="${f1(cy - t * U)}" r="2.6" fill="#c4452f"/>`;
  // A world line inside the future cone: a particle that speeds up, always slower than light.
  let world = "";
  for (let t = 0; t <= 2.2; t += 0.05)
    world += `${t ? "L" : "M"}${P(Math.sqrt(1 + (0.6 * t) ** 2) - 1 - 0.2 * t, t)}`;
  const label = `font-family="Source Sans 3, sans-serif" font-size="11" fill="${INK}"`;
  return `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="300" fill="#f5f2ea"/>
    <path d="M${cx} ${cy}L${cx - S} ${cy - S}A${S} 20 0 0 1 ${cx + S} ${cy - S}Z" fill="#f2d9a8"/>
    <path d="M${cx} ${cy}L${cx - S} ${cy + S}A${S} 20 0 0 0 ${cx + S} ${cy + S}Z" fill="#cfe0ea"/>
    <ellipse cx="${cx}" cy="${cy - S}" rx="${S}" ry="20" fill="#f7e6c4" stroke="#b98a3c" stroke-width="0.9"/>
    <ellipse cx="${cx}" cy="${cy + S}" rx="${S}" ry="20" fill="none" stroke="#6b93ad" stroke-width="0.9" stroke-dasharray="3 3"/>
    <path d="M${cx - S} ${cy - S}L${cx + S} ${cy + S}M${cx + S} ${cy - S}L${cx - S} ${cy + S}" stroke="#b98a3c" stroke-width="1.4"/>
    <path d="${hyp}" fill="none" stroke="#8c8577" stroke-width="0.8" stroke-dasharray="2 3"/>
    <path d="M${cx - 190} ${cy}H${cx + 190}M${cx} ${cy + 146}V${cy - 146}" stroke="${INK}" stroke-width="1.2"/>
    <path d="${axT}${axX}" stroke="#c4452f" stroke-width="1.2"/>
    ${tick(beta * g, g)}${tick(g, beta * g)}${tick(0, 1)}${tick(1, 0)}
    <path d="${world}" fill="none" stroke="${INK}" stroke-width="1.8"/>
    <text x="${cx - 6}" y="12" text-anchor="end" ${label}>ct</text><text x="388" y="${cy - 6}" text-anchor="end" ${label}>x</text>
    <text x="${f1(cx + beta * len * U + 4)}" y="${f1(cy - len * U + 12)}" font-family="Source Sans 3, sans-serif" font-size="11" fill="#c4452f">ct′</text>
    <text x="${f1(cx + len * U - 4)}" y="${f1(cy - beta * len * U - 6)}" text-anchor="end" font-family="Source Sans 3, sans-serif" font-size="11" fill="#c4452f">x′</text>
    <text x="${cx + 44}" y="${cy - 104}" text-anchor="middle" ${label}>Zukunft</text>
    <text x="${cx + 52}" y="${cy + 104}" text-anchor="middle" ${label}>Vergangenheit</text>
    <text x="${cx - 150}" y="${cy + 24}" text-anchor="middle" ${label}>anderswo</text><text x="${cx + 150}" y="${cy + 24}" text-anchor="middle" ${label}>anderswo</text>
    <text x="14" y="292" font-family="Source Sans 3, sans-serif" font-size="10" fill="#c4452f">β = ${beta.toFixed(2).replace(".", ",")}</text></svg>`;
}
