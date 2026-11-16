---
finder: code
slice: slice.legal-email-mark-sent-activity-to
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | A document's title may itself say " to " ("Amendment to MSA") | the names are split off at the last " to ", since Check's names (a name, an email, " and N other(s)", or "them") never hold one | fe:clavia/intake/activityLine.ts "const sent = new RegExp(`^(emailed) v${ref.v} of .+ (to .+?)$`).exec(w)" |
| code.2 | The chip, not the words, carries the version and document, and is drawn after the words | the recipient is kept apart (`after`) and drawn after the chip, so the row reads "emailed [v1 Mutual NDA] to Apoorva Ankit" with nothing said twice | fe:clavia/intake/RequestPage.tsx "{e.after && <span className=\"rqx-what\">{e.after}</span>}" |
| code.3 | A line whose document is gone gets no chip, and keeps its whole words | the split only runs when the tidier is given the version (the chip will be drawn) | fe:clavia/intake/RequestPage.tsx "ref && docIds.has(ref.docId) ? ref : undefined" |
