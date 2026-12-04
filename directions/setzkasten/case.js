// Letter frequencies in German text (percent, rounded; common published values).
const FREQ = [
  ["E", 17.4],
  ["N", 9.8],
  ["I", 7.6],
  ["S", 7.3],
  ["R", 7.0],
  ["A", 6.5],
  ["T", 6.2],
  ["D", 5.1],
  ["H", 4.8],
  ["U", 4.4],
  ["L", 3.4],
  ["C", 3.1],
  ["G", 3.0],
  ["M", 2.5],
  ["O", 2.5],
  ["B", 1.9],
  ["W", 1.9],
  ["F", 1.7],
  ["K", 1.2],
  ["Z", 1.1],
  ["P", 0.8],
  ["V", 0.7],
  ["Ü", 0.7],
  ["Ä", 0.5],
  ["Ö", 0.3],
  ["J", 0.3],
  ["Y", 0.04],
  ["X", 0.03],
  ["Q", 0.02],
];
const size = (f) => (f > 15 ? "xl" : f > 9 ? "l" : f > 6 ? "m" : "s");

const caseEl = document.querySelector("#case");
const stick = document.querySelector("#stick");
const proof = document.querySelector("#proof-text");
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
let text = "SETZKASTEN";

caseEl.innerHTML =
  FREQ.map(
    ([ch, f]) => `
  <button type="button" class="box ${size(f)}" data-ch="${ch}" aria-label="${ch}, ${f.toString().replace(".", ",")} Prozent">
    <span class="sort">${ch}</span><span class="freq">${f < 0.1 ? "<0,1" : f.toFixed(1).replace(".", ",")} %</span>
  </button>`,
  ).join("") +
  `
  <button type="button" class="box s space" data-ch=" " aria-label="Leerschlag"><span class="sort"><svg viewBox="0 0 24 12" width="22" height="11" aria-hidden="true"><path d="M2 2v8h20V2" fill="none" stroke="currentColor" stroke-width="2"/></svg></span><span class="freq">Spatium</span></button>`;

function render(added) {
  stick.innerHTML =
    [...text]
      .map(
        (c, i) =>
          `<span class="piece${i === text.length - 1 && added && !reduce ? " drop" : ""}${c === " " ? " blank" : ""}">${c === " " ? "" : c}</span>`,
      )
      .join("") + '<span class="cursor" aria-hidden="true"></span>';
  proof.textContent = text.length
    ? text.charAt(0) + text.slice(1).toLowerCase()
    : "Noch nichts gesetzt.";
  document.querySelector("#count").textContent = `${text.replace(/ /g, "").length} Lettern`;
}

function add(ch) {
  if (text.length >= 28) return;
  text += ch;
  render(true);
}

caseEl.addEventListener("click", (e) => {
  const b = e.target.closest(".box");
  if (b) add(b.dataset.ch);
});
document.querySelector("#back").addEventListener("click", () => {
  text = text.slice(0, -1);
  render();
});
document.querySelector("#clear").addEventListener("click", () => {
  text = "";
  render();
});
document.querySelector("#copy").addEventListener("click", async (e) => {
  try {
    await navigator.clipboard.writeText(proof.textContent);
    e.target.textContent = "Kopiert";
  } catch {
    e.target.textContent = "Text markieren";
  }
  setTimeout(() => (e.target.textContent = "Abzug kopieren"), 1500);
});
document.addEventListener("keydown", (e) => {
  if (e.metaKey || e.ctrlKey || e.altKey || (e.target.closest("button") && e.key === " ")) return;
  if (e.key === "Backspace") {
    text = text.slice(0, -1);
    render();
    return;
  }
  const k = e.key.toUpperCase();
  if (k === " " || FREQ.some(([c]) => c === k)) {
    e.preventDefault();
    add(k);
  }
});
render();
