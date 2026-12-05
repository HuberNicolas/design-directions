// Black hole shadow as the Event Horizon Telescope showed it: a dark disc inside a glowing ring,
// brighter on the side where the hot gas moves towards us. The sizes follow the geometry of a
// non-rotating hole: horizon at r_s, photon sphere at 1.5 r_s, shadow radius √27/2 r_s ≈ 2.6 r_s.
// The seed turns the bright side.
import { rng, f1 } from "./rng.js";

export const meta = {
  slug: "schwarzesloch",
  title: "Schatten eines Schwarzen Lochs",
  origin:
    "Event Horizon Telescope, M87*, veröffentlicht 2019; Schatten berechnet von Bardeen, 1973",
  rules: [
    "Ein dunkler Schatten in einem hellen Ring",
    "Der Ring ist auf einer Seite heller, wo das Gas auf uns zu fliegt",
    "Der Schatten ist gut zweieinhalbmal so gross wie der Horizont",
  ],
  seeded: true,
};

export function draw({ seed = 20 } = {}) {
  const r = rng(seed);
  r();
  const phi = r() * Math.PI * 2;
  const cx = 168;
  const cy = 150;
  const rs = 24;
  const shadow = (Math.sqrt(27) / 2) * rs;
  let ring = "";
  const n = 72;
  for (let k = 0; k < n; k++) {
    const a0 = (k / n) * Math.PI * 2;
    const a1 = ((k + 1.2) / n) * Math.PI * 2;
    const b = 0.25 + 0.75 * ((1 + Math.cos(a0 - phi)) / 2) ** 1.6;
    const R = shadow + 8;
    const p = (a) => `${f1(cx + R * Math.cos(a))} ${f1(cy + R * Math.sin(a))}`;
    const c = `rgb(${Math.round(255 * Math.min(1, 0.35 + b))},${Math.round(200 * b)},${Math.round(90 * b * b)})`;
    ring += `<path d="M${p(a0)}A${R} ${R} 0 0 1 ${p(a1)}" stroke="${c}"/>`;
  }
  const label = `font-family="Source Sans 3, sans-serif" font-size="10" fill="#c9c2b4"`;
  const lead = (rad, y, text) => {
    const a = -0.5;
    const x0 = cx + rad * Math.cos(a);
    const y0 = cy + rad * Math.sin(a);
    return `<path d="M${f1(x0)} ${f1(y0)}L${f1(cx + 100)} ${y}H280" stroke="#6d675c" stroke-width="0.7"/><circle cx="${f1(x0)}" cy="${f1(y0)}" r="1.6" fill="#c9c2b4"/><text x="284" y="${y + 3}" ${label}>${text}</text>`;
  };
  return `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="300" fill="#050403"/>
    <defs><filter id="fa-schwarzesloch-blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="7"/></filter>
    <filter id="fa-schwarzesloch-glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="22"/></filter></defs>
    <circle cx="${cx}" cy="${cy}" r="${f1(shadow + 14)}" fill="none" stroke="#7a3510" stroke-width="30" opacity="0.6" filter="url(#fa-schwarzesloch-glow)"/>
    <g fill="none" stroke-width="20" filter="url(#fa-schwarzesloch-blur)">${ring}</g>
    <g fill="none" stroke="#c9c2b4" stroke-width="0.7" stroke-dasharray="2 3" opacity="0.8">
      <circle cx="${cx}" cy="${cy}" r="${rs}"/><circle cx="${cx}" cy="${cy}" r="${rs * 1.5}"/><circle cx="${cx}" cy="${cy}" r="${f1(shadow)}"/>
    </g>
    ${lead(shadow, 70, 'Schatten 2,6 r<tspan font-size="7" dy="2">s</tspan>')}${lead(rs * 1.5, 100, 'Photonensphäre 1,5 r<tspan font-size="7" dy="2">s</tspan>')}${lead(rs, 130, 'Horizont r<tspan font-size="7" dy="2">s</tspan>')}
    <text x="14" y="290" ${label}>Nach dem Bild des Event Horizon Telescope</text></svg>`;
}
