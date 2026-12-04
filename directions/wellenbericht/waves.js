// Draw the week as one horizon: every forecast slot is a wave, amplitude = height,
// wavelength = period, spray = wind. Days stand in the sand below. The table repeats the numbers.
// All numbers are invented for the demo.
const DAYS = [
  {
    day: "Do",
    date: "3.12.",
    cond: "ok",
    slots: [
      [0.9, 9, -20],
      [1.1, 10, 10],
      [1.0, 10, 40],
    ],
  },
  {
    day: "Fr",
    date: "4.12.",
    cond: "gut",
    slots: [
      [1.6, 13, -60],
      [1.8, 14, -50],
      [1.7, 14, -30],
    ],
  },
  {
    day: "Sa",
    date: "5.12.",
    cond: "gut",
    slots: [
      [1.9, 15, -70],
      [2.0, 15, -40],
      [1.8, 14, 10],
    ],
  },
  {
    day: "So",
    date: "6.12.",
    cond: "ok",
    slots: [
      [1.4, 12, 20],
      [1.2, 11, 50],
      [1.1, 10, 60],
    ],
  },
  {
    day: "Mo",
    date: "7.12.",
    cond: "schwach",
    slots: [
      [0.7, 7, 70],
      [0.6, 6, 80],
      [0.6, 6, 80],
    ],
  },
  {
    day: "Di",
    date: "8.12.",
    cond: "schwach",
    slots: [
      [0.5, 6, 60],
      [0.6, 7, 30],
      [0.8, 8, 0],
    ],
  },
  {
    day: "Mi",
    date: "9.12.",
    cond: "ok",
    slots: [
      [1.0, 10, -30],
      [1.2, 11, -40],
      [1.3, 12, -40],
    ],
  },
];
const SLOT_NAMES = ["Morgen", "Mittag", "Abend"];
const COND = { gut: "var(--good)", ok: "var(--fair)", schwach: "var(--poor)" };
const MAX_H = 2.5; // metres, shared scale
const NS = "http://www.w3.org/2000/svg";

function wavePath(h, period, w, base, scale) {
  const amp = (h / MAX_H) * scale;
  const lambda = 6 + period * 4.2; // px per wave, grows with period
  let d = `M0 ${base}`;
  for (let x = 0; x <= w; x += 2) {
    // sharpened sine: crests peakier for long periods
    const t = (x / lambda) * Math.PI * 2;
    const y = base - amp * (0.5 + 0.5 * Math.sin(t)) ** (1 + period / 16);
    d += `L${x} ${y.toFixed(1)}`;
  }
  return `${d}L${w} ${base + 30}L0 ${base + 30}Z`;
}

// One continuous horizon, 21 slots side by side.
const SLOT_W = 64;
const AXIS = 44; // room for the metre scale
const BASE = 236; // waterline = 0 m
const SCALE = 190; // px for MAX_H
const W = AXIS + DAYS.length * 3 * SLOT_W;
const H = 310;
const SEA = 14; // open water below the troughs, so the waves sit on a sea
const BEST = { day: 2, slot: 0 }; // Saturday morning, matches the verdict
const yOf = (h) => BASE - (h / MAX_H) * SCALE;
const windWord = (w) => (w < 0 ? "ablandig" : w > 45 ? "auflandig" : "seitlich");

const svg = document.createElementNS(NS, "svg");
svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
svg.setAttribute("role", "img");
svg.setAttribute(
  "aria-label",
  "Wellen von Donnerstag bis Mittwoch, je Morgen, Mittag und Abend. Am höchsten und längsten am Freitag und Samstag, am schwächsten am Montag und Dienstag. Die Zahlen stehen in der Tabelle darunter.",
);
let out = "";
// metre scale
[1, 2].forEach((m) => {
  out += `<line class="grid" x1="${AXIS}" x2="${W}" y1="${yOf(m)}" y2="${yOf(m)}"/>`;
  out += `<text class="scale" x="${AXIS - 8}" y="${yOf(m) + 4}" text-anchor="end">${m} m</text>`;
});
DAYS.forEach((d, di) => {
  const x0 = AXIS + di * 3 * SLOT_W;
  d.slots.forEach(([h, p, wind], si) => {
    const x = x0 + si * SLOT_W;
    const clip = `c-${di}-${si}`;
    const crest = yOf(h) - 6;
    const r = (wind * Math.PI) / 180;
    out += `<clipPath id="${clip}"><rect x="${x}" y="0" width="${SLOT_W}" height="${H}"/></clipPath>
      <g clip-path="url(#${clip})"><path class="roll" transform="translate(${x} 0)" d="${wavePath(h, p, SLOT_W * 2, BASE, SCALE)}"/></g>
      <line class="spray" x1="${x + SLOT_W / 2}" y1="${crest}" x2="${x + SLOT_W / 2 + Math.sin(r) * 12}" y2="${crest - Math.cos(r) * 12}"/>`;
  });
  if (di > 0) out += `<line class="groyne" x1="${x0}" x2="${x0}" y1="18" y2="${BASE + SEA}"/>`;
});
// the beach
out += `<rect class="sand" x="${AXIS}" y="${BASE + SEA}" width="${W - AXIS}" height="${H - BASE - SEA}"/>`;
DAYS.forEach((d, di) => {
  const cx = AXIS + di * 3 * SLOT_W + 1.5 * SLOT_W;
  out += `<text class="day" x="${cx}" y="${BASE + SEA + 24}" text-anchor="middle">${d.day} ${d.date}</text>
    <text class="cond" x="${cx}" y="${BASE + SEA + 44}" text-anchor="middle" style="--c:${COND[d.cond]}">${d.cond}</text>`;
});
// best session, marked on the wave itself
{
  const [h] = DAYS[BEST.day].slots[BEST.slot];
  const x = AXIS + BEST.day * 3 * SLOT_W + BEST.slot * SLOT_W;
  const y = yOf(h) - 22;
  out += `<path class="best" d="M${x + 6} ${y + 6}V${y}H${x + SLOT_W - 6}V${y + 6}"/>
    <text class="best-label" x="${x + 6}" y="${y - 6}">Beste Session</text>`;
}
svg.innerHTML = out;
document.querySelector("#sea").append(svg);

// The same numbers, as a tide table
const table = document.querySelector("#tide-table");
const groups = SLOT_NAMES.map((n) => `<th scope="colgroup" colspan="3">${n}</th>`).join("");
const sub = SLOT_NAMES.map(
  () =>
    `<th scope="col" class="n">Höhe</th><th scope="col" class="n">Periode</th><th scope="col">Wind</th>`,
).join("");
const rows = DAYS.map((d) => {
  const cells = d.slots
    .map(
      ([h, p, w]) =>
        `<td class="n">${h.toFixed(1)} m</td><td class="n">${p} s</td><td>${windWord(w)}</td>`,
    )
    .join("");
  return `<tr><th scope="row">${d.day} ${d.date}</th><td class="cond" style="--c:${COND[d.cond]}">${d.cond}</td>${cells}</tr>`;
}).join("");
table.insertAdjacentHTML(
  "beforeend",
  `<thead><tr><td></td><td></td>${groups}</tr><tr><th scope="col">Tag</th><th scope="col">Zustand</th>${sub}</tr></thead><tbody>${rows}</tbody>`,
);
