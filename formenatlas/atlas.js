import { GROUPS } from "./groups.js";

const ICON_DICE = `<svg viewBox="0 0 20 20" aria-hidden="true" focusable="false"><rect x="2.5" y="2.5" width="15" height="15" rx="3" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="7" cy="7" r="1.4" fill="currentColor"/><circle cx="13" cy="13" r="1.4" fill="currentColor"/><circle cx="10" cy="10" r="1.4" fill="currentColor"/></svg>`;
const ICON_DOWN = `<svg viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M10 3v10M5.5 8.5 10 13l4.5-4.5M4 16.5h12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

const main = document.getElementById("tafeln");
// In a sandboxed frame downloads are blocked, so the save button copies the SVG source instead.
const framed = (() => {
  try {
    return window.self !== window.top;
  } catch {
    return true;
  }
})();
const SAVE_LABEL = framed ? "SVG kopieren" : "SVG herunterladen";
const toc = document.getElementById("verzeichnis");
const reduce = matchMedia("(prefers-reduced-motion: reduce)");
let n = 0;

function render(mod, seed) {
  const svg = mod.draw({ seed });
  return svg.replace("<svg ", `<svg role="img" aria-label="${mod.meta.title}" `);
}

for (const [group, mods] of GROUPS) {
  const section = document.createElement("section");
  section.className = "group";
  const gid = `g-${n}`;
  section.setAttribute("aria-labelledby", gid);
  section.innerHTML = `<h2 class="group-title" id="${gid}">${group}</h2>`;
  const tocGroup = document.createElement("div");
  tocGroup.className = "toc-group";
  tocGroup.innerHTML = `<h3>${group}</h3><ol></ol>`;
  const tocList = tocGroup.querySelector("ol");
  toc.append(tocGroup);
  for (const mod of mods) {
    n += 1;
    const { meta } = mod;
    const num = String(n).padStart(2, "0");
    let seed = 1 + n * 7;
    const plate = document.createElement("article");
    plate.className = "plate";
    plate.id = meta.slug;
    plate.innerHTML = `
      <figure class="figure">
        <div class="frame">${render(mod, seed)}</div>
        <figcaption>Tafel ${num}${meta.note ? `. ${meta.note}` : ""}${meta.seeded ? `. <span class="seed">Seed ${seed}</span>` : ""}</figcaption>
      </figure>
      <div class="text">
        <p class="num" aria-hidden="true">${num}</p>
        <h3>${meta.title}</h3>
        <p class="origin">${meta.origin}</p>
        <ol class="rules">${meta.rules.map((r) => `<li>${r}</li>`).join("")}</ol>
        <div class="actions">
          ${meta.seeded ? `<button type="button" class="btn" data-act="roll">${ICON_DICE}<span>Neu würfeln</span></button>` : ""}
          <button type="button" class="btn" data-act="save">${ICON_DOWN}<span aria-live="polite">${SAVE_LABEL}</span></button>
        </div>
      </div>`;
    const frame = plate.querySelector(".frame");
    plate.addEventListener("click", (e) => {
      const btn = e.target.closest("button");
      if (!btn) return;
      if (btn.dataset.act === "roll") {
        seed = 1 + Math.floor(Math.random() * 9999);
        const swap = () => {
          frame.innerHTML = render(mod, seed);
          plate.querySelector(".seed").textContent = `Seed ${seed}`;
        };
        if (reduce.matches || !frame.animate) swap();
        else
          frame
            .animate([{ clipPath: "inset(0 0 0 0)" }, { clipPath: "inset(0 0 0 100%)" }], {
              duration: 180,
              easing: "cubic-bezier(.5,0,.75,0)",
            })
            .finished.then(() => {
              swap();
              frame.animate([{ clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0 0 0)" }], {
                duration: 320,
                easing: "cubic-bezier(.22,1,.36,1)",
              });
            });
      } else if (framed) {
        const label = btn.querySelector("span");
        navigator.clipboard
          .writeText(mod.draw({ seed }))
          .then(() => (label.textContent = "Kopiert"))
          .catch(() => (label.textContent = "Kopieren nicht erlaubt"))
          .finally(() => setTimeout(() => (label.textContent = SAVE_LABEL), 1800));
      } else {
        const blob = new Blob([mod.draw({ seed })], { type: "image/svg+xml" });
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = `${meta.slug}${meta.seeded ? `-${seed}` : ""}.svg`;
        a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 1000);
      }
    });
    section.append(plate);
    const li = document.createElement("li");
    li.innerHTML = `<a href="#${meta.slug}"><span class="toc-num">${num}</span>${meta.title}</a>`;
    tocList.append(li);
  }
  main.append(section);
}
