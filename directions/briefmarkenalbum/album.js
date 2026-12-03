// An invented issue of an invented island's post: two series, one missing stamp in each.
const COUNTRY = "INSEL MERIDIAN";

const P = {
  // Engraving-style pictures in one ink (currentColor), drawn in a 76x70 box at (12, 22)
  leuchtturm: `
    <path d="M44 34h12l4 46H40z" fill="currentColor" opacity=".18"/>
    <path d="M44 34h12l4 46H40zM42 46h16M41 58h18M40 70h20" fill="none" stroke="currentColor" stroke-width="1.6"/>
    <path d="M42 34v-6h16v6M45 28v-5h10v5M50 23v-3" fill="none" stroke="currentColor" stroke-width="1.6"/>
    <path d="M58 26l26-6M58 30l26 4M42 26l-26-6M42 30l-26 4" stroke="currentColor" stroke-width=".9"/>
    <path d="M12 84c6-3 10 3 16 0s10 3 16 0 10 3 16 0 10 3 16 0 6 2 12 0M12 89c6-3 10 3 16 0s10 3 16 0 10 3 16 0 10 3 16 0 6 2 12 0" fill="none" stroke="currentColor" stroke-width="1.2"/>`,
  fels: `
    <path d="M18 84l10-14 8 4 10-12 14 6 10-6 12 22z" fill="currentColor" opacity=".25" stroke="currentColor" stroke-width="1.4"/>
    <path d="M48 62V44h8v18M46 44h12M48 44v-5h8v5" fill="none" stroke="currentColor" stroke-width="1.6"/>
    <path d="M58 56h10v8H58zM58 56l5-4 5 4" fill="none" stroke="currentColor" stroke-width="1.3"/>
    <path d="M14 28h4M24 32h3M70 30h5M80 36h4" stroke="currentColor" stroke-width="1.2"/>
    <path d="M12 88h76" stroke="currentColor" stroke-width="1.2"/>`,
  nacht: `
    <rect x="12" y="22" width="76" height="70" fill="currentColor" opacity=".85"/>
    <path d="M54 40l34-12v26zM46 40L12 28v26z" fill="#fff" opacity=".55"/>
    <path d="M46 40h8l3 44H43z" fill="#fff" opacity=".9"/>
    <circle cx="50" cy="38" r="3" fill="#fff"/>
    <circle cx="24" cy="70" r=".9" fill="#fff"/><circle cx="76" cy="74" r=".9" fill="#fff"/><circle cx="70" cy="64" r=".7" fill="#fff"/>`,
  mole: `
    <path d="M12 76h48v6H12z" fill="currentColor" opacity=".3" stroke="currentColor" stroke-width="1.2"/>
    <path d="M54 76V52h6v24M52 52h10M54 52v-4h6v4" fill="none" stroke="currentColor" stroke-width="1.6"/>
    <path d="M16 76v-6M24 76v-6M32 76v-6M40 76v-6" stroke="currentColor" stroke-width="1"/>
    <path d="M62 86c5-4 9 2 13-1s7 2 13-1M12 88c5-3 9 2 14 0s9 2 14 0 9 2 12 0" fill="none" stroke="currentColor" stroke-width="1.2"/>
    <path d="M66 40c4-6 12-6 16 0M70 46c3-3 7-3 10 0" fill="none" stroke="currentColor" stroke-width="1"/>`,
  cumulus: `
    <path d="M22 70a10 10 0 0 1 4-19 14 14 0 0 1 26-6 12 12 0 0 1 22 6 9 9 0 0 1 4 19z" fill="currentColor" opacity=".2" stroke="currentColor" stroke-width="1.6"/>
    <path d="M30 58c4-2 8-2 12 0M52 52c4-2 8-2 12 1" fill="none" stroke="currentColor" stroke-width="1"/>
    <path d="M12 86h76M12 90h76" stroke="currentColor" stroke-width="1"/>`,
  cirrus: `
    <path d="M14 40c12-8 24 4 36-4s20-6 26 0M20 56c10-6 20 2 30-2s18-6 30 2M16 72c14-4 24 2 36-2s14-4 22 0" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>
    <path d="M76 36c4 2 6 6 4 10M80 54c3 2 4 5 2 8" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/>`,
  amboss: `
    <path d="M16 36h68c-6 6-14 8-22 8 4 10 6 26 2 40H36c-4-14-2-30 2-40-8 0-16-2-22-8z" fill="currentColor" opacity=".22" stroke="currentColor" stroke-width="1.6"/>
    <path d="M46 84l-4 8M52 84l-6 10M58 84l-4 8" stroke="currentColor" stroke-width="1.2"/>
    <path d="M60 60l-6 8h6l-6 10" fill="none" stroke="currentColor" stroke-width="1.6"/>`,
  stratus: `
    <path d="M12 38h76M12 46h76M12 54h76" stroke="currentColor" stroke-width="3" opacity=".35"/>
    <path d="M12 64h76M12 70h76" stroke="currentColor" stroke-width="1.4"/>
    <path d="M20 84l8-10 6 6 8-8 10 10 6-4 10 6" fill="none" stroke="currentColor" stroke-width="1.4"/>`,
};

const SERIES = [
  {
    name: "Leuchttürme",
    year: 1931,
    stamps: [
      {
        id: "L1",
        title: "Westkap",
        value: 5,
        ink: "#1f4e79",
        tint: "#e7eef5",
        pic: "leuchtturm",
        used: "12.VIII.31",
        run: "800’000",
        cond: "gestempelt",
      },
      {
        id: "L2",
        title: "Möwenfels",
        value: 10,
        ink: "#c8452c",
        tint: "#fbece6",
        pic: "fels",
        used: null,
        run: "650’000",
        cond: "postfrisch",
      },
      {
        id: "L3",
        title: "Nachtfeuer",
        value: 20,
        ink: "#237a77",
        tint: "#e6f2f1",
        pic: "nacht",
        used: "3.IX.31",
        run: "400’000",
        cond: "gestempelt",
      },
      {
        id: "L4",
        title: "Hafenmole",
        value: 30,
        ink: "#5a3f86",
        tint: "#efe9f6",
        pic: "mole",
        used: null,
        run: "250’000",
        cond: "postfrisch",
      },
      { id: "L5", title: "Nordriff", value: 50, missing: true },
    ],
  },
  {
    name: "Wolkenatlas",
    year: 1934,
    stamps: [
      {
        id: "W1",
        title: "Cumulus",
        value: 3,
        ink: "#c08a1e",
        tint: "#faf1df",
        pic: "cumulus",
        used: null,
        run: "900’000",
        cond: "postfrisch",
      },
      {
        id: "W2",
        title: "Cirrus",
        value: 6,
        ink: "#1f4e79",
        tint: "#e7eef5",
        pic: "cirrus",
        used: "21.III.34",
        run: "900’000",
        cond: "gestempelt",
      },
      { id: "W3", title: "Stratus", value: 12, missing: true },
      {
        id: "W4",
        title: "Cumulonimbus",
        value: 25,
        ink: "#6b7a2e",
        tint: "#eef1e2",
        pic: "amboss",
        used: null,
        run: "120’000",
        cond: "postfrisch",
        note: "Seltener Fehldruck: Blitz um 2 mm verschoben.",
      },
      {
        id: "W5",
        title: "Stratus, Nebel",
        value: 40,
        ink: "#c8452c",
        tint: "#fbece6",
        pic: "stratus",
        used: "30.VI.34",
        run: "300’000",
        cond: "gestempelt",
      },
    ],
  },
];

function stampSVG(s, series, big = false) {
  return `<svg viewBox="0 0 100 124" class="stamp-svg" style="color:${s.ink}" ${big ? 'role="img"' : 'aria-hidden="true"'} ${big ? `aria-label="${s.title}, ${s.value} Rappen"` : ""}>
    <rect x="3" y="3" width="94" height="118" fill="${s.tint}"/>
    <rect x="7" y="7" width="86" height="110" fill="none" stroke="currentColor" stroke-width="1.6"/>
    <rect x="10" y="10" width="80" height="104" fill="none" stroke="currentColor" stroke-width=".6"/>
    <text x="50" y="18" text-anchor="middle" class="st-country" fill="currentColor">${COUNTRY}</text>
    <g>${P[s.pic]}</g>
    <text x="14" y="110" class="st-value" fill="currentColor">${s.value}</text>
    <text x="86" y="103" text-anchor="end" class="st-title" fill="currentColor">${s.title}</text>
    <text x="86" y="111" text-anchor="end" class="st-series" fill="currentColor">${series.name.toUpperCase()} ${series.year}</text>
    ${s.used ? postmark(s) : ""}
  </svg>`;
}

function postmark(s) {
  const rot = ((s.id.charCodeAt(1) * 37) % 40) - 20;
  return `<g transform="translate(68 40) rotate(${rot})" fill="none" stroke="var(--postmark)" opacity=".85">
    <circle r="20" stroke-width="1.4"/><circle r="15" stroke-width=".7"/>
    <text text-anchor="middle" y="-6" class="pm" fill="var(--postmark)" stroke="none">MERIDIAN</text>
    <text text-anchor="middle" y="4" class="pm" fill="var(--postmark)" stroke="none">${s.used}</text>
    <path d="M22 -8c6-4 10 4 16 0M22 0c6-4 10 4 16 0M22 8c6-4 10 4 16 0" stroke-width="1.2"/>
  </g>`;
}

const book = document.querySelector("#book");
const card = document.querySelector("#card");
let all = [];

book.innerHTML = SERIES.map(
  (series, si) => `
  <section class="strip-group" aria-labelledby="s${si}">
    <h2 id="s${si}">${series.name} <span>${series.year}</span></h2>
    <ul class="strip">
      ${series.stamps
        .map((s) => {
          all.push({ s, series });
          return s.missing
            ? `<li class="gap"><span>Kat. ${s.id}</span><span>${s.title}</span><span>${s.value} Rp. · fehlt</span></li>`
            : `<li><button type="button" class="stamp" data-id="${s.id}" aria-label="${s.title}, ${s.value} Rappen, ${s.cond}">${stampSVG(s, series)}</button></li>`;
        })
        .join("")}
    </ul>
  </section>`,
).join("");

function show(id) {
  const { s, series } = all.find((x) => x.s.id === id);
  document
    .querySelectorAll(".stamp")
    .forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.id === id)));
  card.innerHTML = `
    <div class="big"><div class="stamp static">${stampSVG(s, series, true)}</div></div>
    <p class="cat">Katalog ${s.id}</p>
    <h2>${s.title}</h2>
    <dl>
      <dt>Serie</dt><dd>${series.name}, ${series.year}</dd>
      <dt>Wert</dt><dd>${s.value} Rappen</dd>
      <dt>Zähnung</dt><dd>K 12½</dd>
      <dt>Druck</dt><dd>Stichtiefdruck, einfarbig</dd>
      <dt>Auflage</dt><dd>${s.run}</dd>
      <dt>Zustand</dt><dd>${s.cond}${s.used ? `, ${s.used}` : ""}</dd>
    </dl>
    ${s.note ? `<p class="note">${s.note}</p>` : ""}`;
}

book.addEventListener("click", (e) => {
  const b = e.target.closest(".stamp");
  if (b) show(b.dataset.id);
});

const owned = all.filter((x) => !x.s.missing).length;
document.querySelector("#tally").textContent =
  `${owned} von ${all.length} Marken · ${all.length - owned} fehlen`;
show("W4");
