// Draw each forecast slot as a wave: amplitude = height, wavelength = period, spray = wind.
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
    const y = base - amp * (0.5 + 0.5 * Math.sin(t)) ** (1 + period / 10);
    d += `L${x} ${y.toFixed(1)}`;
  }
  return `${d}L${w} ${base + 30}L0 ${base + 30}Z`;
}

const strip = document.querySelector("#horizon");
DAYS.forEach((d) => {
  const li = document.createElement("li");
  li.className = "day";
  const svg = document.createElementNS(NS, "svg");
  svg.setAttribute("viewBox", "0 0 240 120");
  svg.setAttribute("aria-hidden", "true");
  d.slots.forEach(([h, p, wind], i) => {
    const g = document.createElementNS(NS, "g");
    g.setAttribute("transform", `translate(${i * 80} 0)`);
    const clip = `c-${d.day}-${i}`;
    g.innerHTML = `
      <clipPath id="${clip}"><rect width="78" height="120"/></clipPath>
      <g clip-path="url(#${clip})">
        <path class="roll" d="${wavePath(h, p, 160, 100, 80)}" fill="var(--sea)"/>
      </g>
      <line x1="39" y1="${100 - (h / MAX_H) * 80 - 6}" x2="${39 + Math.sin((wind * Math.PI) / 180) * 12}" y2="${100 - (h / MAX_H) * 80 - 6 - Math.cos((wind * Math.PI) / 180) * 12}" stroke="var(--shallow)" stroke-width="2" stroke-linecap="round"/>`;
    svg.append(g);
  });
  const rows = d.slots
    .map(
      ([h, p, wind], i) =>
        `<tr><th scope="row">${SLOT_NAMES[i]}</th><td>${h.toFixed(1)} m</td><td>${p} s</td><td>${wind < 0 ? "ablandig" : wind > 45 ? "auflandig" : "seitlich"}</td></tr>`,
    )
    .join("");
  li.innerHTML = `
    <div class="day-head"><strong>${d.day}</strong> <span>${d.date}</span>
      <span class="cond" style="--c:${COND[d.cond]}">${d.cond}</span></div>`;
  li.append(svg);
  const table = document.createElement("table");
  table.innerHTML = `<caption class="sr-only">${d.day} ${d.date}</caption><thead><tr><th></th><th scope="col">Höhe</th><th scope="col">Periode</th><th scope="col">Wind</th></tr></thead><tbody>${rows}</tbody>`;
  li.append(table);
  strip.append(li);
});
