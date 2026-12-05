// Benzene after Kekulé: six carbon atoms in a ring, each with one hydrogen, single and double bonds
// alternating. Two such structures describe the same molecule, the double arrow says it is neither
// but something in between; the circle in the ring is the modern shorthand for that.
export const meta = {
  slug: "benzol",
  title: "Benzolring",
  origin: "August Kekulé, 1865; Kreisschreibweise nach Robinson, 1925",
  rules: [
    "Sechseck aus Kohlenstoff, an jeder Ecke ein Wasserstoff",
    "Einfach- und Doppelbindungen wechseln sich ab",
    "Der Doppelpfeil verbindet zwei Schreibweisen desselben Moleküls",
  ],
};

const INK = "#1f2329";
const hex = (cx, cy, R, k) => {
  const a = (Math.PI / 3) * k - Math.PI / 2;
  return [cx + R * Math.cos(a), cy + R * Math.sin(a)];
};
const f1 = (n) => n.toFixed(1);

// Skeletal ring; double bonds on the edges k where k % 2 === shift, drawn as an inner parallel line.
function ring(cx, cy, R, shift, circle) {
  let d = "";
  for (let k = 0; k < 6; k++) {
    const [x0, y0] = hex(cx, cy, R, k);
    const [x1, y1] = hex(cx, cy, R, k + 1);
    d += `M${f1(x0)} ${f1(y0)}L${f1(x1)} ${f1(y1)}`;
    if (!circle && k % 2 === shift) {
      const [a0, b0] = hex(cx, cy, R * 0.78, k);
      const [a1, b1] = hex(cx, cy, R * 0.78, k + 1);
      const t = 0.14;
      d += `M${f1(a0 + (a1 - a0) * t)} ${f1(b0 + (b1 - b0) * t)}L${f1(a1 - (a1 - a0) * t)} ${f1(b1 - (b1 - b0) * t)}`;
    }
  }
  return `<path d="${d}" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>${circle ? `<circle cx="${cx}" cy="${cy}" r="${f1(R * 0.6)}" fill="none" stroke="${INK}" stroke-width="2"/>` : ""}`;
}

export function draw() {
  // Full structural formula above.
  const cx = 200;
  const cy = 96;
  const R = 46;
  let bonds = "";
  let atoms = "";
  for (let k = 0; k < 6; k++) {
    const [x0, y0] = hex(cx, cy, R, k);
    const [x1, y1] = hex(cx, cy, R, k + 1);
    const [hx, hy] = hex(cx, cy, R + 34, k);
    const sh = (x, y, x2, y2, t) => [x + (x2 - x) * t, y + (y2 - y) * t];
    const [p0x, p0y] = sh(x0, y0, x1, y1, 0.2);
    const [p1x, p1y] = sh(x0, y0, x1, y1, 0.8);
    if (k % 2 === 0) {
      // Double bond: two lines, offset across the bond.
      const nx = -(y1 - y0) / R;
      const ny = (x1 - x0) / R;
      for (const o of [-2.6, 2.6])
        bonds += `M${f1(p0x + nx * o)} ${f1(p0y + ny * o)}L${f1(p1x + nx * o)} ${f1(p1y + ny * o)}`;
    } else bonds += `M${f1(p0x)} ${f1(p0y)}L${f1(p1x)} ${f1(p1y)}`;
    const [q0x, q0y] = sh(x0, y0, hx, hy, 0.3);
    const [q1x, q1y] = sh(x0, y0, hx, hy, 0.7);
    bonds += `M${f1(q0x)} ${f1(q0y)}L${f1(q1x)} ${f1(q1y)}`;
    atoms += `<text x="${f1(x0)}" y="${f1(y0 + 5)}" text-anchor="middle">C</text><text x="${f1(hx)}" y="${f1(hy + 5)}" text-anchor="middle">H</text>`;
  }
  return `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="300" fill="#f6f3ec"/>
    <path d="${bonds}" stroke="${INK}" stroke-width="1.6" stroke-linecap="round"/>
    <g font-family="Source Sans 3, sans-serif" font-size="15" fill="${INK}">${atoms}</g>
    <text x="388" y="22" text-anchor="end" font-family="Source Sans 3, sans-serif" font-size="12" fill="${INK}">C<tspan font-size="9" dy="3">6</tspan><tspan dy="-3">H</tspan><tspan font-size="9" dy="3">6</tspan></text>
    ${ring(78, 236, 36, 0, false)}${ring(200, 236, 36, 1, false)}${ring(322, 236, 36, 0, true)}
    <path d="M124 236H154M124 236l7 -5M124 236l7 5M154 236l-7 -5M154 236l-7 5" fill="none" stroke="${INK}" stroke-width="1.6" stroke-linecap="round"/>
    <text x="261" y="241" text-anchor="middle" font-family="Source Sans 3, sans-serif" font-size="18" fill="${INK}">=</text></svg>`;
}
