---
name: Kassenbon
target: free study (cost reports, invoices)
mode: read
description: A month of cloud costs as a thermal-paper receipt on a counter. Itemised lines by service, minus lines for discounts, VAT, a big total, and margin notes on the lines worth questioning.
colors:
  counter: "#2a2d33"
  counter-light: "#3a3e46"
  paper: "#fbfbf8"
  ink: "#26262a"
  ink-dim: "#6a6a70"
  marker: "#ffe066"
  note: "#e9eef7"
  note-ink: "#23324d"
typography:
  receipt:
    fontFamily: "'Share Tech Mono', monospace"
    fontSize: "14px"
    use: "only on the receipt, it is the printer's face"
  ui:
    fontFamily: "'Work Sans', sans-serif"
components:
  receipt:
    anatomy: "paper strip 380px wide, zigzag torn top and bottom edge, store header, date and till line, sections by service, discount lines, subtotal, VAT 8.1 %, total, barcode, thank-you line"
  highlight:
    anatomy: "yellow marker stroke behind a line, numbered"
  note:
    anatomy: "margin note card beside the receipt, connected by number, with the question to ask"
---

# Design System: Kassenbon

## Overview

**North Star: "Check Your Receipt."** A dark counter, a long receipt lying on it, and beside it
three margin notes that point at highlighted lines. The receipt is typed in the printer's
monospace; the notes and controls in Work Sans.

## Rules

- Columns on the receipt: description left, quantity × unit price, total right, tabular figures.
- Discounts are minus lines with the reason; VAT is its own line at the Swiss rate of 8.1 %.
- Highlights use one marker yellow; every highlight has a numbered note.
- Prints on a narrow column without the counter.

## Type choice (December 2026)

Share Tech Mono only on the receipt: narrow and square like the bitmap face of a thermal printer. It has no bold; the synthetic bold reads like the printer's double-strike emphasis. Work Sans for notes and controls around it.
