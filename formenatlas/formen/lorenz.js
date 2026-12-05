// Lorenz attractor: three coupled equations from a convection model, integrated with Runge–Kutta
// and projected onto the x–z plane. Two runs start 0.0001 apart; they share one path for a while,
// then part. The seed moves the start, never the equations.
import { rng, f1 } from "./rng.js";

export const meta = {
  slug: "lorenz",
  title: "Lorenz-Attraktor",
  origin: "Edward N. Lorenz, Wettermodell, 1963",
  rules: [
    "Drei Gleichungen, kein Zufall: σ = 10, ρ = 28, β = 8/3",
    "Zwei Flügel um zwei Fixpunkte, die Bahn schneidet sich nie",
    "Zwei fast gleiche Starts laufen nach kurzer Zeit auseinander",
  ],
  seeded: true,
};

const S = 10;
const RHO = 28;
const BETA = 8 / 3;
const f = ([x, y, z]) => [S * (y - x), x * (RHO - z) - y, x * y - BETA * z];
function rk4(p, h) {
  const add = (a, b, k) => a.map((v, i) => v + b[i] * k);
  const k1 = f(p);
  const k2 = f(add(p, k1, h / 2));
  const k3 = f(add(p, k2, h / 2));
  const k4 = f(add(p, k3, h));
  return p.map((v, i) => v + (h / 6) * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i]));
}
const X = (p) => 200 + p[0] * 6.6;
const Y = (p) => 292 - p[2] * 5.5;

// Path through the points, a new vertex only every 2.5 px.
function trace(points) {
  let d = "";
  let last = null;
  points.forEach((p, n) => {
    const x = X(p);
    const y = Y(p);
    if (last && n < points.length - 1 && Math.hypot(x - last[0], y - last[1]) < 2.5) return;
    d += last ? `l${f1(x - last[0])} ${f1(y - last[1])}` : `M${f1(x)} ${f1(y)}`;
    last = [+f1(x), +f1(y)];
  });
  return d;
}

export function draw({ seed = 5 } = {}) {
  const r = rng(seed);
  r();
  let p = [r() * 10 - 5, r() * 10 - 5, 10 + r() * 20];
  const h = 0.01;
  for (let i = 0; i < 300; i++) p = rk4(p, h);
  let q = [p[0] + 1e-4, p[1], p[2]];
  const common = [p];
  const a = [];
  const b = [];
  let split = null;
  for (let i = 0; i < 2600; i++) {
    p = rk4(p, h);
    q = rk4(q, h);
    if (!split && Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]) > 0.6) split = p;
    if (!split) common.push(p);
    else {
      if (!a.length) a.push(common.at(-1));
      if (!b.length) b.push(common.at(-1));
      a.push(p);
      b.push(q);
    }
  }
  const c0 = common[0];
  const fix = Math.sqrt(BETA * (RHO - 1));
  const cross = (x, y) => `M${f1(x - 4)} ${f1(y)}h8M${f1(x)} ${f1(y - 4)}v8`;
  const fp = [
    [fix, fix, RHO - 1],
    [-fix, -fix, RHO - 1],
  ];
  const label = `font-family="Source Sans 3, sans-serif" font-size="10" fill="#9aa3b2"`;
  const sx = split ? X(split) : 0;
  const sy = split ? Y(split) : 0;
  return `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="300" fill="#10141c"/>
    <g fill="none" stroke-width="0.8" stroke-linejoin="round">
      <path d="${trace(a)}" stroke="#e8743b"/><path d="${trace(b)}" stroke="#5aa9e6"/>
      <path d="${trace(common)}" stroke="#ece6d8" stroke-width="1"/>
    </g>
    <path d="${fp.map((c) => cross(X(c), Y(c))).join("")}" stroke="#9aa3b2" stroke-width="1"/>
    <circle cx="${f1(X(c0))}" cy="${f1(Y(c0))}" r="3" fill="#ece6d8"/>
    ${split ? `<circle cx="${f1(sx)}" cy="${f1(sy)}" r="4" fill="none" stroke="#ece6d8" stroke-width="1.2"/>` : ""}
    <text x="14" y="22" ${label}>dx/dt = σ(y − x)</text><text x="14" y="35" ${label}>dy/dt = x(ρ − z) − y</text><text x="14" y="48" ${label}>dz/dt = xy − βz</text>
    <text x="386" y="22" text-anchor="end" ${label}>Start, zweimal: Abstand 0,0001</text>
    <text x="386" y="35" text-anchor="end" font-family="Source Sans 3, sans-serif" font-size="10" fill="#e8743b">Bahn A</text><text x="386" y="48" text-anchor="end" font-family="Source Sans 3, sans-serif" font-size="10" fill="#5aa9e6">Bahn B</text>
    <text x="386" y="288" text-anchor="end" ${label}>Projektion auf x und z</text></svg>`;
}
