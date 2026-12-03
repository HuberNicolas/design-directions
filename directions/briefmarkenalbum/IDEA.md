# Idea: Briefmarkenalbum

## The clou

**Every item in a collection can be a stamp.** Stamps carry exactly the metadata a gallery needs,
in a form everyone recognises: a picture, a title, a value, a series, a perforation, a postmark
that dates when it was "used", and a catalogue entry (issue date, print run, printing method,
condition). The stockbook, black pages with clear strips, is the most dramatic background a
colourful collection can have, and the gaps matter: an empty slot with its caption says "this is
still missing" better than any progress bar.

## Good for

- Photo galleries and travel logs (each photo a stamp, the postmark is place and date)
- Achievement and badge systems (empty slots for what is not earned yet)
- Collections of anything small and many: icons, stickers, colour palettes

## What we considered and dropped

| Option                                 | Why not                                                      |
| -------------------------------------- | ------------------------------------------------------------ |
| Real stamps of a real postal service   | Protected designs and country names; this issue is invented. |
| Cream album leaves with printed frames | Pretty, but the black stockbook makes colour sing.           |
| Paper texture and yellowed edges       | Fake material; perforations and postmarks carry the world.   |

## Risks

- Perforation masks need modern CSS (`mask`); without it, stamps fall back to plain rectangles.
- Small type on stamps: the detail card repeats every fact at reading size.
