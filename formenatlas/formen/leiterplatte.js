// Printed circuit board, through-hole: a DIP-8 chip, axial resistors, radial capacitors and a pin
// header on green solder mask. Every net is routed on a grid in 0°, 45° and 90° steps with
// clearance, top copper first; what cannot be routed on top goes to the bottom layer, which shows
// darker through the mask. Traces of different nets never touch.
import { rng, f1 } from "./rng.js";

export const meta = {
  slug: "leiterplatte",
  title: "Leiterplatte",
  origin: "Paul Eisler, 1936; Grossserie ab den 1950er-Jahren",
  rules: [
    "Leiterbahnen nur in 0°, 45° und 90°",
    "Zwei Netze berühren sich nie, auch nicht an Ecken",
    "Bestückungsdruck weiss: Umriss, Kerbe, Bezeichner",
  ],
  seeded: true,
  note: "Schaltung erfunden, Netze zufällig verbunden",
};

const G = 6;
const COLS = Math.floor(400 / G);
const ROWS = Math.floor(300 / G);
const DIRS = [
  [1, 0],
  [-1, 0],
  [0, 1],
  [0, -1],
  [1, 1],
  [1, -1],
  [-1, 1],
  [-1, -1],
];

function route(block, from, to, net) {
  // Dijkstra on the grid; state = cell and direction, turns cost extra so lines stay straight.
  const key = (x, y, d) => (y * COLS + x) * 9 + d;
  const dist = new Map();
  const prev = new Map();
  const open = [];
  for (const [x, y] of from) {
    const k = key(x, y, 8);
    dist.set(k, 0);
    open.push([0, x, y, 8]);
  }
  const goal = new Set(to.map(([x, y]) => y * COLS + x));
  const free = (x, y) =>
    x > 0 && y > 0 && x < COLS - 1 && y < ROWS - 1 && (block[y][x] === 0 || block[y][x] === net);
  while (open.length) {
    let bi = 0;
    for (let i = 1; i < open.length; i++) if (open[i][0] < open[bi][0]) bi = i;
    const [c, x, y, d] = open[bi];
    open[bi] = open[open.length - 1];
    open.pop();
    if (c > (dist.get(key(x, y, d)) ?? Infinity)) continue;
    if (goal.has(y * COLS + x)) {
      const path = [[x, y]];
      let k = key(x, y, d);
      while (prev.has(k)) {
        k = prev.get(k);
        const cell = Math.floor(k / 9);
        path.push([cell % COLS, Math.floor(cell / COLS)]);
      }
      return path.reverse();
    }
    for (let nd = 0; nd < 8; nd++) {
      const [dx, dy] = DIRS[nd];
      const nx = x + dx;
      const ny = y + dy;
      if (!free(nx, ny)) continue;
      if (nd >= 4 && (!free(x + dx, y) || !free(x, y + dy))) continue;
      if (d !== 8 && nd !== d) {
        const [px, py] = DIRS[d];
        if (px * dx + py * dy < 0 || (px * dx + py * dy === 0 && nd >= 4 && d >= 4)) continue;
      }
      const nc = c + (nd >= 4 ? 1.41 : 1) + (d !== 8 && nd !== d ? 3 : 0);
      const nk = key(nx, ny, nd);
      if (nc < (dist.get(nk) ?? Infinity)) {
        dist.set(nk, nc);
        prev.set(nk, key(x, y, d));
        open.push([nc, nx, ny, nd]);
      }
    }
  }
  return null;
}

export function draw({ seed = 61 } = {}) {
  const r = rng(seed);
  r();
  const layers = [0, 1].map(() => Array.from({ length: ROWS }, () => new Array(COLS).fill(0)));
  const pads = [];
  const silk = [];
  const mark = (x, y, net, halo = 1) => {
    for (const L of layers)
      for (let dy = -halo; dy <= halo; dy++)
        for (let dx = -halo; dx <= halo; dx++) {
          const yy = y + dy;
          const xx = x + dx;
          if (yy < 0 || xx < 0 || yy >= ROWS || xx >= COLS) continue;
          if (L[yy][xx] === 0) L[yy][xx] = dx === 0 && dy === 0 ? net : -1;
          else if (dx === 0 && dy === 0) L[yy][xx] = net;
        }
  };
  let nextPad = 1;
  const pad = (x, y, square) => {
    const id = nextPad++;
    pads.push({ x, y, id, square });
    return id;
  };
  // DIP-8 in the middle: 3 cells apart along a row, rows 5 cells apart.
  const ux = 28 + Math.floor(r() * 8);
  const uy = 20 + Math.floor(r() * 6);
  const chip = [];
  for (let i = 0; i < 4; i++) chip.push(pad(ux + i * 3, uy + 5, i === 0));
  for (let i = 0; i < 4; i++) chip.push(pad(ux + 9 - i * 3, uy, false));
  silk.push(
    `<rect x="${(ux - 1) * G}" y="${(uy + 1) * G}" width="${11 * G}" height="${3 * G}" rx="2"/><path d="M${(ux - 1) * G} ${(uy + 2) * G + 2}a4 4 0 0 1 0 ${G * 1 - 4}"/>`,
    `<text x="${(ux + 4.5) * G}" y="${(uy + 3) * G - 1}">U1</text>`,
  );
  // Passives on free spots around the chip, each two pads.
  const parts = [];
  const taken = (x, y, w, h) =>
    parts.some(
      (p) => x < p.x + p.w + 2 && x + w + 2 > p.x && y < p.y + p.h + 2 && y + h + 2 > p.y,
    ) ||
    (x < ux + 12 && x + w > ux - 3 && y < uy + 8 && y + h > uy - 3);
  let rN = 1;
  let cN = 1;
  for (let tries = 0; parts.length < 7 && tries < 400; tries++) {
    const res = r() < 0.6;
    const vertical = r() < 0.5;
    const len = res ? 6 : 3;
    const w = vertical ? 1 : len;
    const h = vertical ? len : 1;
    const x = 4 + Math.floor(r() * (COLS - 10 - w));
    const y = 4 + Math.floor(r() * (ROWS - 10 - h));
    if (taken(x, y, w, h)) continue;
    const a = pad(x, y, false);
    const b = pad(x + (vertical ? 0 : len), y + (vertical ? len : 0), false);
    const name = res ? `R${rN++}` : `C${cN++}`;
    parts.push({ x, y, w, h, a, b });
    const cx = (x + (vertical ? 0 : len / 2)) * G;
    const cy = (y + (vertical ? len / 2 : 0)) * G;
    if (res)
      silk.push(
        vertical
          ? `<rect x="${cx - 4}" y="${cy - 10}" width="8" height="20" rx="2"/>`
          : `<rect x="${cx - 10}" y="${cy - 4}" width="20" height="8" rx="2"/>`,
      );
    else silk.push(`<circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(len * G * 0.5 + 4)}"/>`);
    silk.push(
      `<text x="${f1(cx + (vertical ? 9 : 0))}" y="${f1(cy + (vertical ? 3 : -9))}" text-anchor="${vertical ? "start" : "middle"}">${name}</text>`,
    );
  }
  // Pin header at the bottom edge.
  const hx = 6 + Math.floor(r() * 20);
  const header = [0, 1, 2, 3].map((i) => pad(hx + i * 3, ROWS - 4, i === 0));
  silk.push(
    `<rect x="${(hx - 1.5) * G}" y="${(ROWS - 5.5) * G}" width="${12 * G}" height="${3 * G}"/>`,
    `<text x="${(hx + 4.5) * G}" y="${(ROWS - 6.2) * G}" text-anchor="middle">J1</text>`,
  );
  for (const p of pads) mark(p.x, p.y, p.id, 2);
  // Nets: chip pins to passives and header, passives chained; each net joins two pads.
  const pool = [...parts.flatMap((p) => [p.a, p.b]), ...header];
  const nets = [];
  for (const c of chip)
    if (pool.length && r() < 0.85) nets.push([c, pool.splice(Math.floor(r() * pool.length), 1)[0]]);
  while (pool.length > 1 && nets.length < 12)
    nets.push([pool.shift(), pool.splice(Math.floor(r() * pool.length), 1)[0]]);
  const byId = new Map(pads.map((p) => [p.id, p]));
  const traces = [[], []];
  for (const [a, b] of nets) {
    const A = byId.get(a);
    const B = byId.get(b);
    const net = 1000 + a;
    for (let L = 0; L < 2; L++) {
      const block = layers[L];
      // Let this net use both pads' clearance areas.
      const saved = [];
      for (const P of [A, B])
        for (let dy = -2; dy <= 2; dy++)
          for (let dx = -2; dx <= 2; dx++) {
            const v = block[P.y + dy]?.[P.x + dx];
            if (v === -1 || v === P.id) {
              saved.push([P.x + dx, P.y + dy, v]);
              block[P.y + dy][P.x + dx] = net;
            }
          }
      const path = route(block, [[A.x, A.y]], [[B.x, B.y]], net);
      if (!path) {
        for (const [x, y, v] of saved) block[y][x] = v;
        continue;
      }
      for (const [x, y] of path)
        for (let dy = -1; dy <= 1; dy++)
          for (let dx = -1; dx <= 1; dx++) {
            const v = block[y + dy]?.[x + dx];
            if (v === 0 || v === -1) block[y + dy][x + dx] = dx || dy ? net + 0.5 : net;
          }
      traces[L].push(path);
      break;
    }
  }
  const poly = (path) => {
    // Keep only corner points.
    const pts = path.filter((p, i) => {
      if (i === 0 || i === path.length - 1) return true;
      const a = path[i - 1];
      const b = path[i + 1];
      return p[0] - a[0] !== b[0] - p[0] || p[1] - a[1] !== b[1] - p[1];
    });
    return "M" + pts.map(([x, y]) => `${x * G} ${y * G}`).join("L");
  };
  const bottom = traces[1].map(poly).join("");
  const top = traces[0].map(poly).join("");
  const padSvg = pads
    .map((p) =>
      p.square
        ? `<rect x="${p.x * G - 5}" y="${p.y * G - 5}" width="10" height="10" fill="#d9b25a"/><circle cx="${p.x * G}" cy="${p.y * G}" r="1.8" fill="#1c1c1c"/>`
        : `<circle cx="${p.x * G}" cy="${p.y * G}" r="5" fill="#d9b25a"/><circle cx="${p.x * G}" cy="${p.y * G}" r="1.8" fill="#1c1c1c"/>`,
    )
    .join("");
  const holes = [
    [12, 12],
    [388, 12],
    [12, 288],
    [388, 288],
  ]
    .map(
      ([x, y]) =>
        `<circle cx="${x}" cy="${y}" r="6" fill="#d9b25a"/><circle cx="${x}" cy="${y}" r="3.6" fill="#1c1c1c"/>`,
    )
    .join("");
  return `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="300" rx="6" fill="#1f5e3a"/>
    <path d="${bottom}" fill="none" stroke="#174a2d" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="${top}" fill="none" stroke="#2f8a52" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    ${padSvg}${holes}
    <g fill="none" stroke="#f2f2ee" stroke-width="1.1">${silk.filter((s) => !s.startsWith("<text")).join("")}</g>
    <g fill="#f2f2ee" font-family="Geist Mono, monospace" font-size="8">${silk.filter((s) => s.startsWith("<text")).join("")}</g></svg>`;
}
