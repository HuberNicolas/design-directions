// Rätsel 017, "Die neun Laternen": a 3 × 3 lights-out puzzle. Tapping a lantern toggles it and its
// orthogonal neighbours. On a 3 × 3 board every start is solvable and the solution is unique, so
// the third hint can name the next lantern to tap by solving the current board.
const $ = (s) => document.querySelector(s);
const VALUE = 30;
// Start: all lit, then these presses applied. Its solution is to press the same three again.
const START_PRESSES = [1, 3, 8];

const LINES = [
  "Seit Montag spielen die Laternen auf dem Marktplatz verrückt. Wer eine anzündet, schaltet die Nachbarn mit.",
  "Heute Abend ist das Fest. Wenn bis dahin nicht alle neun brennen, steht der Platz im Dunkeln.",
  "Ach, und falls Sie Münzen finden: Der Wirt verkauft Hinweise. Er nimmt nur alte Münzen.",
];
const HINTS = [
  "Die Reihenfolge spielt keine Rolle. Es zählt nur, welche Laternen Sie antippen.",
  "Zweimal dieselbe Laterne hebt sich auf. Jede Laterne braucht also höchstens einen Tipp.",
];

const lit = Array(9).fill(true);
let moves = 0;
let coins = 0;
let found = 0;
let hintsOpen = 0;
let solved = false;
let line = 0;

const neighbours = (i) =>
  [i, i - 3, i + 3, i % 3 ? i - 1 : -1, i % 3 < 2 ? i + 1 : -1].filter((j) => j >= 0 && j < 9);
const press = (state, i) => neighbours(i).forEach((j) => (state[j] = !state[j]));

// Brute force the unique set of presses that lights every lantern from `state`.
function solve(state) {
  for (let mask = 0; mask < 512; mask++) {
    const s = [...state];
    for (let i = 0; i < 9; i++) if (mask & (1 << i)) press(s, i);
    if (s.every(Boolean)) return [...Array(9).keys()].filter((i) => mask & (1 << i));
  }
  return [];
}

const LAMP = `<svg viewBox="0 0 64 64" aria-hidden="true" focusable="false">
  <circle class="halo" cx="32" cy="28" r="26" fill="url(#rb-lamp-halo)"/>
  <path d="M32 58V44" stroke="#1e1915" stroke-width="3"/>
  <path d="M22 18h20l-3-6H25Z" fill="#1e1915"/>
  <path class="glass" d="M23 19h18l-2 22H25Z" stroke="#1e1915" stroke-width="2.5" stroke-linejoin="round"/>
  <path d="M32 19v22M24 30h16" stroke="#1e1915" stroke-width="1.5"/>
  <path d="M21 42h22" stroke="#1e1915" stroke-width="3" stroke-linecap="round"/>
</svg>`;

const board = $("#board");
board.insertAdjacentHTML(
  "beforebegin",
  `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><radialGradient id="rb-lamp-halo"><stop offset="0" stop-color="#ffdf8a" stop-opacity=".75"/><stop offset="1" stop-color="#ffdf8a" stop-opacity="0"/></radialGradient></defs></svg>`,
);
const lamps = Array.from({ length: 9 }, (_, i) => {
  const b = document.createElement("button");
  b.type = "button";
  b.className = "lamp";
  b.innerHTML = LAMP;
  b.addEventListener("click", () => tap(i));
  board.append(b);
  return b;
});

function render() {
  lamps.forEach((b, i) => {
    b.setAttribute("aria-pressed", String(lit[i]));
    b.setAttribute(
      "aria-label",
      `Laterne ${i + 1}, Reihe ${Math.floor(i / 3) + 1}, ${lit[i] ? "brennt" : "dunkel"}`,
    );
    b.disabled = solved;
  });
  $("#moves").textContent = moves;
  $("#coins").textContent = coins;
  $("#coin-note").textContent =
    found === 3 ? "Alle drei gefunden." : `Noch ${3 - found} oben im Bild versteckt.`;
  const next = hintsOpen + 1;
  const hint = $("#hint");
  if (hintsOpen >= 3 || solved) {
    hint.disabled = true;
    hint.textContent = solved ? "Rätsel gelöst" : "Alle Hinweise offen";
  } else {
    hint.disabled = coins === 0;
    hint.textContent = `Hinweis ${next} öffnen, 1 Münze`;
  }
}

function tap(i) {
  if (solved) return;
  press(lit, i);
  moves++;
  if (lit.every(Boolean)) win();
  render();
}

function win() {
  solved = true;
  $("#stamp").hidden = false;
  $("#solved").textContent = "4";
  $("#points").textContent = String(80 + VALUE);
  const entry = $("#entry-017");
  entry.className = "done";
  entry.removeAttribute("aria-current");
  entry.querySelector(".s").textContent = "gelöst";
  $("#line").textContent =
    "Alle neun! Das Fest kann beginnen. Sie haben ein gutes Auge für Muster.";
}

function reset() {
  lit.fill(true);
  START_PRESSES.forEach((i) => press(lit, i));
  moves = 0;
  solved = false;
  $("#stamp").hidden = true;
  render();
}

$("#hint").addEventListener("click", () => {
  if (coins === 0 || hintsOpen >= 3 || solved) return;
  coins--;
  hintsOpen++;
  const text =
    hintsOpen <= 2
      ? HINTS[hintsOpen - 1]
      : (() => {
          const s = solve(lit);
          return s.length
            ? `Tippen Sie als Nächstes Laterne ${s[0] + 1}. Von hier aus fehlen noch ${s.length} Tipps.`
            : "Es brennen schon alle.";
        })();
  $("#hints").insertAdjacentHTML("beforeend", `<li>${text}</li>`);
  render();
});
$("#reset").addEventListener("click", reset);

document.querySelectorAll(".glint").forEach((g) =>
  g.addEventListener("click", () => {
    if (g.classList.contains("found")) return;
    g.classList.add("found");
    g.querySelector(".sr-only").textContent = "Münze gefunden";
    coins++;
    found++;
    render();
  }),
);

$("#next").addEventListener("click", () => {
  line = (line + 1) % LINES.length;
  $("#line").textContent = LINES[line];
});

reset();
