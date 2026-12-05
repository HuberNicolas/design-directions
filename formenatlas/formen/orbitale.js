// Atomic orbitals, the angular part as polar plots in a plane through the nucleus: the distance from
// the centre is |Y|, the colour is the sign of the wave function, dashed lines are nodal planes.
// 1s round, 2p a dumbbell, 3d four leaves, and the odd one out, 3d z², with its ring.
export const meta = {
  slug: "orbitale",
  title: "Orbitale",
  origin: "Erwin Schrödinger, 1926; Bilder nach Linus Pauling und den Chemiebüchern seither",
  rules: [
    "Die Form zeigt die Richtung, nicht eine Bahn",
    "Zwei Farben für das Vorzeichen der Wellenfunktion",
    "Knotenebenen trennen die Lappen",
  ],
};

const POS = "#3a6fb0";
const NEG = "#e0873a";

// Lobes of a signed polar function f(φ), φ measured from the x axis, picture y up.
function lobes(f, cx, cy, R) {
  const d = { pos: "", neg: "" };
  const N = 360;
  let cur = null;
  let seg = "";
  for (let k = 0; k <= N; k++) {
    const a = (k / N) * Math.PI * 2;
    const v = f(a);
    const s = v >= 0 ? "pos" : "neg";
    const x = (cx + R * Math.abs(v) * Math.cos(a)).toFixed(1);
    const y = (cy - R * Math.abs(v) * Math.sin(a)).toFixed(1);
    if (s !== cur) {
      if (cur) d[cur] += `${seg}L${cx} ${cy}Z`;
      seg = `M${cx} ${cy}`;
      cur = s;
    }
    seg += `L${x} ${y}`;
  }
  d[cur] += `${seg}L${cx} ${cy}Z`;
  return d;
}

const PANELS = [
  ["1s", "", () => 0.75, []],
  ["2p", "x", (a) => Math.cos(a), [90]],
  ["2p", "z", (a) => Math.sin(a), [0]],
  ["3d", "xy", (a) => Math.sin(2 * a), [0, 90]],
  ["3d", "x²−y²", (a) => Math.cos(2 * a), [45, 135]],
  ["3d", "z²", (a) => (3 * Math.sin(a) ** 2 - 1) / 2, [35.26, 144.74]],
];

export function draw() {
  let out = "";
  PANELS.forEach(([main, sub, f, nodes], i) => {
    const cx = 70 + (i % 3) * 130;
    const cy = 78 + Math.floor(i / 3) * 145;
    const R = 50;
    const d = i
      ? lobes(f, cx, cy, R)
      : { pos: `M${cx - 37.5} ${cy}a37.5 37.5 0 1 0 75 0a37.5 37.5 0 1 0 -75 0`, neg: "" };
    const axes = `M${cx - 58} ${cy}H${cx + 58}M${cx} ${cy - 58}V${cy + 58}`;
    const node = nodes
      .map((deg) => {
        const a = (deg * Math.PI) / 180;
        const dx = 56 * Math.cos(a);
        const dy = 56 * Math.sin(a);
        return `M${(cx - dx).toFixed(1)} ${(cy + dy).toFixed(1)}L${(cx + dx).toFixed(1)} ${(cy - dy).toFixed(1)}`;
      })
      .join("");
    out += `<path d="${axes}" stroke="#c4bfb2" stroke-width="0.8"/>
      <path d="${d.pos}" fill="${POS}" stroke="#1f3f6b" stroke-width="0.8"/>${d.neg ? `<path d="${d.neg}" fill="${NEG}" stroke="#8a4a14" stroke-width="0.8"/>` : ""}
      ${node ? `<path d="${node}" stroke="#4d4a43" stroke-width="0.8" stroke-dasharray="3 3"/>` : ""}
      <text x="${cx - 58}" y="${cy - 48}" font-family="Source Sans 3, sans-serif" font-size="12" fill="#2b2924">${main}<tspan font-size="8" dy="3">${sub}</tspan></text>`;
  });
  return `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="300" fill="#f4f1e9"/>
    ${out}</svg>`;
}
