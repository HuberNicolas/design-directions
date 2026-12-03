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
| Inter Tight (variable) | `@fontsource-variable/inter-tight` | Konkrete Kunst |
| Abril Fatface | `@fontsource/abril-fatface` | Aurelia |
| Alfa Slab One | `@fontsource/alfa-slab-one` | Aurelia |
| Libre Caslon Text | `@fontsource/libre-caslon-text` | Aurelia |
| Caveat (variable) | `@fontsource-variable/caveat` | Korrekturrand (red pen only) |
| Marcellus | `@fontsource/marcellus` | Annalen |

To refresh a file: `npm i @fontsource-variable/<family>` in a scratch folder and copy
`files/<family>-latin-*.woff2` here. Keep the `@font-face` rules in `../fonts.css` in sync.
