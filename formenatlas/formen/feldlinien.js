// Electric field lines and equipotentials of point charges. Lines leave the positive charges in
// numbers proportional to the charge and are traced along the field until they reach a negative
// charge or leave the picture; the dashed lines are equipotentials, always at right angles to the
// field. The seed picks the arrangement: dipole, two equal charges, unequal pair or quadrupole.
import { rng, f1 } from "./rng.js";
import { contour, pathOf } from "./kontur.js";

export const meta = {
  slug: "feldlinien",
  title: "Feldlinien",
  origin:
    "Michael Faraday, Kraftlinien, 1830er-Jahre; Eisenfeilspäne schon bei Petrus Peregrinus, 1269",
  rules: [
    "Linien beginnen an Plus und enden an Minus",
    "Die Dichte der Linien zeigt die Stärke des Felds",
    "Feldlinien kreuzen sich nie und stehen senkrecht auf den Äquipotentiallinien",
  ],
  seeded: true,
};

const SETUPS = [
  [
    "Dipol",
    [
      [130, 150, 1],
      [270, 150, -1],
    ],
  ],
  [
    "Dipol",
    [
      [130, 150, 1],
      [270, 150, -1],
    ],
  ],
  [
    "Gleiche Ladungen",
    [
      [140, 150, 1],
      [260, 150, 1],
    ],
  ],
  [
    "Ungleiches Paar",
    [
      [150, 150, 2],
      [270, 150, -1],
    ],
  ],
  [
    "Quadrupol",
    [
      [150, 100, 1],
      [250, 100, -1],
      [250, 200, 1],
      [150, 200, -1],
    ],
  ],
];

export function draw({ seed = 13 } = {}) {
  const r = rng(seed);
  r();
  const [name, Q] = SETUPS[Math.floor(r() * SETUPS.length)];
  const field = (x, y) => {
    let ex = 0;
    let ey = 0;
    for (const [qx, qy, q] of Q) {
      const dx = x - qx;
      const dy = y - qy;
      const d3 = (dx * dx + dy * dy) ** 1.5 + 1e-9;
      ex += (q * dx) / d3;
      ey += (q * dy) / d3;
    }
    return [ex, ey];
  };
  let lines = "";
  let arrows = "";
  const turn = r() * Math.PI;
  for (const [qx, qy, q] of Q) {
    if (q <= 0) continue;
    const count = 14 * q;
    for (let k = 0; k < count; k++) {
      const a = turn / count + (k * 2 * Math.PI) / count;
      let x = qx + 7 * Math.cos(a);
      let y = qy + 7 * Math.sin(a);
      const pts = [[x, y]];
      for (let s = 0; s < 900; s++) {
        // Midpoint step of fixed length along the field direction.
        let [ex, ey] = field(x, y);
        let l = Math.hypot(ex, ey);
        const mx = x + (ex / l) * 0.9;
        const my = y + (ey / l) * 0.9;
        [ex, ey] = field(mx, my);
        l = Math.hypot(ex, ey);
        x += (ex / l) * 1.8;
        y += (ey / l) * 1.8;
        pts.push([x, y]);
        if (x < -10 || x > 410 || y < -10 || y > 310) break;
        if (Q.some(([cx, cy, c]) => c < 0 && Math.hypot(x - cx, y - cy) < 7)) break;
      }
      lines += pathOf([pts], (p) => p, 2.5);
      // Arrow where the line is furthest from every charge within the frame.
      const mid = pts[Math.min(pts.length - 2, 40)];
      const nxt = pts[Math.min(pts.length - 1, 41)];
      if (mid[0] > 4 && mid[0] < 396 && mid[1] > 4 && mid[1] < 296) {
        const ang = Math.atan2(nxt[1] - mid[1], nxt[0] - mid[0]);
        const p = (t, s) =>
          `${f1(mid[0] + t * Math.cos(ang) - s * Math.sin(ang))} ${f1(mid[1] + t * Math.sin(ang) + s * Math.cos(ang))}`;
        arrows += `M${p(4, 0)}L${p(-3, 3)}L${p(-3, -3)}Z`;
      }
    }
  }
  // Equipotentials on a coarse grid.
  const nx = 100;
  const ny = 75;
  const V = new Float64Array((nx + 1) * (ny + 1));
  for (let j = 0; j <= ny; j++)
    for (let i = 0; i <= nx; i++) {
      let v = 0;
      for (const [qx, qy, q] of Q) v += q / Math.max(4, Math.hypot(i * 4 - qx, j * 4 - qy));
      V[j * (nx + 1) + i] = v * 100;
    }
  let equi = "";
  for (const L of [-6, -3.5, -2, -1, 0.0001, 1, 2, 3.5, 6])
    equi += pathOf(contour(V, nx, ny, L), ([i, j]) => [i * 4, j * 4], 2);
  const charges = Q.map(
    ([x, y, q]) =>
      `<circle cx="${x}" cy="${y}" r="${7 + Math.abs(q) * 2}" fill="${q > 0 ? "#c8463a" : "#2f5f9a"}"/><path d="M${x - 4} ${y}h8${q > 0 ? `M${x} ${y - 4}v8` : ""}" stroke="#fff" stroke-width="1.8"/>`,
  ).join("");
  return `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="300" fill="#f4f1e9"/>
    <path d="${equi}" fill="none" stroke="#7d9bbf" stroke-width="0.9" stroke-dasharray="3 3"/>
    <path d="${lines}" fill="none" stroke="#24292f" stroke-width="1"/>
    <path d="${arrows}" fill="#24292f"/>${charges}
    <rect x="8" y="280" width="${name.length * 5.4 + 12}" height="15" fill="#f4f1e9"/>
    <text x="14" y="291" font-family="Source Sans 3, sans-serif" font-size="10" fill="#24292f">${name}</text></svg>`;
}
