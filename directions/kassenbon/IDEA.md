# Idea: Kassenbon

## The clou

**A cloud bill should read like a grocery receipt.** Everybody understands a receipt: every line is
something you took, with quantity, unit price and total; discounts are minus lines; VAT is printed
separately; the total is big; you can check it at the counter. Cloud bills hide the same
information in dashboards with dozens of filters. Printed as a receipt, each line becomes a
decision someone made ("720 hours of an 8-core machine that runs at night for nobody"), and the
"check your receipt" habit turns into a cost review.

## Good for

- Monthly cost reports for data and platform teams
- Invoices and usage summaries for any metered product
- Expense views in personal finance tools

## What we considered and dropped

| Option                           | Why not                                                        |
| -------------------------------- | -------------------------------------------------------------- |
| Cost dashboards with donuts      | Pretty, unread, no one feels responsible for a slice.          |
| A real retailer's receipt layout | Must not imitate a real shop; the store here is invented.      |
| Photographed thermal paper       | Fake material; a flat paper strip with a torn edge carries it. |

## Risks

- Monospace is right here (it is the receipt printer's face) and nowhere else on the page.
- Long bills: group by service with subtotals, like departments on a receipt.
