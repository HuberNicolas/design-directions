---
name: Solar Commons
target: HuberNicolas/sdg-tag-heroes
mode: operate
description: A daylight, solarpunk future for collaborative labeling. The 17 goals form an orrery; votes are orbits; consensus is the moment the orbit closes.
colors:
  ground: "#f4f2ea"
  surface: "#fbfaf5"
  ink: "#0f2621"
  ink-dim: "#44574f"
  ink-faint: "#5d6e66"
  line: "rgba(15, 38, 33, 0.14)"
  line-strong: "rgba(15, 38, 33, 0.32)"
  chlorophyll: "#137a4f"
  sun: "#f2b632"
  night-ground: "#08120f"
  night-surface: "#0f1c18"
  night-surface-2: "#142520"
  night-ink: "#e8efe9"
  night-chlorophyll: "#4fd69a"
  sdg-01: "#E5243B"
  sdg-02: "#DDA63A"
  sdg-03: "#4C9F38"
  sdg-04: "#C5192D"
  sdg-05: "#FF3A21"
  sdg-06: "#26BDE2"
  sdg-07: "#FCC30B"
  sdg-08: "#A21942"
  sdg-09: "#FD6925"
  sdg-10: "#DD1367"
  sdg-11: "#FD9D24"
  sdg-12: "#BF8B2E"
  sdg-13: "#3F7E44"
  sdg-14: "#0A97D9"
  sdg-15: "#56C02B"
  sdg-16: "#00689D"
  sdg-17: "#19486A"
typography:
  wordmark:
    fontFamily: "'Michroma', sans-serif"
    fontSize: "15px"
    letterSpacing: "0.04em"
  headline:
    fontFamily: "'Michroma', sans-serif"
    fontSize: "clamp(22px, 2.2vw, 30px)"
    lineHeight: 1.25
  ui:
    fontFamily: "'Geist', system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 450
    lineHeight: 1.5
  reading:
    fontFamily: "'Geist', system-ui, sans-serif"
    fontSize: "17px"
    lineHeight: 1.65
  data:
    fontFamily: "'Geist Mono', ui-monospace, monospace"
    fontSize: "13px"
    fontFeature: "'tnum'"
rounded:
  control: "12px"
  panel: "22px"
  pill: "999px"
spacing:
  gap: "clamp(16px, 2vw, 24px)"
  panel-pad: "clamp(20px, 2.4vw, 32px)"
components:
  orrery:
    ring: "17 segments in SDG colours, thickness = votes, inner arc = model probability"
  candidate:
    backgroundColor: "{colors.surface}"
    border: "1px solid {colors.line}"
    rounded: "{rounded.control}"
  primary-button:
    backgroundColor: "{colors.chlorophyll}"
    textColor: "#ffffff"
    rounded: "{rounded.pill}"
---

# Design System: Solar Commons

## Overview

**Creative North Star: "The Observatory in the Garden"**

The future here is solarpunk, not chrome: a research commons in daylight, where people and models
work the same problem together. The signature is the **Orrery**: the 17 goals sit on a ring like
planets; each vote thickens its goal's segment, the model's prediction runs as a thin inner orbit.
The scenario (Confirm, Tiebreaker, Investigate, Explore) is read straight off the ring: one fat
segment, two equal ones, many thin ones, or none.

It replaces the current dark, glowy, pixel-font look. Two themes, both designed, not inverted:

- **Day shift** (light): paper daylight, forest ink. The default when the system is light.
- **Night shift** (dark): an observatory at night. Deep forest ground, panels one step lighter
  with a soft top light, chlorophyll turns luminous mint, the orrery sits in a small round night
  sky, and SDG segments without votes get a hairline outline so the ring still reads.

A switch in the top bar toggles them; the choice is stored, and the system setting decides the
first visit. The theme is applied before first paint (no flash).

## Colors

- **Paper Daylight** (ground) and **Surface** for panels; **Forest Ink** for text.
- **Chlorophyll** is the one action colour (buttons, focus, selection). **Sun** marks rewards
  (XP, coins) and nothing else.
- **The 17 SDG colours** are data colours: they appear only where a goal is meant (ring, goal
  badges, abstract highlights), never as decoration.

**The Data Wears the Colour Rule.** Chrome stays ink-on-daylight. Saturation means "a goal".

## Typography

- **Michroma** (wide, one weight): wordmark, panel titles, goal numbers. Never for sentences.
- **Geist** for UI and reading (abstract at 17px / 1.65, 68ch).
- **Geist Mono** only for measurements: probabilities, entropy, vote counts, XP.

## Layout

App shell: 64px top bar, then a two-column workspace (publication 1.35fr, consensus 1fr) with a
quest strip below. Below 980px the consensus panel moves under the abstract.

## Elevation & Depth

Panels are surfaces with a 1px hairline and no shadow. The only shadow is on the primary button
(`0 6px 16px -8px` chlorophyll). No glass, no glow.

## Shapes

22px panel corners, 12px controls, pills for chips and buttons. Thin 1px orbit lines.

## Components

- **Orrery** (signature): SVG, 17 arcs, a 2px gap between goals, selected goal raised by 6px.
  Center: scenario name and the vote split. Reduced motion: no arc growth on load.
- **Candidate**: radio card with goal badge (number in Michroma on its colour), name, model
  probability as a bar, vote count in mono.
- **Abstract highlight**: words that point to a goal get a 3px underline in that goal's colour,
  with a legend. Colour plus a goal number in the tooltip, never colour alone.
- **Reward chip**: sun-tinted pill with mono numbers.

## Do's and Don'ts

**Do** keep the scenario vocabulary of the product (Confirm, Tiebreaker, Investigate, Explore).
**Do** label sample publications as synthetic.
**Don't** use the official SDG icons (UN usage rules); colours and numbers only.
**Don't** bring back pixel fonts, neon glows or HUD frames.
