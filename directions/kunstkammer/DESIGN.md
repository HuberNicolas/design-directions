---
name: Kunstkammer
target: HuberNicolas/design-patterns-cheatsheet
mode: experience
description: A 1990s German CD-ROM game screen. A carved mahogany cabinet holds a brightly painted 4:3 scene with hidden hotspots, a parchment auction book, a status line with date and money, brass room plates and an inventory bar. Nine design patterns are nine lots in an opera house, won by answering riddles.
colors:
  desk: "#120b08"
  mahogany: "#4a2317"
  mahogany-deep: "#2a120b"
  gilt: "#d9a441"
  gilt-light: "#f3d27a"
  gilt-dark: "#8a5f1f"
  parchment: "#f3e4c0"
  parchment-deep: "#e6cf9c"
  sepia: "#3b2414"
  sepia-dim: "#6b4a2e"
  seal: "#9c1f2e"
  velvet: "#a3182b"
  cream-wall: "#f1dcae"
  teal-wall: "#1f5257"
  night-sky: "#1b2a4a"
  candle: "#ffd36b"
typography:
  title:
    fontFamily: "'Cormorant SC', serif"
    fontWeight: 600
    letterSpacing: "0.06em–0.1em"
    use: "title plate, room names, brass plates, lot numbers"
  display:
    fontFamily: "'Cormorant', serif"
    fontStyle: italic
    fontSize: "clamp(26px, 2.4vw, 32px)"
    use: "object names in the book, status and hint lines"
  body:
    fontFamily: "'Crimson Pro', serif"
    fontSize: "19px"
    lineHeight: 1.5
    use: "everything you read in the book"
rounded:
  plate: "0"
  tool: "50%"
components:
  cabinet:
    anatomy: "mahogany gradient, triple gilt inset line, long drop shadow"
  status-line:
    fields: "date, time (advances with every action), money, collection count"
  screen:
    ratio: "4:3, 800×600 scene coordinates"
    hotspots: "invisible until hover/focus, dashed gilt outline; H key or magnifier shows all; won lots get a green outline"
  book:
    anatomy: "parchment with light from the left, lot number and estimate, object name, description, riddle, three brass answer plates, red wax seal on a win"
  console:
    anatomy: "brass room plates with locks, 9 inventory slots with line icons, magnifier and library buttons"
  library:
    anatomy: "parchment panel unfolding inside the screen, the reference for all nine patterns"
---

# Design System: Kunstkammer

## Overview

**Creative North Star: "Insert Disc 1"**

The page is a game, not a page about a game. It looks like a German edutainment CD-ROM from the
mid-90s running in its own window: a carved mahogany cabinet with gilt bevels, a brass title
plate, and inside it a brightly lit, painterly scene of an opera house, the night before the
premiere. Two games set the mood, without borrowing anything from them:

- **From Opera Fatal:** first-person rooms of an opera house, objects you click, numbered
  questions, answers written into a book, rooms that open as you answer, an in-game library.
- **From Vermeer:** a collection to win back lot by lot at auction, a date and a purse in the
  status line, 1910s German manners.

The three groups of patterns are three rooms (Foyer, Auktionssaal, Bühne). Every pattern hides in
an object that _is_ the pattern: the only chandelier in the house (Singleton), the ticket booth
that prints the right ticket (Factory), the conductor whose baton every musician watches
(Observer), the music stand you page through (Iterator), masks swapped every night (Strategy).

## Colors

- **Cabinet:** desk black, mahogany, three golds (light, base, dark) for bevels and plates.
- **Book:** parchment and sepia, a single red for the wax seal and links.
- **Scenes:** bright and warm (cream walls, velvet red, teal gallery walls, candle light, a
  stormy night blue in the windows). Scenes are allowed gradients: they are painted light.

**The Light Stays in the Picture Rule.** Gradients model light inside the scene and on brass and
parchment. Nothing glows outside the frame; no texture, grain or fake wear anywhere.

## Typography

Cormorant SC for everything engraved (title plate, room names, buttons), Cormorant italic for
names and narration, Crimson Pro for reading. German with Swiss spelling (ss).

## Layout

Cabinet max 1280px. Status line on top; stage below in two columns (screen 1.75fr, book 1fr);
console at the bottom (rooms, inventory, tools). Below 1000px the book moves under the screen;
below 560px the inventory wraps to five slots.

## Elevation & Depth

90s bevels on purpose: light top-left and dark bottom-right inset edges on plates and slots
(`--bevel-up`, `--bevel-down`). Pressed plates swap the bevel. The cabinet casts one long shadow.

## Interaction

- Hover or focus a hotspot: the hint line names it ("Der Kronleuchter untersuchen").
- Click: the book shows the lot, its estimate, a description and the riddle with three answers.
- Right answer: the price is paid, a wax seal lands, the pattern joins the inventory, and the
  book shows intent, the example from the repository and a link to the file.
- Wrong answer: 100 Fr. fee, the plate is struck through.
- Winning one lot in a room opens the next room. Time advances with every action.
- Keyboard: Tab through hotspots, Enter to examine, H shows all hotspots, Esc closes the library.

## Motion

Only the seal stamping in and the library unfolding; both off under `prefers-reduced-motion`.

## Do's and Don'ts

**Do** keep every pattern's intent and example identical to the repository.
**Do** keep hotspots keyboard-reachable and named.
**Don't** use screenshots, characters, names, logos or music from Opera Fatal or Vermeer.
**Don't** turn it into a page with a game skin: the frame, status line, book and inventory are
the interface.

## Two executions of the same world

The world, the scenes, the riddles and `game.js` are shared. Two style sheets set it differently:

|          | Modern (`index.html`, `modern.css`, `modern.js`)                            | Classic (`classic.html`, `classic.css`)        |
| -------- | --------------------------------------------------------------------------- | ---------------------------------------------- |
| Frame    | Edge-to-edge scene, 14px radius, soft vignette, no cabinet                  | Carved mahogany cabinet with triple gilt bevel |
| Controls | Hairline gold, pill dock, outline answer buttons                            | Bevelled brass plates                          |
| Type     | Cormorant for names, Inter Tight for all UI, Crimson Pro for reading        | Cormorant SC everywhere engraved               |
| Book     | Parchment sheet that slides in when something is examined                   | Fixed parchment column                         |
| Hint     | Label at the pointer over a hotspot                                         | Text line under the scene                      |
| Motion   | Room cross-fade, gentle parallax, seal stamp (all off under reduced motion) | Seal stamp, library unfold                     |
| Ambient  | The page around the scene takes the room's colour                           | Fixed desk black                               |

**The Old World, New Hands Rule.** Modern means execution, not world: no new eras, no glass,
no neon. Everything that makes the 90s game recognisable stays (painted rooms, hidden hotspots,
the auction book, the inventory, locked rooms); only the chrome becomes quiet and precise.
