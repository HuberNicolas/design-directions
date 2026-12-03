// Orrery: 17 SDG segments on a ring. Segment thickness = human votes,
// inner arc = model probability. The candidate radios are the accessible control;
// the ring mirrors their state.

const GOALS = [
  "No Poverty",
  "Zero Hunger",
  "Good Health and Well-being",
  "Quality Education",
  "Gender Equality",
  "Clean Water and Sanitation",
  "Affordable and Clean Energy",
  "Decent Work and Economic Growth",
  "Industry, Innovation and Infrastructure",
  "Reduced Inequalities",
  "Sustainable Cities and Communities",
  "Responsible Consumption and Production",
  "Climate Action",
  "Life Below Water",
  "Life on Land",
  "Peace, Justice and Strong Institutions",
  "Partnerships for the Goals",
];

const svg = document.querySelector("#orrery-svg");
const data = JSON.parse(document.querySelector("#orrery-data").textContent);
const NS = "http://www.w3.org/2000/svg";
const C = 200;
const step = 360 / 17;
const gap = 2.2;

const polar = (r, deg) => {
  const a = ((deg - 90) * Math.PI) / 180;
  return [C + r * Math.cos(a), C + r * Math.sin(a)];
};

function arc(r0, r1, a0, a1) {
  const [x0, y0] = polar(r1, a0);
  const [x1, y1] = polar(r1, a1);
  const [x2, y2] = polar(r0, a1);
  const [x3, y3] = polar(r0, a0);
  const large = a1 - a0 > 180 ? 1 : 0;
  return `M${x0} ${y0}A${r1} ${r1} 0 ${large} 1 ${x1} ${y1}L${x2} ${y2}A${r0} ${r0} 0 ${large} 0 ${x3} ${y3}Z`;
}

function el(name, attrs) {
  const n = document.createElementNS(NS, name);
  for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v);
  return n;
}

// Orbit hairlines
for (const r of [96, 118]) {
  svg.append(
    el("circle", { cx: C, cy: C, r, fill: "none", stroke: "var(--line)", "stroke-width": 1 }),
  );
}

const segs = new Map();
GOALS.forEach((name, i) => {
  const g = i + 1;
  const a0 = i * step + gap / 2;
  const a1 = (i + 1) * step - gap / 2;
  const votes = data.votes[g] ?? 0;
  const prob = data.probs[g] ?? 0;
  const mid = (a0 + a1) / 2;
  const [dx, dy] = polar(8, mid).map((v) => v - C);

  const group = el("g", { class: "seg", "data-goal": g, style: `--dx:${dx}px;--dy:${dy}px` });
  // Base segment, always present
  group.append(
    el("path", { d: arc(124, 134, a0, a1), fill: `var(--sdg-${g})`, opacity: votes ? 1 : 0.28 }),
  );
  // Votes stack outward
  if (votes) {
    group.append(el("path", { d: arc(136, 136 + votes * 9, a0, a1), fill: `var(--sdg-${g})` }));
  }
  // Model probability on the inner orbit
  if (prob > 0.01) {
    const span = (a1 - a0) * Math.min(1, prob / 0.45);
    const start = mid - span / 2;
    group.append(
      el("path", { d: arc(104, 110, start, start + span), fill: "var(--ink)", opacity: 0.55 }),
    );
  }
  const [tx, ty] = polar(votes ? 136 + votes * 9 + 16 : 152, mid);
  const label = el("text", {
    x: tx,
    y: ty,
    "text-anchor": "middle",
    "dominant-baseline": "central",
    fill: "var(--ink-dim)",
    "font-size": 11,
    "font-family": "var(--font-data)",
  });
  label.textContent = g;
  group.append(label);
  const title = el("title", {});
  title.textContent = `Goal ${g}: ${name}. ${votes} votes, model ${(prob * 100).toFixed(0)} %`;
  group.append(title);
  svg.append(group);
  segs.set(String(g), group);
});

// Mirror the radio selection on the ring
const form = document.querySelector("#vote");
const cast = document.querySelector("#cast");
function sync() {
  const chosen = form.querySelector("input[name=goal]:checked")?.value;
  cast.disabled = !chosen;
  for (const [g, node] of segs) {
    const on = g === chosen;
    node.classList.toggle("dim", Boolean(chosen) && !on && !(data.votes[g] > 0));
    node.style.transform = on ? "translate(var(--dx), var(--dy))" : "";
  }
}
form.addEventListener("change", sync);
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const chosen = form.querySelector("input[name=goal]:checked");
  document.querySelector("#status").textContent =
    `Vote for goal ${chosen.value} recorded (demo only, nothing is sent).`;
});
sync();

// Day shift / night shift
const themeBtn = document.querySelector("#theme-btn");
const themeLabel = document.querySelector("#theme-label");
function syncTheme() {
  const dark = document.documentElement.dataset.theme === "dark";
  themeBtn.setAttribute("aria-pressed", String(dark));
  themeLabel.textContent = dark ? "Day shift" : "Night shift";
  themeBtn.setAttribute(
    "aria-label",
    dark ? "Switch to day shift (light)" : "Switch to night shift (dark)",
  );
}
themeBtn.addEventListener("click", () => {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = next;
  try {
    localStorage.setItem("sc-theme", next);
  } catch {
    /* no storage */
  }
  syncTheme();
});
syncTheme();
