---
name: Memphis Showroom
target: HuberNicolas/portfolio
mode: experience
description: Makes messy data behave. Every project is a named piece in a 1981 Milan showroom catalogue, built from primitive shapes and laminate, its tech stack listed as materials.
colors:
  ground: "#f6f1e7"
  ink: "#141414"
  ink-dim: "#45413a"
  rule: "#141414"
  pink: "#f4a6c0"
  mint: "#7fd1b9"
  yellow: "#ffcf3a"
  cobalt: "#2346d1"
  red: "#e5402f"
  lilac: "#b9a6f0"
  white: "#ffffff"
typography:
  display:
    fontFamily: "'Unbounded', 'Arial Black', sans-serif"
    fontSize: "clamp(48px, 8vw, 112px)"
    fontWeight: 800
    lineHeight: 0.92
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "'Unbounded', sans-serif"
    fontSize: "clamp(28px, 3.6vw, 44px)"
    fontWeight: 700
    lineHeight: 1.05
  piece-name:
    fontFamily: "'Unbounded', sans-serif"
    fontSize: "clamp(22px, 2.2vw, 30px)"
    fontWeight: 700
    lineHeight: 1.1
  label:
    fontFamily: "'Unbounded', sans-serif"
    fontSize: "13px"
    fontWeight: 600
    letterSpacing: "0.08em"
    textTransform: uppercase
  body:
    fontFamily: "'Figtree', system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.55
rounded:
  none: "0"
  pill: "999px"
  disc: "50%"
spacing:
  outline: "3px"
  flat-shadow: "8px"
  gutter: "clamp(16px, 4vw, 48px)"
  section: "clamp(72px, 10vw, 136px)"
  container: "1280px"
components:
  piece-stage:
    backgroundColor: "one of {colors.pink|mint|yellow|lilac|cobalt}"
    border: "3px solid {colors.ink}"
  catalogue-entry:
    textColor: "{colors.ink}"
    typography: "{typography.body}"
  button:
    backgroundColor: "{colors.yellow}"
    textColor: "{colors.ink}"
    border: "3px solid {colors.ink}"
    shadow: "6px 6px 0 {colors.ink}"
---

# Design System: Memphis Showroom

## Overview

**Creative North Star: "The 1981 Showroom Catalogue"**

The portfolio is the catalogue for a small Milan showroom. Each project is a named
piece of postmodern furniture: a sculpture built from a handful of primitive shapes (disc,
slab, cone, column) on a laminate plinth. Beside it sits a catalogue entry that reads like
one: the name, the designer and year, a single sentence of claim, **Materials** (the real
tech stack), **Dimensions** (one real number) and two plain actions.

This is the stylish 80s, not the neon one: Memphis Milano and its print culture, flat
colour fields, thick black outlines, laminate patterns, wit through form. It replaces the
current 1910 remedy-poster world in full; the product truth stays (copy, projects, numbers,
EN/DE parity, Swiss spelling).

**Key characteristics**

- Objects carry the colour; the page stays warm laminate-white with black ink.
- Thick 3px outlines and a flat 8px black shadow: a shape, not a light source.
- One wide geometric display face, one friendly grotesk for every sentence.
- Asymmetric catalogue spreads, never a uniform card grid.

## Colors

- **Laminate White** (ground): the page.
- **Ink** (ink): text, outlines, flat shadows. **Ink Dim** for secondary text only.
- **Six object colours**, used on stages, plinths and shapes: pink, mint, yellow, cobalt,
  red, lilac. Text on pink, mint, yellow and lilac is ink; text on cobalt is white. Red
  carries no text below 24px (contrast 3.6:1 with ink).

**The Objects Wear Colour Rule.** Page chrome (nav, body text, footer) is ink on laminate.
Colour appears only on pieces, stages, buttons and the hero sculpture.

**The Laminate Rule.** Patterns (squiggle, confetti, zebra) are laminate samples: they
cover plinths and shapes, never the page background or text areas.

## Typography

- **Unbounded** 600–800: names, headings, labels. Uppercase only for labels (13px, +0.08em).
- **Figtree** 400/600: all reading text, 60–68ch measure.

**The Facts Stay Plain Rule.** Role, employer, dates, degrees, email: always Figtree text,
selectable, never set inside a shape.

## Layout

One 1280px container. The hero is a two-column spread (name left, sculpture right). The
catalogue is a 12-column grid where each spread picks a different split (7/5, 5/7, 4/4/4)
so neighbouring pieces never share a silhouette. Below 860px everything stacks: stage
first, entry second.

## Elevation & Depth

Flat. Depth is a solid 8px ink offset on objects and buttons (6px on buttons). This world
is genuinely graphic, so the craft-floor default against hard offset shadows is overridden
here on purpose. No blur shadows, no glows, no gradients.

## Shapes

Discs, squares, quarter circles, cones (`clip-path`), columns with striped laminate,
squiggles as authored SVG paths. Corners are square (0) except discs and pills.

## Components

- **Piece** (signature): stage (coloured field with outline) holding a sculpture of 3–5
  primitives, plus a catalogue entry. Hover: the sculpture's top shape shifts 6px; reduced
  motion: nothing moves.
- **Catalogue entry**: name, `designer · year · kind` label, claim, a two-row definition
  list (Materials, Dimensions), actions.
- **Button**: yellow field, ink outline, flat shadow; press moves it into its shadow.
- **Nav**: wordmark disc + name, text links with a 3px underline in the hover colour.

## Do's and Don'ts

**Do** list the real stack as Materials and one true number as Dimensions.
**Do** give every piece its own composition and stage colour.
**Do** keep EN/DE parity and Swiss spelling in all copy.

**Don't** use neon, chrome, sunset grids, palm trees or VHS noise (that is synthwave, not
this world).
**Don't** copy specific Memphis products, their names or the Bacterio pattern; patterns here
are authored.
**Don't** tilt text blocks or interface controls.
**Don't** put a metric hero or stats strip on the page.
