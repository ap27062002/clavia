---
slice: slice.lb-2138-no-applied-line-after-apply
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: lead-lb-2135
made_at: 2026-12-03T12:30:00Z
status: draft
slice_kind: feature
book_change: chg.2026-12-03.no-applied-line-after-apply
---

# Today: after Apply the placeholders card folds into an Applied line

The code was read on origin/main (6863cc440).

## 1. The ask
> After Apply, the placeholders card leaves no folded line in the chat. The template still opens beside the chat with its placeholders.

(Atlas LB-2138; Vinay Khatri, 3 Dec 2026: "Strict requirement, decided by Vinay Khatri 2026-12-03: change the book where
it disagrees. Not a PM question." The book was changed first: chg.2026-12-03.no-applied-line-after-apply.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:conv.template-drafting.r.after-apply-the-card-leaves-no-line.lb-2138 | rule-differs | conv.template-drafting.r.after-apply-the-card-leaves-no-line | after Apply the card folds into a line Applied N placeholders · M kept as written that opens to the rows |

Seeds given to find_touched.py: conv.template-drafting.r.after-apply-the-card-leaves-no-line.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| conv.template-drafting.r.after-apply-the-card-leaves-no-line | conventions/template-drafting.md | changes | the card now leaves no line after Apply, and nothing opens again (the book change marked screen.template-blanks-card.reopen removed) | t.01, t.02 |
| conv.template-drafting.x.blanks-card-other-words | conventions/template-drafting.md | changes | added by reader: its then names the folded line, now gone | t.01 |
| conv.template-drafting.x.no-applied-line-after-apply | conventions/template-drafting.md | changes | added by reader: the example of the new rule, added by the book change | t.01 |
| feat.template-upload.scope.blanks | part-3-templates/feature-template-upload.md | changes | added by reader: its words said the card folds and can be reopened | t.01 |
| dec.2026-12-03.after-apply-the-blanks-card-leaves-no-line | decisions/dec.2026-12-03.after-apply-the-blanks-card-leaves-no-line.md | changes | added by reader: the decision the book change made | t.01 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/templates/chat/serverCards.ts | n/a | n/a | yes | added by reader: appliedLine writes the folded line's words |
| fe:clavia/templates/chat/TemplateServerThread.tsx | n/a | n/a | yes | added by reader: after Apply keeps the groups and draws the folded details |
| fe:clavia/templates/chat/chat.css | n/a | n/a | yes | added by reader: the tb-fold styles of the folded card |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | After Apply the card is replaced by a line counting the ticked rows and the rows kept as written. | conv.template-drafting.r.after-apply-the-card-leaves-no-line | fe:clavia/templates/chat/serverCards.ts "export function appliedLine(groups: readonly BlanksGroup[]): string {" | no |
| t.02 | The line is a details element that opens to the rows again, each value with its placeholder name. | conv.template-drafting.r.after-apply-the-card-leaves-no-line | fe:clavia/templates/chat/TemplateServerThread.tsx "<summary className=\"tb-fold-t\">{folded.line}</summary>" | no |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | the folded line is browser state only (useState); grep for appliedLine and folded in app/src | 0 |
| used-by | grep appliedLine and tb-fold across app/src: only TemplateServerThread.tsx and chat.css | 0 |
| history | the folded line is not stored; a reload from History never drew it | 0 |
| timer | none: nothing waits on the fold | 0 |
| shared-code | the card and its fold are the template chat's own; the playbook chat does not use them | 0 |
| copy | grep for Applied in app/src/clavia/templates: only appliedLine and its tests | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01 | conv.template-drafting.r.after-apply-the-card-leaves-no-line | the card goes and leaves no line in the chat | it folds into an Applied line | wrong-fact |
| d.02 | t.02 | conv.template-drafting.r.after-apply-the-card-leaves-no-line | nothing of the card stays to open again; the book change already marked screen.template-blanks-card.reopen removed | the folded line opens to the rows | wrong-fact |

## 7. Already true?
Answer: no
- t.01 and t.02: the code still folds the card into an Applied line that opens again.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
