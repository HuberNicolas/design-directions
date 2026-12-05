// QR code, version 2 (25 × 25 modules), error correction level L, byte mode, encoded for real:
// three finder patterns, timing lines, one alignment pattern, Reed–Solomon over GF(256), a data
// mask and the BCH-protected format information. It scans. `draw({ text })` encodes up to 26 bytes.
import { rng } from "./rng.js";

export const meta = {
  slug: "qrcode",
  title: "QR-Code",
  origin: "Masahiro Hara, Denso Wave, 1994; ISO/IEC 18004",
  rules: [
    "Drei Suchmuster in den Ecken, das vierte fehlt",
    "Reed-Solomon-Korrektur: ein Teil darf fehlen",
    "Eine Maske bricht grosse gleichfarbige Flächen auf",
  ],
  seeded: true,
  note: "Echt codiert, scannbar",
};

const TEXTS = [
  "FORMENATLAS",
  "HALLO WELT",
  "TAFEL 57",
  "Grammatik vor Farbe",
  "Drei Suchmuster",
  "Ein Code, der scannt",
];
const SIZE = 25;
const DATA = 28;
const ECC = 16;

// GF(256) with the QR polynomial x^8 + x^4 + x^3 + x^2 + 1.
const EXP = new Array(512);
const LOG = new Array(256);
for (let i = 0, x = 1; i < 255; i++) {
  EXP[i] = x;
  LOG[x] = i;
  x <<= 1;
  if (x & 0x100) x ^= 0x11d;
}
for (let i = 255; i < 512; i++) EXP[i] = EXP[i - 255];
const mul = (a, b) => (a && b ? EXP[LOG[a] + LOG[b]] : 0);

function reedSolomon(data, n) {
  let gen = [1];
  for (let i = 0; i < n; i++) {
    const next = new Array(gen.length + 1).fill(0);
    gen.forEach((g, j) => {
      next[j] ^= g;
      next[j + 1] ^= mul(g, EXP[i]);
    });
    gen = next;
  }
  const rem = new Array(n).fill(0);
  for (const d of data) {
    const f = d ^ rem.shift();
    rem.push(0);
    for (let j = 0; j < n; j++) rem[j] ^= mul(gen[j + 1], f);
  }
  return rem;
}

function codewords(text) {
  const bytes = [...new TextEncoder().encode(text)].slice(0, DATA - 2);
  const bits = [];
  const put = (v, n) => {
    for (let i = n - 1; i >= 0; i--) bits.push((v >> i) & 1);
  };
  put(0b0100, 4);
  put(bytes.length, 8);
  bytes.forEach((b) => put(b, 8));
  put(0, Math.min(4, DATA * 8 - bits.length));
  while (bits.length % 8) bits.push(0);
  const out = [];
  for (let i = 0; i < bits.length; i += 8) out.push(parseInt(bits.slice(i, i + 8).join(""), 2));
  for (let p = 0; out.length < DATA; p++) out.push(p % 2 ? 0x11 : 0xec);
  return [...out, ...reedSolomon(out, ECC)];
}

const MASKS = [
  (x, y) => (x + y) % 2 === 0,
  (x, y) => y % 2 === 0,
  (x) => x % 3 === 0,
  (x, y) => (x + y) % 3 === 0,
  (x, y) => (Math.floor(x / 3) + Math.floor(y / 2)) % 2 === 0,
  (x, y) => ((x * y) % 2) + ((x * y) % 3) === 0,
  (x, y) => (((x * y) % 2) + ((x * y) % 3)) % 2 === 0,
  (x, y) => (((x + y) % 2) + ((x * y) % 3)) % 2 === 0,
];

export function matrix(text, mask) {
  const m = Array.from({ length: SIZE }, () => new Array(SIZE).fill(false));
  const fn = Array.from({ length: SIZE }, () => new Array(SIZE).fill(false));
  const set = (x, y, dark) => {
    m[y][x] = dark;
    fn[y][x] = true;
  };
  for (let i = 0; i < SIZE; i++) {
    set(6, i, i % 2 === 0);
    set(i, 6, i % 2 === 0);
  }
  for (const [cx, cy] of [
    [3, 3],
    [SIZE - 4, 3],
    [3, SIZE - 4],
  ])
    for (let dy = -4; dy <= 4; dy++)
      for (let dx = -4; dx <= 4; dx++) {
        const x = cx + dx;
        const y = cy + dy;
        if (x < 0 || y < 0 || x >= SIZE || y >= SIZE) continue;
        const d = Math.max(Math.abs(dx), Math.abs(dy));
        set(x, y, d !== 2 && d !== 4);
      }
  for (let dy = -2; dy <= 2; dy++)
    for (let dx = -2; dx <= 2; dx++)
      set(18 + dx, 18 + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1);
  // Format information: level L (01) and the mask, BCH(15,5), XOR 0x5412.
  const fdata = (1 << 3) | mask;
  let rem = fdata;
  for (let i = 0; i < 10; i++) rem = (rem << 1) ^ ((rem >> 9) * 0x537);
  const f = ((fdata << 10) | rem) ^ 0x5412;
  const bit = (i) => ((f >> i) & 1) === 1;
  for (let i = 0; i <= 5; i++) set(8, i, bit(i));
  set(8, 7, bit(6));
  set(8, 8, bit(7));
  set(7, 8, bit(8));
  for (let i = 9; i < 15; i++) set(14 - i, 8, bit(i));
  for (let i = 0; i < 8; i++) set(SIZE - 1 - i, 8, bit(i));
  for (let i = 8; i < 15; i++) set(8, SIZE - 15 + i, bit(i));
  set(8, SIZE - 8, true);
  // Data in two-column zigzag from the bottom right, skipping the vertical timing column.
  const words = codewords(text);
  let k = 0;
  for (let right = SIZE - 1; right >= 1; right -= 2) {
    if (right === 6) right = 5;
    for (let v = 0; v < SIZE; v++)
      for (let j = 0; j < 2; j++) {
        const x = right - j;
        const y = ((right + 1) & 2) === 0 ? SIZE - 1 - v : v;
        if (fn[y][x]) continue;
        if (k < words.length * 8) m[y][x] = ((words[k >> 3] >> (7 - (k & 7))) & 1) === 1;
        k++;
        if (MASKS[mask](x, y)) m[y][x] = !m[y][x];
      }
  }
  return m;
}

export function draw({ seed = 59, text } = {}) {
  const r = rng(seed);
  r();
  const t = text ?? TEXTS[Math.floor(r() * TEXTS.length)];
  const m = matrix(t, Math.floor(r() * 8));
  const q = 7.2;
  const X = 200 - (SIZE * q) / 2;
  const Y = 32;
  let d = "";
  for (let y = 0; y < SIZE; y++)
    for (let x = 0; x < SIZE; x++)
      if (m[y][x]) d += `M${(X + x * q).toFixed(1)} ${(Y + y * q).toFixed(1)}h${q}v${q}h-${q}Z`;
  const esc = t.replace(/&/g, "&amp;").replace(/</g, "&lt;");
  return `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="300" fill="#e3e6e8"/>
    <rect x="${X - 4 * q}" y="${Y - 4 * q}" width="${(SIZE + 8) * q}" height="${(SIZE + 8) * q}" fill="#fff"/>
    <path d="${d}" fill="#111" shape-rendering="crispEdges"/>
    <text x="200" y="${Y + SIZE * q + 4 * q + 22}" text-anchor="middle" font-family="Geist Mono, monospace" font-size="13" fill="#333">${esc}</text></svg>`;
}
