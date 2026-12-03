// International Code of Signals flags: one flag per letter, five colours only (red, blue, yellow,
// black, white), always in high-contrast pairs so they read at sea. Spells a word in two rows.
import { rng } from "./rng.js";

export const meta = {
  slug: "signalflaggen",
  title: "Signalflaggen",
  origin: "Internationales Signalbuch, Flaggenalphabet seit 1857",
  rules: [
    "Eine Flagge pro Buchstabe",
    "Nur Rot, Blau, Gelb, Schwarz, Weiss",
    "Stets kontrastreiche Paare, lesbar auf Distanz",
  ],
  seeded: true,
};
const R = "#c8202f";
const B = "#1f3f8f";
const Y = "#f2c81a";
const K = "#1a1a1a";
const W = "#fafafa";
const WORDS = [
  "HELVETIA",
  "ZUERICH",
  "SIGNAL",
  "GLETSCHER",
  "FORMEN",
  "QUIPU",
  "JODEL",
  "MATTERHORN",
];

function flag(ch, x, y, w, h, id) {
  const rect = (rx, ry, rw, rh, f) =>
    `<rect x="${x + rx * w}" y="${y + ry * h}" width="${rw * w}" height="${rh * h}" fill="${f}"/>`;
  const poly = (pts, f) =>
    `<polygon points="${pts.map(([px, py]) => `${x + px * w},${y + py * h}`).join(" ")}" fill="${f}"/>`;
  const hs = (cols) => cols.map((c, i) => rect(0, i / cols.length, 1, 1 / cols.length, c)).join("");
  const vs = (cols) => cols.map((c, i) => rect(i / cols.length, 0, 1 / cols.length, 1, c)).join("");
  const sw = [
    [0, 0],
    [1, 0],
    [0.75, 0.5],
    [1, 1],
    [0, 1],
  ];
  const body = {
    A: poly(sw, B) + rect(0, 0, 0.5, 1, W),
    B: poly(sw, R),
    C: hs([B, W, R, W, B]),
    D: rect(0, 0, 1, 1, Y) + rect(0, 0.25, 1, 0.5, B),
    E: hs([B, R]),
    F:
      rect(0, 0, 1, 1, W) +
      poly(
        [
          [0.5, 0],
          [1, 0.5],
          [0.5, 1],
          [0, 0.5],
        ],
        R,
      ),
    G: vs([Y, B, Y, B, Y, B]),
    H: vs([W, R]),
    I:
      rect(0, 0, 1, 1, Y) +
      `<circle cx="${x + w / 2}" cy="${y + h / 2}" r="${h * 0.28}" fill="${K}"/>`,
    J: hs([B, W, B]),
    K: vs([Y, B]),
    L:
      rect(0, 0, 0.5, 0.5, Y) +
      rect(0.5, 0, 0.5, 0.5, K) +
      rect(0, 0.5, 0.5, 0.5, K) +
      rect(0.5, 0.5, 0.5, 0.5, Y),
    M:
      rect(0, 0, 1, 1, B) +
      `<path clip-path="url(#${id})" d="M${x} ${y}L${x + w} ${y + h}M${x + w} ${y}L${x} ${y + h}" stroke="${W}" stroke-width="${h * 0.2}"/>`,
    N: Array.from({ length: 16 }, (_, i) =>
      rect(
        (i % 4) / 4,
        Math.floor(i / 4) / 4,
        0.25,
        0.25,
        ((i % 4) + Math.floor(i / 4)) % 2 ? W : B,
      ),
    ).join(""),
    O:
      poly(
        [
          [0, 0],
          [1, 0],
          [1, 1],
        ],
        R,
      ) +
      poly(
        [
          [0, 0],
          [1, 1],
          [0, 1],
        ],
        Y,
      ),
    P: rect(0, 0, 1, 1, B) + rect(1 / 3, 1 / 3, 1 / 3, 1 / 3, W),
    Q: rect(0, 0, 1, 1, Y),
    R: rect(0, 0, 1, 1, R) + rect(0.4, 0, 0.2, 1, Y) + rect(0, 0.4, 1, 0.2, Y),
    S: rect(0, 0, 1, 1, W) + rect(1 / 3, 1 / 3, 1 / 3, 1 / 3, B),
    T: vs([R, W, B]),
    U:
      rect(0, 0, 0.5, 0.5, R) +
      rect(0.5, 0, 0.5, 0.5, W) +
      rect(0, 0.5, 0.5, 0.5, W) +
      rect(0.5, 0.5, 0.5, 0.5, R),
    V:
      rect(0, 0, 1, 1, W) +
      `<path clip-path="url(#${id})" d="M${x} ${y}L${x + w} ${y + h}M${x + w} ${y}L${x} ${y + h}" stroke="${R}" stroke-width="${h * 0.2}"/>`,
    W:
      rect(0, 0, 1, 1, B) +
      rect(1 / 6, 1 / 6, 2 / 3, 2 / 3, W) +
      rect(1 / 3, 1 / 3, 1 / 3, 1 / 3, R),
    X: rect(0, 0, 1, 1, W) + rect(0.4, 0, 0.2, 1, B) + rect(0, 0.4, 1, 0.2, B),
    Y:
      rect(0, 0, 1, 1, Y) +
      `<g clip-path="url(#${id})">${Array.from({ length: 7 }, (_, i) => `<path d="M${x - h + (i * (w + h)) / 3.5} ${y + h}l${h} ${-h}" stroke="${R}" stroke-width="${(w + h) / 14}"/>`).join("")}</g>`,
    Z:
      poly(
        [
          [0, 0],
          [1, 0],
          [0.5, 0.5],
        ],
        Y,
      ) +
      poly(
        [
          [1, 0],
          [1, 1],
          [0.5, 0.5],
        ],
        R,
      ) +
      poly(
        [
          [1, 1],
          [0, 1],
          [0.5, 0.5],
        ],
        B,
      ) +
      poly(
        [
          [0, 1],
          [0, 0],
          [0.5, 0.5],
        ],
        K,
      ),
  }[ch];
  const outline =
    ch === "A" || ch === "B"
      ? poly(sw, "none").replace('fill="none"', 'fill="none" stroke="#1d1d1b" stroke-width="1"')
      : `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="#1d1d1b" stroke-width="1"/>`;
  return `<clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath>${body}${outline}
    <path d="M${x} ${y - 10}V${y + h + 10}" stroke="#6b6f73" stroke-width="1.2"/>
    <text x="${x + w / 2}" y="${y + h + 26}" text-anchor="middle" font-family="Geist Mono, monospace" font-size="13" font-weight="600" fill="#1d1d1b">${ch}</text>`;
}

export function draw({ seed = 1 } = {}) {
  const r = rng(seed);
  const word = seed === 1 ? WORDS[0] : WORDS[Math.floor(r() * WORDS.length)];
  const perRow = Math.ceil(word.length / 2);
  const w = Math.min(76, (360 - (perRow - 1) * 14) / perRow);
  const h = w * 0.66;
  const rowW = perRow * w + (perRow - 1) * 14;
  const flags = [...word]
    .map((ch, i) => {
      const row = Math.floor(i / perRow);
      const col = i % perRow;
      return flag(ch, (400 - rowW) / 2 + col * (w + 14), 46 + row * 130, w, h, `fa-sig-${i}`);
    })
    .join("");
  return `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="300" fill="#e3e9ee"/>${flags}</svg>`;
}
