// Curved spacetime as a rubber sheet: a square grid pulled down by a mass, in perspective, with a
// small planet in its own small dent on an orbit around it. The picture is a teaching metaphor of
// general relativity, not a solution of it. The seed sets the masses and where the planet stands.
import { rng, f1 } from "./rng.js";

export const meta = {
  slug: "raumzeit",
  title: "Raumzeit-Trichter",
  origin:
    "Albert Einstein, Allgemeine Relativitätstheorie, 1915; das Gummituch als Bild seit den 1960er-Jahren",
  rules: [
    "Ein regelmässiges Gitter, von der Masse eingedellt",
    "Je tiefer der Trichter, desto stärker die Schwerkraft",
    "Ein Bild, keine Rechnung: die Delle steht für die Krümmung",
  ],
  seeded: true,
};

export function draw({ seed = 15 } = {}) {
  const r = rng(seed);
  r();
  const A = 9 + r() * 5;
  const orbit = 6.2;
  const pa = r() * Math.PI * 2;
  const px = orbit * Math.cos(pa);
  const py = orbit * Math.sin(pa);
  const z = (x, y) =>
    -A / Math.sqrt(x * x + y * y + 2.2) - 1.6 / Math.sqrt((x - px) ** 2 + (y - py) ** 2 + 0.5);
  const e = (27 * Math.PI) / 180;
  const k = 15;
  const P = (x, y, h = z(x, y)) => {
    const depth = y * Math.cos(e) - h * Math.sin(e);
    const ht = y * Math.sin(e) + h * Math.cos(e);
    const f = 34 / (34 + depth);
    return [200 + x * k * f, 150 - ht * k * f];
  };
  const L = 11;
  const line = (fn, from, to) => {
    let d = "";
    for (let t = from; t <= to + 1e-9; t += 0.25) {
      const [x, y] = P(...fn(t));
      d += `${t === from ? "M" : "L"}${f1(x)} ${f1(y)}`;
    }
    return d;
  };
  let back = "";
  let front = "";
  for (let g = -L; g <= L; g++) {
    back += line((t) => [g, t], 0, L) + line((t) => [t, g], -L, L).repeat(g >= 0 ? 1 : 0);
    front += line((t) => [g, t], -L, 0) + (g < 0 ? line((t) => [t, g], -L, L) : "");
  }
  const [sx, sy] = P(0, 0, z(0, 0) + 1.6);
  const sr = 1.7 * k * (34 / (34 - (z(0, 0) + 1.6) * Math.sin(e)));
  const [qx, qy] = P(px, py, z(px, py) + 0.5);
  let ring = "";
  for (let t = 0; t <= 64; t++) {
    const a = (t / 64) * Math.PI * 2;
    const [x, y] = P(
      orbit * Math.cos(a),
      orbit * Math.sin(a),
      z(orbit * Math.cos(a), orbit * Math.sin(a)) + 0.3,
    );
    ring += `${t ? "L" : "M"}${f1(x)} ${f1(y)}`;
  }
  return `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="300" fill="#0c1020"/>
    <defs><radialGradient id="fa-raumzeit-sun" cx="0.35" cy="0.35" r="0.75"><stop offset="0" stop-color="#fff3c4"/><stop offset="0.5" stop-color="#f6b73c"/><stop offset="1" stop-color="#b8521b"/></radialGradient>
    <radialGradient id="fa-raumzeit-planet" cx="0.35" cy="0.35" r="0.75"><stop offset="0" stop-color="#cde7ff"/><stop offset="1" stop-color="#2d6cb5"/></radialGradient></defs>
    <path d="${back}" fill="none" stroke="#4f7fd0" stroke-width="0.8" opacity="0.8"/>
    <path d="${ring}" fill="none" stroke="#e8e2cf" stroke-width="0.9" stroke-dasharray="3 3" opacity="0.8"/>
    <path d="${front}" fill="none" stroke="#6f9ae6" stroke-width="0.9"/>
    <circle cx="${f1(sx)}" cy="${f1(sy)}" r="${f1(sr)}" fill="url(#fa-raumzeit-sun)"/>
    <circle cx="${f1(qx)}" cy="${f1(qy - 4)}" r="6" fill="url(#fa-raumzeit-planet)"/></svg>`;
}
