# Idea: Solar Commons

## The clou

**The scenario is a shape.** Confirm, Tiebreaker, Investigate and Explore are four vote
distributions. Drawn on a ring of 17 goals, each one has a silhouette you recognise in a second:
one heavy arc, two equal arcs, many thin arcs, a ring with nothing on it. The orrery turns the
product's own logic into the interface, so nobody has to read "Tiebreaker" to know what is needed.

## Good for (beyond the demo project)

The demo applies the world to one real project to test it against real content. The world itself is reusable:

- Collaborative or citizen-science apps, labeling and annotation tools
- Sustainability, climate and research dashboards
- Any app with a fixed set of categories that people vote on or classify into (the orrery works for 5 to 20 categories)

## Why it fits

- _Futuristic_ without the cliché: the most believable future for a sustainability project is
  the optimistic one (solarpunk), not dystopian neon.
- Light by default matches the real scene (researchers in daylight); the current dark, glowy UI
  feels like a game launcher and undersells the scientific side.
- The 17 official SDG colours already exist and are recognisable. Making them the _only_ strong
  colours on the page gives them their meaning back.

## What we considered and dropped

| Option                          | Why not                                                     |
| ------------------------------- | ----------------------------------------------------------- |
| Sci-fi HUD / mission control    | Tool costume, glow, mono everywhere: the category default.  |
| Holographic glassmorphism       | Decorative blur, poor contrast, dates fast.                 |
| Keep the pixel/arcade game feel | Fun for 5 minutes; fights the "AI-assisted research" story. |

## Risks

- 17 colours next to each other are loud; the ring must stay the only place they meet.
- Michroma is wide and has one weight: only for short labels.
- The orrery needs a text equivalent (the candidate list is that equivalent; keep them in sync).

## Next steps if chosen

1. Replace the Tailwind tokens in `frontend/tailwind.config.ts` with these.
2. Build `Orrery.vue` with D3 (already a dependency) from the label summary endpoint.
3. Test the ring with real vote splits from the dummy dataset.
