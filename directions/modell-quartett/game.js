// Modell-Quartett. Values are illustrative orders of magnitude, not benchmarks.
const STATS = [
  { key: "acc", label: "Genauigkeit", unit: "%", better: "high" },
  { key: "lat", label: "Latenz", unit: "ms", better: "low" },
  { key: "train", label: "Trainingszeit", unit: "min", better: "low" },
  { key: "expl", label: "Erklärbarkeit", unit: "/10", better: "high" },
  { key: "cost", label: "Kosten", unit: "CHF/Mt.", better: "low" },
];

const EMBLEM = {
  line: '<path d="M14 50 50 18" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><g fill="currentColor"><circle cx="18" cy="40" r="3"/><circle cx="28" cy="38" r="3"/><circle cx="36" cy="26" r="3"/><circle cx="46" cy="24" r="3"/></g>',
  forest:
    '<g fill="currentColor"><path d="M20 18 30 36H10z"/><path d="M44 14 56 36H32z"/><path d="M32 30 42 48H22z"/></g><path d="M20 36v8M44 36v8M32 48v6" stroke="currentColor" stroke-width="3"/>',
  boost:
    '<g fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"><path d="M12 48 22 38 32 42 52 18"/><path d="M44 18h8v8"/></g><g fill="currentColor"><path d="M12 22 18 32H6z"/><path d="M24 14 30 24H18z"/></g>',
  knn: '<g fill="currentColor"><circle cx="32" cy="32" r="5"/><circle cx="16" cy="22" r="3.5"/><circle cx="48" cy="20" r="3.5"/><circle cx="20" cy="46" r="3.5"/><circle cx="46" cy="44" r="3.5"/></g><circle cx="32" cy="32" r="20" fill="none" stroke="currentColor" stroke-width="2.5" stroke-dasharray="4 4"/>',
  net: '<g stroke="currentColor" stroke-width="2"><path d="M14 18 32 14M14 18 32 32M14 18 32 50M14 46 32 14M14 46 32 32M14 46 32 50M32 14 50 32M32 32 50 32M32 50 50 32"/></g><g fill="currentColor"><circle cx="14" cy="18" r="5"/><circle cx="14" cy="46" r="5"/><circle cx="32" cy="14" r="5"/><circle cx="32" cy="32" r="5"/><circle cx="32" cy="50" r="5"/><circle cx="50" cy="32" r="5"/></g>',
  lm: '<g fill="none" stroke="currentColor" stroke-width="3"><rect x="12" y="12" width="40" height="10" rx="2"/><rect x="12" y="27" width="40" height="10" rx="2"/><rect x="12" y="42" width="40" height="10" rx="2"/></g><path d="M20 17h10M20 32h18M20 47h14" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>',
};

const CARDS = [
  {
    code: "A1",
    group: "a",
    name: "Logistische Regression",
    emblem: "line",
    acc: 82,
    lat: 0.1,
    train: 1,
    expl: 10,
    cost: 5,
  },
  {
    code: "A2",
    group: "a",
    name: "k-Nächste Nachbarn",
    emblem: "knn",
    acc: 84,
    lat: 30,
    train: 0,
    expl: 7,
    cost: 25,
  },
  {
    code: "B1",
    group: "b",
    name: "Random Forest",
    emblem: "forest",
    acc: 88,
    lat: 2,
    train: 15,
    expl: 6,
    cost: 40,
  },
  {
    code: "B2",
    group: "b",
    name: "Gradient Boosting",
    emblem: "boost",
    acc: 91,
    lat: 1,
    train: 40,
    expl: 5,
    cost: 60,
  },
  {
    code: "C1",
    group: "c",
    name: "Neuronales Netz",
    emblem: "net",
    acc: 92,
    lat: 5,
    train: 360,
    expl: 2,
    cost: 400,
  },
  {
    code: "C2",
    group: "c",
    name: "Kleines Sprachmodell",
    emblem: "lm",
    acc: 89,
    lat: 300,
    train: 120,
    expl: 2,
    cost: 1200,
  },
];

const fmt = (v) => String(v).replace(".", ",");
const $ = (s) => document.querySelector(s);
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

let mine = [];
let theirs = [];
let state = "choose";

function shuffle() {
  const deck = [...CARDS].sort(() => Math.random() - 0.5);
  mine = deck.slice(0, 3);
  theirs = deck.slice(3);
}

function cardHTML(c, interactive, chosen) {
  return `
    <div class="band g-${c.group}"><span class="code">${c.code}</span><span class="series">Modell-Quartett</span></div>
    <div class="emblem g-${c.group}"><svg viewBox="0 0 64 64" aria-hidden="true">${EMBLEM[c.emblem]}</svg></div>
    <h2>${c.name}</h2>
    <ul class="stats">
      ${STATS.map((s) => {
        const tag = interactive ? "button" : "div";
        const dir = s.better === "high" ? "höher gewinnt" : "tiefer gewinnt";
        return `<li><${tag} ${interactive ? `type="button" data-stat="${s.key}"` : ""} class="row${chosen === s.key ? " chosen" : ""}" ${interactive ? `aria-label="${s.label} ${fmt(c[s.key])} ${s.unit}, ${dir}"` : ""}>
          <span class="lab">${s.label}<svg class="dir" viewBox="0 0 12 12" aria-hidden="true"><path d="${s.better === "high" ? "M6 2v8M2 6l4-4 4 4" : "M6 10V2M2 6l4 4 4-4"}" fill="none" stroke="currentColor" stroke-width="1.8"/></svg><span class="sr-only"> (${dir})</span></span>
          <span class="val">${fmt(c[s.key])}<small> ${s.unit}</small></span></${tag}></li>`;
      }).join("")}
    </ul>
    <p class="fine">Richtwerte, erfunden</p>`;
}

function render(chosen = null) {
  $("#mine").innerHTML = mine.length
    ? cardHTML(mine[0], state === "choose", chosen)
    : `<p class="empty">Keine Karten mehr.</p>`;
  const opp = $("#theirs");
  opp.classList.toggle("flipped", state === "reveal");
  opp.querySelector(".face").innerHTML = theirs.length ? cardHTML(theirs[0], false, chosen) : "";
  $("#score").textContent = `Deine Karten: ${mine.length} · Gegner: ${theirs.length}`;
}

function play(key) {
  const s = STATS.find((x) => x.key === key);
  const a = mine[0][key];
  const b = theirs[0][key];
  const win = s.better === "high" ? a > b : a < b;
  const tie = a === b;
  state = "reveal";
  render(key);
  const res = $("#result");
  if (tie) {
    res.className = "result";
    res.textContent = `Unentschieden bei ${s.label}. Beide Karten gehen nach unten.`;
    mine.push(mine.shift());
    theirs.push(theirs.shift());
  } else if (win) {
    res.className = "result win";
    res.textContent = `Gestochen! ${mine[0].name} schlägt ${theirs[0].name} bei ${s.label} (${fmt(a)} gegen ${fmt(b)} ${s.unit}).`;
    mine.push(mine.shift(), theirs.shift());
  } else {
    res.className = "result lose";
    res.textContent = `Verloren: ${theirs[0].name} ist bei ${s.label} besser (${fmt(b)} gegen ${fmt(a)} ${s.unit}).`;
    theirs.push(theirs.shift(), mine.shift());
  }
  $("#next").hidden = false;
  $("#next").focus();
}

$("#mine").addEventListener("click", (e) => {
  const b = e.target.closest("[data-stat]");
  if (b && state === "choose") play(b.dataset.stat);
});
$("#next").addEventListener("click", () => {
  if (!mine.length || !theirs.length) shuffle();
  state = "choose";
  $("#next").hidden = true;
  $("#result").className = "result";
  $("#result").textContent =
    mine.length && theirs.length ? "Wähle einen Wert auf deiner Karte." : "";
  render();
  $("#mine [data-stat]")?.focus();
});
$("#theirs").classList.toggle("instant", reduce);

shuffle();
render();
$("#result").textContent = "Wähle einen Wert auf deiner Karte, bei dem sie gewinnen sollte.";
