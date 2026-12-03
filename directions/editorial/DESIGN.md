---
name: Editorial
kind: standard
target: write-ups, blog posts, docs, CV
mode: read
description: A calm, typographic reading page. Serif text at a comfortable measure, a sans for structure, footnotes in the margin.
colors:
  paper: "#fbfaf7"
  ink: "#1b1a18"
  ink-dim: "#5c5952"
  rule: "rgba(27, 26, 24, 0.14)"
  accent: "#b4442a"
  night-paper: "#141311"
  night-ink: "#ece8df"
typography:
  title:
    fontFamily: "'Inter Tight', sans-serif"
    fontSize: "clamp(36px, 5vw, 60px)"
    fontWeight: 700
    letterSpacing: "-0.03em"
  body:
    fontFamily: "'Crimson Pro', Georgia, serif"
    fontSize: "21px"
    lineHeight: 1.6
  ui:
    fontFamily: "'Inter Tight', sans-serif"
    fontSize: "15px"
spacing:
  measure: "66ch"
---

# Design System: Editorial (standard)

## Overview

**North Star: "A good magazine page."** The familiar long-read layout, done properly: one serif
column at ~66 characters, a sans for headings and metadata, side notes in the right margin on wide
screens (inline on phones), a table of contents on the left, one accent colour for links and
pull quotes. Light and dark via `prefers-color-scheme`.

## Rules

- Body 21px / 1.6, measure 66ch; headings get more space above than below.
- Footnotes become side notes at ≥1100px.
- Code and figures may break out wider than the text column.
- No drop caps, no ornaments, no hero image required.
