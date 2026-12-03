---
name: Kunstkammer
target: HuberNicolas/design-patterns-cheatsheet
mode: read
description: An auction catalogue on the night before the premiere. Nine patterns are nine lots in three rooms of an opera house, each painted as a small diagram in Vermeer's window light.
colors:
  night: "#17110d"
  umber: "#2a1e16"
  velvet: "#4a1a20"
  gold: "#c8a45a"
  gold-light: "#e6cf96"
  cream: "#efe6d2"
  cream-dim: "#bfb39a"
  pearl: "#ece6d6"
  ultramarine: "#2b4a9b"
  lead-tin: "#e1bf55"
  madder: "#a33a2c"
  shadow-ink: "#3b2f25"
typography:
  display:
    fontFamily: "'Cormorant', Georgia, serif"
    fontStyle: italic
    fontSize: "clamp(56px, 9vw, 128px)"
    fontWeight: 500
    lineHeight: 0.9
  lot-title:
    fontFamily: "'Cormorant', serif"
    fontStyle: italic
    fontSize: "clamp(28px, 3vw, 40px)"
    fontWeight: 600
  smallcaps:
    fontFamily: "'Cormorant SC', serif"
    fontSize: "16px"
    fontWeight: 600
    letterSpacing: "0.12em"
  body:
    fontFamily: "'Crimson Pro', Georgia, serif"
    fontSize: "20px"
    lineHeight: 1.55
rounded:
  none: "0"
spacing:
  frame: "14px gilded moulding"
  section: "clamp(80px, 11vw, 150px)"
  measure: "62ch"
components:
  frame:
    border: "gilded moulding: gold gradient + inner dark rebate"
  painting:
    backgroundColor: "{colors.pearl}"
    light: "window light from the upper left"
  lot-entry:
    textColor: "{colors.cream}"
  riddle:
    element: "<details>"
---

# Design System: Kunstkammer

## Overview

**Creative North Star: "Lot 1, the Night before the Premiere"**

Two German 90s CD-ROMs meet: _Vermeer_ (inherit a collection, win it back at auction) and
_Opera Fatal_ (a night in an opera house, rooms open as you solve music riddles). The cheatsheet
becomes the catalogue of a private auction held in an opera house: three rooms (Foyer, Galerie,
Bühne) for the three groups of patterns, three lots per room. Each lot is a framed painting, a
diagram of the pattern painted in Vermeer's palette and his light from the left, and a catalogue
entry with intent, the example from the repository and a riddle.

## Colors

- **Night** and **Umber**: the house after dark; a warm window-light gradient from the upper left
  falls across the page (the Vermeer signature, as light, not texture).
- **Gold** for frames, rules and small caps; **Cream** for text.
- **Painting palette** (inside frames only): pearl ground, ultramarine, lead-tin yellow, madder.

**The Paint Stays in the Frame Rule.** Ultramarine, lead-tin and madder appear only inside paintings
(and the single madder "Zuschlag" stamp). The page itself is night, gold and cream.

## Typography

- **Cormorant** italic for titles and lot names (display max ~8rem).
- **Cormorant SC** for room names, lot numbers, labels.
- **Crimson Pro** 20px for reading, 62ch.

## Layout

A single reading column (max 1100px) with a centred playbill header and a floor plan as table of
contents. Each room: one large lot (frame 1.2fr, entry 1fr), then two smaller lots side by side.
Mobile: frames on top, entries below.

## Elevation & Depth

Frames hang: gilded moulding (gradient border plus inset dark rebate) and a long soft shadow down
and to the right, as if lit from the window on the left. Nothing else casts shadows.

## Components

- **Frame + painting** (signature): SVG diagram on pearl, a soft light gradient from the upper left.
- **Lot entry**: `Los 3` in small caps, italic title, intent, "Im Repository", a code link.
- **Riddle** (`<details>`): the Opera Fatal moment; the answer opens in place, no modal.
- **Floor plan nav**: three rooms drawn as a plan, the current room filled in gold.

## Do's and Don'ts

**Do** use the real examples from the repository (house, radio, plugs, coffee, Twitch).
**Do** keep German copy with Swiss spelling (ss).
**Don't** reproduce real paintings or game screenshots; paintings are authored diagrams.
**Don't** add paper grain, craquelure or fake varnish.
