# Idea: Kunstkammer

## The clou

**Patterns are a collection, and learning them is a riddle hunt.** Vermeer is about winning back
a collection lot by lot; Opera Fatal is about opening an opera house room by room by answering
music riddles. A design pattern cheatsheet is both: a collection of nine named pieces, and a set of
questions you want to be able to answer ("Which pattern wraps an object without changing its
class?"). So: an auction catalogue in an opera house. The three pattern groups are three rooms,
the patterns are lots, each lot has a riddle.

A UML diagram, framed in gold and lit from the left like a Vermeer, is also simply a good joke:
the most technical drawing presented as the most precious object.

## Good for (beyond the demo project)

The demo applies the world to one real project to test it against real content. The world itself is reusable:

- Learning material, cheatsheets, flashcards and quizzes (lots plus riddles)
- Collections of any kind: a reading list, a recipe archive, a talk archive
- Long-form German writing with an evening, cultural mood

## Why it fits

- It is the edutainment genre of those two games, applied to something you actually wrote to learn.
- The German, 90s CD-ROM mood is very specific and very personal; nobody else's portfolio has it.
- The repo already uses homely examples (houses, coffee, plugs): they read as titles of genre
  paintings ("Haus, im Bau", "Kaffee mit Milch und Zucker").

## What we considered and dropped

| Option                               | Why not                                                                  |
| ------------------------------------ | ------------------------------------------------------------------------ |
| Pre-rendered 3D rooms like the games | Heavy, and screenshots of the games are not ours to use.                 |
| Fake oil paintings with texture      | Fake material; Impeccable bans grain and stains, and it would age badly. |
| A dark velvet theatre only           | Lost Vermeer's light, which is the most recognisable part.               |

## Risks

- Cormorant is delicate; keep it large (titles) and use Crimson Pro for reading.
- Dark page with long reading: the reading text is cream at 20px with generous line height.

## Next steps if chosen

1. Add a `docs/site/` (or GitHub Pages) build that renders this page from the README table.
2. Paint the basics note (abstract class vs. interface) as a tenth lot, "Vorwort des Katalogs".
3. Optional English version (the repo is in English; the catalogue voice works in both).
