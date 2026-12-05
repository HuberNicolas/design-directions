// The hat: a single tile (eight kites of a hexagon grid) that fills the plane, but never
// periodically. Built with the metatile substitution of Smith, Myers, Kaplan and Goodman-Strauss
// (2023): four cluster shapes H, T, P and F are replaced by larger copies of themselves, again and
// again. The few mirrored hats sit only in the H clusters. The seed turns the patch and picks colours.
import { rng, f1 } from "./rng.js";

export const meta = {
  slug: "hutkachel",
  title: "Hutkachel",
  origin: "David Smith, Joseph Myers, Craig Kaplan, Chaim Goodman-Strauss, 2023",
  rules: [
    "Eine einzige Kachel aus acht Drachenvierecken",
    "Füllt die Ebene lückenlos, wiederholt sich aber nie",
    "Etwa jede siebte Kachel ist gespiegelt",
  ],
  seeded: true,
};

const hr3 = Math.sqrt(3) / 2;
const pt = (x, y) => ({ x, y });
const hexPt = (x, y) => pt(x + 0.5 * y, hr3 * y);
// Affine maps as [a, b, c, d, e, f]: x' = a x + b y + c, y' = d x + e y + f.
const mul = (A, B) => [
  A[0] * B[0] + A[1] * B[3],
  A[0] * B[1] + A[1] * B[4],
  A[0] * B[2] + A[1] * B[5] + A[2],
  A[3] * B[0] + A[4] * B[3],
  A[3] * B[1] + A[4] * B[4],
  A[3] * B[2] + A[4] * B[5] + A[5],
];
const inv = (T) => {
  const det = T[0] * T[4] - T[1] * T[3];
  return [
    T[4] / det,
    -T[1] / det,
    (T[1] * T[5] - T[2] * T[4]) / det,
    -T[3] / det,
    T[0] / det,
    (T[2] * T[3] - T[0] * T[5]) / det,
  ];
};
const ident = [1, 0, 0, 0, 1, 0];
const ttrans = (x, y) => [1, 0, x, 0, 1, y];
const trot = (a) => [Math.cos(a), -Math.sin(a), 0, Math.sin(a), Math.cos(a), 0];
const rotAbout = (p, a) => mul(ttrans(p.x, p.y), mul(trot(a), ttrans(-p.x, -p.y)));
const transPt = (T, p) => pt(T[0] * p.x + T[1] * p.y + T[2], T[3] * p.x + T[4] * p.y + T[5]);
const padd = (p, q) => pt(p.x + q.x, p.y + q.y);
const psub = (p, q) => pt(p.x - q.x, p.y - q.y);
const matchSeg = (p, q) => [q.x - p.x, p.y - q.y, p.x, q.y - p.y, q.x - p.x, p.y];
const matchTwo = (p1, q1, p2, q2) => mul(matchSeg(p2, q2), inv(matchSeg(p1, q1)));
function intersect(p1, q1, p2, q2) {
  const d = (q2.y - p2.y) * (q1.x - p1.x) - (q2.x - p2.x) * (q1.y - p1.y);
  const u = ((q2.x - p2.x) * (p1.y - p2.y) - (q2.y - p2.y) * (p1.x - p2.x)) / d;
  return pt(p1.x + u * (q1.x - p1.x), p1.y + u * (q1.y - p1.y));
}

const HAT = [
  hexPt(0, 0),
  hexPt(-1, -1),
  hexPt(0, -2),
  hexPt(2, -2),
  hexPt(2, -1),
  hexPt(4, -2),
  hexPt(5, -1),
  hexPt(4, 0),
  hexPt(3, 0),
  hexPt(2, 2),
  hexPt(0, 3),
  hexPt(0, 2),
  hexPt(-1, 2),
];
const hat = (label) => ({ hat: true, label });

class Meta {
  constructor(shape) {
    this.shape = shape;
    this.children = [];
  }
  add(T, geom) {
    this.children.push({ T, geom });
  }
  evalChild(n, i) {
    return transPt(this.children[n].T, this.children[n].geom.shape[i]);
  }
  recentre() {
    let cx = 0;
    let cy = 0;
    for (const p of this.shape) {
      cx += p.x;
      cy += p.y;
    }
    cx /= this.shape.length;
    cy /= this.shape.length;
    this.shape = this.shape.map((p) => pt(p.x - cx, p.y - cy));
    const M = ttrans(-cx, -cy);
    for (const ch of this.children) ch.T = mul(M, ch.T);
  }
}

function initial() {
  const Ho = [pt(0, 0), pt(4, 0), pt(4.5, hr3), pt(2.5, 5 * hr3), pt(1.5, 5 * hr3), pt(-0.5, hr3)];
  const H = new Meta(Ho);
  H.add(matchTwo(HAT[5], HAT[7], Ho[5], Ho[0]), hat("H"));
  H.add(matchTwo(HAT[9], HAT[11], Ho[1], Ho[2]), hat("H"));
  H.add(matchTwo(HAT[5], HAT[7], Ho[3], Ho[4]), hat("H"));
  H.add(
    mul(ttrans(2.5, hr3), mul([-0.5, -hr3, 0, hr3, -0.5, 0], [0.5, 0, 0, 0, -0.5, 0])),
    hat("H1"),
  );
  const T = new Meta([pt(0, 0), pt(3, 0), pt(1.5, 3 * hr3)]);
  T.add([0.5, 0, 0.5, 0, 0.5, hr3], hat("T"));
  const P = new Meta([pt(0, 0), pt(4, 0), pt(3, 2 * hr3), pt(-1, 2 * hr3)]);
  P.add([0.5, 0, 1.5, 0, 0.5, hr3], hat("P"));
  P.add(
    mul(ttrans(0, 2 * hr3), mul([0.5, hr3, 0, -hr3, 0.5, 0], [0.5, 0, 0, 0, 0.5, 0])),
    hat("P"),
  );
  const F = new Meta([pt(0, 0), pt(3, 0), pt(3.5, hr3), pt(3, 2 * hr3), pt(-1, 2 * hr3)]);
  F.add([0.5, 0, 1.5, 0, 0.5, hr3], hat("F"));
  F.add(
    mul(ttrans(0, 2 * hr3), mul([0.5, hr3, 0, -hr3, 0.5, 0], [0.5, 0, 0, 0, 0.5, 0])),
    hat("F"),
  );
  return [H, T, P, F];
}

const RULES = [
  ["H"],
  [0, 0, "P", 2],
  [1, 0, "H", 2],
  [2, 0, "P", 2],
  [3, 0, "H", 2],
  [4, 4, "P", 2],
  [0, 4, "F", 3],
  [2, 4, "F", 3],
  [4, 1, 3, 2, "F", 0],
  [8, 3, "H", 0],
  [9, 2, "P", 0],
  [10, 2, "H", 0],
  [11, 4, "P", 2],
  [12, 0, "H", 2],
  [13, 0, "F", 3],
  [14, 2, "F", 1],
  [15, 3, "H", 4],
  [8, 2, "F", 1],
  [17, 3, "H", 0],
  [18, 2, "P", 0],
  [19, 2, "H", 2],
  [20, 4, "F", 3],
  [20, 0, "P", 2],
  [22, 0, "H", 2],
  [23, 4, "F", 3],
  [23, 0, "F", 3],
  [16, 0, "P", 2],
  [9, 4, 0, 2, "T", 2],
  [4, 0, "F", 3],
];

function patch([H, T, P, F]) {
  const shapes = { H, T, P, F };
  const ret = new Meta([]);
  for (const r of RULES) {
    if (r.length === 1) ret.add(ident, shapes[r[0]]);
    else if (r.length === 4) {
      const poly = ret.children[r[0]].geom.shape;
      const M = ret.children[r[0]].T;
      const p = transPt(M, poly[(r[1] + 1) % poly.length]);
      const q = transPt(M, poly[r[1]]);
      const n = shapes[r[2]].shape;
      ret.add(matchTwo(n[r[3]], n[(r[3] + 1) % n.length], p, q), shapes[r[2]]);
    } else {
      const chP = ret.children[r[0]];
      const chQ = ret.children[r[2]];
      const p = transPt(chQ.T, chQ.geom.shape[r[3]]);
      const q = transPt(chP.T, chP.geom.shape[r[1]]);
      const n = shapes[r[4]].shape;
      ret.add(matchTwo(n[r[5]], n[(r[5] + 1) % n.length], p, q), shapes[r[4]]);
    }
  }
  return ret;
}

function metatiles(p) {
  const bps1 = p.evalChild(8, 2);
  const bps2 = p.evalChild(21, 2);
  const rbps = transPt(rotAbout(bps1, (-2 * Math.PI) / 3), bps2);
  const p72 = p.evalChild(7, 2);
  const p252 = p.evalChild(25, 2);
  const llc = intersect(bps1, rbps, p.evalChild(6, 2), p72);
  let w = psub(p.evalChild(6, 2), llc);
  const Ho = [llc, bps1];
  w = transPt(trot(-Math.PI / 3), w);
  Ho.push(padd(Ho[1], w));
  Ho.push(p.evalChild(14, 2));
  w = transPt(trot(-Math.PI / 3), w);
  Ho.push(psub(Ho[3], w));
  Ho.push(p.evalChild(6, 2));
  const H = new Meta(Ho);
  for (const ch of [0, 9, 16, 27, 26, 6, 1, 8, 10, 15])
    H.add(p.children[ch].T, p.children[ch].geom);
  const P = new Meta([p72, padd(p72, psub(bps1, llc)), bps1, llc]);
  for (const ch of [7, 2, 3, 4, 28]) P.add(p.children[ch].T, p.children[ch].geom);
  const F = new Meta([
    bps2,
    p.evalChild(24, 2),
    p.evalChild(25, 0),
    p252,
    padd(p252, psub(llc, bps1)),
  ]);
  for (const ch of [21, 20, 22, 23, 24, 25]) F.add(p.children[ch].T, p.children[ch].geom);
  const AAA = Ho[2];
  const BBB = padd(Ho[1], psub(Ho[4], Ho[5]));
  const CCC = transPt(rotAbout(BBB, -Math.PI / 3), AAA);
  const T = new Meta([BBB, CCC, AAA]);
  T.add(p.children[11].T, p.children[11].geom);
  for (const m of [H, P, F, T]) m.recentre();
  return [H, T, P, F];
}

const PALETTES = [
  { H1: "#0f3b57", H: "#7fb3cf", T: "#f2efe6", P: "#c9d9de", F: "#e3e9e6", line: "#13222c" },
  { H1: "#7d2b20", H: "#e6a15a", T: "#f6eedc", P: "#efd3a5", F: "#f3e2c0", line: "#2b1a14" },
  { H1: "#253226", H: "#8fae84", T: "#f2f0e4", P: "#cfdcc4", F: "#e3e9d8", line: "#1b231c" },
];

export function draw({ seed = 6 } = {}) {
  const r = rng(seed);
  r();
  const pal = PALETTES[Math.floor(r() * PALETTES.length)];
  let tiles = initial();
  for (let i = 0; i < 4; i++) tiles = metatiles(patch(tiles));
  const scale = 13;
  const view = mul(ttrans(200, 150), mul(trot(r() * Math.PI * 2), [scale, 0, 0, 0, scale, 0]));
  const paths = { H1: "", H: "", T: "", P: "", F: "" };
  const walk = (node, M) => {
    if (node.hat) {
      const pts = HAT.map((p) => transPt(M, p));
      if (pts.every((p) => p.x < -5) || pts.every((p) => p.x > 405)) return;
      if (pts.every((p) => p.y < -5) || pts.every((p) => p.y > 305)) return;
      paths[node.label] += `M${pts.map((p) => `${f1(p.x)} ${f1(p.y)}`).join("L")}Z`;
      return;
    }
    for (const ch of node.children) walk(ch.geom, mul(M, ch.T));
  };
  walk(tiles[0], view);
  const body = Object.entries(paths)
    .map(([k, d]) => `<path d="${d}" fill="${pal[k]}"/>`)
    .join("");
  const all = Object.values(paths).join("");
  return `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="300" fill="${pal.T}"/>${body}<path d="${all}" fill="none" stroke="${pal.line}" stroke-width="1.2" stroke-linejoin="round"/></svg>`;
}
