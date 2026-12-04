---
name: Annalen
target: free study (histories, annual reports)
mode: read
description: Ancient Egyptian annals as a timeline format. Registers of year compartments divided by a notched palm rib, events in hierarchical scale, a cartouche for the name and a nilometer for each year's key number, in Egyptian pigments on limestone.
colors:
  basalt: "#252421"
  limestone: "#e8dabd"
  gypsum: "#f5eedf"
  ink: "#1f1b16"
  ink-dim: "#5d5140"
  rule: "#6b5a3e"
  egyptian-blue: "#1f5aa6"
  malachite: "#2e7d64"
  red-ochre: "#a8432b"
  yellow-ochre: "#c98f2e"
typography:
  carved:
    fontFamily: "'Marcellus', serif"
    use: "cartouche, register headings, year numbers, major events"
  text:
    fontFamily: "'Gentium Book Plus', serif"
    fontSize: "16px"
  numbers:
    fontFamily: "'Gentium Book Plus', serif"
components:
  cartouche:
    anatomy: "elongated oval with a tie bar at the end, double outline, name in Marcellus"
  register:
    anatomy: "horizontal band with a thick ground line below, a sky line above"
  compartment:
    anatomy: "year in Marcellus, a pictogram, events in descending size, nilometer at the foot"
  palm-rib:
    anatomy: "notched vertical rib, curved at the top, between compartments"
  nilometer:
    anatomy: "stepped gauge with 8 steps; water in Egyptian blue up to the year's level; the number below"
---

# Design System: Annalen

## Overview

**North Star: "The Stone of the Years."** A limestone page carved in two registers of four years.
Above them, the project's name in a cartouche. Each year compartment reads top to bottom: the year,
a pictogram for its character, the main event large, minor events small, and at the foot the
nilometer with the year's number. The palm ribs between the compartments count the years.

## Rules

- Hierarchical scale: the main event of each year in Marcellus at 24px, minor events at 15px.
- Pigments are used flat, as on painted reliefs: blue for water and the measure, green for growth,
  red for setbacks, ochre for milestones. Text is always ink on limestone.
- The nilometer scale is shared across all years, so drops are visible.
- No real hieroglyphs as ornament; pictograms are authored and labelled.

## Type choice (December 2026)

Gentium Book Plus for all text and numbers (tabular figures): SIL's face for scholarly text with transliteration, the register of Egyptology publications. Marcellus stays for what is carved.

## Ground (December 2026)

The limestone slab lies on black basalt (`basalt` #252421), the stone the Palermo Stone itself is cut from. The page around the annals is that stone, so the slab no longer sits beige on beige.
