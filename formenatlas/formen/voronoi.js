// Voronoi diagram: every point of the plane belongs to the nearest seed point. Cell edges are the
// perpendicular bisectors between neighbours; joining neighbours gives the Delaunay triangulation
// (dashed). Around each cell corner a circle passes through three seed points and holds no other.
// The seed places the points, relaxed once towards their cell centres.
import { rng, f1 } from "./rng.js";

export const meta = {
  slug: "voronoi",
  title: "Voronoi-Diagramm",
  origin: "Georgi Woronoi, 1908; John Snows Cholerakarte, London 1854",
  rules: [
    "Jeder Ort gehört zum nächsten Zentrum",
    "Zellgrenzen sind Mittelsenkrechten zwischen Nachbarn",
    "Der Kreis um eine Ecke enthält kein weiteres Zentrum",
  ],
  seeded: true,
};

const PALETTES = [
  ["#e9d8a6", "#94d2bd", "#ee9b00", "#ca6702", "#f4ece0", "#bfd7c9"],
  ["#d8e2dc", "#ffcad4", "#f4acb7", "#9d8189", "#ece4db", "#ffe5d9"],
  ["#cdd7d6", "#b3a394", "#e9e3d5", "#a7b7a0", "#d9c5a0", "#efe9dd"],
];
const W = 400;
const H = 300;

// Cell of site i: the frame clipped by the half-planes nearer to i. Each vertex carries the site
// whose bisector forms the edge leaving it (-1 for the frame).
function cell(sites, i) {
  let poly = [
    [0, 0, -1],
    [W, 0, -1],
    [W, H, -1],
    [0, H, -1],
  ];
  const [px, py] = sites[i];
  sites.forEach(([qx, qy], j) => {
    if (j === i) return;
    const nx = qx - px;
    const ny = qy - py;
    const c = (qx * qx + qy * qy - px * px - py * py) / 2;
    const inside = (p) => p[0] * nx + p[1] * ny <= c;
    const out = [];
    for (let k = 0; k < poly.length; k++) {
      const a = poly[k];
      const b = poly[(k + 1) % poly.length];
      const ia = inside(a);
      const ib = inside(b);
      if (ia) out.push(a);
      if (ia !== ib) {
        const t = (c - a[0] * nx - a[1] * ny) / ((b[0] - a[0]) * nx + (b[1] - a[1]) * ny);
        const p = [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])];
        // Entering the kept side the edge keeps a's label; leaving it, the new edge lies on j's bisector.
        out.push(ia ? [...p, j] : [...p, a[2]]);
      }
    }
    poly = out;
  });
  return poly;
}

function centroid(poly) {
  let a = 0;
  let cx = 0;
  let cy = 0;
  poly.forEach((p, k) => {
    const q = poly[(k + 1) % poly.length];
    const f = p[0] * q[1] - q[0] * p[1];
    a += f;
    cx += (p[0] + q[0]) * f;
    cy += (p[1] + q[1]) * f;
  });
  return [cx / (3 * a), cy / (3 * a)];
}

export function draw({ seed = 11 } = {}) {
  const r = rng(seed);
  r();
  const pal = PALETTES[Math.floor(r() * PALETTES.length)];
  const n = 22 + Math.floor(r() * 10);
  let sites = Array.from({ length: n }, () => [10 + r() * (W - 20), 10 + r() * (H - 20)]);
  sites = sites.map((_, i) => centroid(cell(sites, i)));
  const cells = sites.map((_, i) => cell(sites, i));
  let fills = "";
  let edges = "";
  const pairs = new Set();
  cells.forEach((poly, i) => {
    const d = `M${poly.map((p) => `${f1(p[0])} ${f1(p[1])}`).join("L")}Z`;
    fills += `<path d="${d}" fill="${pal[Math.floor(r() * pal.length)]}"/>`;
    edges += d;
    for (const p of poly) if (p[2] >= 0) pairs.add(i < p[2] ? `${i},${p[2]}` : `${p[2]},${i}`);
  });
  let delaunay = "";
  for (const key of pairs) {
    const [a, b] = key.split(",").map(Number);
    delaunay += `M${f1(sites[a][0])} ${f1(sites[a][1])}L${f1(sites[b][0])} ${f1(sites[b][1])}`;
  }
  // Empty circle: a corner of the cell nearest the centre, where two bisectors meet.
  let ci = 0;
  sites.forEach((s, i) => {
    if (Math.hypot(s[0] - 200, s[1] - 150) < Math.hypot(sites[ci][0] - 200, sites[ci][1] - 150))
      ci = i;
  });
  const poly = cells[ci];
  let circle = "";
  for (let k = 0; k < poly.length; k++) {
    const prev = poly[(k + poly.length - 1) % poly.length];
    if (poly[k][2] >= 0 && prev[2] >= 0) {
      const [vx, vy] = poly[k];
      const rad = Math.hypot(vx - sites[ci][0], vy - sites[ci][1]);
      circle = `<circle cx="${f1(vx)}" cy="${f1(vy)}" r="${f1(rad)}" fill="none" stroke="#1f2a33" stroke-width="1" stroke-dasharray="1 2.5" stroke-linecap="round"/><circle cx="${f1(vx)}" cy="${f1(vy)}" r="2" fill="#1f2a33"/>`;
      break;
    }
  }
  const dots = sites.map(([x, y]) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="2.6"/>`).join("");
  return `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">${fills}
    <path d="${delaunay}" stroke="#b5452f" stroke-width="0.8" stroke-dasharray="3 3"/>
    <path d="${edges}" fill="none" stroke="#1f2a33" stroke-width="1.4" stroke-linejoin="round"/>
    ${circle}<g fill="#1f2a33">${dots}</g></svg>`;
}
