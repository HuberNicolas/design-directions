# Idea: Memphis Showroom

## The clou

**Your tech stack is the material, your numbers are the dimensions.** A 1981 furniture catalogue
lists each piece with _materials_ and _dimensions_. That is exactly the shape of a project entry:
`Materials: Vue, D3, FastAPI` and `Dimensions: 842 profiles`. The catalogue form makes the
specifics the hero without a single stats strip or achievement badge.

## Good for (beyond the demo project)

The demo applies the world to one real project to test it against real content. The world itself is reusable:

- Personal sites and portfolios that want to look designed, not templated
- Product launch pages for small tools or side projects (each feature as a "piece")
- Talk slides and README banners that need a playful but disciplined look
- Anything where a short list of specs (stack, numbers) should be the hero

## Why it fits

- **"Makes messy data behave"** is a story about order out of chaos. Memphis did the opposite on
  purpose (playful disorder made from strict primitives), so the page stages your discipline with
  a wink, which matches "playful touches, but rare".
- Data work is composition: a pipeline is a few simple pieces stacked well. Each sculpture is a
  few primitives stacked well.
- It is clearly 80s and clearly _designed_, not nostalgic kitsch.

## What we considered and dropped

| Option                                | Why not                                                                                                                                            |
| ------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| Synthwave (neon grid, sunset, chrome) | The default answer to "80s". Glows, grid backgrounds and gradient text are all Impeccable anti-patterns, and it says "gamer", not "data engineer". |
| 80s Macintosh / System 1 UI           | Fun, but turns the portfolio into a costume of a tool.                                                                                             |
| Swiss/Japanese 80s corporate identity | Elegant, but too close to the quiet default of every dev portfolio.                                                                                |

## Risks

- **Loud.** The colour lives on the objects only; if the page chrome starts wearing colour too, it
  tips into a children's party. The _Objects Wear Colour_ rule is the guardrail.
- **Hard offset shadows** are an Impeccable default refusal. Here they are earned (Memphis is flat
  graphic), but they should not leak into other directions.
- Patterns must stay authored; copying the original Memphis laminates would be IP trouble.

## Next steps if chosen

1. Port the tokens into `src/styles/main.css`, replace `RemedyPoster.vue` with a `Piece.vue`.
2. Design one sculpture per project in `content.js` (shape list as data, not hand-written markup).
3. Check the German copy in the entries (Materialien, Masse).
