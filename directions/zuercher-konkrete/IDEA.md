# Idea: Zürcher Konkrete

## The clou

**The cover is computed from the project.** The Zürich Concrete artists (Max Bill, Richard Paul
Lohse, Camille Graeser, Verena Loewensberg) built pictures from rules: a grid, a number, a
systematic colour series. That is an algorithm. So every project gets a poster generated from its
own defining number and its name: SDG Tag Heroes is 17 squares, Towers vs. Monsters is 30 bars,
the patterns cheatsheet is 9. Same name and number, same poster, forever. A README banner, an OG
image and a talk title slide come out of one function.

## Good for

- **New projects**: type the name and its key number, download the SVG cover. This is the most
  directly reusable idea in the collection.
- README banners, social preview images, slide title cards, CV project thumbnails
- A unified look across many small repositories without designing each one

## Why it fits you

It is Zürich design history, it is literally data turned into form ("makes messy data behave"),
and it is a tool you can run for every future repository instead of a one-off page.

## What we considered and dropped

| Option                                     | Why not                                                               |
| ------------------------------------------ | --------------------------------------------------------------------- |
| Random generative art (noise, flow fields) | Pretty, but says nothing; the number must be readable in the picture. |
| Copying specific Bill or Lohse works       | Their works are protected; the method (rules, series) is free.        |
| Swiss poster typography only, no generator | A style, not an idea; dozens of portfolios already do it.             |

## Risks

- Numbers above ~64 make noisy rasters; the generator caps and says so.
- Deterministic means you cannot "reroll" a cover you dislike, by design. A `variant` seed exists
  as the escape hatch.

## Next steps if chosen

1. Extract `poster.js` into a tiny npm package or a GitHub Action that writes `docs/cover.svg`.
2. Add a 1280×640 format for GitHub social previews.
