// Deterministic poster generator: same name + number + rule + variant -> same SVG.

export const SERIES = ["#d6302b", "#ef8a1f", "#f3c300", "#23955a", "#2457c5", "#6a3fb2"];
const INK = "#111111";
const PAPER = "#f7f6f2";

function hash(str) {
  let h = 2166136261;
  for (const ch of str) {
    h ^= ch.codePointAt(0);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

const esc = (s) =>
  s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

function raster(n, offset) {
  const k = Math.ceil(Math.sqrt(n));
  const size = 520 / k;
  let out = "";
  for (let i = 0; i < n; i++) {
    const r = Math.floor(i / k);
    const c = i % k;
    const color = SERIES[(r + c + offset) % SERIES.length];
    out += `<rect x="${40 + c * size}" y="${40 + r * size}" width="${size - 6}" height="${size - 6}" fill="${color}"/>`;
  }
  return out;
}

function reihe(n, offset) {
  // Bar widths 1, 2, ..., n scaled to fill 520px
  const total = (n * (n + 1)) / 2;
  const gap = n > 24 ? 2 : 4;
  const usable = 520 - gap * (n - 1);
  let x = 40;
  let out = "";
  for (let i = 1; i <= n; i++) {
    const w = (usable * i) / total;
    out += `<rect x="${x.toFixed(2)}" y="40" width="${w.toFixed(2)}" height="520" fill="${SERIES[(i + offset) % SERIES.length]}"/>`;
    x += w + gap;
  }
  return out;
}

function kreis(n, offset) {
  const step = 260 / n;
  let out = "";
  for (let i = 0; i < n; i++) {
    const r = 260 - i * step;
    out += `<circle cx="300" cy="300" r="${r.toFixed(2)}" fill="${SERIES[(i + offset) % SERIES.length]}"/>`;
  }
  return out;
}

export const RULES = { raster, reihe, kreis };
const RULE_NAMES = { raster: "Raster", reihe: "Reihe", kreis: "Kreis" };

export function poster({ name, number, rule = "raster", variant = 0, unit = "" }) {
  const n = Math.max(1, Math.min(64, Math.round(Number(number) || 1)));
  const offset = (hash(`${name}`) + Number(variant)) % SERIES.length;
  const body = RULES[rule](n, offset);
  const title = esc(name || "Untitled");
  const caption = esc(`${n}${unit ? " " + unit : ""} · ${RULE_NAMES[rule]}`);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 800" role="img" aria-label="${title}: ${caption}">
<rect width="600" height="800" fill="${PAPER}"/>
${body}
<text x="40" y="660" font-family="Inter Tight, Helvetica, Arial, sans-serif" font-weight="800" font-size="${title.length > 18 ? 40 : 52}" letter-spacing="-1.5" fill="${INK}">${title}</text>
<text x="40" y="704" font-family="Inter Tight, Helvetica, Arial, sans-serif" font-weight="500" font-size="22" fill="${INK}">${caption}</text>
<rect x="40" y="740" width="520" height="2" fill="${INK}"/>
</svg>`;
}
