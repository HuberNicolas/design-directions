---
name: Webstuhl
target: free study (pattern generator)
mode: experience
description: A weaving mill's pattern book that computes. Threading, tie-up and treadling on point paper; the drawdown and a fabric swatch update with every click.
colors:
  paper: "#f4f1e8"
  grid: "#c9cdd8"
  grid-strong: "#8e95a8"
  ink: "#1d2140"
  ink-dim: "#555a72"
  indigo: "#22306e"
  madder: "#b2392b"
  yarns: "indigo #22306e, madder #b2392b, saffron #d9a21b, flax #e8dcc0, moss #4f6b3a, charcoal #2b2b2b"
typography:
  title:
    fontFamily: "'IBM Plex Sans', sans-serif"
    fontWeight: 800
    fontSize: "clamp(32px, 4vw, 52px)"
  label:
    fontFamily: "'IBM Plex Sans', sans-serif"
    fontWeight: 700
    fontSize: "13px"
    letterSpacing: "0.08em"
  numbers:
    fontFamily: "'IBM Plex Sans', sans-serif"
    fontSize: "11px"
rounded:
  none: "0"
components:
  draft:
    parts: "threading (top), tie-up (top right), treadling (right), drawdown (centre)"
    cell: "16px, filled cells in indigo, drawdown cells in the yarn colour that is on top"
  swatch:
    anatomy: "the drawdown repeated at 4px per thread, framed like a fabric sample with a pinked edge"
  preset-list:
    anatomy: "plain text buttons, the active one underlined in madder"
---

# Design System: Webstuhl

## Overview

**North Star: "The Pattern Book."** A page from a weaving mill's pattern book: point paper with
fine blue-grey lines and a stronger line every fourth square, numbers in the margins, the draft in
its traditional arrangement, a fabric sample pinned beside it. Everything is ink on paper except
the yarn colours.

## Rules

- The four parts of the draft keep their traditional positions. Clicking any filled-able cell in
  threading, tie-up or treadling toggles it; the drawdown is computed and never edited directly.
- Drawdown colour: a warp-up cell shows the warp colour, otherwise the weft colour.
- The squared grid is the subject's own canvas (allowed); it never appears outside the draft.
- One authored motion: the swatch cross-fades when the cloth changes (off under reduced motion).

## Type choice (December 2026)

IBM Plex Sans throughout, counts with tabular figures: the Jacquard loom's punched cards led to IBM's, so the loom gets IBM's face.
