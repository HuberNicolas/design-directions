---
name: Memphis Showroom
target: HuberNicolas/portfolio
mode: experience
description: Makes messy data behave. The same portfolio, the same rooms and the same copy, moved from a 1910 poster wall into a 1981 Milan showroom. Projects are pieces, the route map is laminate and enamel, and the squiggle under the name straightens itself out.
colors:
  laminate: "#f6f1e7"
  ink: "#141414"
  text-dim: "#45413a"
  link: "#c22e1d"
  pink: "#f4a6c0"
  mint: "#7fd1b9"
  yellow: "#ffcf3a"
  cobalt: "#2346d1"
  red: "#ef5a48"
  lilac: "#b9a6f0"
  tram-magenta: "#d6007b"
  tram-black: "#141414"
  tram-green: "#11994a"
  tram-blue: "#2346d1"
  night-ground: "#17161b"
  night-text: "#f6f1e7"
  night-dim: "#c9c2b4"
  night-link: "#ffcf3a"
  night-shadow: "#45414d"
typography:
  display:
    fontFamily: "'Unbounded', 'Arial Black', sans-serif"
    fontSize: "clamp(48px, 6vw, 88px)"
    fontWeight: 800
    lineHeight: 0.92
    letterSpacing: "-0.035em"
  sign:
    fontFamily: "'Unbounded', sans-serif"
    fontSize: "clamp(26px, 3.2vw, 42px)"
    fontWeight: 800
  piece-title:
    fontFamily: "'Unbounded', sans-serif"
    fontSize: "clamp(22px, 2vw, 30px)"
    fontWeight: 700
  claim:
    fontFamily: "'Unbounded', sans-serif"
    fontSize: "clamp(18px, 1.5vw, 21px)"
    fontWeight: 800
  label:
    fontFamily: "'Unbounded', sans-serif"
    fontSize: "12px–13px"
    fontWeight: 600
    letterSpacing: "0.08em"
    textTransform: uppercase
  body:
    fontFamily: "'Figtree', system-ui, sans-serif"
    fontSize: "18px"
    lineHeight: 1.6
rounded:
  none: "0"
  pill: "999px"
  disc: "50%"
spacing:
  outline: "3px"
  flat-shadow: "8px"
  gutter: "clamp(16px, 4vw, 44px)"
  section: "clamp(80px, 11vw, 144px)"
  container: "1240px"
components:
  piece:
    replaces: "RemedyPoster.vue"
    anatomy: "stage colour + 3px outline + flat shadow, inner rule, title, sticker disc, picture window with one primitive on its corner, claim, description, actions, kind, stop tag"
  sign:
    replaces: "enamel section title"
    anatomy: "cobalt slab, white Unbounded, flat shadow, yellow disc on the corner"
  route-map:
    anatomy: "same network data, 12px tram-colour lines in a 20px ink casing, laminate woods and lake, square interchanges, yellow project stops"
  price-tag:
    replaces: "training tonic ad"
  journey:
    anatomy: "cobalt route with alternating disc, square and diamond stops"
---

# Design System: Memphis Showroom

## Overview

**Creative North Star: "Same House, New Showroom"**

This is the portfolio, not a different site. Every room of `nicolas-huber.dev` is still there,
in the same order and with the same copy from `content.js`: the sticky masthead with the house
formula, the project wall, the route map of Zürich with the handbills and the paper, Now with
its little advertisement, the journey, the person with the three photos, and the closing call.
What changes is the world. The 1910 wonder-remedy poster becomes a 1981 Milan showroom piece:
flat colour fields, thick black outlines, laminate patterns and one geometric primitive per
object.

The motto gets its own moment: under the name, a pink squiggle (messy data) straightens into a
calm line (data that behaves) once after load. The formula ribbon draws the same idea: a squiggle
for raw data, a striped column for the pipeline, a yellow disc for the model.

Two theme names come from the shop door: **Opening hours** (light, default) and **After hours**
(dark), toggled in the nav next to EN/DE.

## Colors

- **Laminate** ground and **ink** text in Opening hours; **night ground** and **night text** in
  After hours. Links are vermilion by day and yellow by night.
- **Six object colours** for stages, stickers, signs and shapes: pink, mint, yellow, cobalt, red,
  lilac. They stay the same in both themes (the portfolio's _Printed Field Rule_, kept).
- **Tram colours** stay on the route map only (the portfolio's _Four Lines Rule_, kept).

**The Objects Wear Colour Rule.** Page chrome is ink on laminate (or the inverse at night). Colour
lives on pieces, signs, the plan, the tag, the photo mounts and the closing placard.

**The Field Mapping Rule.** Poster fields translate one to one: cobalt → cobalt, viridian → mint,
paper → white, sky → pink, navy → ink, vermilion → yellow. Text on cobalt and ink is white; on
every other field it is ink.

## Typography

- **Unbounded** for names, signs, claims and labels (labels uppercase, +0.08em).
- **Figtree** for every sentence. Facts (role, employer, dates, degrees, email) are always plain
  Figtree text, the portfolio's _Facts In Grotesk Rule_, kept.

## Layout

Exactly the portfolio's layout: 1240px container; masthead sticky beside a two-column dense wall
(wide pieces span both, small pieces inset); asymmetric Now (0.8 : 1.4) and Person grids; the
route map scrolls sideways below 820px; photos snap-scroll on phones; the nav route strip hides
below 1080px.

## Elevation & Depth

Flat. Depth is a solid offset shadow: 8px ink by day, a lifted grey at night so it stays visible.
This world is genuinely graphic, so Impeccable's default refusal of hard offset shadows is
overridden here on purpose and nowhere else in the collection.

## Shapes

Discs, squares, diamonds, cones (`clip-path`), quarter circles, striped columns, squiggles.
Corners are square except discs and pills. No tilt: Memphis is flat and frontal, so the
portfolio's paste-up tilt is dropped.

## Components

- **Piece** (signature): see frontmatter. Layouts: _arch_ and _bleed_ (picture first), _plate_
  and wide _bleed_ (picture left, text right), _medallion_ (round window). Hover lifts it into a
  longer shadow.
- **Sign**: every section title.
- **Route map**: one-time line draw when it scrolls into view.
- **Price tag**: the training tonic, as a yellow swing tag.
- **Journey**: newest stop filled yellow.
- **Closing placard**: cobalt, a pink disc on the corner, the email in yellow.

## Motion

Two moments only, both off under `prefers-reduced-motion`: the squiggle straightening on load and
the route map drawing once. Hover lifts are state feedback, not choreography.

## Do's and Don'ts

**Do** keep `content.js` as the single source of copy, with EN/DE parity and Swiss spelling.
**Do** keep the Zürich tram colours on the plan only.
**Don't** use neon, chrome, sunset grids or VHS noise (that is synthwave, not this world).
**Don't** copy Memphis products, their names or the Bacterio pattern; laminates are authored.
**Don't** bring the alchemy back beyond the footer nod.
