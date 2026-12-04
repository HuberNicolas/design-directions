// Morse paper tape: a telegraph register embosses dots and dashes on a narrow strip that runs
// from a reel. Timing is fixed: a dash is three dots long, the gap between letters three dots,
// between words seven. The decoded text is pencilled underneath, as clerks did.
import { rng, f1 } from "./rng.js";

export const meta = {
  slug: "morsestreifen",
  title: "Morsestreifen",
  origin: "Samuel Morse und Alfred Vail, 1838; Morseschreiber auf Papierstreifen",
  rules: [
    "Strich = drei Punkte lang",
    "Lücke: ein Punkt im Zeichen, drei zwischen Buchstaben, sieben zwischen Wörtern",
    "Ein Streifen, eine Spur, von links nach rechts",
  ],
  seeded: true,
};

const CODE = {
  A: ".-",
  B: "-...",
  C: "-.-.",
  D: "-..",
  E: ".",
  F: "..-.",
  G: "--.",
  H: "....",
  I: "..",
  J: ".---",
  K: "-.-",
  L: ".-..",
  M: "--",
  N: "-.",
  O: "---",
  P: ".--.",
  Q: "--.-",
  R: ".-.",
  S: "...",
  T: "-",
  U: "..-",
  V: "...-",
  W: ".--",
  X: "-..-",
  Y: "-.--",
  Z: "--..",
};
const MESSAGES = [
  ["ANKOMME MORGEN", "ZUG ACHT UHR"],
  ["WETTER KLAR", "WIND SCHWACH"],
  ["PAKET ERHALTEN", "DANKE"],
  ["SCHIFF IM HAFEN", "LADUNG GUT"],
  ["BRIEF FOLGT", "GRUSS"],
];

function tape(text, y, unit) {
  let x = 18;
  let marks = "";
  let notes = "";
  for (const word of text.split(" ")) {
    for (const ch of word) {
      const start = x;
      for (const s of CODE[ch]) {
        const len = s === "." ? unit : unit * 3;
        marks += `<rect x="${f1(x)}" y="${y - 2.2}" width="${f1(len)}" height="4.4" rx="2.2" fill="#2a2620"/>`;
        x += len + unit;
      }
      notes += `<text x="${f1((start + x - unit) / 2)}" y="${y + 21}" text-anchor="middle" font-family="Caveat, cursive" font-size="14" fill="#5b5346">${ch}</text>`;
      x += unit * 2;
    }
    x += unit * 4;
  }
  return marks + notes;
}

export function draw({ seed = 2 } = {}) {
  const r = rng(seed);
  const [a, b] = MESSAGES[Math.floor(r() * MESSAGES.length)];
  const len = (t) =>
    t
      .split(" ")
      .reduce(
        (s, w) =>
          s +
          [...w].reduce(
            (u, ch) => u + [...CODE[ch]].reduce((v, x) => v + (x === "." ? 2 : 4), 0) + 2,
            0,
          ) +
          4,
        0,
      );
  const unit = Math.min(4.2, 360 / Math.max(len(a), len(b)));
  const strip = (y) =>
    `<rect x="0" y="${y - 18}" width="400" height="36" fill="#f6efd9"/><path d="M0 ${y - 18}H400M0 ${y + 18}H400" stroke="#d9cba3"/>`;
  return `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="300" fill="#3a3f3b"/>
    <g transform="rotate(-2 200 150)">${strip(102)}<g>${tape(a, 96, unit)}</g>${strip(196)}<g>${tape(b, 190, unit)}</g></g></svg>`;
}
