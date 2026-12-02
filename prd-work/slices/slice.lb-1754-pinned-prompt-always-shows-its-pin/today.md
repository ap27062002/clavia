---
slice: slice.lb-1754-pinned-prompt-always-shows-its-pin
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb1754
made_at: 2026-12-01T14:30:00Z
status: draft
slice_kind: bug
---

# Today: a pinned prompt shows its pin only while its row is hovered

The code was read on origin/main (c4c32bdb6).

## 1. The ask

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:chat-thread.use-the-prompt-library.r.using-a-prompt-selects-its-first-placeholder.lb-1754 | rule-differs | chat-thread.use-the-prompt-library.r.using-a-prompt-selects-its-first-placeholder | a pinned prompt's pin sits inside the row's hover-only control group, so it shows only while the row is hovered or focused, where the prototype draws it always |
| rule-differs:screen.composer.prompt-row.lb-1754 | rule-differs | screen.composer.prompt-row | the row draws its pin, edit and delete together, all three only on hover |

Seeds: chat-thread.use-the-prompt-library.r.using-a-prompt-selects-its-first-placeholder, screen.composer.prompt-row (the gap rows' book ids).

(Atlas LB-1754, from the chat input prototype at prototype/chat-input-v1/chat-input.html, decided by engineering on 2026-12-01.)

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| chat-thread | part-1-chat/chat-thread/00-about.md | reads | the thing the library action belongs to; no row of it changes | n/a: no row of the thing changes |
| chat-thread.use-the-prompt-library | part-1-chat/chat-thread/use-the-prompt-library.md | reads | the action the rule belongs to; its own front matter does not change | n/a: no front-matter row changes |
| chat-thread.use-the-prompt-library.r.using-a-prompt-selects-its-first-placeholder | part-1-chat/chat-thread/use-the-prompt-library.md | changes | its sentence says the three controls appear on hover; a pinned row's pin must always show | t.01 |
| chat-thread.use-the-prompt-library.x.a-prompt-opens-with-its-first-blank-selected | part-1-chat/chat-thread/use-the-prompt-library.md | changes | its then carries the same hover-only words | t.01 |
| dec.2026-12-01.a-pinned-prompt-always-shows-its-pin | decisions/dec.2026-12-01.a-pinned-prompt-always-shows-its-pin.md | reads | the decision this change writes, carrying Harshal Kotti's words; no row of it changes | t.01 |
| proof.library-a-pinned-prompt-fills-the-box-and-selects-its-first-placeholder | proofs.md | changes | the rule's own proof row; its expected said no row shows edit, delete or pin with nothing hovered, and it now says the pinned row always shows its pin | t.01 |
| screen.composer.prompt-row | screens/part-1-chat.md | changes | the screen row says edit, delete and pin show on hover | t.01 |
| feat.chat-composer.scope.prompt-library | part-1-chat/feature-chat-composer.md | changes | added by reader: the home feature of both gap rows, whose In and out row carries the same hover-only words; find_touched.py lists no feature row | t.01 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/chat/prompts/prompts.css | main | main | yes | added by reader: the sheet that hides the row's control group until hover; the fix lives here |
| fe:clavia/chat/prompts/PromptLibrary.tsx | main | main | yes | added by reader: draws the row and its pin, and marks the pin `is-on` when the prompt is pinned |
| fe:clavia/chat/prompts/promptRow.pin.dom.test.ts | main | main | yes | added by reader: the new dom test of the row's pin |
| be:entities/ENTITY_TYPE/legal_template_12.json | 12 | 12 | no | skipped: an inventory hop from the thing's table search, unrelated to the prompt library |
| be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json | 64 | 64 | no | skipped: an inventory hop from the thing's table search, unrelated to the prompt library |
| be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_60.json | 60 | 60 | no | skipped: an inventory hop from the thing's table search, unrelated to the prompt library |
| be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_55.json | 55 | 55 | no | skipped: an inventory hop from the thing's table search, unrelated to the prompt library |
| be:entities/WORKFLOW_DEFINITION/6add09274c0e205463f33859_18.json | 18 | 18 | no | skipped: an inventory hop from the thing's table search, unrelated to the prompt library |
| be:entities/WORKFLOW_DEFINITION/6ae4fdc7b8d22b2196987ba9_29.json | 29 | 29 | no | skipped: an inventory hop from the thing's table search, unrelated to the prompt library |
| be:entities/WORKFLOW_DEFINITION/6af4cc5ab9a14c13dd505758_3.json | 3 | 3 | no | skipped: an inventory hop from the thing's table search, unrelated to the prompt library |
| be:entities/WORKFLOW_DEFINITION/6b041a7c9d836a3dd1c9253e_36.json | 36 | 36 | no | skipped: an inventory hop from the thing's table search, unrelated to the prompt library |
| be:entities/WORKFLOW_DEFINITION/6b04817441f6a14c91d040e4_0.json | 0 | 0 | no | skipped: an inventory hop from the thing's table search, unrelated to the prompt library |
| be:entities/WORKFLOW_DEFINITION/6b05641b3765934f18495f5c_23.json | 23 | 23 | no | skipped: an inventory hop from the thing's table search, unrelated to the prompt library |
| fe:clavia/intake/requestFormTemplates.ts | main | main | no | skipped: an inventory hop from the thing's table search, unrelated to the prompt library |
| fe:clavia/templates/chat/serverCards.ts | main | main | no | skipped: an inventory hop from the thing's table search, unrelated to the prompt library |
| fe:data/automationTypes.ts | main | main | no | skipped: an inventory hop from the thing's table search, unrelated to the prompt library |
| fe:data/bindings.ts | main | main | no | skipped: an inventory hop from the thing's table search, unrelated to the prompt library |
| fe:data/intakeActions.ts | main | main | no | skipped: an inventory hop from the thing's table search, unrelated to the prompt library |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | A row's whole control group is hidden until the row is hovered or the keyboard is inside it, so a pinned prompt's pin shows only then, where the prototype draws it filled and always there. | chat-thread.use-the-prompt-library.r.using-a-prompt-selects-its-first-placeholder | fe:clavia/chat/prompts/prompts.css ".prl-row:hover .prl-acts, .prl-row:focus-within .prl-acts { visibility: visible; }" | no |
| t.02 | A pinned prompt's pin is drawn with `is-on`, which fills its glyph, and the row's name leaves 84px when the row is hovered and no padding when it is not. | screen.composer.prompt-row | fe:clavia/chat/prompts/prompts.css ".prl-act.is-on svg path:last-child { fill: currentColor; }" | no |
| t.03 | Pinned prompts are drawn above a divider and the rest below it, one line each, which is already what the prototype and the rule say. | chat-thread.use-the-prompt-library.r.using-a-prompt-selects-its-first-placeholder | fe:clavia/chat/prompts/PromptLibrary.tsx "divider={i === lib.pinned.length && lib.pinned.length > 0}" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | inventory json_id_paths pointing at chat-thread; grep for prompt ids in the be entities | 0 |
| used-by | nothing else calls the prompt library's rows; the action is reached only from the composer's Prompts control | 0 |
| history | the prompt library writes no activity or audit row | 0 |
| timer | no timer reads or writes a prompt row | 0 |
| shared-code | the CSS class prefix `prl-` is used only in app/src/clavia/chat/prompts | 0 |
| copy | no other screen copies the prompt row | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01 | chat-thread.use-the-prompt-library.r.using-a-prompt-selects-its-first-placeholder | edit, delete and pin appearing on hover | a pinned pin shows only on hover, where the prototype draws it always | wrong-fact |
| d.02 | t.02 | screen.composer.prompt-row | the row's words say edit, delete and pin show on hover | the pin's filled look is already drawn, but the row shows it only on hover, and its name has no resting room for it | wrong-fact |

## 7. Already true?
Answer: no
- t.01 and t.02: a pinned row's pin is hidden until hover, so the prototype's always-visible filled pin is not built. t.03 is already true and needs no change.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | Does the row's name leave room for the pin alone (30px) while nothing is hovered, and for all three controls (84px) on hover, as the prototype draws it? | no | t.02 |
