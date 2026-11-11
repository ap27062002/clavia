---
slice: slice.chat-turn-thoughts-above-reply
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb587
made_at: 2026-11-11T10:00:00Z
status: draft
slice_kind: bug
skill_version: git:none files:e3b0c442
---

# Today: a turn's steps show under the reply as loose lines

The chats run on the copilot of `@unifyapps/app-builder-sdk` 0.9.0 (`app/package.json`), patched by
`app/patches/@unifyapps%2Fapp-builder-sdk@0.9.0.patch` (bun `patchedDependencies`). Read on origin/main
3424187f, before PR #476 (LB-270, Intake QA). The SDK orders a turn's messages by time and groups them into
replies (`$G` in its built `dist/index-1lhhH6Rp.js`). On main, a step (a thought message) saved after a
reply was put on that reply as `intermediateThoughts`, which the SDK draws under the answer, unfolded, as
grey lines; a step between two bot messages of one turn started a second Thoughts block. The fault is in
the package's built file, which no source alias reaches, so the claims quote the test this PR adds, which
runs the installed package's grouping.

## 1. The ask
> A turn's steps (Thoughts) show under the reply as loose lines; they should fold into the Thoughts block above it

(Atlas LB-587, a child of LB-270 "Intake QA | Identified Issues". The ticket also names wrong step words,
"Let's make use of the tool Update Draft."; those come from the agent, and are left to its owner.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:chat-turn.f.steps.thoughts-above-the-reply | rule-differs | chat-turn.f.steps | steps saved after a reply showed under it as loose lines, and a turn with two bot messages got a second Thoughts header |

Seeds given to find_touched.py: chat-turn.f.steps (the gap row's book id).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| chat-turn.f.steps | part-1-chat/chat-turn/00-about.md | reads | seed and gap row: the trace is what the reply says it did before it answered, in order; its text holds and is kept | t.01, t.02 |
| chat-turn | part-1-chat/chat-turn/00-about.md | not touched | the thing; the fix changes only how the SDK groups a turn's messages | n/a: the fix changes only the grouping |
| feat.chat-ask.scope.trace | part-1-chat/feature-chat-ask.md | changes | added by reader: the gap row's home feature; its text is kept and the copilot must draw a reply's steps as the written planner does, in one block above the answer | t.02, t.04 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/chat/sdkThoughtsAbove.test.ts | n/a | n/a | yes | added by reader: new in this PR; runs the installed SDK's reply grouping |
| fe:clavia/chat/ThreadScreen.tsx | n/a | n/a | yes | added by reader: the written planner's reply, which draws its trace above the answer |
| fe:clavia/chat/types.ts | n/a | n/a | yes | added by reader: the written planner's trace steps, which the book's chat-turn page describes |

Also read, with no source alias: `app/package.json` (pins the SDK at 0.9.0 and lists the patch),
`app/patches/@unifyapps%2Fapp-builder-sdk@0.9.0.patch` (this PR adds the grouping change beside LB-534's
merge change), and the SDK's `dist/index-1lhhH6Rp.js` (`$G`, the grouping).

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | Steps saved before the reply sit in its Thoughts block above it, before and after this PR. | chat-turn.f.steps | fe:clavia/chat/sdkThoughtsAbove.test.ts "steps saved before the reply sit above it, as before" | yes |
| t.02 | On main, steps saved after the reply went under it as loose lines; now every step of the turn folds into one Thoughts block above its replies, also while the reply is still being written, and a turn with two bot messages keeps one block. | chat-turn.f.steps | fe:clavia/chat/sdkThoughtsAbove.test.ts "a turn with two replies keeps one Thoughts block, every step in it, above both" | yes |
| t.04 | The written planner's reply draws its trace in one block above the answer's words, which is what the feature's trace row describes. | feat.chat-ask.scope.trace | fe:clavia/chat/ThreadScreen.tsx "<Trace steps={m.steps} open={open} busy={!!m.thinking}" | yes |
| t.03 | The book's trace field names the written planner's steps; the live copilot's steps come from the SDK's thought messages, which no book row names. | chat-turn.f.steps | fe:clavia/chat/types.ts "steps: TraceStep[]" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | the grouping reads `additional.internalMessageType` on each message and writes nothing | 0 |
| used-by | grep for imports of `@unifyapps/app-builder-sdk/copilot` in app/src: every copilot in the app shares the one patched grouping, counted under shared-code (h.01) | 0 |
| history | none: the messages are the copilot's own; nothing is written | 0 |
| timer | none: the grouping runs when the messages change | 0 |
| shared-code | the patched grouping is in the SDK's copilot entry, shared by every chat | 1 |
| copy | nothing copies a message | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | shared-code | every copilot in the app | the SDK's reply grouping | node_modules, patched by bun on install | every chat now folds a turn's steps above its replies; the patch goes when the SDK fixes its own grouping | chat-turn.f.steps | fe:clavia/chat/sdkThoughtsAbove.test.ts "const dist = join(__dirname, '../../../node_modules/@unifyapps/app-builder-sdk/dist')" |

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|

None: the field says the steps are what the reply did before it answered, in order (t.01, t.02).

## 7. Already true?
Answer: no
- On main steps saved after a reply showed under it (t.02).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | The chat-turn page describes the written planner; the live copilot's Thoughts block has no row of its own. For write-prd, not this fix. | no | t.03 |
