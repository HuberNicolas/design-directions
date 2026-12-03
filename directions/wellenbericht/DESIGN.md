---
name: Wellenbericht
target: free study (surf forecast)
mode: operate
description: A surf forecast where every slot is drawn as a real wave. Height is height, period is wavelength, spray leans with the wind.
colors:
  foam: "#f6f3ec"
  sand: "#eadfc6"
  deep: "#0d3b4a"
  sea: "#1f6f84"
  shallow: "#7fbcc4"
  ink: "#10252c"
  ink-dim: "#4a6066"
  good: "#1d8a6e"
  fair: "#c99712"
  poor: "#c4553b"
typography:
  verdict:
    fontFamily: "'Unbounded', sans-serif"
    fontSize: "clamp(34px, 5vw, 64px)"
    fontWeight: 700
  ui:
    fontFamily: "'Figtree', sans-serif"
    fontSize: "16px"
  numbers:
    fontFamily: "'Geist Mono', monospace"
    fontFeature: "'tnum'"
rounded:
  card: "16px"
  pill: "999px"
---

# Design System: Wellenbericht

## Overview

**North Star: "Read the Sea from the Beach."** Light foam ground for bright sunlight, deep sea
blue for the water drawings, three condition colours (good, fair, poor) always paired with a word.
The first viewport is the verdict and the best window; below it, the horizon: seven days, each a
strip of drawn waves on one shared height scale.

## Rules

- Wave drawing: amplitude = height (shared scale), wavelength = period, spray angle = wind
  direction relative to the shore. One shared axis, labelled in metres.
- Condition always as word + colour (`gut`, `ok`, `schwach`).
- Numbers in Geist Mono, everything else Figtree; Unbounded only for the verdict.
- Phone first: the horizon scrolls sideways with snap.

## Motion

The waves roll once on load (a slow horizontal phase shift, 1.2s). Reduced motion: still.
