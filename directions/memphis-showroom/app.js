// Memphis Showroom: renders the portfolio from content.js (the same content store as the live site).
import { meta, posterMeta, networkMap, content } from "./content.js";

const $ = (s) => document.querySelector(s);
const store = {
  get(k) {
    try {
      return localStorage.getItem(k);
    } catch {
      return null;
    }
  },
  set(k, v) {
    try {
      localStorage.setItem(k, v);
    } catch {
      /* private mode: fine */
    }
  },
};

// Remedy-poster fields become Memphis stage colours. Text on cobalt and ink is white.
const FIELD = {
  cobalt: { bg: "var(--cobalt)", fg: "#fff", sticker: "var(--yellow)" },
  viridian: { bg: "var(--mint)", fg: "var(--ink)", sticker: "var(--pink)" },
  paper: { bg: "var(--white)", fg: "var(--ink)", sticker: "var(--red)" },
  sky: { bg: "var(--pink)", fg: "var(--ink)", sticker: "var(--yellow)" },
  navy: { bg: "var(--ink)", fg: "#fff", sticker: "var(--mint)" },
  vermilion: { bg: "var(--yellow)", fg: "var(--ink)", sticker: "var(--red)" },
};
// One primitive per piece sits on the picture's corner, like a sculpture detail.
const ACCENT = ["disc", "cone", "quarter", "column", "disc", "cone"];
const LINE_COLOUR = {
  D: "var(--tram-magenta)",
  V: "var(--tram-black)",
  R: "var(--tram-green)",
  T: "var(--tram-blue)",
};

const icon = {
  out: '<svg class="i" viewBox="0 0 16 16" aria-hidden="true"><path d="M5 11 11 5M6 5h5v5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square"/></svg>',
  squiggle:
    '<svg viewBox="0 0 40 16" aria-hidden="true"><path d="M2 8c4-8 7 8 11 0s7 8 11 0 7 8 11 0" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>',
  column:
    '<svg viewBox="0 0 16 22" aria-hidden="true"><rect x="2" y="1.5" width="12" height="19" fill="#fff" stroke="currentColor" stroke-width="2.5"/><path d="M3 7h10M3 12h10M3 17h10" stroke="currentColor" stroke-width="2.5"/></svg>',
  disc: '<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="8" fill="var(--yellow)" stroke="currentColor" stroke-width="2.5"/></svg>',
  arrow:
    '<svg class="arrow" viewBox="0 0 24 12" aria-hidden="true"><path d="M1 6h20M16 1l5 5-5 5" fill="none" stroke="currentColor" stroke-width="2.5"/></svg>',
};

let lang =
  new URLSearchParams(location.search).get("lang") ||
  store.get("lang") ||
  (navigator.language || "en").slice(0, 2);
if (!content[lang]) lang = "en";

function applyTheme(t) {
  document.documentElement.dataset.theme = t;
  store.set("theme", t);
}
applyTheme(
  store.get("theme") || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"),
);

function render() {
  const c = content[lang];
  document.documentElement.lang = lang === "de" ? "de-CH" : "en";

  // Navigation: a route strip with a stop shape under each link
  $("#nav").innerHTML = `
    <div class="wrap nav-row">
      <a class="brand" href="#top"><span class="mono" aria-hidden="true">NH</span><span>${c.house.name}</span></a>
      <nav aria-label="Main"><ol class="strip">
        ${[
          ["posters", "#top"],
          ["network", "#route"],
          ["now", "#now"],
          ["programme", "#journey"],
          ["person", "#person"],
          ["contact", "#contact"],
        ]
          .map(
            ([k, h], i) =>
              `<li><a href="${h}"><span class="stop s${i % 3}" aria-hidden="true"></span>${c.nav[k]}</a></li>`,
          )
          .join("")}
      </ol></nav>
      <div class="toggles">
        <button type="button" class="pill" id="lang" aria-label="${c.nav.langSwitch}">${c.nav.langLabel}</button>
        <button type="button" class="pill" id="theme" aria-label="${c.nav.themeLabel}">${document.documentElement.dataset.theme === "dark" ? c.nav.matinee : c.nav.evening}</button>
      </div>
    </div>`;

  // Masthead + wall
  $("#top").innerHTML = `
    <div class="wrap house">
      <header class="masthead">
        <h1>${c.house.name}</h1>
        <svg class="behave" viewBox="0 0 320 40" aria-hidden="true"><path id="behave-path" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round"/></svg>
        <p class="motto">${c.house.motto}</p>
        <p class="role">${c.house.role}</p>
        <p class="formula">
          <span>${icon.squiggle}${c.house.formula[0]}</span>${icon.arrow}
          <span>${icon.column}${c.house.formula[1]}</span>${icon.arrow}
          <span>${icon.disc}${c.house.formula[2]}</span>
        </p>
        <p class="lead">${c.house.lead}</p>
        <p class="links">
          <a href="${meta.github}">GitHub</a><a href="${meta.linkedin}">LinkedIn</a>
          <a href="mailto:${meta.email}">${c.house.email}</a><a href="${meta.cv[lang]}">${c.house.cv}</a>
        </p>
      </header>
      <section class="wall" aria-label="${c.house.wallLabel}">
        <h2 class="wall-label">${c.house.wallLabel}</h2>
        ${posterMeta.map((m, i) => piece(m, c.posters.items[i], c, i)).join("")}
      </section>
    </div>`;

  // Route map
  $("#route").innerHTML = `
    <div class="wrap">
      <h2 class="sign"><span>${c.box.title}</span></h2>
      <p class="intro">${c.box.intro}</p>
      <figure class="plan-frame">
        <div class="plan-scroll">${plan(c)}</div>
        <figcaption class="swipe">${c.box.swipe}</figcaption>
      </figure>
      <h3 class="label-h">${c.box.moreTitle}</h3>
      <ul class="handbills">
        ${c.box.more.map((h, i) => `<li><span class="chip c${i % 6}" aria-hidden="true"></span><div><a href="${h.link}">${h.name}</a><p>${h.desc}</p></div></li>`).join("")}
      </ul>
      <div class="paper">
        <p class="label-h">${c.box.paperLabel} · ${c.box.paperVenue}</p>
        <a href="${meta.paper}">${c.box.paperTitle}</a>
      </div>
      <a class="action" href="${meta.github}">${c.box.all} ${icon.out}</a>
    </div>`;

  // Now + the training tonic, now a price tag
  $("#now").innerHTML = `
    <div class="wrap now-grid">
      <div>
        <h2 class="sign"><span>${c.now.title}</span></h2>
        <p class="now-role">${c.now.role}</p>
        <p class="label-h">${c.now.org}</p>
        <aside class="tag" aria-label="${c.now.ad.name}">
          <span class="tag-hole" aria-hidden="true"></span>
          <strong>${c.now.ad.name}</strong>
          <span class="tag-claim">${c.now.ad.claim}</span>
          <span class="tag-result">${c.now.ad.result}</span>
          <small>${c.now.ad.note}</small>
        </aside>
      </div>
      <div>
        <p class="now-body">${c.now.body}</p>
        <ol class="stations">
          ${c.now.stations.map((s) => `<li><div class="st-head"><h3>${s.where}</h3><span class="label-h">${s.when}</span></div><p>${s.what}</p></li>`).join("")}
        </ol>
      </div>
    </div>`;

  // Journey: a route line through alternating shapes
  $("#journey").innerHTML = `
    <div class="wrap">
      <h2 class="sign"><span>${c.programme.title}</span></h2>
      <ol class="journey">
        ${c.programme.items.map((p, i) => `<li${i === 0 ? ' class="current"' : ""}><span class="when">${p.when}</span><span class="node n${i % 3}" aria-hidden="true"></span><div><h3>${p.what}</h3><p>${p.where}</p></div></li>`).join("")}
      </ol>
    </div>`;

  // Person
  const p = c.person;
  $("#person").innerHTML = `
    <div class="wrap">
      <h2 class="sign"><span>${p.title}</span></h2>
      <div class="person-grid">
        <div class="portrait"><span class="pt-disc" aria-hidden="true"></span><img src="img/portrait.jpg" alt="Nicolas Huber" width="420" height="420" loading="lazy"/><span class="pt-cone" aria-hidden="true"></span></div>
        <div>
          <p class="person-body">${p.body}</p>
          <div class="facts">
            <div><h3 class="label-h">${p.focusTitle}</h3><ul>${p.focus.map((f) => `<li>${f}</li>`).join("")}</ul></div>
            <div><h3 class="label-h">${p.alsoTitle}</h3><ul>${p.also.map((f) => `<li>${f}</li>`).join("")}</ul></div>
            <div><h3 class="label-h">${p.toolsTitle}</h3><p>${p.tools}</p></div>
            <div><h3 class="label-h">${p.langTitle}</h3><p>${p.langs}</p></div>
          </div>
        </div>
      </div>
      <ul class="photos">
        ${p.photos.map((ph, i) => `<li class="ph ph${i}"><img src="${ph.src}" alt="${ph.alt}" loading="lazy" style="${ph.focus ? `object-position:${ph.focus}` : ""}"/><span>${ph.caption}</span></li>`).join("")}
      </ul>
      <p class="sport"><b>${p.sportTitle}.</b> ${p.sport}</p>
    </div>`;

  // Closing placard
  $("#contact").innerHTML = `
    <div class="wrap">
      <div class="closing">
        <span class="cl-disc" aria-hidden="true"></span><span class="cl-squiggle" aria-hidden="true"></span>
        <h2>${c.closing.title}</h2>
        <p>${c.closing.body}</p>
        <a class="email" href="mailto:${meta.email}">${meta.email}</a>
        <p class="label-h">${c.closing.elsewhere}</p>
        <ul><li><a href="${meta.github}">GitHub</a></li><li><a href="${meta.linkedin}">LinkedIn</a></li><li><a href="${meta.orcid}">ORCID</a></li></ul>
      </div>
      <p class="built">${c.closing.built} · <a href="../../">Design directions</a></p>
    </div>`;

  $("#lang").onclick = () => {
    lang = lang === "en" ? "de" : "en";
    store.set("lang", lang);
    const u = new URL(location);
    u.searchParams.set("lang", lang);
    history.replaceState(null, "", u);
    // The plan's lines draw themselves once when the plan first scrolls into view.
    function drawPlanOnView() {
      const svg = document.querySelector(".plan");
      if (!svg || !("IntersectionObserver" in window)) return svg?.classList.add("drawn");
      const io = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            svg.classList.add("drawn");
            io.disconnect();
          }
        },
        { threshold: 0.25 },
      );
      io.observe(svg);
    }

    render();
  };
  $("#theme").onclick = () => {
    applyTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
    // The plan's lines draw themselves once when the plan first scrolls into view.
    function drawPlanOnView() {
      const svg = document.querySelector(".plan");
      if (!svg || !("IntersectionObserver" in window)) return svg?.classList.add("drawn");
      const io = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            svg.classList.add("drawn");
            io.disconnect();
          }
        },
        { threshold: 0.25 },
      );
      io.observe(svg);
    }

    render();
  };
  behave();
  drawPlanOnView();
}

function piece(m, t, c, i) {
  const f = FIELD[m.field];
  const actions = [
    m.demo &&
      `<a class="action" href="${m.demo}">${m.id === "towers" ? c.house.play : c.house.demo} ${icon.out}</a>`,
    m.paper && `<a class="action" href="${meta.paper}">${c.house.paper} ${icon.out}</a>`,
    `<a class="action quiet" href="${m.repo}">${c.house.code}</a>`,
  ]
    .filter(Boolean)
    .join("");
  return `
    <article class="piece f-${m.format} l-${m.layout}" style="--bg:${f.bg};--fg:${f.fg};--sticker:${f.sticker}">
      <div class="piece-in">
        <h3>${t.title}</h3>
        <span class="sticker">${t.stamp}</span>
        <div class="window${m.chart ? " chart" : ""}">
          <img src="${m.image}" alt="${t.alt}" loading="${i < 2 ? "eager" : "lazy"}"/>
          <span class="accent a-${ACCENT[i]}" aria-hidden="true"></span>
        </div>
        <div class="copy">
          <p class="claim">${t.claim}</p>
          <p class="desc">${t.desc}</p>
          <div class="foot"><div class="actions">${actions}</div><span class="kind">${t.kind}</span></div>
          <a class="stoptag" href="#route"><span class="disc" style="background:${LINE_COLOUR[m.stop.line]}">${m.stop.line}</span>${c.box.stopLabel} · ${m.stop.place}</a>
        </div>
      </div>
    </article>`;
}

function plan(c) {
  const N = networkMap;
  const titleOf = (s) =>
    s.poster ? c.posters.items[posterMeta.findIndex((p) => p.id === s.poster)].title : s.handbill;
  return `
  <svg class="plan" viewBox="0 -72 1100 892" role="group" aria-label="${c.box.planLabel}">
    <defs>
      <pattern id="p-confetti" width="60" height="60" patternUnits="userSpaceOnUse"><rect width="60" height="60" fill="var(--mint)"/><rect x="6" y="8" width="9" height="4" transform="rotate(25 10 10)" fill="#141414"/><circle cx="40" cy="14" r="3" fill="#141414"/><path d="M30 36l6 8h-12z" fill="#141414"/></pattern>
      <pattern id="p-squiggle" width="48" height="48" patternUnits="userSpaceOnUse"><rect width="48" height="48" fill="var(--lilac)"/><path d="M4 14c6-8 10 8 16 0s10 8 16 0M16 38c6-8 10 8 16 0s10 8 16 0" fill="none" stroke="#141414" stroke-width="2.5" stroke-linecap="round"/></pattern>
    </defs>
    <rect y="-72" width="1100" height="892" fill="var(--laminate)"/><path d="M0 -6H1100" stroke="#141414" stroke-width="3"/>
    <path d="${N.zone}" fill="none" stroke="#141414" stroke-width="3" stroke-dasharray="10 10"/>
    <g transform="translate(${N.zoneBadge.x} ${N.zoneBadge.y})"><circle r="28" fill="var(--yellow)" stroke="#141414" stroke-width="3"/><text text-anchor="middle" dy="7" class="badge">110</text></g>
    ${N.woods.map((w) => `<path d="${w.d}" fill="url(#p-confetti)" stroke="#141414" stroke-width="3"/>`).join("")}
    <path d="${N.lake}" fill="url(#p-squiggle)" stroke="#141414" stroke-width="3"/>
    <path d="${N.river}" fill="none" stroke="#141414" stroke-width="16" stroke-linecap="round"/>
    <path d="${N.river}" fill="none" stroke="var(--lilac)" stroke-width="10" stroke-linecap="round"/>
    <text x="${N.lakeLabel.x}" y="${N.lakeLabel.y}" class="lake">${c.box.lake}</text>
    <g class="lines">
      ${N.lines.map((l) => `<path d="${l.d}" stroke="#141414" stroke-width="20" fill="none" stroke-linejoin="round" stroke-linecap="round"/><path class="line-draw" d="${l.d}" pathLength="1" stroke="${LINE_COLOUR[l.id]}" stroke-width="12" fill="none" stroke-linejoin="round" stroke-linecap="round"/>`).join("")}
    </g>
    ${N.stops
      .map((s) => {
        const proj = s.poster || s.handbill;
        const shape = s.change
          ? `<rect x="${s.x - 13}" y="${s.y - 13}" width="26" height="26" fill="#fff" stroke="#141414" stroke-width="4"/>`
          : `<circle cx="${s.x}" cy="${s.y}" r="${proj ? 11 : 8}" fill="${proj ? "var(--yellow)" : "#fff"}" stroke="#141414" stroke-width="4"/>`;
        const name = proj
          ? `<tspan class="proj" x="${s.label.x}" dy="-1.1em">${titleOf(s)}</tspan><tspan x="${s.label.x}" dy="1.25em">${s.place}</tspan>`
          : s.place;
        return `${proj ? `<a href="${s.poster ? "#top" : "#route"}">` : ""}${shape}<text x="${s.label.x}" y="${s.label.y}" text-anchor="${s.label.anchor}" class="place">${name}</text>${proj ? "</a>" : ""}`;
      })
      .join("")}
    <g class="legend" transform="translate(40 -38)">
      ${Object.entries(c.box.lines)
        .map(
          ([k, v], i) =>
            `<g transform="translate(${[0, 190, 420, 610][i]} 0)"><circle r="14" fill="${LINE_COLOUR[k]}" stroke="#141414" stroke-width="3"/><text text-anchor="middle" dy="5" class="disc-t">${k}</text><text x="22" dy="5" class="legend-t">${v}</text></g>`,
        )
        .join("")}
    </g>
  </svg>`;
}

// "Makes messy data behave": the squiggle under the name straightens out once.
function behave() {
  const path = document.getElementById("behave-path");
  if (!path) return;
  const draw = (a) => {
    let d = "M4 20";
    for (let x = 4; x <= 316; x += 4)
      d += `L${x} ${(20 + a * 14 * Math.sin(x / 9) * Math.cos(x / 31)).toFixed(1)}`;
    path.setAttribute("d", d);
  };
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return draw(0);
  draw(1);
  const start = performance.now() + 500;
  const tick = (now) => {
    const t = Math.min(1, Math.max(0, (now - start) / 1400));
    draw(1 - (1 - Math.pow(1 - t, 3)));
    if (t < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

// The plan's lines draw themselves once when the plan first scrolls into view.
function drawPlanOnView() {
  const svg = document.querySelector(".plan");
  if (!svg || !("IntersectionObserver" in window)) return svg?.classList.add("drawn");
  const io = new IntersectionObserver(
    (entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        svg.classList.add("drawn");
        io.disconnect();
      }
    },
    { threshold: 0.25 },
  );
  io.observe(svg);
}

render();
