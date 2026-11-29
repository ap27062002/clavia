---
id: tasks.chat-thread-improve-an-ask
kind: tasks
slice: slice.chat-thread-improve-an-ask
change: chg.2026-11-29.improve-an-ask
planned_by: main-session (lb-1434 improve slice)
status: draft
---

# Tasks: slice.chat-thread-improve-an-ask

Written by hand. `plan-tasks/scripts/start.py` writes nothing yet: the slice's 4 new proof rows are `draft`
(one review round, prd-work/proofs/feat.chat-composer-improve-an-ask-review.md; its blocking findings
pr1.01, pr1.03, pr1.05 to pr1.08 were fixed in prd/proofs.md but not re-reviewed), and the 4 agreed rows
that prove the slice's two rules are stale (P24) because the decisions changed the rule sentences. So P20
stops the step. `weigh.py` and `check.py` have not run; section 1 holds counts read by hand. Re-run
start.py, weigh.py and check.py once the rows are agreed.

Status words in the `task` cell: **done** = built by a commit on branch lb-1434 (named); **left** = not
built, with the decision or question it follows.

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.chat-composer | features.md "feat.chat-composer ... part-1-chat \| full" |
| depth | full | features.md |
| rows to cover | 26 (by hand: 8 cases.md rows, 18 chg.md changed ids) | cases.md, chg.md, decisions |
| rows that need no build | not counted (weigh.py not run) | section 4 |
| rows to build | not counted | rows to cover minus section 4 |
| proofs | 8 (4 agreed and stale, 4 draft) | prd/proofs.md |
| build items | 1 | section 2 |
| layers | 1 (page) | section 2 |
| data moves | 0 | section 2 |
| rows per task at most | 3 | full depth |
| range | not run | weigh.py |
| first range | not run | size-first.json |

## 2. Build items
| entity | layer | why it is touched | source | inventory id |
|---|---|---|---|---|
| code-app: Legal Brain app | page | the composer's Improve Prompt control, Cmd+J, Cmd+Z and the rule-based rewrite | fe:clavia/chat/improvePrompt.ts "export function improveOutcome(" | fe |

## 3. Tasks
| id | task | side | entity | rows | proofs | needs | layer | agent | scale | waits on |
|---|---|---|---|---|---|---|---|---|---|---|
| task:rewrite-into-five-parts | **done** (8e3607e4c, 4bcfc6fb8): in `app/src/clavia/chat/improvePrompt.ts` (+ `improvePrompt.test.ts`) `improvedPrompt` writes context, the legal task, the audience, the instructions and the output as prose with no headers, picking the kind from the words, and keeps the person's own line breaks inside the legal task; callers: improvedPrompt\|improveOutcome in app/src: Composer.tsx only | frontend | code-app: Legal Brain app | chat-thread.improve-an-ask.r.a-rewrite-is-five-parts-as-prose, chat-thread.improve-an-ask.x.a-rough-line-becomes-five-parts | proof.improve-a-rough-line-becomes-five-parts-as-prose | none | page | ua:code-app-agent | none: a rewrite reads only the box's own text | none |
| task:improve-control-states | **done** (8e3607e4c, 4bcfc6fb8): in `Composer.tsx` `improve()` shakes and toasts on an empty box and on an already-improved box, shakes silently when nothing would change, shows the working state, the progress line and a read-only box while it runs; in `composer-plus.css` the askNudge, askWork and askLand animations draw the shake, the working icon and the 600 ms gold cross-fade; the cursor lands at the start | frontend | code-app: Legal Brain app | chat-thread.improve-an-ask.r.improve-prompt-is-never-dead-and-says-why, chat-thread.improve-an-ask.x.an-empty-box-is-told-to-write-first, chat-thread.improve-an-ask.k.empty-input | proof.improve-prompt-is-never-greyed-shakes-and-says-why-and-undoes | task:rewrite-into-five-parts | page | ua:code-app-agent | none: one box | none |
| task:cmd-j-and-cmd-z | **done** (8e3607e4c): in `Composer.tsx` Cmd+J or Ctrl+J with no Shift runs Improve Prompt only while the box has the focus and stops the browser's own action there; `undoImprove` puts back what the person wrote while the box still holds the rewrite unchanged | frontend | code-app: Legal Brain app | chat-thread.improve-an-ask.k.shortcut-keys, chat-thread.improve-an-ask.k.undo-window | proof.improve-prompt-is-never-greyed-shakes-and-says-why-and-undoes | task:improve-control-states | page | ua:code-app-agent | none: one box | none |
| task:improve-in-three-boxes | **done** (8e3607e4c): the shared composer draws Improve Prompt in New Chat, a conversation (docked line) and Build with AI | frontend | code-app: Legal Brain app | chat-thread.improve-an-ask.k.which-boxes, screen.composer.improve, feat.chat-composer.step.improve | proof.improve-prompt-is-never-greyed-shakes-and-says-why-and-undoes | task:improve-control-states | page | ua:code-app-agent | none: layout only | none |
| task:already-improved-by-shape | **left**: in `improvePrompt.ts` `improveOutcome` calls a prompt already improved when the box still holds both the context and the output sentence of one kind, not only when it equals the last rewrite, so an edited, pasted-back or kept rewrite is never wrapped twice; a hand-written ask with neither sentence, however long, is rewritten (dec.2026-11-29.improve-prompt-knows-the-five-part-shape-whoever-wrote-it) | frontend | code-app: Legal Brain app | chat-thread.improve-an-ask.k.already-improved, chat-thread.improve-an-ask.r.improve-prompt-is-never-dead-and-says-why | proof.improve-an-edited-rewrite-is-already-improved-and-a-hand-written-long-ask-is-not | task:rewrite-into-five-parts | page | ua:code-app-agent | none: compares a few fixed sentences | none |
| task:rewrite-follows-picked-sources | **left**: the rewrite reads the pills in the box and never says the opposite of a picked source or skill (no "not the open web" or our-repository-only sentence while Web is picked), keeps the person's own sentence, keeps its kind's instructions past 240 characters (drop the LONG swap), and changes only the words, never a chip (dec.2026-11-29.a-rewrite-keeps-the-persons-own-ask) | frontend | code-app: Legal Brain app | chat-thread.improve-an-ask.k.what-the-rewrite-keeps, chat-thread.improve-an-ask.r.a-rewrite-is-five-parts-as-prose | proof.improve-keeps-the-persons-own-ask-the-picked-web-source-and-every-chip, proof.improve-keeps-a-long-review-asks-list-and-its-kinds-steps | task:rewrite-into-five-parts | page | ua:code-app-agent | none: the kind's instructions are a fixed list | none |
| task:dictating-shakes-and-says | **left**: while dictation listens Improve Prompt is not greyed (drop `disabled={dictation.listening}`); a press or Cmd+J shakes and toasts to finish dictating first and runs nothing; during an upload or Repository fetch it rewrites as today and Send waits (dec.2026-11-29.improve-prompt-while-dictating-shakes-and-says-to-finish); the mic is off on lb-1434 until the PM settles dictation's privacy call (4cd05f57e) | frontend | code-app: Legal Brain app | chat-thread.improve-an-ask.k.while-the-box-is-busy, chat-thread.improve-an-ask.k.input-while-busy | proof.improve-while-dictating-shakes-and-during-an-upload-rewrites | task:improve-control-states | page | ua:code-app-agent | none: one box | none |
| task:who-gets-improve | **left**: draw Improve Prompt (and the bar) only for the people the PM names, in New Chat, a conversation, Submit with AI and Ask Clavia | frontend | code-app: Legal Brain app | chat-thread.improve-an-ask.k.who-may-the-bar, chat-thread.improve-an-ask.k.who-may | none yet | none | page | ua:code-app-agent | none | q.chat-composer-who-may-use-the-bar-controls |
| task:test-improve-never-greyed | **left**: a screen test runs proof.improve-prompt-is-never-greyed-shakes-and-says-why-and-undoes once it is agreed again | test | test: proof.improve-prompt-is-never-greyed-shakes-and-says-why-and-undoes (screen) | chat-thread.improve-an-ask.r.improve-prompt-is-never-dead-and-says-why | proof.improve-prompt-is-never-greyed-shakes-and-says-why-and-undoes | task:cmd-j-and-cmd-z | test | ua:test-author-agent | none: one box | none |
| task:test-five-parts | **left**: a screen test runs proof.improve-a-rough-line-becomes-five-parts-as-prose | test | test: proof.improve-a-rough-line-becomes-five-parts-as-prose (screen) | chat-thread.improve-an-ask.r.a-rewrite-is-five-parts-as-prose | proof.improve-a-rough-line-becomes-five-parts-as-prose | task:rewrite-into-five-parts | test | ua:test-author-agent | none: one box | none |
| task:test-already-improved | **left**: a screen test runs proof.improve-an-edited-rewrite-is-already-improved-and-a-hand-written-long-ask-is-not | test | test: proof.improve-an-edited-rewrite-is-already-improved-and-a-hand-written-long-ask-is-not (screen) | chat-thread.improve-an-ask.r.improve-prompt-is-never-dead-and-says-why | proof.improve-an-edited-rewrite-is-already-improved-and-a-hand-written-long-ask-is-not | task:already-improved-by-shape | test | ua:test-author-agent | none: one box | none |
| task:test-picked-source-and-chips | **left**: a screen test runs proof.improve-keeps-the-persons-own-ask-the-picked-web-source-and-every-chip (needs a second test user) | test | test: proof.improve-keeps-the-persons-own-ask-the-picked-web-source-and-every-chip (screen) | chat-thread.improve-an-ask.r.a-rewrite-is-five-parts-as-prose | proof.improve-keeps-the-persons-own-ask-the-picked-web-source-and-every-chip | task:rewrite-follows-picked-sources | test | ua:test-author-agent | none: one box | none |
| task:test-long-list | **left**: a screen test runs proof.improve-keeps-a-long-review-asks-list-and-its-kinds-steps | test | test: proof.improve-keeps-a-long-review-asks-list-and-its-kinds-steps (screen) | chat-thread.improve-an-ask.r.a-rewrite-is-five-parts-as-prose | proof.improve-keeps-a-long-review-asks-list-and-its-kinds-steps | task:rewrite-follows-picked-sources | test | ua:test-author-agent | none: one box | none |
| task:test-busy-box | **left**: a screen test runs proof.improve-while-dictating-shakes-and-during-an-upload-rewrites, once the mic is back on | test | test: proof.improve-while-dictating-shakes-and-during-an-upload-rewrites (screen) | chat-thread.improve-an-ask.k.while-the-box-is-busy | proof.improve-while-dictating-shakes-and-during-an-upload-rewrites | task:dictating-shakes-and-says | test | ua:test-author-agent | none: one file | none |
| task:test-write-with-ai | **left**: a screen test runs proof.write-with-ai-builds-the-same-five-parts-as-prose (Write with AI is slice.chat-thread-use-the-prompt-library's build) | test | test: proof.write-with-ai-builds-the-same-five-parts-as-prose (screen) | chat-thread.improve-an-ask.r.a-rewrite-is-five-parts-as-prose | proof.write-with-ai-builds-the-same-five-parts-as-prose | none | test | ua:test-author-agent | none: one prompt | none |
| task:test-running-reply | **left**: a screen test runs proof.composer-a-running-reply-keeps-drawing-while-the-box-is-used | test | test: proof.composer-a-running-reply-keeps-drawing-while-the-box-is-used (screen) | chat-thread.improve-an-ask~chat-turn.s.running | proof.composer-a-running-reply-keeps-drawing-while-the-box-is-used | task:improve-control-states | test | ua:test-author-agent | none: one reply | none |

## 4. Rows that need no build
| row | why no build | source | input that makes it run | test task |
|---|---|---|---|---|
| chat-thread.improve-an-ask~chat-turn.s.running | a rewrite changes only the box's words, so a reply still running goes on drawing | see chat-thread.improve-an-ask~chat-turn.s.running | Grace improves while a reply still draws (proof.composer-a-running-reply-keeps-drawing-while-the-box-is-used) | task:test-running-reply |
| chat-thread.improve-an-ask.k.time, chat-thread.improve-an-ask.k.call-fails, chat-thread.improve-an-ask.k.same-time, chat-thread.improve-an-ask.k.copy, chat-thread.improve-an-ask.k.outside, chat-thread.improve-an-ask.k.deleted-link | n/a rows: the rewrite is rule-based, stores nothing and calls nothing | see chat-thread.improve-an-ask | the five-part proof's own run | task:test-five-parts |

## 5. Read limits
| limit | where | reads | handled by |
|---|---|---|---|
| 240 | fe:clavia/chat/improvePrompt.ts "core.length > 240 ? LONG" | the box's own text, not a read | task:rewrite-follows-picked-sources (the swap is dropped) |
| every row of limits.md | CSS offsets and other actions' automations | not read by Improve Prompt | left out: none is reached by a rule-based rewrite of the box's own text |

## 6. Notes for the person
- task:who-gets-improve waits on the one-way door q.chat-composer-who-may-use-the-bar-controls (card owned by slice.chat-thread-attach-context); finding rv1.01 is handed to you in decisions-review.md.
- Depth full is from features.md. Range not run (see the top).
