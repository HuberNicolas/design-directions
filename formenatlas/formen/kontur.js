// Contour lines by marching squares, shared by the forms that draw level lines of a computed field
// (Mandelbrot set, Chladni figures, equipotentials). v holds (nx + 1) × (ny + 1) samples, row by row.
// Returns polylines in grid units; a closed line ends on its first point.
export function contour(v, nx, ny, level) {
  const W = nx + 1;
  const at = (i, j) => v[j * W + i] - level;
  const pts = new Map();
  const adj = new Map();
  // Edge keys: horizontal edge from (i, j) to (i + 1, j) is 2k, vertical edge from (i, j) to (i, j + 1) is 2k + 1.
  const H = (i, j) => 2 * (j * W + i);
  const V = (i, j) => 2 * (j * W + i) + 1;
  const point = (k) => {
    if (pts.has(k)) return;
    const e = k >> 1;
    const i = e % W;
    const j = (e - i) / W;
    const a = at(i, j);
    if (k & 1) {
      const b = at(i, j + 1);
      pts.set(k, [i, j + a / (a - b)]);
    } else {
      const b = at(i + 1, j);
      pts.set(k, [i + a / (a - b), j]);
    }
  };
  const link = (p, q) => {
    point(p);
    point(q);
    if (!adj.has(p)) adj.set(p, []);
    if (!adj.has(q)) adj.set(q, []);
    adj.get(p).push(q);
    adj.get(q).push(p);
  };
  for (let j = 0; j < ny; j++)
    for (let i = 0; i < nx; i++) {
      const a = at(i, j) > 0;
      const b = at(i + 1, j) > 0;
      const c = at(i + 1, j + 1) > 0;
      const d = at(i, j + 1) > 0;
      const T = H(i, j);
      const R = V(i + 1, j);
      const B = H(i, j + 1);
      const L = V(i, j);
      const cut = [];
      if (a !== b) cut.push(T);
      if (b !== c) cut.push(R);
      if (c !== d) cut.push(B);
      if (d !== a) cut.push(L);
      if (cut.length === 2) link(cut[0], cut[1]);
      else if (cut.length === 4) {
        const m = at(i, j) + at(i + 1, j) + at(i + 1, j + 1) + at(i, j + 1) > 0;
        // Saddle: the centre decides which pair of corners is joined.
        if (a === m) {
          link(T, R);
          link(B, L);
        } else {
          link(L, T);
          link(R, B);
        }
      }
    }
  const seen = new Set();
  const lines = [];
  const walk = (start) => {
    const line = [start];
    seen.add(start);
    let prev = -1;
    let cur = start;
    for (;;) {
      const next = adj.get(cur).find((k) => k !== prev && !seen.has(k));
      if (next === undefined) {
        if (adj.get(cur).includes(start) && line.length > 2) line.push(start);
        break;
      }
      seen.add(next);
      line.push(next);
      prev = cur;
      cur = next;
    }
    lines.push(line.map((k) => pts.get(k)));
  };
  for (const [k, n] of adj) if (n.length === 1 && !seen.has(k)) walk(k);
  for (const k of adj.keys()) if (!seen.has(k)) walk(k);
  return lines;
}

// Polyline to path data: map grid units to the picture and drop points closer than tol.
export function pathOf(lines, map, tol = 1) {
  let d = "";
  for (const line of lines) {
    let last = null;
    line.forEach((p, n) => {
      const [x, y] = map(p);
      if (last && n < line.length - 1 && Math.hypot(x - last[0], y - last[1]) < tol) return;
      d += `${last ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`;
      last = [x, y];
    });
  }
  return d;
}
