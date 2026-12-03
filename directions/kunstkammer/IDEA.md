# Idea: Kunstkammer

## The clou

**Learning the patterns is the game.** Opera Fatal taught music theory by hiding numbered
questions in an opera house; Vermeer made you win back a collection, painting by painting, at
auction. A design pattern cheatsheet is both a collection (nine named pieces) and a set of
questions you want to be able to answer. So the cheatsheet becomes a 90s CD-ROM game: three rooms,
nine objects, nine riddles, an auction book and an inventory that fills up with what you know.

The best part is that each object already _is_ its pattern: there is exactly one chandelier in the
house (Singleton), the ticket booth prints the right ticket for whatever you ask (Factory), the
conductor raises the baton and every musician reacts without asking (Observer), the music stand
lets you page through a score without knowing how it is bound (Iterator), and the singer picks one
of three masks every night (Strategy).

## What changed from version 1

Version 1 was a web page dressed in gold frames: a catalogue with paintings. It was too plain and
did not feel like those games. Version 2 is built from the games' interface grammar instead:

| Game grammar                 | Here                                                             |
| ---------------------------- | ---------------------------------------------------------------- |
| A fixed, framed scene window | 4:3 painted scene inside a mahogany and gilt cabinet             |
| Hidden hotspots, hint line   | Invisible hotspots, the hint line names what you point at        |
| Questions answered in a book | Parchment auction book with riddle and three brass answer plates |
| Rooms open as you progress   | Brass room plates with locks                                     |
| Inventory bar                | Nine slots that fill with line icons                             |
| In-game library              | A parchment panel unfolding inside the screen                    |
| Date and purse (Vermeer)     | Status line: 13 March 1918, time advancing, money in francs      |

## Old style, modern execution

`index.html` is the modern execution: the same painted rooms, hotspots, book and inventory, set
like a contemporary narrative game (edge-to-edge scene, hairline gold, a sans for the interface,
a sliding book sheet, a pointer label, a soft parallax). `classic.html` keeps the full 90s
cabinet with bevelled brass for comparison.

## Good for

- Learning material and quizzes that should be played, not read
- Onboarding to a codebase (rooms = modules, objects = key classes)
- Event or museum micro-sites with a mystery to solve

## Risks

- Scenes are hand-drawn SVG: charming, but they need a real illustrator to reach the painterly
  richness of the originals.
- A game hides content behind interaction; the library is the escape hatch with everything
  readable at once.

## Next steps if chosen

1. Commission or paint richer scene art (keep the 800×600 coordinate system and hotspot data).
2. Add a fourth room for the basics note (abstract class vs. interface) as the director's office,
   where the answers book lives.
3. Optional sound: a gavel on a win, a page turn in the library.
