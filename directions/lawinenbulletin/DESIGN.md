---
name: Lawinenbulletin
target: free study (ops risk communication)
mode: read
description: A platform's daily risk as an avalanche bulletin. Danger level on the European scale, an aspect-and-elevation rose, named problems with pictograms and a behaviour recommendation.
colors:
  paper: "#f7f8fa"
  ink: "#14202b"
  dim: "#4d5b68"
  line: "#d5dbe1"
  bulletin-blue: "#1d4f91"
  level-1: "#ccff66"
  level-2: "#ffff00"
  level-3: "#ff9900"
  level-4: "#ff0000"
  level-5: "#111111 with red, the scale's own"
typography:
  all:
    fontFamily: "'Atkinson Hyperlegible Next', sans-serif"
  level-name:
    fontSize: "34px"
    fontWeight: 800
  label:
    fontSize: "13px"
    fontWeight: 700
    letterSpacing: "0.08em"
    textTransform: uppercase
components:
  level-badge:
    anatomy: "triangle in the level colour with the number, the level name beside it"
  scale:
    anatomy: "five steps with a colour bar each, the current one bold"
  rose:
    anatomy: "eight sectors × three rings, affected parts in the level colour"
  problem:
    anatomy: "44px pictogram of a slope, name, one-line description"
  advice:
    anatomy: "full-bordered warm panel, never a side stripe"
---

# Design System: Lawinenbulletin

## Overview

**North Star: "Read It at the Trailhead."** An official bulletin sheet: a blue header band with
issue time and validity, two columns below. Left: the level, the scale, the problems. Right: the
rose and the behaviour advice. Sober, public-service typography, nothing decorative.

## Rules

- Level colours only for level information (badge, scale bars, rose sectors).
- The level is always number + word + colour.
- Problems use the avalanche vocabulary as their names and the platform meaning as their text.
- Printable on one A4 page.

## Type choice (December 2026)

Atkinson Hyperlegible Next throughout: drawn for legibility first, which is what a risk bulletin read under stress needs.
