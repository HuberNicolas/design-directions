// Synoptic weather chart: isobars every 4 hPa contoured from a pressure field (marching squares),
// H and T centres, a cold front (triangles), a warm front (semicircles) and an occlusion (both).
import { rng, f1 } from "./rng.js";

export const meta = {
  slug: "isobaren",
  title: "Isobaren und Fronten",
  origin: "Synoptische Wetterkarte, Bergener Schule um 1920",
  rules: [
    "Isobaren alle 4 hPa, nie gekreuzt",
    "Kaltfront blau mit Dreiecken, Warmfront rot mit Halbkreisen",
    "Okklusion violett, beide Zeichen im Wechsel",
  ],
  seeded: true,
};

function contour(field, nx, ny, step, level) {
  let d = "";
  const P = (i, j) => field[j * nx + i];
  const lerp = (a, b, va, vb) => a + ((level - va) / (vb - va)) * (b - a);
  for (let j = 0; j < ny - 1; j++) {
    for (let i = 0; i < nx - 1; i++) {
      const v = [P(i, j), P(i + 1, j), P(i + 1, j + 1), P(i, j + 1)];
      const x = i * step;
      const y = j * step;
      const pts = [];
      if (v[0] < level !== v[1] < level) pts.push([lerp(x, x + step, v[0], v[1]), y]);
      if (v[1] < level !== v[2] < level) pts.push([x + step, lerp(y, y + step, v[1], v[2])]);
      if (v[3] < level !== v[2] < level) pts.push([lerp(x, x + step, v[3], v[2]), y + step]);
      if (v[0] < level !== v[3] < level) pts.push([x, lerp(y, y + step, v[0], v[3])]);
      for (let k = 0; k + 1 < pts.length; k += 2)
        d += `M${f1(pts[k][0])} ${f1(pts[k][1])}L${f1(pts[k + 1][0])} ${f1(pts[k + 1][1])}`;
    }
  }
  return d;
}

// Quadratic curve sampled to a polyline, then symbols placed along it at a fixed spacing.
function curve(p0, p1, p2, n = 60) {
  return Array.from({ length: n + 1 }, (_, i) => {
    const t = i / n;
    const u = 1 - t;
    return [
      u * u * p0[0] + 2 * u * t * p1[0] + t * t * p2[0],
      u * u * p0[1] + 2 * u * t * p1[1] + t * t * p2[1],
    ];
  });
}
function front(pts, color, kinds, side = 1) {
  const line = `<path d="M${pts.map((p) => p.map(f1).join(" ")).join("L")}" fill="none" stroke="${color}" stroke-width="3.5"/>`;
  let sym = "";
  let acc = 0;
  let k = 0;
  for (let i = 1; i < pts.length; i++) {
    const [x1, y1] = pts[i - 1];
    const [x2, y2] = pts[i];
    acc += Math.hypot(x2 - x1, y2 - y1);
    if (acc >= 22) {
      acc = 0;
      const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI;
      const kind = kinds[k++ % kinds.length];
      const shape =
        kind === "tri"
          ? `<path d="M-6 0L0 ${-9 * side}L6 0Z"/>`
          : `<path d="M-6 0A6 6 0 0 ${side > 0 ? 1 : 0} 6 0Z"/>`;
      sym += `<g fill="${color}" transform="translate(${f1(x2)} ${f1(y2)}) rotate(${f1(a)})">${shape}</g>`;
    }
  }
  return line + sym;
}

export function draw({ seed = 4 } = {}) {
  const r = rng(seed);
  const H = [70 + r() * 60, 70 + r() * 80];
  const T = [250 + r() * 60, 110 + r() * 60];
  const step = 5;
  const nx = 81;
  const ny = 61;
  const field = new Float64Array(nx * ny);
  const ph = r() * 6;
  for (let j = 0; j < ny; j++)
    for (let i = 0; i < nx; i++) {
      const x = i * step;
      const y = j * step;
      field[j * nx + i] =
        1012 +
        22 * Math.exp(-((x - H[0]) ** 2 + (y - H[1]) ** 2) / 16000) -
        30 * Math.exp(-((x - T[0]) ** 2 + (y - T[1]) ** 2) / 9000) +
        2.5 * Math.sin(x / 60 + ph) +
        1.5 * Math.cos(y / 45);
    }
  let iso = "";
  for (let lv = 984; lv <= 1036; lv += 4) iso += contour(field, nx, ny, step, lv);
  const [tx, ty] = T;
  const cold = curve([tx, ty], [tx - 20, ty + 70], [tx - 90, ty + 120]);
  const warm = curve([tx + 2, ty + 2], [tx + 55, ty + 25], [tx + 75, ty + 85]);
  const occl = curve([tx - 30, ty - 50], [tx - 10, ty - 20], [tx, ty]);
  const centre = (x, y, l, c) =>
    `<text x="${f1(x)}" y="${f1(y + 10)}" text-anchor="middle" font-family="Inter Tight, sans-serif" font-weight="800" font-size="30" fill="${c}" stroke="#f6f7f4" stroke-width="5" paint-order="stroke">${l}</text>`;
  return `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="300" fill="#f6f7f4"/>
    <path d="${iso}" fill="none" stroke="#6b7480" stroke-width="1.2" stroke-linecap="round"/>
    ${front(cold, "#1f5fbf", ["tri"], 1)}
    ${front(warm, "#c8302a", ["semi"], -1)}
    ${front(occl, "#7a3fa0", ["tri", "semi"], 1)}
    ${centre(H[0], H[1], "H", "#1f5fbf")}${centre(T[0], T[1], "T", "#c8302a")}</svg>`;
}
