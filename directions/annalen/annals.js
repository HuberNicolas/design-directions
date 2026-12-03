// The annals of an invented project. Each year: events (first = main), a pictogram, a flood (key number).
const YEARS = [
  {
    y: 2019,
    pic: "reed",
    tone: "ochre",
    main: "Erste Zeile Code",
    minor: ["Lizenz MIT gewählt", "Ein Repository, eine Person"],
    flood: 3,
  },
  {
    y: 2020,
    pic: "reed",
    tone: "ochre",
    main: "Version 0.1",
    minor: ["Erster fremder Pull Request", "Logo aus Papier geschnitten"],
    flood: 18,
  },
  {
    y: 2021,
    pic: "house",
    tone: "green",
    main: "Eigene Organisation",
    minor: ["Dokumentation neu geschrieben", "Drei Maintainer"],
    flood: 46,
  },
  {
    y: 2022,
    pic: "sun",
    tone: "ochre",
    main: "Version 1.0",
    minor: ["Erster Vortrag an einer Konferenz", "Stabile Schnittstelle"],
    flood: 97,
  },
  {
    y: 2023,
    pic: "split",
    tone: "red",
    main: "Abspaltung «Delta-Lite»",
    minor: ["Ein Drittel zieht weiter", "Streit um die Roadmap"],
    flood: 81,
  },
  {
    y: 2024,
    pic: "sprout",
    tone: "green",
    main: "Plugin-System",
    minor: ["Erste Sponsoren", "Delta-Lite kehrt zurück"],
    flood: 128,
  },
  {
    y: 2025,
    pic: "sun",
    tone: "ochre",
    main: "Version 2.0",
    minor: ["Sicherheitsaudit bestanden", "Übersetzung in neun Sprachen"],
    flood: 156,
  },
  {
    y: 2026,
    pic: "water",
    tone: "blue",
    main: "Zehntausend Nutzer",
    minor: ["Neue Hauptmaintainerin", "Erstes Treffen vor Ort"],
    flood: 171,
  },
];
const MAX = 200;

// Authored pictograms in the flat, outlined manner of painted reliefs (not hieroglyphs).
const PIC = {
  reed: '<path d="M30 54V14" stroke="currentColor" stroke-width="3"/><path d="M30 14c-6 4-8 10-6 16M30 14c6 4 8 10 6 16M30 22c-5 3-6 8-5 12M30 22c5 3 6 8 5 12" fill="none" stroke="currentColor" stroke-width="2.4"/>',
  house:
    '<rect x="12" y="24" width="36" height="28" fill="currentColor" opacity=".25" stroke="currentColor" stroke-width="2.5"/><path d="M10 24h40M26 52V38h8v14" stroke="currentColor" stroke-width="2.5" fill="none"/>',
  sun: '<circle cx="30" cy="30" r="14" fill="currentColor" opacity=".9"/><circle cx="30" cy="30" r="20" fill="none" stroke="currentColor" stroke-width="2"/>',
  split:
    '<path d="M30 54V32M30 32 16 12M30 32 44 12" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><path d="M40 20l6-2" stroke="currentColor" stroke-width="2.5"/>',
  sprout:
    '<path d="M30 54V26" stroke="currentColor" stroke-width="3"/><path d="M30 34c-12 0-16-8-16-14 8 0 16 4 16 14zM30 28c10 0 14-8 14-14-8 0-14 4-14 14z" fill="currentColor" opacity=".85"/>',
  water:
    '<path d="M8 22c6-5 10 5 16 0s10 5 16 0 10 5 14 0M8 32c6-5 10 5 16 0s10 5 16 0 10 5 14 0M8 42c6-5 10 5 16 0s10 5 16 0 10 5 14 0" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>',
};
const TONE = {
  ochre: "var(--ochre-yellow)",
  green: "var(--malachite)",
  red: "var(--ochre-red)",
  blue: "var(--blue)",
};
const LABEL = {
  reed: "Schilfrohr: eine Version",
  house: "Haus: ein neues Zuhause",
  sun: "Sonnenscheibe: ein Meilenstein",
  split: "Gegabelter Stamm: eine Abspaltung",
  sprout: "Spross: Wachstum",
  water: "Wasser: Hochflut",
};

function nilometer(v, prev) {
  const steps = 8;
  const w = 132;
  const h = 96;
  const level = (v / MAX) * h;
  let stairs = "";
  for (let i = 0; i <= steps; i++) {
    const y = h - (i / steps) * h;
    const x = (i / steps) * (w * 0.55);
    stairs += `<path d="M${x.toFixed(1)} ${y.toFixed(1)}H${w}" stroke="var(--rule)" stroke-width="${i % 2 ? 0.6 : 1.2}" opacity="${i % 2 ? 0.5 : 0.9}"/>`;
  }
  const delta = prev == null ? "" : v >= prev ? `+${v - prev}` : `−${prev - v}`;
  return `<svg class="nilo" viewBox="0 0 ${w} ${h + 2}" aria-hidden="true">
      <rect x="0" y="${(h - level).toFixed(1)}" width="${w}" height="${level.toFixed(1)}" fill="var(--blue)" opacity=".85"/>
      ${stairs}
      <path d="M0 ${(h - level).toFixed(1)}c8-3 14 3 22 0s14 3 22 0 14 3 22 0 14 3 22 0 14 3 22 0 14 3 22 0" fill="none" stroke="#bcd3ef" stroke-width="1.5"/>
      <rect x="0" y="0" width="${w}" height="${h}" fill="none" stroke="var(--rule)" stroke-width="1.5"/>
    </svg>
    <p class="flood"><b>${v}</b> Mitwirkende${delta ? ` <span class="${v >= (prev ?? 0) ? "up" : "down"}">${delta}</span>` : ""}</p>`;
}

const rib =
  '<svg class="rib" viewBox="0 0 24 400" preserveAspectRatio="none" aria-hidden="true"><path d="M12 400V40C12 18 18 8 22 2" fill="none" stroke="var(--rule)" stroke-width="3" vector-effect="non-scaling-stroke"/>' +
  Array.from(
    { length: 16 },
    (_, i) =>
      `<path d="M6 ${60 + i * 21}h12" stroke="var(--rule)" stroke-width="2" vector-effect="non-scaling-stroke"/>`,
  ).join("") +
  "</svg>";

function register(years, from) {
  return years
    .map(
      (yr, i) => `
    ${i ? rib : ""}
    <article class="year" aria-labelledby="y${yr.y}">
      <h3 id="y${yr.y}">${yr.y}</h3>
      <svg class="pic" viewBox="0 0 60 60" style="color:${TONE[yr.tone]}" role="img" aria-label="${LABEL[yr.pic]}">${PIC[yr.pic]}</svg>
      <p class="main">${yr.main}</p>
      <ul>${yr.minor.map((m) => `<li>${m}</li>`).join("")}</ul>
      <div class="foot">${nilometer(yr.flood, from + i > 0 ? YEARS[from + i - 1].flood : null)}</div>
    </article>`,
    )
    .join("");
}

document.querySelector("#reg1").innerHTML = register(YEARS.slice(0, 4), 0);
document.querySelector("#reg2").innerHTML = register(YEARS.slice(4), 4);
