---
slice: slice.lb-1750-create-sends-its-type
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb-1750-create-sends-its-type
made_at: 2026-12-01T14:30:00Z
status: draft
slice_kind: bug
---

# Today: a Create pick sends only the words, and the App row is still drawn

The code was read on origin/main (c4c32bd).

## 1. The ask
> When someone picks Create → Document, Presentation or Sheet from the chat input's + menu, send
> `messageContext.create.type` with the message, so the platform gives the agent a fixed
> instruction for what to make. Hide App.

(Atlas LB-1750, decided by Harshal Kotti on 2026-12-01; the platform half is uacode#67789.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:chat-thread.attach-context.r.the-add-menu-ends-with-a-create-section.lb-1750 | rule-differs | chat-thread.attach-context.r.the-add-menu-ends-with-a-create-section | A Create pick sends only the words: the box's extra carries no create type, so nothing tells the agent what to make, and the Create section still lists an App row |
| rule-differs:chat-thread.ask.r.a-create-pill-only-changes-the-words.lb-1750 | rule-differs | chat-thread.ask.r.a-create-pill-only-changes-the-words | A Create pick sends only the words: the box's extra carries no create type, so nothing tells the agent what to make, and the Create section still lists an App row |

Seeds given to find_touched.py: chat-thread.attach-context.r.the-add-menu-ends-with-a-create-section, chat-thread.ask.r.a-create-pill-only-changes-the-words.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| chat-thread | part-1-chat/chat-thread/00-about.md | reads | the thing both seed rules belong to | t.01 |
| chat-thread.attach-context | part-1-chat/chat-thread/attach-context.md | reads | the action of the Create rule; its started_from lists the Create rows | t.01 |
| chat-thread.attach-context.r.the-add-menu-ends-with-a-create-section | part-1-chat/chat-thread/attach-context.md | changes | the rule the send is added to and the App row comes out of | t.01, t.02 |
| chat-thread.attach-context.x.grace-puts-the-box-in-create-document-mode | part-1-chat/chat-thread/attach-context.md | reads | its then lines follow the rule | t.01 |
| chat-thread.ask | part-1-chat/chat-thread/ask.md | reads | the action of the second seed rule | t.02 |
| chat-thread.ask.r.a-create-pill-only-changes-the-words | part-1-chat/chat-thread/ask.md | changes | it stops saying the pick reaches the turn only as words | t.02 |
| chat-thread.ask.x.a-create-pill-only-changes-the-words | part-1-chat/chat-thread/ask.md | reads | its example follows the rule | t.02 |
| chat-turn.f.text | part-1-chat/chat-turn/00-about.md | reads | the field the rule declares in uses | n/a: the send's text is unchanged |
| dec.2026-12-01.create-shows-as-a-mode-in-the-box | decisions/dec.2026-12-01.create-shows-as-a-mode-in-the-box.md | reads | its "What is sent" now points at this decision | t.03 |
| dec.2026-12-01.create-sends-its-type | decisions/dec.2026-12-01.create-sends-its-type.md | reads | added by reader: the decision this change carries | t.02, t.03 |
| q.chat-composer-create-shows-as-a-mode-in-the-box | part-1-chat/feature-chat-composer.md | reads | its blocks name the App control, which comes out | t.01 |
| q.chat-composer-the-create-section-comes-in | part-1-chat/feature-chat-composer.md | reads | it asked whether the section comes in; answered | n/a: answered, unchanged |
| screen.composer.create-app | screens/part-1-chat.md | changes | the App row the change removes | t.01 |
| screen.composer.create-document | screens/part-1-chat.md | reads | the row that now also sends DOCUMENT | t.02 |
| screen.composer.create-presentation | screens/part-1-chat.md | reads | the row that now also sends PRESENTATION | t.02 |
| screen.composer.create-sheet | screens/part-1-chat.md | reads | the row that now also sends SHEET | t.02 |
| feat.chat-composer.scope.create-targets | part-1-chat/feature-chat-composer.md | changes | added by reader: it still names the App row and four kinds | t.01 |
| feat.chat-ask.scope.create-targets | part-1-chat/feature-chat-ask.md | changes | added by reader: it still names App in the agent's box | t.01 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:data/plusMenu.ts | n/a | n/a | yes | the Create rows and the mark-to-kind map |
| fe:data/composerAttachments.ts | n/a | n/a | yes | ComposerExtra, the box's send payload |
| fe:clavia/chat/Composer.tsx | n/a | n/a | yes | draws the Create rows and the mode, and builds the send's extra |
| fe:clavia/chat/CopilotDock.tsx | n/a | n/a | yes | the sendMessage call and its createCaseParams |
| fe:data/modelPick.ts | n/a | n/a | yes | modelSendParams, which already returns a createCaseParams |
| fe:data/plusMenu.test.ts | n/a | n/a | yes | the Create rows' own pure test |
| be:entities/ENTITY_TYPE/legal_template_12.json | 12 | 12 | no | skipped: names table legal_template, reached through the action's thing; no create send touches it |
| be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json | 64 | 64 | no | skipped: names table legal_template; not on this path |
| be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_60.json | 60 | 60 | no | skipped: names table legal_template; not on this path |
| be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_55.json | 55 | 55 | no | skipped: names table legal_template; not on this path |
| be:entities/WORKFLOW_DEFINITION/6add09274c0e205463f33859_18.json | 18 | 18 | no | skipped: names table legal_template; not on this path |
| be:entities/WORKFLOW_DEFINITION/6ae4fdc7b8d22b2196987ba9_29.json | 29 | 29 | no | skipped: names table legal_template; not on this path |
| be:entities/WORKFLOW_DEFINITION/6af4cc5ab9a14c13dd505758_3.json | 3 | 3 | no | skipped: names table legal_template; not on this path |
| be:entities/WORKFLOW_DEFINITION/6b041a7c9d836a3dd1c9253e_36.json | 36 | 36 | no | skipped: names table legal_template; not on this path |
| be:entities/WORKFLOW_DEFINITION/6b04817441f6a14c91d040e4_0.json | 0 | 0 | no | skipped: names table legal_template; not on this path |
| be:entities/WORKFLOW_DEFINITION/6b05641b3765934f18495f5c_23.json | 23 | 23 | no | skipped: names table legal_template; not on this path |
| fe:clavia/intake/requestFormTemplates.ts | n/a | n/a | no | skipped: names table legal_template; not on this path |
| fe:clavia/templates/chat/serverCards.ts | n/a | n/a | no | skipped: names table legal_template; not on this path |
| fe:data/automationTypes.ts | n/a | n/a | no | skipped: names table legal_template; not on this path |
| fe:data/bindings.ts | n/a | n/a | no | skipped: names table legal_template; not on this path |
| fe:data/intakeActions.ts | n/a | n/a | no | skipped: names table legal_template; not on this path |
| fe:clavia/chat/Composer.tsx (edited lines) | n/a | n/a | yes | added by reader: createModeOf the box's mode and the extra's create key |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The Create section draws four rows, Document, Presentation, Sheet and App, and no send carries a kind. | chat-thread.attach-context.r.the-add-menu-ends-with-a-create-section | fe:data/plusMenu.ts "export const CREATE_ROWS = [" | no |
| t.02 | A Create mode on the message adds nothing to the send but its words: the extra has no create field. | chat-thread.ask.r.a-create-pill-only-changes-the-words | fe:data/composerAttachments.ts "modelId?: string \| null" | no |
| t.03 | The send's only createCaseParams is the model's, so a Create pick never reaches the agent as a field. | chat-thread.attach-context.r.the-add-menu-ends-with-a-create-section | fe:clavia/chat/CopilotDock.tsx "modelSendParams(extra.modelId ?? null)" | no |
| t.04 | Each Create row's mark is edoc, pres, sheet or app, and no map turns a mark into the platform's type. | chat-thread.attach-context.r.the-add-menu-ends-with-a-create-section | fe:data/plusMenu.ts "export type CreateMark = CreateRow['mark']" | no |
| t.06 | The box's Create rows are drawn New Chat only; the Projects box draws its own five-row list and sends nothing. | chat-thread.ask.r.a-create-pill-only-changes-the-words | fe:clavia/chat/Composer.tsx "const CREATE: { c: string; i: IconKey; hint: string }[] = [" | yes |
| t.05 | The box's one mode is the pill carrying `create`, and it is what the send reads. | chat-thread.attach-context.r.the-add-menu-ends-with-a-create-section | fe:clavia/chat/Composer.tsx "const modePill = newChat ? pills.find((p) => p.create) : undefined" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | grep of app/src for createCaseParams and messageContext: no JSON store holds the send's parameters | 0 |
| used-by | grep -rn "modelSendParams" app/src: CopilotDock.tsx only | 0 |
| history | no history row records a composer's mode | 0 |
| timer | nothing here is timed | 0 |
| shared-code | plusMenu.ts and composerAttachments.ts are shared: plusMenu.ts by Composer.tsx and its own test, composerAttachments.ts by every box | 0 |
| copy | the prototype (proto:chat-input-v1) keeps its own four Create rows; it is a screens source and is not changed | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01 | chat-thread.attach-context.r.the-add-menu-ends-with-a-create-section | the Create section shows Document, Presentation and Sheet, and the sent message carries the kind as messageContext.create.type | four rows including App, and the send carries no kind | wrong-fact |
| d.02 | t.02 | chat-thread.ask.r.a-create-pill-only-changes-the-words | the pick reaches the turn as the words, and only in the Projects ask box; the agent's box sends the kind | no create field on the extra at all | wrong-fact |
| d.03 | t.03 | chat-thread.attach-context.r.the-add-menu-ends-with-a-create-section | the send also carries the kind, merged with the model pick | the send's only createCaseParams is the model's, so a Create pick never rides as a field | wrong-fact |
| d.04 | t.04 | chat-thread.attach-context.r.the-add-menu-ends-with-a-create-section | the mark maps to the platform's type DOCUMENT, PRESENTATION or SHEET | no map turns a mark into the platform's type | missing-in-book |

## 7. Already true?
Answer: no
- t.01 and t.02: the App row is still drawn and no send carries a kind, so the code must follow the rule.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | The platform half (uacode#67789) is not in this repository; this slice only sends the field. | no | t.02, t.03 |
