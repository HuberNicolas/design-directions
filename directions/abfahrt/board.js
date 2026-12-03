// Synthetic demo data: DAG runs as trains, task instances as stops.
const RUNS = [
  {
    time: "06:00",
    line: "PRM",
    dag: "promo_aggregation_daily",
    to: "mart.promo_training_set",
    via: "via staging.sales, staging.promotions",
    pool: 2,
    note: "",
    stops: [
      ["06:00", "06:00", "extract_sales", "BigQuery export"],
      ["06:08", "06:07", "validate_schema", "12 checks"],
      ["06:10", "06:10", "dbt_run", "34 models"],
      ["06:14", "06:15", "dbt_test", "212 tests"],
      ["06:16", "06:17", "publish", "mart.promo_training_set"],
    ],
  },
  {
    time: "06:30",
    line: "CLF",
    dag: "classifier_retrain",
    to: "models.product_classifier",
    via: "via features.catalog",
    pool: 4,
    note: "+18 min",
    late: 2,
    stops: [
      ["06:30", "06:30", "load_features", "features.catalog"],
      ["06:41", "06:44", "train", "gradient boosting, 5 folds"],
      ["07:05", "07:23", "evaluate", "slow: 3× more rows than last week"],
      ["07:10", "07:28", "register", "model registry"],
    ],
  },
  {
    time: "07:00",
    line: "CMP",
    dag: "campaign_export",
    to: "crm.campaign_audiences",
    via: "via mart.customers",
    pool: 1,
    note: "fällt aus",
    fail: 1,
    stops: [
      ["07:00", "07:00", "build_audiences", "4 segments"],
      ["07:06", "07:06", "upload_crm", "HTTP 503 from CRM API, 3 retries"],
    ],
  },
  {
    time: "07:00",
    line: "DBT",
    dag: "dbt_marts_hourly",
    to: "mart.*",
    via: "hourly",
    pool: 2,
    note: "Ersatzverkehr",
    stops: [
      ["07:00", "07:00", "dbt_run", "primary warehouse unavailable"],
      ["07:01", "07:02", "dbt_run_fallback", "fallback warehouse"],
      ["07:09", "07:11", "dbt_test", "212 tests"],
    ],
  },
  {
    time: "07:15",
    line: "SNC",
    dag: "catalog_sync",
    to: "staging.catalog",
    via: "via supplier feeds",
    pool: 3,
    note: "",
    stops: [
      ["07:15", "", "fetch_feeds", "6 suppliers"],
      ["07:25", "", "merge", ""],
      ["07:30", "", "publish", "staging.catalog"],
    ],
  },
  {
    time: "08:00",
    line: "RPT",
    dag: "weekly_kpi_report",
    to: "reports.kpi_weekly",
    via: "Mondays only",
    pool: 1,
    note: "",
    stops: [
      ["08:00", "", "aggregate", "mart.*"],
      ["08:20", "", "render_pdf", ""],
      ["08:25", "", "email", "18 recipients"],
    ],
  },
];

const tbody = document.querySelector("#rows");
const route = document.querySelector("#route");
const routeTitle = document.querySelector("#route-title");
const routeSub = document.querySelector("#route-sub");

function noteClass(r) {
  if (r.fail) return "note note--cancel";
  return r.note ? "note" : "";
}

RUNS.forEach((r, i) => {
  const tr = document.createElement("tr");
  tr.tabIndex = 0;
  tr.style.setProperty("--i", i);
  tr.setAttribute("aria-selected", "false");
  tr.innerHTML = `
    <td>${r.time}</td>
    <td><span class="badge">${r.line}</span></td>
    <td class="dest">${r.to}<small>${r.dag} – ${r.via}</small></td>
    <td class="platform">${r.pool}</td>
    <td class="${noteClass(r)}">${r.note}</td>`;
  const select = () => show(i, tr);
  tr.addEventListener("click", select);
  tr.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      select();
    }
  });
  tbody.append(tr);
});

function show(i, tr) {
  const r = RUNS[i];
  tbody.querySelectorAll("tr").forEach((row) => row.setAttribute("aria-selected", "false"));
  tr?.setAttribute("aria-selected", "true");
  routeTitle.textContent = `${r.line} nach ${r.to}`;
  routeSub.textContent = r.fail
    ? "Fällt aus ab dem markierten Halt."
    : r.note
      ? `${r.note}: Verspätung beginnt am gelb markierten Halt.`
      : "Planmässig.";
  route.innerHTML = "";
  let lateFrom = r.late ?? Infinity;
  let failAt = r.fail ?? Infinity;
  r.stops.forEach(([plan, act, task, detail], s) => {
    const li = document.createElement("li");
    const late = s >= lateFrom;
    const fail = s >= failAt;
    if (late) li.style.setProperty("--seg", "#e0a800");
    if (fail) li.style.setProperty("--seg", "#d92d20");
    const cls = fail ? "act fail" : late ? "act late" : "act";
    li.innerHTML = `
      <span class="plan">${plan}</span>
      <span class="${cls}">${act || "–"}</span>
      <span class="dot" style="border-color:${fail ? "#d92d20" : late ? "#e0a800" : "var(--hall-ink)"}"></span>
      <span class="stop"><strong><code>${task}</code></strong><span>${detail}</span></span>`;
    route.append(li);
  });
}

show(1, tbody.children[1]);

// Live clock
const clock = document.querySelector("#clock");
const tick = () => {
  clock.textContent = new Date().toLocaleTimeString("de-CH", {
    hour: "2-digit",
    minute: "2-digit",
  });
};
tick();
setInterval(tick, 10_000);
