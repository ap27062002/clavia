---
slice: slice.applied-line-back
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: applied-line-back
made_at: 2026-12-04T01:30:00Z
status: draft
slice_kind: feature
book_change: chg.2026-12-04.the-applied-line-comes-back
---

# Today: after Apply the placeholders card leaves no line, and Apply sends no answer

The code was read on origin/main (eef2fda16).

## 1. The ask
> we removed the Applied line but we will be bringing it back and showing it correctly just like in prototype

(Vinay Khatri, 3 and 4 Dec 2026, prd-work/pm/request-2026-12-04-templates-applied-line-back.md; his choice of how:
"Build now, from the chat". The book was changed first: chg.2026-12-04.the-applied-line-comes-back. The backend half is
unify-apps/uacode#68529: Change apply-placeholders takes `cardMessageId` and writes `pageInputs.applied` onto that
message; Clavia shows the template made with `show_made_template`.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:conv.template-drafting.r.after-apply-the-card-folds.applied-line-back | rule-differs | conv.template-drafting.r.after-apply-the-card-folds | after Apply the card goes and leaves no line, no answer is sent, and Apply names no card message |

Seeds given to find_touched.py: conv.template-drafting.r.after-apply-the-card-folds.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| conv.template-drafting.r.after-apply-the-card-folds | conventions/template-drafting.md | changes | the person's message is posted, the card folds in its message, the line stays when the chat is opened again | t.01, t.02, t.03 |
| conv.template-drafting.r.typed-apply-words-apply | conventions/template-drafting.md | reads | added by reader: typed apply words apply the card; the server chat sent them to Clavia only | t.04 |
| screen.template-blanks-card.reopen | screens/part-3-templates.md | changes | added by reader: the folded line and its chevron are back | t.02 |
| conv.template-drafting.r.one-card-per-template-and-the-first-opens-beside | conventions/template-drafting.md | reads | added by reader: Apply's card and Clavia's reply now show the same template twice | t.05 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/templates/chat/TemplateServerThread.tsx | n/a | n/a | yes | Apply calls Change and takes the card away; the card is drawn over the box |
| fe:clavia/templates/chat/serverCards.ts | n/a | n/a | yes | waitingOf, madeCardsOf; no fold |
| fe:clavia/templates/chat/serverChat.ts | n/a | n/a | yes | applyPlaceholders sends no card message id |
| fe:clavia/templates/chat/TemplateCards.tsx | n/a | n/a | yes | template cards in their message rows |
| fe:clavia/chat/CopilotDock.tsx | n/a | n/a | yes | the box sends every typed message to Clavia |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | Apply sends no "Placeholders: N applied, M kept as written" message. | conv.template-drafting.r.after-apply-the-card-folds | fe:clavia/templates/chat/CONTRACT.md "Apply does not also send" | no |
| t.02 | After Apply the card goes and leaves no line. | conv.template-drafting.r.after-apply-the-card-folds | fe:clavia/templates/chat/TemplateServerThread.tsx "// the card goes, leaving no \"Applied\" line in the chat" | no |
| t.03 | Apply names no card message, so nothing is kept on the card to fold it again after a reload. | conv.template-drafting.r.after-apply-the-card-folds | fe:clavia/templates/chat/serverChat.ts "artifactId: card.artifactId," | no |
| t.04 | Typed apply words go to Clavia as a message and apply nothing. | conv.template-drafting.r.typed-apply-words-apply | fe:clavia/chat/CopilotDock.tsx "onSend={(text, extra) => {" | no |
| t.05 | Every template card is drawn, so a template shown by Apply and by Clavia's reply shows twice. | conv.template-drafting.r.one-card-per-template-and-the-first-opens-beside | fe:clavia/templates/chat/serverCards.ts "export const madeCardsOf" | no |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | `applied` is written by the server on the card's own message (pageInputs); the app reads it back | 0 |
| used-by | grep BlanksCard, useRowSlots, CopilotDock beforeSend across app/src | 0 |
| history | the person's message is kept by the chat; the fold is drawn from it for older cards | 0 |
| timer | none | 0 |
| shared-code | CopilotDock is shared by every chat; beforeSend is optional and only the template chat passes it | 0 |
| copy | grep "Applied" in app/src/clavia/templates: the canned chat's step only | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01 | conv.template-drafting.r.after-apply-the-card-folds | post the person's message | none is sent | wrong-fact |
| d.02 | t.02 | conv.template-drafting.r.after-apply-the-card-folds | fold the card in its message, reopenable, kept on reload | the card goes, no line | wrong-fact |
| d.03 | t.04 | conv.template-drafting.r.typed-apply-words-apply | typed apply words apply the list | they apply nothing | wrong-fact |

## 7. Already true?
Answer: no
- t.01 to t.05: none of it is built in the server chat.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
