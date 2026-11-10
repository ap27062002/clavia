---
slice: slice.chat-turn-word-selection-chip-kept
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb534
made_at: 2026-11-10T16:30:00Z
status: draft
slice_kind: bug
skill_version: git:none files:e3b0c442
---

# Today: the Word pane's selected-text chip went away while the agent replied

The code below is the Word add-in's Ask pane (`app/src/ask`, moved from `app/src/word/ask` by LB-556)
and the copilot it runs on, `@unifyapps/app-builder-sdk` 0.9.0 (`app/package.json`). The fault is in
that package's built file, which no source alias reaches, so the claims about it quote the test this
PR adds, which reads the installed package. Read on origin/main 12858b89 and the PR branch.

## 1. The ask
> The word add - in selected text disappears after message is sent

(Atlas LB-534, title; parent LB-228 "Word Add-in QA". Traced by Sujal Aggarwal: the chip went away at
about 6 s and 60 s into the reply, while the agent used Word tools.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:feat.chat-ask.scope.composer.word-selection-chip | rule-differs | feat.chat-ask.scope.composer | the Word pane's selection rides on the sent message as its reference chip; the server's updates of that message during the reply carry no reference, and SDK 0.9.0 put the server's copy in place of the local one, so the chip went away |

Seeds given to find_touched.py: feat.chat-ask.scope.composer.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| feat.chat-ask.scope.composer | part-1-chat/feature-chat-ask.md | reads | seed; the nearest row: the composer and what it adds to a message, but it names the web composer only, not the Word pane | t.01, t.02, t.03 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:ask/copilotSettings.ts | n/a | n/a | yes | added by reader: builds the reference chip from the Word selection |
| fe:ask/AskScreen.tsx | n/a | n/a | yes | added by reader: the Ask pane; reads the Word selection and hands the chip to the copilot |
| fe:ask/__tests__/sdkKeepsSelectionReference.test.ts | n/a | n/a | yes | added by reader: new in this PR; reads the installed SDK's user-message merge |
| fe:clavia/assistant/ClaviaCopilot.tsx | n/a | n/a | yes | added by reader: the web assistant, one of the copilots that share the patched merge |

Also read, with no source alias: `app/package.json` (pins the SDK at 0.9.0 and, in this PR, lists the
patch under `patchedDependencies`), `app/patches/@unifyapps%2Fapp-builder-sdk@0.9.0.patch` (the one-line
change), and the SDK's `dist/index-1lhhH6Rp.js` (`xS`, the user-message merge).

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The Ask pane turns the text selected in Word into the composer's reference chip; the text rides on the message and the chip shows its first 40 characters. | feat.chat-ask.scope.composer | fe:ask/copilotSettings.ts "export function wordSelectionReference(selection: string) {" | not-in-book |
| t.02 | The pane reads the selection from Word and passes the chip to the copilot as an add-on on every render. | feat.chat-ask.scope.composer | fe:ask/AskScreen.tsx "const selection = useWordSelection()" | not-in-book |
| t.03 | While the agent replies, the server updates the user message with an `additional` that has no `reference`. On main, SDK 0.9.0's merge put that `additional` in place of the local one, so the chip went away; the patch spreads the server copy over the local one, and the test fails if the old merge is back. | feat.chat-ask.scope.composer | fe:ask/__tests__/sdkKeepsSelectionReference.test.ts "the server updates that message with an `additional` that has no `reference`" | not-in-book |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | the chip is the copilot's own `additional.reference` on the message; nothing in app/src reads it back (grep for `additional` and `reference:` in app/src) | 0 |
| used-by | grep for imports of `@unifyapps/app-builder-sdk/copilot` in app/src: the Ask pane, the web assistant, the dock, Ask about a request, the playbook thread; they share one merge, counted once under shared-code (h.01) | 0 |
| history | the chip writes no history row; the message is the copilot's own | 0 |
| timer | none: the merge runs on each server update of the message, not on a timer | 0 |
| shared-code | the patched merge is in the SDK's copilot entry, shared by every copilot in the app | 1 |
| copy | nothing copies a message | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | shared-code | every copilot in the app | the SDK's user-message merge | node_modules, patched by bun on install | a server update of any user message now keeps the local fields it leaves out, in the web copilots too; this is what the SDK's own source does from 0.10.0 (unify-apps/www #34394), so nothing else is expected to change | feat.chat-ask.scope.composer | fe:clavia/assistant/ClaviaCopilot.tsx "import { CopilotChat, CopilotProvider, useCopilotStatus } from '@unifyapps/app-builder-sdk/copilot'" |

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01, t.02, t.03 | feat.chat-ask.scope.composer | the composer and the pills a menu adds in front of a message, for the web composer only; nothing about the Word pane or its selection chip | the Word pane puts a selection chip on the sent message, and SDK 0.9.0 dropped it on the server's first update during the reply | missing-in-book |

## 7. Already true?
Answer: no
- On main the chip above a sent message went away while the agent replied (t.03). The patch keeps it (t.03).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|

None open for this slice.

**Book or code wrong, and which step should have caught it.** Code error, in a dependency: the SDK's
merge is wrong and its own source is already fixed (unify-apps/www #34394, in 0.10.0 and later). The
book is also silent on the chip, but that miss is already logged and hunted: sm.03, sm.20 and sm.25 of
prd-work/slices/slice.chat-thread-word-pane-history-refetch/similar/bug.word-pane-history-misses-the-chat-just-had/similar-misses.md,
the second open point of that slice's today.md, and todo.144086. The Word Ask pane's page, with the chip's row, waits for
write-prd and the open questions in prd-work/word-addin/scope.md. This slice does not edit prd/.
