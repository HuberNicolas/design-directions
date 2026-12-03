import { poster } from "./poster.js";

// The wall: real projects and their defining numbers (all from the repositories).
const WALL = [
  { name: "SDG Tag Heroes", number: 17, unit: "Ziele", rule: "raster", repo: "sdg-tag-heroes" },
  {
    name: "Towers vs. Monsters",
    number: 30,
    unit: "Runden",
    rule: "reihe",
    repo: "tower-defense-remastered",
  },
  {
    name: "Design Patterns",
    number: 9,
    unit: "Muster",
    rule: "raster",
    repo: "design-patterns-cheatsheet",
  },
  { name: "OkCupid Explorer", number: 4, unit: "Cluster", rule: "kreis", repo: "okcupid-explorer" },
  {
    name: "Towers vs. Monsters",
    number: 5,
    unit: "Türme",
    rule: "kreis",
    repo: "tower-defense-remastered",
  },
  {
    name: "Heart Disease, revisited",
    number: 5,
    unit: "Jahre später",
    rule: "reihe",
    repo: "heart-disease-risk-factors-uzh",
  },
];

const wall = document.querySelector("#wall");
for (const p of WALL) {
  const fig = document.createElement("figure");
  fig.className = "work";
  fig.innerHTML = `${poster(p)}<figcaption><a href="https://github.com/HuberNicolas/${p.repo}">${p.repo}</a></figcaption>`;
  wall.append(fig);
}

// The workbench
const form = document.querySelector("#bench");
const out = document.querySelector("#live");
const dl = document.querySelector("#download");
let url;

function render() {
  const data = Object.fromEntries(new FormData(form));
  const svg = poster(data);
  out.innerHTML = svg;
  if (url) URL.revokeObjectURL(url);
  url = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml" }));
  dl.href = url;
  dl.download = `${(data.name || "cover").toLowerCase().replace(/[^a-z0-9]+/g, "-")}-cover.svg`;
}
form.addEventListener("input", render);
form.addEventListener("submit", (e) => e.preventDefault());
render();
