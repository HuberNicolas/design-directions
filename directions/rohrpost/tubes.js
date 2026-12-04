// A pneumatic tube network. Capsules travel along SVG paths; arrivals drop slips into the basket.
const HUB = { x: 380, y: 270 };
const STATIONS = {
  kasse: {
    name: "Kasse",
    x: 110,
    y: 90,
    path: "M380 270H240Q220 270 220 250V110Q220 90 200 90H110",
  },
  lager: { name: "Lager", x: 110, y: 450, path: "M380 270V430Q380 450 360 450H110" },
  archiv: {
    name: "Archiv",
    x: 650,
    y: 90,
    path: "M380 270V170Q380 150 400 150H630Q650 150 650 130V90",
  },
  direktion: { name: "Direktion", x: 650, y: 450, path: "M380 270H630Q650 270 650 290V450" },
};

const NS = "http://www.w3.org/2000/svg";
const svg = document.querySelector("#net");
const $ = (s) => document.querySelector(s);
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
let busy = false;

const now = (minutesAgo = 0) =>
  new Date(Date.now() - minutesAgo * 60000).toLocaleTimeString("de-CH", {
    hour: "2-digit",
    minute: "2-digit",
  });

function el(name, attrs) {
  const n = document.createElementNS(NS, name);
  for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v);
  return n;
}

function plate(x, y, label, here) {
  const g = el("g", { transform: `translate(${x} ${y})` });
  const w = Math.max(96, label.length * 12 + 34);
  g.append(
    el("rect", {
      x: -w / 2,
      y: -20,
      width: w,
      height: 40,
      rx: 6,
      fill: "var(--enamel)",
      stroke: "var(--brass-dark)",
      "stroke-width": 3,
    }),
  );
  g.append(
    el("rect", {
      x: -w / 2 + 4,
      y: -16,
      width: w - 8,
      height: 32,
      rx: 4,
      fill: "none",
      stroke: "var(--enamel-text)",
      "stroke-width": 1,
      opacity: 0.5,
    }),
  );
  const t = el("text", { "text-anchor": "middle", y: 6, class: "plate-t" });
  t.textContent = label;
  g.append(t);
  if (here) {
    const h = el("text", { "text-anchor": "middle", y: -30, class: "here" });
    h.textContent = "Sie sind hier";
    g.append(h);
  }
  return g;
}

// Draw tubes: dark casing, brass body, light highlight
for (const s of Object.values(STATIONS)) {
  svg.append(
    el("path", {
      d: s.path,
      fill: "none",
      stroke: "var(--brass-dark)",
      "stroke-width": 18,
      "stroke-linecap": "round",
      "stroke-linejoin": "round",
    }),
  );
  svg.append(
    el("path", {
      d: s.path,
      fill: "none",
      stroke: "var(--brass)",
      "stroke-width": 13,
      "stroke-linecap": "round",
      "stroke-linejoin": "round",
    }),
  );
  svg.append(
    el("path", {
      d: s.path,
      fill: "none",
      stroke: "var(--brass-light)",
      "stroke-width": 3,
      "stroke-linecap": "round",
      "stroke-linejoin": "round",
      transform: "translate(-2 -2)",
      opacity: 0.8,
    }),
  );
}
for (const [id, s] of Object.entries(STATIONS)) {
  s.el = el("path", { d: s.path, fill: "none", stroke: "none" });
  svg.append(s.el);
  svg.append(plate(s.x, s.y, s.name));
}
svg.append(plate(HUB.x, HUB.y, "Zentrale", true));

const capsule = el("g", { class: "capsule", opacity: 0 });
capsule.innerHTML = `<rect x="-17" y="-8" width="34" height="16" rx="8" fill="var(--brass-light)" stroke="var(--brass-dark)" stroke-width="2"/><rect class="band" x="-4" y="-8" width="8" height="16" fill="var(--normal)"/>`;
svg.append(capsule);

function travel(station, urgent, back = false) {
  return new Promise((resolve) => {
    const path = STATIONS[station].el;
    const len = path.getTotalLength();
    capsule
      .querySelector(".band")
      .setAttribute("fill", back ? "var(--slip)" : urgent ? "var(--urgent)" : "var(--normal)");
    capsule.setAttribute("opacity", 1);
    const dur = reduce ? 0 : 1500;
    const start = performance.now();
    const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
    const step = (now) => {
      const t = dur ? Math.min(1, (now - start) / dur) : 1;
      const d = (back ? 1 - ease(t) : ease(t)) * len;
      const p = path.getPointAtLength(d);
      const q = path.getPointAtLength(Math.min(len, d + 1));
      const a = (Math.atan2(q.y - p.y, q.x - p.x) * 180) / Math.PI;
      capsule.setAttribute("transform", `translate(${p.x} ${p.y}) rotate(${a})`);
      if (t < 1) requestAnimationFrame(step);
      else {
        capsule.setAttribute("opacity", 0);
        resolve();
      }
    };
    requestAnimationFrame(step);
  });
}

function slip({ from, to, subject, body, urgent, receipt, ago = 0 }) {
  const time = now(ago);
  const li = document.createElement("li");
  li.className = `slip${urgent ? " urgent" : ""}${receipt ? " receipt" : ""}`;
  li.innerHTML = `
    <div class="slip-head"><span>Von: ${from}</span><span>An: ${to}</span><span>${time}</span></div>
    ${urgent ? '<span class="tag">Dringend</span>' : ""}
    <p class="subject">${subject}</p>
    ${body ? `<p class="body">${body}</p>` : ""}
    <span class="stamp">Eingegangen<br/>${time}</span>`;
  const basket = $("#basket");
  basket.prepend(li);
  $("#count").textContent = basket.children.length;
}

$("#dispatch").addEventListener("submit", async (e) => {
  e.preventDefault();
  if (busy) return;
  const f = new FormData(e.target);
  const to = f.get("to");
  const subject = String(f.get("subject") || "").trim();
  if (!subject) {
    $("#subject").setAttribute("aria-invalid", "true");
    $("#hint").textContent =
      "Bitte einen Betreff eintragen, sonst weiss die Station nicht, worum es geht.";
    $("#subject").focus();
    return;
  }
  $("#subject").removeAttribute("aria-invalid");
  const urgent = f.get("urgent") === "on";
  busy = true;
  e.target.querySelector("button").disabled = true;
  $("#hint").textContent =
    `Kapsel unterwegs nach ${STATIONS[to].name}${urgent ? ", dringend" : ""}.`;
  await travel(to, urgent);
  $("#hint").textContent =
    `Angekommen bei ${STATIONS[to].name}. Die leere Kapsel kommt als Quittung zurück.`;
  await new Promise((r) => setTimeout(r, reduce ? 0 : 500));
  await travel(to, false, true);
  slip({
    from: STATIONS[to].name,
    to: "Zentrale",
    subject: `Quittung: «${subject}» erhalten`,
    receipt: true,
  });
  $("#hint").textContent = "Quittung im Korb. Bereit für die nächste Kapsel.";
  e.target.reset();
  e.target.querySelector("button").disabled = false;
  busy = false;
});

// Incoming slips at start (invented)
slip({
  ago: 58,
  from: "Lager",
  to: "Zentrale",
  subject: "Lieferung Nr. 1187 vollständig",
  body: "Alle 40 Kisten gezählt, zwei mit Druckstellen. Liegen bereit zur Abholung.",
});
slip({
  ago: 37,
  from: "Archiv",
  to: "Zentrale",
  subject: "Akte Huber & Co. gefunden",
  body: "War unter H statt unter C abgelegt. Kommt mit der nächsten Kapsel.",
});
slip({
  ago: 12,
  from: "Direktion",
  to: "Zentrale",
  subject: "Bitte bis 16 Uhr: Zahlen März",
  body: "Für die Sitzung morgen früh. Kurze Zusammenfassung genügt.",
  urgent: true,
});
