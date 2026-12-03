// Modern layer on top of game.js: the same game, a contemporary execution.
// - the hint follows the pointer as a label next to the hotspot
// - rooms cross-fade, and each room tints the ambient light around the scene
// - the auction book is a sheet that slides in when something is examined
// - a gentle parallax gives the painted scene depth (off under reduced motion)

const $ = (s) => document.querySelector(s);
const frame = $(".frame");
const scene = $("#scene");
const hint = $("#hint");
const sheet = $("#sheet");
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

// Room changes: read the active room plate, tint the page, replay the fade
let lastRoom = null;
new MutationObserver(() => {
  const active = document.querySelector('.room-btn[aria-current="true"]');
  const room = active?.dataset.room;
  if (room && room !== lastRoom) {
    document.body.dataset.room = room;
    if (lastRoom && !reduce) {
      frame.classList.remove("enter");
      void frame.offsetWidth;
      frame.classList.add("enter");
    }
    lastRoom = room;
  }
}).observe(scene, { childList: true });

// The book opens whenever its content changes (examine, bid, room intro)
new MutationObserver(() => sheet.classList.add("open")).observe($("#book"), { childList: true });
$("#sheet-close").addEventListener("click", () => {
  sheet.classList.remove("open");
  scene.querySelector(".hot")?.focus();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && sheet.classList.contains("open") && $("#library").hidden)
    sheet.classList.remove("open");
});

// Pointer label: position the hint next to the pointer while over a hotspot
function place(x, y) {
  const r = frame.getBoundingClientRect();
  const px = Math.min(Math.max(x - r.left, 80), r.width - 80);
  const py = Math.max(y - r.top - 18, 24);
  hint.style.setProperty("--x", `${px}px`);
  hint.style.setProperty("--y", `${py}px`);
}
scene.addEventListener("pointerover", (e) => {
  if (e.target.classList?.contains("hot")) hint.classList.add("floating");
});
scene.addEventListener("pointerout", (e) => {
  if (e.target.classList?.contains("hot")) hint.classList.remove("floating");
});
scene.addEventListener("focusin", (e) => {
  if (!e.target.classList?.contains("hot")) return;
  const b = e.target.getBoundingClientRect();
  hint.classList.add("floating");
  place(b.left + b.width / 2, b.top);
});
scene.addEventListener("focusout", () => hint.classList.remove("floating"));

// Parallax: the painting shifts a few pixels against the pointer
frame.addEventListener("pointermove", (e) => {
  place(e.clientX, e.clientY);
  if (reduce) return;
  const r = frame.getBoundingClientRect();
  const dx = (e.clientX - r.left) / r.width - 0.5;
  const dy = (e.clientY - r.top) / r.height - 0.5;
  frame.style.setProperty("--px", `${(-dx * 14).toFixed(1)}px`);
  frame.style.setProperty("--py", `${(-dy * 10).toFixed(1)}px`);
});
frame.addEventListener("pointerleave", () => {
  frame.style.setProperty("--px", "0px");
  frame.style.setProperty("--py", "0px");
});
