// Kepler's laws on one orbit: an ellipse with the Sun in one focus, the planet's place at equal time
// steps from Kepler's equation E − e sin E = M. Near the Sun the steps are long, far away short, and
// the two shaded sectors, each swept in the same time, have the same area. The seed sets the
// eccentricity.
import { rng, f1 } from "./rng.js";

export const meta = {
  slug: "kepler",
  title: "Keplerbahn",
  origin: "Johannes Kepler, Astronomia nova, 1609",
  rules: [
    "Die Bahn ist eine Ellipse, die Sonne steht in einem Brennpunkt",
    "In gleichen Zeiten überstreicht der Fahrstrahl gleiche Flächen",
    "Nah an der Sonne schnell, fern langsam",
  ],
  seeded: true,
};

export function draw({ seed = 19 } = {}) {
  const r = rng(seed);
  r();
  const e = 0.45 + r() * 0.3;
  const a = 152;
  const b = a * Math.sqrt(1 - e * e);
  const cx = 186;
  const cy = 150;
  const fx = cx + a * e;
  // Position at time fraction t (0 = perihelion on the right).
  const at = (t) => {
    const M = 2 * Math.PI * t;
    let E = M;
    for (let i = 0; i < 30; i++) E -= (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E));
    return [cx + a * Math.cos(E), cy - b * Math.sin(E)];
  };
  const steps = 24;
  const sector = (t0, t1, fill) => {
    let d = `M${f1(fx)} ${cy}`;
    for (let k = 0; k <= 40; k++) {
      const [x, y] = at(t0 + ((t1 - t0) * k) / 40);
      d += `L${f1(x)} ${f1(y)}`;
    }
    return `<path d="${d}Z" fill="${fill}" stroke="#e8e2cf" stroke-width="0.6"/>`;
  };
  const dt = 2 / steps;
  let dots = "";
  for (let k = 0; k < steps; k++) {
    const [x, y] = at(k / steps);
    dots += `<circle cx="${f1(x)}" cy="${f1(y)}" r="2"/>`;
  }
  const [px, py] = at(0.04);
  const label = `font-family="Source Sans 3, sans-serif" font-size="10" fill="#c9cfdb"`;
  return `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="300" fill="#10162a"/>
    ${sector(-dt / 2, dt / 2, "#d9822b")}${sector(0.5 - dt / 2, 0.5 + dt / 2, "#d9822b")}
    <ellipse cx="${cx}" cy="${cy}" rx="${a}" ry="${f1(b)}" fill="none" stroke="#e8e2cf" stroke-width="1.2"/>
    <path d="M${cx - a} ${cy}H${cx + a}" stroke="#4a5470" stroke-width="0.8" stroke-dasharray="3 3"/>
    <circle cx="${f1(cx - a * e)}" cy="${cy}" r="2" fill="none" stroke="#8a93a8"/>
    <g fill="#e8e2cf">${dots}</g>
    <circle cx="${f1(fx)}" cy="${cy}" r="9" fill="#f4c04e"/>
    <circle cx="${f1(px)}" cy="${f1(py)}" r="5" fill="#6fb3e8"/>
    <text x="${cx + a + 6}" y="${cy + 4}" ${label}>Perihel</text>
    <text x="${cx - a + 6}" y="${cy - 8}" ${label}>Aphel</text>
    <text x="386" y="290" text-anchor="end" ${label}>Zwei Flächen, je 2/${steps} Umlauf: gleich gross</text>
    <text x="14" y="290" ${label}>e = ${e.toFixed(2).replace(".", ",")}</text></svg>`;
}
