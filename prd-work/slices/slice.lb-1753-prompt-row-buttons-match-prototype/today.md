---
slice: slice.lb-1753-prompt-row-buttons-match-prototype
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: build-loop-lb1753
made_at: 2026-12-01T14:45:00Z
status: draft
slice_kind: bug
---

# Today: the Prompts menu row's Edit, Delete and Pin buttons match the prototype

## 1. The ask

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:chat-thread.use-the-prompt-library.r.using-a-prompt-selects-its-first-placeholder.lb-1753 | rule-differs | chat-thread.use-the-prompt-library.r.using-a-prompt-selects-its-first-placeholder | The acts show on hover or on keyboard focus inside the row only, never on the row the keyboard has moved to on its own, and a pinned prompt's Pin goes out of sight again as soon as the pointer leaves its row (Atlas LB-1753) |
| rule-differs:screen.composer.prompt-row.lb-1753 | rule-differs | screen.composer.prompt-row | The row's words say the acts show on hover and say nothing about the row the keyboard is on or about a pinned prompt's Pin staying in sight (Atlas LB-1753) |

Seeds given to find_touched.py: chat-thread.use-the-prompt-library.r.using-a-prompt-selects-its-first-placeholder, screen.composer.prompt-row.

Ticket LB-1753 (parent LB-1681), Type Bug, Dev Category UI. Harshal Kotti decided on 2026-12-01 that this control matches the prototype exactly, and that where `prd/` says otherwise the book rows change in the same PR with `decided_by: Harshal Kotti`.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| chat-thread | part-1-chat/chat-thread/00-about.md | reads | thing of the seed action | t.01 |
| chat-thread.use-the-prompt-library | part-1-chat/chat-thread/use-the-prompt-library.md | reads | action of the seed rule | t.01 |
| chat-thread.use-the-prompt-library.r.using-a-prompt-selects-its-first-placeholder | part-1-chat/chat-thread/use-the-prompt-library.md | changes | its sentence says the acts appear on hover, and says nothing about the row the keyboard is on or about a pinned prompt's Pin | t.02, t.03 |
| chat-thread.use-the-prompt-library.x.a-prompt-opens-with-its-first-blank-selected | part-1-chat/chat-thread/use-the-prompt-library.md | reads | named by the seed rule; its then-line repeats the hover words | t.02 |
| dec.2026-10-27.pm-is-the-reference | decisions/dec.2026-10-27.pm-is-the-reference.md | reads | the floor decision the rule names today | t.02 |
| screen.composer.prompt-row | screens/part-1-chat.md | changes | its words say the acts show on hover | t.02, t.03 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/chat/prompts/prompts.css | n/a | n/a | yes | added by reader: the .prl-row, .prl-acts and .prl-act rules this change is in |
| fe:clavia/chat/prompts/PromptLibrary.tsx | n/a | n/a | yes | added by reader: the row's three buttons and their labels |
| fe:clavia/chat/prompts/protoIcons.tsx | n/a | n/a | yes | added by reader: the edit, bin and pin paths and strokes |
| fe:clavia/intake/requestFormTemplates.ts | n/a | n/a | no | skipped: names table legal_template; not reachable from this control |
| fe:clavia/templates/chat/serverCards.ts | n/a | n/a | no | skipped: names table legal_template; not reachable from this control |
| fe:data/automationTypes.ts | n/a | n/a | no | skipped: names table legal_template; not reachable from this control |
| fe:data/bindings.ts | n/a | n/a | no | skipped: names table legal_template; not reachable from this control |
| fe:data/intakeActions.ts | n/a | n/a | no | skipped: names table legal_template; not reachable from this control |
| be:entities/ENTITY_TYPE/legal_template_12.json | 12 | 12 | no | skipped: a templates object; the Prompts list reads no legal_template row |
| be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json | 64 | 64 | no | skipped: a templates automation; not called by this control |
| be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_60.json | 60 | 60 | no | skipped: a templates automation; not called by this control |
| be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_55.json | 55 | 55 | no | skipped: a templates automation; not called by this control |
| be:entities/WORKFLOW_DEFINITION/6add09274c0e205463f33859_18.json | 18 | 18 | no | skipped: a templates automation; not called by this control |
| be:entities/WORKFLOW_DEFINITION/6ae4fdc7b8d22b2196987ba9_29.json | 29 | 29 | no | skipped: a templates automation; not called by this control |
| be:entities/WORKFLOW_DEFINITION/6af4cc5ab9a14c13dd505758_3.json | 3 | 3 | no | skipped: a templates automation; not called by this control |
| be:entities/WORKFLOW_DEFINITION/6b041a7c9d836a3dd1c9253e_36.json | 36 | 36 | no | skipped: a templates automation; not called by this control |
| be:entities/WORKFLOW_DEFINITION/6b04817441f6a14c91d040e4_0.json | 0 | 0 | no | skipped: a templates automation; not called by this control |
| be:entities/WORKFLOW_DEFINITION/6b05641b3765934f18495f5c_23.json | 23 | 23 | no | skipped: a templates automation; not called by this control |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The row's three buttons sit at the row's right, 26 by 26 with a 7 pixel radius, 2 pixels apart, their icons 15 by 15. | screen.composer.prompt-row | fe:clavia/chat/prompts/prompts.css ".prl-acts { position: absolute; right: 6px" · fe:clavia/chat/prompts/prompts.css "width: 26px; height: 26px" | yes |
| t.02 | The acts show while the pointer is on the row, the keyboard is inside it, or the keyboard has moved to it, and on no other row. | screen.composer.prompt-row | fe:clavia/chat/prompts/prompts.css ".prl-row.act .prl-acts { visibility: visible; }" | no |
| t.03 | A pinned prompt's Pin stays in sight with its row not hovered, and 30 pixels of room are held for it, until the row is hovered and the three need 84. | chat-thread.use-the-prompt-library.r.using-a-prompt-selects-its-first-placeholder | fe:clavia/chat/prompts/prompts.css ".prl-row.is-pinned .prl-name { padding-right: 30px; }" · fe:clavia/chat/prompts/prompts.css ".prl-act.is-on { visibility: visible; color: #474747; }" | no |
| t.04 | The pencil, the bin and the pin are the prototype's own paths at its own strokes: 1.6, 1.6 and 1.5. | screen.composer.prompt-row | fe:clavia/chat/prompts/protoIcons.tsx "M13.5 6.5l4 4M4.5 19.5l1-4.2" · fe:clavia/chat/prompts/protoIcons.tsx "M8.5 4.2h7M9.6 4.2v5L7.3 12a.8.8 0 0 0-.2.5v1.4c0 .4.3.7.7.7h8.4c.4 0 .7-.3.7-.7v-1.4a.8.8 0 0 0-.2-.5l-2.3-2.8v-5" | yes |
| t.05 | Each button carries its words: Edit, Delete, Pin or Unpin, each with the prompt's name after it. | screen.composer.prompt-row | fe:clavia/chat/prompts/PromptLibrary.tsx "aria-label={`Edit ${p.name}`}" · fe:clavia/chat/prompts/PromptLibrary.tsx "title={p.pinned ? 'Unpin' : 'Pin'}" | yes |
| t.06 | A pinned prompt is marked by its Pin drawn filled, and its row sits above the divider. | chat-thread.use-the-prompt-library.r.using-a-prompt-selects-its-first-placeholder | fe:clavia/chat/prompts/prompts.css ".prl-act.is-on svg path:last-child { fill: currentColor; }" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | the row and its buttons keep no id inside a JSON field; `touched.json` lists no json path for this slice | 0 |
| used-by | grep `.prl-act` and `.prl-acts` across app/src | 1 |
| history | n/a: showing a button writes no history row | 0 |
| timer | n/a: nothing here runs on a timer | 0 |
| shared-code | n/a: the acts' stylesheet is imported once and by the library itself | 0 |
| copy | the same words on other screens pages' prompt-row copies, all generated by build.py from the one row | 1 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | used-by | screen.composer.prompt-row | the prompts stylesheet | n/a: no field, one import | the same three buttons are drawn wherever the library is drawn, under the box and on the docked line, so the change reaches both | screen.composer.prompt-row | fe:clavia/chat/prompts/PromptLibrary.tsx "import './prompts.css'" |
| h.02 | copy | screen.composer.prompt-row | ten other screens pages | n/a: build.py writes them | the words of the row are copied into every screens page by build.py, so one edit moves them all | screen.composer.prompt-row | fe:clavia/chat/prompts/prompts.css "the prototype's #plmenu: 380px" |

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.02 | chat-thread.use-the-prompt-library.r.using-a-prompt-selects-its-first-placeholder | "with edit, delete and pin appearing on hover" | the acts also show on the row the keyboard has moved to, as the prototype's `.pr.k .acts` does | wrong-fact |
| d.02 | t.03 | chat-thread.use-the-prompt-library.r.using-a-prompt-selects-its-first-placeholder | nothing about a pinned prompt's Pin staying in sight | the prototype keeps a pinned prompt's Pin visible with the row not hovered and holds 30 pixels of room for it | missing-in-book |

## 7. Already true?
Answer: no
- t.02 and t.03: the acts show on hover and keyboard focus only, and a pinned prompt's Pin hides again with the pointer away, while the prototype shows them on the row the keyboard is on and keeps a pinned prompt's Pin in sight.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | None: this is how a control looks, decided by Harshal Kotti on 2026-12-01 (Atlas LB-1753). Nothing is stored, sent, deleted or opened to anyone by it | no | t.02, t.03 |
