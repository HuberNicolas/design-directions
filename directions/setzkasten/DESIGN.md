---
name: Setzkasten
target: free study (frequency-weighted pickers)
mode: experience
description: A character picker as a letterpress type case. Compartment size follows German letter frequency, letters line up mirrored in the composing stick, the proof prints them readable.
colors:
  bench: "#2b2420"
  beech: "#d9b98a"
  beech-dark: "#b08a5a"
  compartment: "#c49a66"
  lead: "#5f6468"
  lead-light: "#9aa0a5"
  proof-paper: "#f7f2e6"
  proof-ink: "#1b1a1a"
  vermilion: "#c43d2a"
typography:
  sort:
    fontFamily: "'Libre Caslon Text', serif"
    fontWeight: 700
    use: "letters in the case and in the stick"
  proof:
    fontFamily: "'Libre Caslon Text', serif"
    fontSize: "clamp(26px, 3vw, 40px)"
  ui:
    fontFamily: "'Libre Franklin', sans-serif"
  frequency:
    fontFamily: "'Libre Franklin', sans-serif"
    fontSize: "10px"
components:
  case:
    anatomy: "beech frame, 14-column grid, compartments with inset shadow; size classes xl, l, m, s by frequency"
  compartment:
    anatomy: "button with the letter on a lead sort, frequency in the corner"
  stick:
    anatomy: "steel composing stick, sorts mirrored, cursor at the end"
  proof:
    anatomy: "paper strip with the printed line, copy button"
---

# Design System: Setzkasten

## Overview

**North Star: "The Compositor's Bench."** A dark workbench, the wooden case on it, the composing
stick in front, a proof sheet below. Wood and lead are flat colours with inset light; the only
bright colour is vermilion for the proof's mark and focus.

## Rules

- Compartment size classes: E (xl); N (l); I, S, R, A, T (m); everything else (s).
- Every compartment shows its frequency in percent.
- Typing on the keyboard sets the same letters; Backspace removes; Space adds a space.
- Motion: a sort drops into the stick (translate, 0.25s), off under reduced motion.

## Type choice (December 2026)

Libre Franklin for controls and counts (tabular figures): Franklin Gothic, ATF 1902, a grotesk from the letterpress era. Libre Caslon Text for the sorts.
