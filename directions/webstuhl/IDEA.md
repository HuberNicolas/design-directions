# Idea: Webstuhl

## The clou

**A weaving draft is a matrix product.** Weavers have drawn the same diagram for centuries, the
_Patrone_: the threading at the top (which warp thread goes through which shaft), the tie-up in
the corner (which shafts each treadle lifts), the treadling on the side (which treadle for each
row), and the drawdown in the middle, the cloth itself. The drawdown is exactly
`threading × tie-up × treadling` in Boolean algebra. The Jacquard loom's punch cards (1804) are a
direct ancestor of the computer. So the interface _is_ the old notation, and it computes.

Click a square in the threading, tie-up or treadling, and the cloth rewrites itself; the fabric
swatch next to it shows the result at real scale in the chosen yarn colours.

## Good for

- Generative pattern tools (textiles, backgrounds, tiles), maker and craft sites
- Teaching matrices or Boolean logic by something you can touch
- A strange, beautiful toy

## What we considered and dropped

| Option                                   | Why not                                          |
| ---------------------------------------- | ------------------------------------------------ |
| A generic pattern generator with sliders | Hides the system; the draft shows it.            |
| Photographic linen textures              | Fake material; the drawdown is the real picture. |

## Risks

- The grid is dense: cells stay at least 14px, and the drafts are capped at 24 threads.
- Squared paper is allowed here only because it is the actual canvas of the notation.
