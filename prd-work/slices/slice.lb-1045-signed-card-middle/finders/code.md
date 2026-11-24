---
finder: code
slice: slice.lb-1045-signed-card-middle
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | the panel scrolls, so a card taller than the panel must not lose its top | centring with a transform or `place-items: center` on a scroll box cuts off the top of a tall card; an auto margin in a column falls to 0 when there is no room, so the card starts at the top and scrolls | fe:clavia/clavia.css ".rqp-scroll { flex: 1; min-height: 0; overflow-y: auto;" |
| code.2 | the working card stands in the card's place while the copy is filed, then the card replaces it | centring only the card would make it jump from top to middle when Filing turns into Filed; both are centred by the same rule | fe:clavia/intake/SignedDocumentCard.tsx "<div className=\"rqart-wc\">" |
| code.3 | `.rqp-scroll` takes other layouts (Word frame, working, PDF, comments open, phone) | the new rule only matches a panel whose direct child is the card or the working card, which none of those layouts draws at the same time | fe:clavia/intake/VersionDocxView.tsx "if (showsSignedCard(doc, latest)) {" |
| code.4 | the old-version line could sit beside the card in the column | it shows only when an older version is on show, and the card only on the latest, so they never share the panel | fe:clavia/intake/RequestPage.tsx "{at !== latestI && oldLine}" |
