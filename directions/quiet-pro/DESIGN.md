---
name: Quiet Pro
kind: standard
target: HuberNicolas/sdg-tag-heroes (project landing page)
mode: persuade
description: The calm, precise dark look of modern developer tools. One accent, hairlines, generous space, real code.
colors:
  ground: "#0b0c0e"
  raised: "#131418"
  text: "#ededef"
  text-dim: "#a1a3ab"
  text-faint: "#71737b"
  line: "rgba(255, 255, 255, 0.08)"
  line-strong: "rgba(255, 255, 255, 0.16)"
  accent: "#7ee0b5"
typography:
  display:
    fontFamily: "'Geist', sans-serif"
    fontSize: "clamp(40px, 6vw, 76px)"
    fontWeight: 600
    lineHeight: 1.02
    letterSpacing: "-0.04em"
  body:
    fontFamily: "'Geist', sans-serif"
    fontSize: "17px"
    lineHeight: 1.6
  code:
    fontFamily: "'Geist Mono', monospace"
    fontSize: "14px"
rounded:
  control: "8px"
  panel: "14px"
---

# Design System: Quiet Pro (standard)

## Overview

**North Star: "Nothing extra."** The familiar vocabulary of Linear, Vercel and Raycast pages,
played straight and well: near-black ground, one mint accent, hairline structure, large tight
headings, real terminal commands. It is here on purpose as the safe, effective option.

## Rules

- One accent colour, used for the primary action, focus and one highlight per section.
- Structure with hairlines and spacing, not cards. Feature lists are rows, not an icon grid.
- Code blocks show real commands from the README, with a copy button.
- Dark by default (developer audience at a desk with dark editors); a light theme is easy to add
  by swapping the six neutrals.
- No gradient text, no glow, no glass, no hero metric.

## Components

Nav (wordmark, 3 links, GitHub button), hero (headline, one sentence, two actions), scenario
strip (the product's real vote splits as small bars), quick start (code), feature rows, stack table,
footer.
