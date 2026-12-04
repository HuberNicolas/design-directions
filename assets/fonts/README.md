# Fonts

Latin-subset WOFF2 files copied from the [Fontsource](https://fontsource.org) npm packages.
Every family is licensed under the [SIL Open Font License 1.1](https://openfontlicense.org).

| Family | Package | Used by |
|---|---|---|
| Unbounded (variable) | `@fontsource-variable/unbounded` | Memphis Showroom |
| Figtree (variable) | `@fontsource-variable/figtree` | Memphis Showroom |
| Michroma | `@fontsource/michroma` | Solar Commons |
| Geist (variable) | `@fontsource-variable/geist` | Solar Commons |
| Geist Mono (variable) | `@fontsource-variable/geist-mono` | Solar Commons (data only) |
| Rye | `@fontsource/rye` | Skyline Arcade |
| Alegreya Sans | `@fontsource/alegreya-sans` | Skyline Arcade |
| Alegreya Sans SC | `@fontsource/alegreya-sans-sc` | Skyline Arcade |
| Cormorant (variable) | `@fontsource-variable/cormorant` | Kunstkammer |
| Cormorant SC | `@fontsource/cormorant-sc` | Kunstkammer |
| Crimson Pro (variable) | `@fontsource-variable/crimson-pro` | Kunstkammer |
| Overpass (variable) | `@fontsource-variable/overpass` | Abfahrt |
| Source Sans 3 (variable) | `@fontsource-variable/source-sans-3` | Höhenkurven |
| Inter Tight (variable) | `@fontsource-variable/inter-tight` | Editorial, this overview page |
| Abril Fatface | `@fontsource/abril-fatface` | Aurelia |
| Alfa Slab One | `@fontsource/alfa-slab-one` | Aurelia |
| Libre Caslon Text | `@fontsource/libre-caslon-text` | Aurelia |
| Caveat (variable) | `@fontsource-variable/caveat` | Korrekturrand (red pen only) |
| Marcellus | `@fontsource/marcellus` | Annalen |
| Gentium Book Plus | `@fontsource/gentium-book-plus` | Annalen |
| Barlow Semi Condensed | `@fontsource/barlow-semi-condensed` | Bildfahrplan |
| Spectral, Spectral SC | `@fontsource/spectral`, `@fontsource/spectral-sc` | Briefmarkenalbum |
| Old Standard TT | `@fontsource/old-standard-tt` | Herbarium |
| Cutive Mono | `@fontsource/cutive-mono` | Herbarium (accession numbers only) |
| Work Sans (variable) | `@fontsource-variable/work-sans` | Kassenbon |
| Share Tech Mono | `@fontsource/share-tech-mono` | Kassenbon (receipt only) |
| Andika | `@fontsource/andika` | Korrekturrand |
| Atkinson Hyperlegible Next (variable) | `@fontsource-variable/atkinson-hyperlegible-next` | Lawinenbulletin |
| Saira Condensed | `@fontsource/saira-condensed` | Modell-Quartett |
| Arimo (variable) | `@fontsource-variable/arimo` | Packungsbeilage |
| Courier Prime | `@fontsource/courier-prime` | Rohrpost (typed slips only) |
| Libre Franklin (variable) | `@fontsource-variable/libre-franklin` | Setzkasten |
| IBM Plex Sans (variable) | `@fontsource-variable/ibm-plex-sans` | Webstuhl |
| Sofia Sans, Sofia Sans Extra Condensed (variable) | `@fontsource-variable/sofia-sans`, `@fontsource-variable/sofia-sans-extra-condensed` | Wellenbericht |
| Archivo (variable) | `@fontsource-variable/archivo` | Zürcher Konkrete |
| Source Serif 4 (variable, optical sizes) | `@fontsource-variable/source-serif-4` (opsz files) | Formenatlas page |
| IM Fell English | `@fontsource/im-fell-english` | Rätselbuch (titles, stamps) |
| Gelasio (variable) | `@fontsource-variable/gelasio` | Rätselbuch (text) |
| Baskervville (variable) | `@fontsource-variable/baskervville` | Ätherfahrt |
| Chakra Petch | `@fontsource/chakra-petch` | Ätherfahrt (instrument readouts only) |

To refresh a file: `npm i @fontsource-variable/<family>` in a scratch folder and copy
`files/<family>-latin-*.woff2` here. Keep the `@font-face` rules in `../fonts.css` in sync.

## One family per world

Each world gets its own type. In December 2026 twelve directions shared Source Sans 3 and sixteen
shared Geist Mono, and two pairs of worlds had identical type (Briefmarkenalbum and Kunstkammer,
Wellenbericht and Memphis Showroom). That made "unique worlds" quietly look like one house style.
The rule since then: a typeface is chosen from the world (its era, its documents, its tools), and
monospace appears only where the world really prints in it (code, logs, a receipt printer, a
typewriter). Numbers elsewhere use the text face with tabular figures. Each direction's DESIGN.md
names its reason under "Type choice".
