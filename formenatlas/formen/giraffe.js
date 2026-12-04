// Reticulated giraffe coat: Voronoi cells around scattered points, each cell shrunk and rounded
// into a patch, the cream gaps between them form the net. Cells computed by clipping the frame
// with the bisector of every neighbour, no library.
import { rng, f1 } from "./rng.js";

export const meta = {
  slug: "giraffe",
  title: "Giraffenfell",
  origin: "Netzgiraffe; als Geometrie: Georgi Woronoi, 1908",
  rules: [
    "Jeder Fleck gehört zum nächsten Punkt",
    "Gleich breite helle Fugen zwischen den Flecken",
    "Ecken gerundet, Farbe zur Mitte dunkler",
  ],
  seeded: true,
};

// Keep the part of polygon `poly` that lies on the side of `p` relative to the bisector of p, q.
function clip(poly, p, q) {
  const nx = q[0] - p[0];
  const ny = q[1] - p[1];
  const c = (q[0] * q[0] + q[1] * q[1] - p[0] * p[0] - p[1] * p[1]) / 2;
  const side = (v) => v[0] * nx + v[1] * ny - c;
  const out = [];
  for (let i = 0; i < poly.length; i++) {
    const a = poly[i];
    const b = poly[(i + 1) % poly.length];
    const sa = side(a);
    const sb = side(b);
    if (sa <= 0) out.push(a);
    if (sa * sb < 0) {
      const u = sa / (sa - sb);
      out.push([a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u]);
    }
  }
  return out;
}

// Move every vertex toward the cell's seed so the gap is even, then round the corners.
function patch(poly, s, gap) {
  const shrunk = poly.map(([x, y]) => {
    const dx = x - s[0];
    const dy = y - s[1];
    const len = Math.hypot(dx, dy) || 1;
    const k = Math.max(0.2, (len - gap) / len);
    return [s[0] + dx * k, s[1] + dy * k];
  });
  const n = shrunk.length;
  let d = "";
  for (let i = 0; i < n; i++) {
    const a = shrunk[(i + n - 1) % n];
    const b = shrunk[i];
    const c = shrunk[(i + 1) % n];
    const p1 = [b[0] + (a[0] - b[0]) * 0.3, b[1] + (a[1] - b[1]) * 0.3];
    const p2 = [b[0] + (c[0] - b[0]) * 0.3, b[1] + (c[1] - b[1]) * 0.3];
    d += `${i ? "L" : "M"}${f1(p1[0])} ${f1(p1[1])}Q${f1(b[0])} ${f1(b[1])} ${f1(p2[0])} ${f1(p2[1])}`;
  }
  return `${d}Z`;
}

export function draw({ seed = 7 } = {}) {
  const r = rng(seed);
  const pts = [];
  // Jittered grid: even spacing like the real coat, no two seeds too close.
  for (let gy = -1; gy < 7; gy++)
    for (let gx = -1; gx < 9; gx++)
      pts.push([gx * 52 + (gy % 2) * 26 + r() * 30, gy * 50 + r() * 30]);
  const frame = [
    [-60, -60],
    [460, -60],
    [460, 360],
    [-60, 360],
  ];
  const cells = pts
    .map((p, i) => {
      let poly = frame;
      for (let j = 0; j < pts.length && poly.length; j++)
        if (j !== i && Math.hypot(pts[j][0] - p[0], pts[j][1] - p[1]) < 160)
          poly = clip(poly, p, pts[j]);
      const shade = ["#9a5a26", "#a8642b", "#8c4f22", "#b06d31"][Math.floor(r() * 4)];
      const d = patch(poly, p, 5 + r() * 1.5);
      return `<path d="${d}" fill="${shade}"/><path d="${d}" fill="url(#fa-giraffe-dark)"/>`;
    })
    .join("");
  return `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="fa-giraffe-dark"><stop offset="0" stop-color="#4a2410" stop-opacity=".35"/><stop offset="1" stop-color="#4a2410" stop-opacity="0"/></radialGradient></defs>
    <rect width="400" height="300" fill="#efe0bf"/>${cells}</svg>`;
}
