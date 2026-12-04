// Builds katalog.html from KATALOG.md, so the catalogue renders in any browser without a Markdown
// viewer. Each entry gets a small preview of its form, drawn by the form's own generator.
// Run: npm run build:katalog
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { GROUPS } from "./groups.js";

const here = dirname(fileURLToPath(import.meta.url));
const md = readFileSync(join(here, "KATALOG.md"), "utf8");
const forms = GROUPS.flatMap(([, mods]) => mods);

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const inline = (s) =>
  esc(s)
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/`(.+?)`/g, "<code>$1</code>")
    .replace(/\[(.+?)\]\((.+?)\)/g, '<a href="$2">$1</a>');

let html = "";
let list = false;
let entry = null;
let n = 0;
const closeList = () => {
  if (list) html += "</ul>\n";
  list = false;
};
const closeEntry = () => {
  closeList();
  if (entry) html += "</div></article>\n";
  entry = null;
};

// Join wrapped lines (list item continuations and paragraph lines) into logical lines.
const logical = [];
for (const raw of md.split("\n")) {
  const t = raw.trim();
  const prev = logical[logical.length - 1];
  if (t && prev && !t.startsWith("#") && !t.startsWith("- ") && !prev.startsWith("#"))
    logical[logical.length - 1] = `${prev} ${t}`;
  else logical.push(t);
}

for (const line of logical) {
  if (!line) {
    closeList();
    continue;
  }
  if (line.startsWith("# ")) continue;
  if (line.startsWith("## ")) {
    closeEntry();
    html += `<h2 class="group-title">${inline(line.slice(3))}</h2>\n`;
  } else if (line.startsWith("### ")) {
    closeEntry();
    const mod = forms[n++];
    const { slug, title } = mod.meta;
    const svg = mod.draw({}).replace("<svg ", `<svg role="img" aria-label="${title}" `);
    const num = line.slice(4, 6);
    entry = slug;
    html += `<article class="entry" id="${slug}">
  <a class="entry-preview" href="index.html#${slug}" aria-label="Tafel ${num}: ${title}">${svg}</a>
  <div class="entry-text"><h3><span class="toc-num">${num}</span>${inline(line.slice(7))}</h3>\n`;
  } else if (line.startsWith("- ")) {
    if (!list) html += "<ul>\n";
    list = true;
    html += `<li>${inline(line.slice(2))}</li>\n`;
  } else {
    closeList();
    html += `<p>${inline(line)}</p>\n`;
  }
}
closeEntry();
if (n !== forms.length) throw new Error(`KATALOG.md has ${n} entries, atlas has ${forms.length}`);

const page = `<!doctype html>
<html lang="de">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Katalog: Formenatlas</title>
    <meta name="description" content="Herkunft, Grammatik, Einsatz und Vorsicht für ${forms.length} ikonische grafische Formen." />
    <meta name="theme-color" content="#fcfcfa" />
    <link rel="icon" href="favicon.svg" type="image/svg+xml" />
    <link rel="stylesheet" href="../assets/fonts.css" />
    <link rel="stylesheet" href="atlas.css" />
  </head>
  <body class="katalog">
    <!-- Generated from KATALOG.md by build-katalog.mjs. Edit the Markdown, then rebuild. -->
    <a class="skip" href="#eintraege">Zu den Einträgen</a>
    <header class="masthead">
      <p class="back"><a href="index.html">Formenatlas</a></p>
      <h1>Katalog</h1>
    </header>
    <main id="eintraege">
${html}    </main>
  </body>
</html>
`;
writeFileSync(join(here, "katalog.html"), page);
console.log(`katalog.html: ${n} entries`);
