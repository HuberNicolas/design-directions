# Idea: Memphis Showroom

## The clou

**Same house, new showroom.** The first version of this direction was a different, smaller site
that happened to be in Memphis style, and it did not feel like your portfolio. This version keeps
everything that makes the portfolio yours and only moves it into another decade:

| Portfolio today (1910 poster world)      | Memphis Showroom (1981)                                                    |
| ---------------------------------------- | -------------------------------------------------------------------------- |
| Remedy poster with stamp and arch window | Showroom piece with a sticker disc and a primitive on the picture's corner |
| Enamel stop sign as section title        | Cobalt slab with flat shadow and a yellow disc                             |
| Gold double rule, Jugendstil corners     | Thick ink outline and an inner rule                                        |
| Route map with tram lines                | Same network data, tram colours in an ink casing, laminate woods and lake  |
| Training tonic advertisement             | Yellow swing tag with the same claim and result                            |
| Journey on a tram route                  | Cobalt route with disc, square and diamond stops                           |
| Matinée / Evening show                   | Opening hours / After hours                                                |
| Paste-up animation                       | The squiggle under the name straightens: messy data, behaving              |

And the motto finally gets a picture of its own: **a squiggle that straightens itself out** is
"makes messy data behave" without a word. The formula ribbon repeats it: squiggle (raw data),
striped column (pipeline), disc (model).

## Good for (beyond the portfolio)

- Personal sites that want to look designed, not templated
- Product pages for small tools (each feature as a piece)
- Talk slides and README banners with a playful but strict look

## Why it fits

- Memphis builds playful compositions from strict primitives; your work builds tidy systems from
  messy data. Same idea, opposite direction, with a wink.
- It keeps the transit grammar you chose (Zürich tram colours, stops, route strips) and makes it
  even more graphic.
- It is clearly 80s and clearly _designed_, not neon nostalgia.

## What we considered and dropped

| Option                                  | Why not                                                                           |
| --------------------------------------- | --------------------------------------------------------------------------------- |
| A new, smaller Memphis site (version 1) | Lost the route map, journey, about and photos: it did not read as your portfolio. |
| Synthwave                               | The default answer to "80s"; glows, grid backgrounds and gradient text.           |
| Keeping the paste-up tilt               | Memphis is frontal and flat; tilt would mix two worlds.                           |

## Risks

- Loud: colour must stay on the objects. The page chrome stays ink on laminate.
- Hard offset shadows are an Impeccable default refusal; earned here, nowhere else.

## Next steps if chosen

1. Port `tokens.css` into `src/styles/main.css`; replace `RemedyPoster.vue` with `Piece.vue`.
2. Change the five strings in `content.js` noted at the top of the copied file.
3. Re-check the network-map label positions with the thicker casing.
