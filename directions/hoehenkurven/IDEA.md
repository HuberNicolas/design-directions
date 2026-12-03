# Idea: Höhenkurven

## The clou

**A density plot is a mountain.** A kernel density estimate drawn with contour lines _is_ a
topographic map: clusters are summits, sparse regions are valleys, the gap between two clusters is
a pass. Swiss hiking maps are among the most legible information graphics ever printed, and every
Swiss person can read one. So data landscapes are drawn with the conventions of a national map:
brown contours with index lines every fifth, italic blue water names, red-and-white trails, a
sheet number and a scale bar.

The jokes write themselves and stay true: missing values are a lake, outliers are mountain huts,
the nearest-neighbour route between clusters is a marked trail.

## Good for

- UMAP / t-SNE / PCA explorations (Gaia, OkCupid Explorer, SDG maps in your repos)
- Data storytelling articles and talk slides about distributions and clustering
- An "about me" page: the hikes and runs as real maps, the work as data maps, one visual language

## Why it fits you

You hike, run and surf; your portfolio already maps Zürich; and you work with exactly these
projections (UMAP in Gaia and SDG Tag Heroes, PCA and k-means in OkCupid Explorer).

## What we considered and dropped

| Option                              | Why not                                                                                       |
| ----------------------------------- | --------------------------------------------------------------------------------------------- |
| Heatmap with a rainbow colour scale | Default, perceptually wrong, says nothing about shape.                                        |
| 3D terrain render                   | Pretty, hides values behind perspective, heavy.                                               |
| Copying the swisstopo map style 1:1 | Protected; this borrows conventions (contours, italic water, trail colours), not the product. |

## Risks

- Contours need enough points; below ~200 points, show the points instead.
- The metaphor must not lie: height is density, and the legend says so.

## Next steps if chosen

1. Swap the hand-rolled marching squares for `d3-contour` + `d3.contourDensity` on real data.
2. Name summits from cluster labels, not by hand.
