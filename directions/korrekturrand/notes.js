// Align each margin note with its code line; light the line while the note is hovered or focused.
const notes = [...document.querySelectorAll(".notes li")];
function align() {
  if (matchMedia("(max-width: 860px)").matches) return notes.forEach((n) => (n.style.top = ""));
  let last = -Infinity;
  for (const n of notes) {
    const line = document.getElementById(n.dataset.line);
    const top = Math.max(line.offsetTop, last + 8);
    n.style.top = `${top}px`;
    last = top + n.offsetHeight;
  }
}
for (const n of notes) {
  const line = document.getElementById(n.dataset.line);
  const on = () => line.classList.add("lit");
  const off = () => line.classList.remove("lit");
  n.tabIndex = 0;
  n.addEventListener("mouseenter", on);
  n.addEventListener("mouseleave", off);
  n.addEventListener("focus", on);
  n.addEventListener("blur", off);
}
addEventListener("resize", align);
document.fonts.ready.then(align);
align();
