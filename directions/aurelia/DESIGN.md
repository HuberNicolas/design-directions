---
name: Aurelia
target: free study (pure BioShock Infinite genre)
mode: persuade
description: A 1912 exposition city floating above a sunlit sea of clouds. Gilded enamel signs, fair posters with slab bands, a sky-line map, phonograph recordings and admission tickets.
colors:
  sky-high: "#6fa6c9"
  sky-low: "#bcd9e6"
  horizon: "#f6e1b5"
  cloud: "#fff7e8"
  cloud-shade: "#d6e2ea"
  ivory: "#f4ead2"
  ivory-deep: "#e9d9b2"
  navy: "#1f2f4a"
  navy-deep: "#152238"
  gold: "#d4a24c"
  gold-light: "#f1d18a"
  gold-dark: "#8f6a26"
  crimson: "#a8322b"
  teal: "#336961"
  sepia: "#4a3220"
  sepia-dim: "#6e5640"
typography:
  display:
    fontFamily: "'Abril Fatface', 'Didot', serif"
    fontSize: "clamp(64px, 11vw, 168px)"
    lineHeight: 0.9
    use: "the city's name, section signs"
  slab:
    fontFamily: "'Alfa Slab One', serif"
    textTransform: uppercase
    letterSpacing: "0.06em"
    use: "poster bands, ribbons, ticket classes, buttons"
  body:
    fontFamily: "'Libre Caslon Text', Georgia, serif"
    fontSize: "18px"
    lineHeight: 1.6
    use: "every sentence; italic for captions and transcripts"
rounded:
  sign: "6px"
  poster-arch: "999px 999px 4px 4px"
components:
  hero-sky:
    anatomy: "painted SVG: sky gradient, sun halo, cloud sea in two tones, three floating islands at three depths, a sky-line with a gondola, an airship"
  sign:
    anatomy: "navy enamel plate, gold Abril letters, gold inner rule, iron curl at each end"
  ribbon:
    anatomy: "crimson banner with notched ends, cream slab caps"
  bunting:
    anatomy: "garland of triangular pennants in crimson, ivory and teal on a sagging cord"
  poster:
    anatomy: "arched top, gold double rule, slab band on top and bottom, illustration on a halo, italic caption"
  recording:
    anatomy: "walnut card with brass phonograph horn, record number and speaker, transcript in a details element"
  ticket:
    anatomy: "tall ivory admission card, ornate double border, class in slab caps, price in Abril, perforated stub"
---

# Design System: Aurelia

## Overview

**Creative North Star: "Ladies and Gentlemen, the City Above the Clouds!"**

Everything is in daylight. The first viewport is the sky: a sea of clouds lit gold from the
horizon, three Beaux-Arts islands drifting at three depths, a rail strung between them with a
gondola on its hook, an airship crossing. Over it the city's name in a heavy Didone and a crimson
ribbon. Below the sky the page turns to ivory paper and speaks in the objects of a fair: enamel
signs, bunting, posters, phonograph records, tickets.

## Colors

- **Sky:** blue to pale blue to a warm horizon; clouds in cream with blue-grey shadows.
- **Paper:** ivory and a deeper ivory for the page; sepia ink for text.
- **Fair inks:** navy enamel, gold leaf (three tones), crimson, patina teal.

**The Three Fair Inks Rule.** Bunting, ribbons and posters use only crimson, teal, navy and gold
on ivory. No red-white-blue flag combinations, no stars and stripes.

## Typography

Abril Fatface for the name and signs, Alfa Slab One uppercase for poster bands, ribbons and
buttons, Libre Caslon Text for reading (italic for captions and transcripts).

## Layout

Full-bleed hero sky (min 88vh). Then a 1200px container: districts (map 1.2fr, list 1fr),
attractions (three posters), recordings (three cards), tickets (three cards), footer. Bunting
separates the big sections.

## Elevation & Depth

Depth in the sky comes from atmospheric perspective (far islands paler and bluer). On paper,
objects hang with one soft shadow. No glow outside the sun halo.

## Motion

The islands drift up and down slowly (6–9 s, a few pixels, offset per island). That is the one
authored motion; it stops under `prefers-reduced-motion`.

## Do's and Don'ts

**Do** keep every name, slogan and drawing original.
**Do** boast about views, rides and gardens.
**Don't** use flags, eagles, prophets, sunburst rays, or any message about who belongs.
**Don't** use screenshots, logos or the game's typefaces.
