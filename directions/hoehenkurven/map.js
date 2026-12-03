// Density map: synthetic clusters -> density grid -> contours (marching squares).
// Height = point density. Replace CLUSTERS with real data via d3.contourDensity in production.

const W = 960;
const H = 680;
const STEP = 6;
const CLUSTERS = [
  { name: "Gipfel Nord", x: 270, y: 210, s: 72, n: 312 },
  { name: "Ostgrat", x: 640, y: 190, s: 88, n: 268 },
  { name: "Südhorn", x: 700, y: 480, s: 58, n: 171 },
  { name: "Westkopf", x: 270, y: 500, s: 52, n: 91 },
];
const LAKE = { x: 480, y: 600, rx: 120, ry: 52, name: "See der fehlenden Werte" };
const HUTS = [
  [120, 90],
  [880, 80],
  [905, 610],
  [470, 300],
];

const NS = "http://www.w3.org/2000/svg";
const svg = document.querySelector("#map");
const el = (name, attrs = {}, text) => {
  const n = document.createElementNS(NS, name);
  for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v);
  if (text != null) n.textContent = text;
  return n;
};

// Density grid
const cols = Math.floor(W / STEP) + 1;
const rows = Math.floor(H / STEP) + 1;
const grid = new Float64Array(cols * rows);
let max = 0;
for (let j = 0; j < rows; j++) {
  for (let i = 0; i < cols; i++) {
    const x = i * STEP;
    const y = j * STEP;
    let v = 0;
    for (const c of CLUSTERS) {
      const d2 = (x - c.x) ** 2 + (y - c.y) ** 2;
      v += (c.n / (c.s * c.s)) * Math.exp(-d2 / (2 * c.s * c.s));
    }
    // A gentle ridge between north and east, so the trail has a pass to cross
    v += 0.012 * Math.exp(-(((y - 200) / 60) ** 2)) * Math.exp(-(((x - 450) / 140) ** 2));
    grid[j * cols + i] = v;
    if (v > max) max = v;
  }
}

// Marching squares for one level -> path data
function contour(level) {
  let d = "";
  const at = (i, j) => grid[j * cols + i];
  const lerp = (a, b, va, vb) => a + ((level - va) / (vb - va)) * (b - a);
  let first = null;
  for (let j = 0; j < rows - 1; j++) {
    for (let i = 0; i < cols - 1; i++) {
      const a = at(i, j),
        b = at(i + 1, j),
        c = at(i + 1, j + 1),
        e = at(i, j + 1);
      const k =
        (a > level ? 8 : 0) | (b > level ? 4 : 0) | (c > level ? 2 : 0) | (e > level ? 1 : 0);
      if (k === 0 || k === 15) continue;
      const x = i * STEP,
        y = j * STEP;
      const top = [lerp(x, x + STEP, a, b), y];
      const right = [x + STEP, lerp(y, y + STEP, b, c)];
      const bottom = [lerp(x, x + STEP, e, c), y + STEP];
      const left = [x, lerp(y, y + STEP, a, e)];
      const segs = {
        1: [[left, bottom]],
        2: [[bottom, right]],
        3: [[left, right]],
        4: [[top, right]],
        5: [
          [left, top],
          [bottom, right],
        ],
        6: [[top, bottom]],
        7: [[left, top]],
        8: [[left, top]],
        9: [[top, bottom]],
        10: [
          [left, bottom],
          [top, right],
        ],
        11: [[top, right]],
        12: [[left, right]],
        13: [[bottom, right]],
        14: [[left, bottom]],
      }[k];
      for (const [p, q] of segs) {
        d += `M${p[0].toFixed(1)} ${p[1].toFixed(1)}L${q[0].toFixed(1)} ${q[1].toFixed(1)}`;
        // Label on the western flank of the first summit, so labels line up like on a map
        if (
          Math.abs(p[1] - CLUSTERS[0].y) < STEP &&
          p[0] < CLUSTERS[0].x &&
          (!first || p[0] < first[0])
        )
          first = p;
      }
    }
  }
  return { d, labelAt: first };
}

// Paper, lake, contours
svg.append(el("rect", { x: 0, y: 0, width: W, height: H, fill: "var(--paper)" }));

const LEVELS = 16;
const contours = el("g", { fill: "none", "stroke-linejoin": "round" });
const labels = el("g", { class: "clabels" });
for (let l = 1; l <= LEVELS; l++) {
  const level = (max * l) / (LEVELS + 1);
  const isIndex = l % 5 === 0;
  const { d, labelAt } = contour(level);
  if (!d) continue;
  contours.append(
    el("path", {
      d,
      pathLength: 1,
      class: "c",
      stroke: isIndex ? "var(--contour-index)" : "var(--contour)",
      "stroke-width": isIndex ? 1.8 : 0.9,
      style: `--delay:${(LEVELS - l) * 70}ms`,
    }),
  );
  if (isIndex && labelAt) {
    labels.append(
      el(
        "text",
        { x: labelAt[0], y: labelAt[1] - 4, "text-anchor": "middle", class: "clabel" },
        `${Math.round((level / max) * 100)} %`,
      ),
    );
  }
}
svg.append(contours);

svg.append(
  el("ellipse", {
    cx: LAKE.x,
    cy: LAKE.y,
    rx: LAKE.rx,
    ry: LAKE.ry,
    fill: "var(--water-fill)",
    stroke: "var(--water)",
    "stroke-width": 1.2,
  }),
);
svg.append(
  el("text", { x: LAKE.x, y: LAKE.y + 5, "text-anchor": "middle", class: "water" }, LAKE.name),
);
svg.append(labels);

// Trail between summits (nearest-neighbour order), white casing + red dash
const order = [0, 1, 2, 3];
const pts = order.map((i) => CLUSTERS[i]);
let td = `M${pts[0].x} ${pts[0].y}`;
for (let i = 1; i < pts.length; i++) {
  const p = pts[i - 1],
    q = pts[i];
  const mx = (p.x + q.x) / 2 + (q.y - p.y) * 0.18;
  const my = (p.y + q.y) / 2 - (q.x - p.x) * 0.18;
  td += `Q${mx} ${my} ${q.x} ${q.y}`;
}
svg.append(
  el("path", { d: td, fill: "none", stroke: "#fff", "stroke-width": 5, "stroke-linecap": "round" }),
);
svg.append(
  el("path", {
    d: td,
    fill: "none",
    stroke: "var(--trail)",
    "stroke-width": 2.5,
    "stroke-dasharray": "9 6",
  }),
);

// Summits
for (const c of CLUSTERS) {
  const g = el("g", { class: "summit" });
  g.append(el("path", { d: `M${c.x} ${c.y - 7}l7 12h-14z`, fill: "var(--ink)" }));
  g.append(el("text", { x: c.x + 12, y: c.y - 6, class: "summit-name" }, c.name));
  g.append(el("text", { x: c.x + 12, y: c.y + 12, class: "summit-n" }, `${c.n} Punkte`));
  svg.append(g);
}

// Huts (outliers)
for (const [x, y] of HUTS) {
  svg.append(el("rect", { x: x - 4, y: y - 4, width: 8, height: 8, fill: "var(--ink)" }));
}
svg.append(
  el(
    "text",
    { x: HUTS[1][0] - 10, y: HUTS[1][1] + 4, "text-anchor": "end", class: "hut" },
    "Hütte (Ausreisser)",
  ),
);

// Neatline + ticks
svg.append(
  el("rect", { x: 0.5, y: 0.5, width: W - 1, height: H - 1, fill: "none", stroke: "var(--ink)" }),
);
const ticks = el("g", { stroke: "var(--ink)", "stroke-width": 1 });
for (let x = 100; x < W; x += 100) ticks.append(el("path", { d: `M${x} 0v8M${x} ${H}v-8` }));
for (let y = 100; y < H; y += 100) ticks.append(el("path", { d: `M0 ${y}h8M${W} ${y}h-8` }));
svg.append(ticks);
