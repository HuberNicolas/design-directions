---
name: Skyline Arcade
target: HuberNicolas/tower-defense-remastered
mode: experience
description: A 1912 sky-city fairground at night. The game is a shooting gallery on the midway: marquee lights, wrought-iron whiplash curves, brass, verdigris and ox-blood.
colors:
  sky-deep: "#0c1a22"
  sky-mid: "#13303a"
  verdigris: "#4f9a8c"
  verdigris-light: "#8cc7ba"
  brass: "#c9a24d"
  brass-light: "#e9cf8a"
  oxblood: "#7d1f26"
  oxblood-deep: "#5a141a"
  cream: "#f4e8cc"
  cream-dim: "#cbbf9f"
  bulb: "#ffe3a1"
typography:
  marquee:
    fontFamily: "'Rye', serif"
    fontSize: "clamp(44px, 8vw, 116px)"
    lineHeight: 0.95
  attraction:
    fontFamily: "'Rye', serif"
    fontSize: "clamp(22px, 2vw, 28px)"
  label:
    fontFamily: "'Alegreya Sans SC', sans-serif"
    fontSize: "15px"
    fontWeight: 700
    letterSpacing: "0.1em"
  body:
    fontFamily: "'Alegreya Sans', sans-serif"
    fontSize: "18px"
    lineHeight: 1.5
rounded:
  plate: "4px"
  sign: "18px 18px 4px 4px"
  ticket: "notched"
spacing:
  bulb: "22px"
  gutter: "clamp(16px, 4vw, 48px)"
  section: "clamp(64px, 9vw, 120px)"
components:
  marquee-sign:
    backgroundColor: "{colors.oxblood}"
    textColor: "{colors.cream}"
    border: "row of bulbs, 22px pitch"
  ticket:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.oxblood-deep}"
  attraction-placard:
    backgroundColor: "{colors.sky-mid}"
    border: "1.5px solid {colors.brass}"
  primary-button:
    backgroundColor: "{colors.brass}"
    textColor: "{colors.sky-deep}"
---

# Design System: Skyline Arcade

## Overview

**Creative North Star: "The Midway at Night"**

A floating fairground in 1912, after dark. Towers vs. Monsters becomes a **shooting gallery**: every
tower fires in one straight line, exactly like a rifle on a gallery rail. The start screen is the
front of the booth: a marquee sign framed by bulbs and wrought-iron whiplash curves, a ticket booth
for the three maps, and the five towers advertised as attractions with their real price and stats.

The mood borrows the genre of BioShock Infinite (early-20th-century sky city, Art Nouveau metal,
carnival electricity), never its content. It is also clearly separate from the sunny 1910 poster
world of the current portfolio: this is **night, iron and electric light**, not paper and daylight.

## Colors

- **Night Sky** (sky-deep, sky-mid): ground, as a vertical gradient: it is the world's sky.
- **Brass** and **Brass Light**: ironwork, rules, prices, the primary button.
- **Verdigris**: secondary accent (aged copper), stat bars, hover.
- **Ox-blood**: the marquee and ticket ink. **Cream**: text on dark, ticket paper.
- **Bulb**: lamp colour; only bulbs glow.

**The Only Bulbs Glow Rule.** Bulbs may carry a light halo (they are light sources). Nothing else
glows: no neon text, no glowing buttons.

## Typography

- **Rye** (wood-type circus display): marquee and attraction names only, never below 22px.
- **Alegreya Sans SC**: labels, prices, keys, stats captions.
- **Alegreya Sans**: every sentence.

## Layout

Centred stage, max 1180px. Marquee on top (full width), then the ticket booth (three tickets in a
row), the attractions rail (five placards, horizontally scrollable on phones), and the programme
board. Mobile: tickets stack; the rail snaps.

## Elevation & Depth

Signs hang: a soft drop shadow (`0 24px 40px -18px #000`). Placards are flat with a brass hairline.

## Shapes

Arched sign tops, notched tickets (radial mask cut-outs), brass plates with 4px corners,
whiplash curves as authored SVG.

## Components

- **Marquee** (signature): ox-blood sign, bulb border, Rye title, SC subtitle. Motion: bulbs chase
  once around the sign on load, then rest lit. Reduced motion: lit from the start.
- **Ticket**: map name, a mini lane preview (real path shape), keyboard hint.
- **Attraction placard**: tower name, price in brass, damage and shots per second as two short
  bars, key number.
- **Programme board**: the rules as a printed evening programme (health, gold, rounds, boss waves).

## Do's and Don'ts

**Do** keep every number from `src/game/config.ts` and `docs/gameplay.md`.
**Do** keep keyboard hints visible (1–5, Space, R).
**Don't** use any BioShock name, logo, character, slogan, symbol or lockup.
**Don't** use nationalist or religious propaganda imagery (eagles, flags, prophets): the source
genre is full of it; this direction drops all of it.
**Don't** use the Pokémon names of the monsters in marketing surfaces.
