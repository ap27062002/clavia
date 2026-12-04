---
finder: code
slice: slice.applied-line-back
status: done
---

# Hard parts found by reading: code

The change: in a server template chat (`tpl-ses-*`), Apply names the card's message (`cardMessageId`), sends the
person's answer once every card is applied, and the card folds in the reply that showed it to "Applied N placeholders ·
M kept as written"; the line is drawn again on reload. Read: origin/main eef2fda16 against the branch
(`app/src/clavia/templates/chat/*`, `app/src/clavia/chat/CopilotDock.tsx`), and tried on QA on 2026-12-04.

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | The server writes `applied` onto the card message, but on QA the card read back after Apply had none | the line must still come back on reload, so it falls back to the counts in the person's message and the rows proposed; the rows it opens can then differ from what the person renamed | fe:clavia/templates/chat/serverCards.ts "export function foldsOf(" |
| code.2 | Apply posts a template card and Clavia's reply (`show_made_template`) posts the same one again | without a filter the template shows twice; only the later of two cards with the same template, doc and version is kept, and the template opens beside the chat once (the `opened` keys) | fe:clavia/templates/chat/serverCards.ts "export function madeCardsOf(" |
| code.3 | The card's own message row holds only Clavia's working steps; the reply's words are another, newer message | drawn in its own row the card sits above the words; it is drawn in the last worded message of its reply instead | fe:clavia/templates/chat/serverCards.ts "export function anchorOf(" |
| code.4 | Typed apply words must apply the list as the person left it, and must not also go to Clavia first | the box hands its words to the card first (`beforeSend`); the card runs Apply with the edited rows and sends the typed words as the answer, not "Placeholders: …" | fe:clavia/chat/CopilotDock.tsx "if (beforeSend?.(text)) return" |
| code.5 | A refusal part way leaves some cards applied | no answer is sent; the applied cards stay applied and the rest wait for another Apply, so no line shows until the set is done | fe:clavia/templates/chat/TemplateServerThread.tsx "// the server's own words; a card already applied stays applied, the rest wait for another Apply" |
| code.6 | Renaming a row on the card makes a field with 0 uses on the server and the document keeps the old blank | a backend fault of apply-placeholders, not this change; seen on QA (Annual Fee renamed Yearly Fee, count 0) | fe:clavia/templates/chat/serverCards.ts "if (was) return { ...was, name: r.name.trim() || str(was.name), on: r.ticked }" |

Leftovers searched: `appliedLine`, `FoldedBlanks`, `useRowSlots` and `beforeSend` have no other use in app/src; the
canned chat (`tpl-chat-*`) is not changed.
