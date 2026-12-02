---
slice: slice.chat-thread-build-a-deal-review-pack
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: lb-1186-reader
made_at: 2026-11-30T14:20:00Z
status: draft
slice_kind: bug
---

# Today: nothing in the book said what a pack asked for with no review does

## 1. The ask
> Ask PM: a pack asked for when the conversation holds no review

Atlas LB-1186, decided by engineering (Harshal Kotti) on 2026-11-30, no PM answer needed: the book
left q.chat-thread-build-a-deal-review-pack-nothing-to-build-from open, and six empty-input case rows
of the pack's own jobs deferred this exact case to it. This build step closes the question with
engineering's words and adds the book's proof row for it. Book only: nothing in `app/` or `backend/`
changes, and the pack job stays `ours: no-code-yet`.

| gap id | kind | book id | code does |
|---|---|---|---|
| missing-action:chat-thread.build-a-deal-review-pack | missing-action | chat-thread.build-a-deal-review-pack | Nothing builds a deal review pack. The canvas has six kinds (playbook, request draft, chat request, request document, incoming playbook, template), with no issues table, deck, email or memo surface, so the reply that says there is nothing to build from is not built either (Atlas LB-1186) |

Seeds given to find_touched.py: chat-thread.build-a-deal-review-pack.r.a-deal-review-pack-is-four-things-from-one-redline, chat-thread.build-a-deal-review-pack.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| chat-thread | part-1-chat/chat-thread/00-about.md | reads | the thing the pack's rules are rules of | n/a: the thing page is not changed |
| chat-thread.build-a-deal-review-pack | part-1-chat/chat-thread/build-a-deal-review-pack.md | reads | the job this slice's question is about; nothing of it is built, and no field, trigger or ripple of it changes | n/a: the action page keeps ours: no-code-yet |
| chat-thread.build-a-deal-review-pack.k.copy | part-1-chat/chat-thread/build-a-deal-review-pack.md | reads | another case row of the pack's own action; its answer does not rest on this case | n/a: the case row is not changed |
| chat-thread.build-a-deal-review-pack.k.deleted-link | part-1-chat/chat-thread/build-a-deal-review-pack.md | reads | another case row of the pack's own action; its answer does not rest on this case | n/a: the case row is not changed |
| chat-thread.build-a-deal-review-pack.k.empty-input | part-1-chat/chat-thread/build-a-deal-review-pack.md | reads | the case this slice closes: it keeps naming the question this slice answers, and its own answer text does not change | t.02 |
| chat-thread.build-a-deal-review-pack.k.input-while-busy | part-1-chat/chat-thread/build-a-deal-review-pack.md | reads | another case row of the pack's own action; its answer does not rest on this case | n/a: the case row is not changed |
| chat-thread.build-a-deal-review-pack.k.outside | part-1-chat/chat-thread/build-a-deal-review-pack.md | reads | another case row of the pack's own action; its answer does not rest on this case | n/a: the case row is not changed |
| chat-thread.build-a-deal-review-pack.k.outside-must-not-hold | part-1-chat/chat-thread/build-a-deal-review-pack.md | reads | another case row of the pack's own action; its answer does not rest on this case | n/a: the case row is not changed |
| chat-thread.build-a-deal-review-pack.k.outside-value | part-1-chat/chat-thread/build-a-deal-review-pack.md | reads | another case row of the pack's own action; its answer does not rest on this case | n/a: the case row is not changed |
| chat-thread.build-a-deal-review-pack.k.same-time | part-1-chat/chat-thread/build-a-deal-review-pack.md | reads | another case row of the pack's own action; its answer does not rest on this case | n/a: the case row is not changed |
| chat-thread.build-a-deal-review-pack.k.server-check | part-1-chat/chat-thread/build-a-deal-review-pack.md | reads | another case row of the pack's own action; its answer does not rest on this case | n/a: the case row is not changed |
| chat-thread.build-a-deal-review-pack.k.time | part-1-chat/chat-thread/build-a-deal-review-pack.md | reads | another case row of the pack's own action; its answer does not rest on this case | n/a: the case row is not changed |
| chat-thread.build-a-deal-review-pack.k.who-may | part-1-chat/chat-thread/build-a-deal-review-pack.md | reads | another case row of the pack's own action; its answer does not rest on this case | n/a: the case row is not changed |
| chat-thread.build-a-deal-review-pack.r.a-deal-review-pack-is-four-things-from-one-redline | part-1-chat/chat-thread/build-a-deal-review-pack.md | changes | its questions list drops q.chat-thread-build-a-deal-review-pack-nothing-to-build-from, which this slice answers; its sentence is unchanged | t.01, t.02, t.03 |
| chat-thread.build-a-deal-review-pack.r.a-pack-stays-as-it-was-built-and-says-nothing-when-the-redline-moves | part-1-chat/chat-thread/build-a-deal-review-pack.md | reads | the pack's snapshot rule; it says nothing about a pack that was never built | t.01 |
| chat-thread.build-a-deal-review-pack.r.a-packs-four-things-are-built-from-one-review-state | part-1-chat/chat-thread/build-a-deal-review-pack.md | reads | the other rule of the pack; what its four things read is what the empty case has none of | t.01 |
| chat-thread.build-a-deal-review-pack.x.a-pack-is-built-and-opened | part-1-chat/chat-thread/build-a-deal-review-pack.md | reads | the pack's example; it starts from a redline with nine changes, which the empty case does not have | t.01 |
| chat-thread.build-a-deal-review-pack~chat-turn.s.running | part-1-chat/chat-thread/build-a-deal-review-pack.md | reads | the pack's part-way row; a reply still running is not this case | n/a: no person-part-way row changes |
| chat-thread.c.runs-a-flow | part-1-chat/chat-thread/00-about.md | reads | a condition of the chat thing; the empty reply runs no flow | n/a: the condition is not changed |
| chat-thread.c.there-is-something-to-send | part-1-chat/chat-thread/00-about.md | reads | the condition that a typed message exists; this reply is a typed message's answer | n/a: the condition is not changed |
| chat-thread.history.none | part-1-chat/chat-thread/00-about.md | reads | the chat keeps no history row, so this reply writes none | n/a: no history row is written |
| chat-thread.keep.until-the-page-reloads | part-1-chat/chat-thread/00-about.md | reads | what the empty reply is kept as: nothing leaves the page | n/a: the keep row is not changed |
| chat-thread.l.draft | part-1-chat/chat-thread/00-about.md | reads | the link from a thread to a draft; the empty reply creates no draft | n/a: no link changes |
| chat-thread.l.playbook | part-1-chat/chat-thread/00-about.md | reads | the link from a thread to a playbook; the empty reply reads no playbook | n/a: no link changes |
| chat-thread.reach.running-turn | part-1-chat/chat-thread/00-about.md | reads | the reach row for a running turn; the empty reply is not a run of a job | n/a: no part-way row changes |
| chat-thread.remove | part-1-chat/chat-thread/remove.md | reads | the action that removes a thread; a thread holding the empty reply is removed as any other | n/a: the action is not changed |
| chat-thread.remove~chat-turn.l.artifact-thread | part-1-chat/chat-thread/remove.md | reads | a ripple of removing a thread; no artifact of the empty reply exists to keep or clear | n/a: the ripple is not changed |
| chat-thread.remove~legal-review-chat.l.chat-thread | part-1-chat/chat-thread/remove.md | reads | a ripple of removing a thread; the empty reply holds no review chat | n/a: the ripple is not changed |
| chat-thread.remove~legal-template.l.conversation | part-1-chat/chat-thread/remove.md | reads | a ripple of removing a thread; the empty reply holds no template conversation | n/a: the ripple is not changed |
| chat-thread.template-thread | part-1-chat/chat-thread/template-thread.md | reads | the action that opens a template's conversation; the empty reply is not in one | n/a: the action is not changed |
| chat-thread.template-thread~legal-template.l.conversation | part-1-chat/chat-thread/template-thread.md | reads | a ripple of that action; nothing here changes what a template's conversation keeps | n/a: the ripple is not changed |
| chat-turn.l.artifact-thread | part-1-chat/chat-turn/00-about.md | reads | the link from an artifact to its thread; the empty reply makes no artifact | n/a: no link changes |
| chat-turn.s.running | part-1-chat/chat-turn/00-about.md | reads | the state of a reply still running; the empty reply ends | n/a: no state row changes |
| dec.2026-10-27.pm-is-the-reference | decisions/dec.2026-10-27.pm-is-the-reference.md | reads | the floor decision the pack's own rules stand on | n/a: a decision page, not a behaviour row |
| kind.chat-job.deal-review-pack | part-1-chat/kinds-chat-job.md | reads | the kind of the job whose empty case this slice answers; its value stored and its call are unchanged | t.03 |
| legal-review-chat.l.chat-thread | part-10-review-tables/legal-review-chat/00-about.md | reads | a link from a review chat to a thread; nothing here changes it | n/a: no link changes |
| legal-template.clone | part-3-templates/legal-template/clone.md | reads | an action on a template's conversation, which is a thread; the empty reply changes nothing it keeps | n/a: the action is not changed |
| legal-template.clone~legal-template.l.conversation | part-3-templates/legal-template/clone.md | reads | a ripple of that action onto the conversation link | n/a: the ripple is not changed |
| legal-template.delete | part-3-templates/legal-template/delete.md | reads | an action on a template's conversation, which is a thread; the empty reply changes nothing it keeps | n/a: the action is not changed |
| legal-template.delete~legal-template.l.conversation | part-3-templates/legal-template/delete.md | reads | a ripple of that action onto the conversation link | n/a: the ripple is not changed |
| legal-template.extract-build-and-reply | part-3-templates/legal-template/extract-build-and-reply.md | reads | an action on a template's conversation, which is a thread; the empty reply changes nothing it keeps | n/a: the action is not changed |
| legal-template.extract-build-and-reply~legal-template.l.conversation | part-3-templates/legal-template/extract-build-and-reply.md | reads | a ripple of that action onto the conversation link | n/a: the ripple is not changed |
| legal-template.l.conversation | part-3-templates/legal-template/00-about.md | reads | the link from a template to its conversation | n/a: no link changes |
| legal-template.start-describing | part-3-templates/legal-template/start-describing.md | reads | an action on a template's conversation, which is a thread; the empty reply changes nothing it keeps | n/a: the action is not changed |
| legal-template.start-describing~legal-template.l.conversation | part-3-templates/legal-template/start-describing.md | reads | a ripple of that action onto the conversation link | n/a: the ripple is not changed |
| legal-template.upload-build-and-reply | part-3-templates/legal-template/upload-build-and-reply.md | reads | an action on a template's conversation, which is a thread; the empty reply changes nothing it keeps | n/a: the action is not changed |
| legal-template.upload-build-and-reply~legal-template.l.conversation | part-3-templates/legal-template/upload-build-and-reply.md | reads | a ripple of that action onto the conversation link | n/a: the ripple is not changed |
| q.chat-thread-build-a-deal-review-pack-from-a-comparison | part-1-chat/chat-thread/build-a-deal-review-pack.md | reads | the pack's other open question; this slice does not answer it | n/a: the question stays open |
| q.chat-thread-build-a-deal-review-pack-nothing-to-build-from | part-1-chat/chat-thread/build-a-deal-review-pack.md | changes | the question this slice answers, by engineering on 2026-11-30, for the pack with nothing to build from | t.02 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| be:entities/ENTITY_TYPE/legal_template_12.json | 12 | 12 | no | skipped: names table legal_template and no more; grep of the file finds no deal review pack and no chat job |
| be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json | 64 | 64 | no | skipped: names table legal_template and no more; no deal review pack and no chat job |
| be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_60.json | 60 | 60 | no | skipped: names table legal_template and no more; no deal review pack and no chat job |
| be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_49.json | 49 | 49 | no | skipped: names table legal_template and no more; no deal review pack and no chat job |
| be:entities/WORKFLOW_DEFINITION/6add09274c0e205463f33859_18.json | 18 | 18 | no | skipped: names table legal_template and no more; no deal review pack and no chat job |
| be:entities/WORKFLOW_DEFINITION/6ae4fdc7b8d22b2196987ba9_29.json | 29 | 29 | no | skipped: names table legal_template and no more; no deal review pack and no chat job |
| be:entities/WORKFLOW_DEFINITION/6af4cc5ab9a14c13dd505758_3.json | 3 | 3 | no | skipped: names table legal_template and no more; no deal review pack and no chat job |
| be:entities/WORKFLOW_DEFINITION/6b041a7c9d836a3dd1c9253e_36.json | 36 | 36 | no | skipped: names table legal_template and no more; no deal review pack and no chat job |
| be:entities/WORKFLOW_DEFINITION/6b04817441f6a14c91d040e4_0.json | 0 | 0 | no | skipped: names table legal_template and no more; no deal review pack and no chat job |
| be:entities/WORKFLOW_DEFINITION/6b05641b3765934f18495f5c_23.json | 23 | 23 | no | skipped: names table legal_template and no more; no deal review pack and no chat job |
| fe:data/automationTypes.ts | n/a | n/a | no | skipped: names table legal_template and no more; added by reader: this file is the chat's data spine and names no pack |
| fe:data/bindings.ts | n/a | n/a | no | skipped: names table legal_template and no more; no deal review pack and no chat job |
| fe:data/intakeActions.ts | n/a | n/a | no | skipped: names table legal_template and no more; the empty reply starts no intake action |
| fe:clavia/artifact/types.ts | n/a | n/a | yes | added by reader: the canvas's artifact kinds: six, and none of them a pack output's surface |
| fe:clavia/chat/types.ts | n/a | n/a | yes | added by reader: the shape of a reply: its words, its cites and the artifact list its cards are drawn from |
| fe:clavia/chat/ThreadScreen.tsx | n/a | n/a | yes | added by reader: the bot turn that draws a reply's words, its cites and its cards |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The canvas the app draws holds six artifact kinds — a playbook, a request draft, a chat request, a request document, an incoming playbook and a template — and none of them is an issues table, a deck, an email or a memo, so a pack output has no surface to open in. | kind.chat-job.deal-review-pack | fe:clavia/artifact/types.ts "export const CanvasType = {" | yes |
| t.02 | A reply draws a card only for an artifact the turn itself listed on the bot message (`artifact` for the first, `more` for the rest), so a reply that made nothing carries no card — which is the shape the book asks for; today no turn builds a pack at all, so neither card nor words are the app's. | chat-thread.build-a-deal-review-pack.k.empty-input | fe:clavia/chat/types.ts "more?: ChatArtifact[]" | yes |
| t.03 | The job kind names the pack as a chat job with no code behind it, so "There's nothing to build a pack from yet. Run a review or comparison first." is what the reply must say when the pack is built, and no rule of the app says it today. | kind.chat-job.deal-review-pack | fe:clavia/chat/ThreadScreen.tsx "<BotTurn m={m} onAsk={onAsk}" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | touched.json lists no JSON id path for these rows, and the change writes no record: grep app/src for `deal review pack` and `dealReviewPack` finds no file, and the reply this case is about stores nothing | 0 |
| used-by | grep app/src for `CanvasType`, `ChatArtifact`, `ArtifactCard` and `BotTurn`: the canvas store, the chat list's card and the bot turn are the callers, and none of them is changed by this slice | 0 |
| history | the change writes no record, so no history row and no Activity line: the chat thing's own history rule is chat-thread.history.none | 0 |
| timer | no timer is involved: grep the files read for `setTimeout` finds none, and the reply's words arrive with the turn | 0 |
| shared-code | `CanvasType` and `ChatArtifact` are shared by the canvas store, the artifact viewers and the chat list; this slice changes neither, so no caller moves | 0 |
| copy | a copy of a thread or a template carries the conversation's rows, never this case's words: `legal-template.clone` copies a template and its conversation, and it is untouched | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

None: this change writes no record and reaches no stored id. What it changes is what the book says
about a reply that has nothing to build from.

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|

None: the pack's page is marked `ours: no-code-yet`, so the code's not building it agrees with the
book. The question this slice answers was not a disagreement with the code; it was a case the book
did not say.

## 7. Already true?
Answer: part
- t.01, t.02: already true — the canvas has no pack surface and a reply draws only the cards its turn made.
- t.03: not true of the code, and not meant to be: the pack is `ours: no-code-yet`, so what this slice
  fixes is the book, which no longer leaves the case to an open question.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|

None: engineering decided the case on 2026-11-30, it is two-way, and nothing in the app changes.
