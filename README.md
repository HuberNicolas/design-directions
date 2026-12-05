<div align="center">

# Design Directions

**An idea collection of visual worlds for current and future projects**

![HTML](https://img.shields.io/badge/HTML-static-E34F26?logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS-tokens-1572B6?logo=css3&logoColor=white)
![Dependencies](https://img.shields.io/badge/Runtime_dependencies-none-brightgreen)
![Impeccable](https://img.shields.io/badge/Design_language-Impeccable-111111)

[Directions](#directions) · [What each direction contains](#what-each-direction-contains) · [Standard kit](#standard-kit) · [Run locally](#run-locally)

</div>

Twenty-three unique design worlds and two well-made standards. Each one is a reusable
system, not a mood board: product brief, design system, the reasoning behind it, CSS tokens and a
working prototype with real or clearly labelled synthetic content. Some are tested against one of
my repositories to see whether the world carries real content; others are free studies.

The quality bar is [Impeccable](https://github.com/pbakaus/impeccable) by Paul Bakaus: its
`PRODUCT.md` / `DESIGN.md` formats, its craft floor (contrast, spacing, type, motion, states) and
its anti-patterns (no gradient text, no glassmorphism by default, no eyebrows, no identical card
grids, no glyph icons, no fake textures).

## Directions

### Unique worlds

|                                                                   | Direction                                             | The clou                                                                                                                                                                                      | Good for                                             |
| ----------------------------------------------------------------- | ----------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------- |
| <img src="screenshots/memphis-showroom.webp" width="160" alt="">  | [**Memphis Showroom**](directions/memphis-showroom/)  | The whole portfolio, room for room, moved into a 1981 Milan showroom; the squiggle under the name straightens itself out. Light and dark.                                                     | Portfolios, launch pages, talk slides                |
| <img src="screenshots/solar-commons.webp" width="160" alt="">     | [**Solar Commons**](directions/solar-commons/)        | Solarpunk with a designed day and night shift. The vote split is a shape on an orrery of 17 goals.                                                                                            | Collaborative and labeling apps, research dashboards |
| <img src="screenshots/skyline-arcade.webp" width="160" alt="">    | [**Skyline Arcade**](directions/skyline-arcade/)      | A 1912 sky-city fairground at night; a tower that only shoots straight is a shooting gallery.                                                                                                 | Browser games, event pages                           |
| <img src="screenshots/aurelia.webp" width="160" alt="">           | [**Aurelia**](directions/aurelia/)                    | In the genre of BioShock Infinite: a 1912 city above the clouds, at noon and in the [storm season](directions/aurelia/dusk.html). Nothing taken from the game.                                | Travel, expo and event sites, story worlds           |
| <img src="screenshots/aetherfahrt.webp" width="160" alt="">       | [**Ätherfahrt**](directions/aetherfahrt/)             | In the genre of Treasure Planet: a voyage plan as an eighteenth-century chart of the aether; soundings, a hatched reef, a log, a day slider that sails the ship. Nothing taken from the film. | Roadmaps, journeys, onboarding paths                 |
| <img src="screenshots/kunstkammer.webp" width="160" alt="">       | [**Kunstkammer**](directions/kunstkammer/)            | A playable 90s CD-ROM world in an opera house, in a modern execution ([classic version](directions/kunstkammer/classic.html) included); nine patterns are nine lots.                          | Learning material, quizzes, onboarding               |
| <img src="screenshots/raetselbuch.webp" width="160" alt="">       | [**Rätselbuch**](directions/raetselbuch/)             | In the genre of the puzzle adventures like Professor Layton: a painted town above, a numbered puzzle card below, hint coins hidden in the scene, a case book. One playable lights-out.        | Daily puzzles, quizzes, coding katas                 |
| <img src="screenshots/abfahrt.webp" width="160" alt="">           | [**Abfahrt**](directions/abfahrt/)                    | Pipeline runs as a departure board: DAGs are lines, tasks are stops, delays are delays.                                                                                                       | Pipeline and job monitoring, status pages            |
| <img src="screenshots/hoehenkurven.webp" width="160" alt="">      | [**Höhenkurven**](directions/hoehenkurven/)           | A density plot is a mountain: clusters are summits, missing data is a lake.                                                                                                                   | Projections, data stories                            |
| <img src="screenshots/zuercher-konkrete.webp" width="160" alt=""> | [**Zürcher Konkrete**](directions/zuercher-konkrete/) | The cover is computed from the project: name + one number + a rule. Includes a generator.                                                                                                     | README banners, social previews, slides              |
| <img src="screenshots/packungsbeilage.webp" width="160" alt="">   | [**Packungsbeilage**](directions/packungsbeilage/)    | A model card is a Swiss package insert; side effects are mandatory, with frequencies.                                                                                                         | Model cards, data product docs                       |
| <img src="screenshots/herbarium.webp" width="160" alt="">         | [**Herbarium**](directions/herbarium/)                | Every collection item gets a herbarium sheet: specimen, label, leg., det., dated re-checks.                                                                                                   | Data catalogues, archives                            |
| <img src="screenshots/wellenbericht.webp" width="160" alt="">     | [**Wellenbericht**](directions/wellenbericht/)        | The chart is the ocean: height is height, period is wavelength.                                                                                                                               | Surf and weather forecasts, any go/no-go forecast    |
| <img src="screenshots/webstuhl.webp" width="160" alt="">          | [**Webstuhl**](directions/webstuhl/)                  | A weaving draft is a Boolean matrix product; click the threading and the cloth rewrites itself.                                                                                               | Generative pattern tools, teaching matrices          |
| <img src="screenshots/briefmarkenalbum.webp" width="160" alt="">  | [**Briefmarkenalbum**](directions/briefmarkenalbum/)  | Every collection item can be a stamp: perforated, postmarked, gaps for what is missing.                                                                                                       | Photo galleries, badges, collections                 |
| <img src="screenshots/rohrpost.webp" width="160" alt="">          | [**Rohrpost**](directions/rohrpost/)                  | Async messages with weight and travel time: capsules, stations, receipts.                                                                                                                     | Notification centres, handoff queues                 |
| <img src="screenshots/lawinenbulletin.webp" width="160" alt="">   | [**Lawinenbulletin**](directions/lawinenbulletin/)    | Platform risk as an avalanche bulletin: European danger scale, aspect-and-elevation rose, problems like wind slab = config drift.                                                             | On-call handovers, risk briefings                    |
| <img src="screenshots/setzkasten.webp" width="160" alt="">        | [**Setzkasten**](directions/setzkasten/)              | A character picker as a letterpress case; compartment size follows German letter frequency, a composing stick and a proof.                                                                    | Character and icon pickers, command palettes         |
| <img src="screenshots/bildfahrplan.webp" width="160" alt="">      | [**Bildfahrplan**](directions/bildfahrplan/)          | A graphical timetable: time against distance, trains as lines, conflicts on single track marked automatically; shift a train to fix it.                                                       | Scheduling with shared capacity                      |
| <img src="screenshots/kassenbon.webp" width="160" alt="">         | [**Kassenbon**](directions/kassenbon/)                | A month of cloud costs as a thermal receipt: itemised, discount and VAT lines, highlighted lines with margin notes.                                                                           | Cost reports, invoices                               |
| <img src="screenshots/modell-quartett.webp" width="160" alt="">   | [**Modell-Quartett**](directions/modell-quartett/)    | ML models as 80s quartet cards; pick the stat where yours wins (higher or lower), the opponent's card flips.                                                                                  | Comparisons, workshops                               |
| <img src="screenshots/korrekturrand.webp" width="160" alt="">     | [**Korrekturrand**](directions/korrekturrand/)        | Code review as a teacher's correction in a squared notebook: wavy lines, circles, margin letters, a Swiss grade, the revision in blue.                                                        | Code review, teaching, feedback                      |
| <img src="screenshots/annalen.webp" width="160" alt="">           | [**Annalen**](directions/annalen/)                    | Ancient Egyptian annals (Palermo Stone): year compartments divided by palm ribs, hierarchical scale, a nilometer for each year's key number.                                                  | Histories, annual reports, long changelogs           |

### Standards

|                                                           | Direction                              | Why                                               | Good for                       |
| --------------------------------------------------------- | -------------------------------------- | ------------------------------------------------- | ------------------------------ |
| <img src="screenshots/quiet-pro.webp" width="160" alt=""> | [**Quiet Pro**](directions/quiet-pro/) | The calm dark developer-tool look, done properly. | Repository landing pages, docs |
| <img src="screenshots/editorial.webp" width="160" alt=""> | [**Editorial**](directions/editorial/) | A good magazine page with side notes.             | Write-ups, blog posts, CV      |

More seeds that did not make it yet are in [`docs/backlog.md`](docs/backlog.md).

## Formenatlas

[`formenatlas/`](formenatlas/) is a separate collection of 88 iconic graphic forms from science, nature, art, politics, history, countries, books, technology, mathematics and physics: the octilinear transit diagram, the Swiss clock-face timetable node, a Fraunhofer spectrum, the periodic table, a bubble chamber, phyllotaxis, De Stijl, a parliament hemicycle, a tile map of the cantons with the cantons' majority, a portolan chart, a quipu, square-note neumes, an EAN-13 barcode that really scans, a stage profile, a Hertzsprung–Russell diagram, warming stripes, tartan, signal flags, azulejos, a Bauhaus grid, a Penrose tiling, a Swiss paper cut, coats of arms with their blazon, Villard's page canon, computed marbled paper, CMYK halftone rosettes, a QR code that really scans, a routed circuit board, a wafer map, an SPI timing diagram, the Lorenz attractor, the Mandelbrot set as a contour map, Byrne's coloured Euclid, the aperiodic hat tile, a Galton board, Chladni figures, field lines, a double slit computed from its own geometry, a Minkowski diagram, Kepler's equal areas, a black hole shadow and more. Each form is a dependency-free ES module that returns an SVG string, most of them seeded. They are building blocks for new projects, not a site direction. See its [README](formenatlas/README.md) and the [catalogue](formenatlas/katalog.html).

## What each direction contains

```
directions/<name>/
├── PRODUCT.md   who it is for and what it must do (Impeccable product schema)
├── DESIGN.md    the design system: tokens in frontmatter, rules in prose (Impeccable format)
├── IDEA.md      the clou, what it is good for, what was considered and dropped, risks, next steps
├── tokens.css   the frontmatter tokens as CSS custom properties
├── styles.css   the prototype's styles, built only on the tokens
├── index.html   the working prototype
└── *.js         small, dependency-free behaviour where the idea needs it
```

To use a direction in a project: copy `PRODUCT.md` and `DESIGN.md` to the project root (Impeccable
reads them from there), adapt `PRODUCT.md` to the project, and start from `tokens.css`.

## Standard kit

The 20 % that is the same everywhere, so the unique 80 % can focus on the idea:

- **Tokens first.** Every colour, font, radius and easing is a CSS custom property in `tokens.css`.
- **Self-hosted fonts.** Latin WOFF2 subsets in [`assets/fonts`](assets/fonts), all OFL-1.1, no
  third-party font CDN (keeps visitor IPs private, GDPR / revDSG friendly).
- **Type from the world, not from a house style.** Each world chooses its faces from its own era,
  documents and tools, and no two worlds share a pairing. Monospace only where the world really
  prints in it (code, logs, a receipt printer, a typewriter); numbers elsewhere use the text face
  with tabular figures. The reasons are in each DESIGN.md under "Type choice".
- **Capitals only where the world prints them.** Enamel signs, rubber stamps, carved registers,
  auction lot numbers, packaging and map legends may be set in spaced capitals. Section headings
  are not: they are sentence case and carry their weight through size and weight, not tracking.
- **Grounds from the material.** A page's background is the surface the world really sits on
  (basalt, a steel cabinet, map paper, school-desk linoleum), not a warm off-white by default.
- **The small things from the world too.** A favicon drawn from the world's own object (a stamp,
  a capsule, a danger triangle), a text selection in one of its colours, a `theme-color`,
  balanced headings, and a print stylesheet where the artefact is paper meant to be printed
  (Lawinenbulletin, Kassenbon, Packungsbeilage).
- **Accessibility.** Semantic HTML, visible `:focus-visible` styles, colour never the only signal,
  text alternatives for drawings, body contrast ≥ 4.5:1.
- **Motion.** At most one authored motion moment per page, always disabled under
  `prefers-reduced-motion`.
- **Responsive.** Checked at 1440 px and 390 px without horizontal overflow.
- **Themes where the scene needs them.** Designed light and dark themes with a switch, the system
  setting as default and the choice stored (Memphis Showroom, Solar Commons), or
  `prefers-color-scheme` alone (Editorial). Single-theme worlds stay single-theme on purpose.
- **Honest content.** Real content from the repositories, or synthetic content labelled as such.
  No invented metrics, testimonials or brands. No copyrighted game assets, characters or logos.

## Run locally

No build step. Any static server works:

```bash
npm install      # dev tools only: serve, html-validate, prettier
npm run dev      # http://localhost:4321
npm run lint     # HTML validation + formatting check
```

Opening the files with `file://` breaks the self-hosted fonts (browsers block font loading from
`file://`), so use a server.

## Deployment

[`.github/workflows/pages.yml`](.github/workflows/pages.yml) lints every push and pull request and
deploys `main` to GitHub Pages. Enable Pages with "GitHub Actions" as the source in the repository
settings.

## License

Not chosen yet. The fonts keep their own licence (SIL OFL 1.1).
