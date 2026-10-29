# canvas-writer notes (run of 2026-10-29, part-1-chat)

Pages written, and nothing else in `prd/`:

- `prd/part-1-chat/canvas/00-about.md`
- `prd/part-1-chat/canvas/open-playbook.md`
- `prd/part-1-chat/canvas/open-request.md`
- `prd/part-1-chat/canvas/close.md`
- `prd/part-1-chat/canvas/set-expanded.md`
- `prd/part-1-chat/canvas/set-version.md`
- `prd/part-1-chat/canvas/set-width.md`
- `prd/part-1-chat/kinds-canvas.md`

## 1. Ids I need from other owners

`check.py prd --changed-since origin/main` still blocks on these and on nothing else of mine. Each
one is a cross-owner id my pages name and another owner defines. I proved they are the whole of what
is left by taking a copy of the book into a scratch folder, adding a stub
`prd/screens/part-1-chat.md` with exactly the control ids below, and re-running the check scoped to
my eight pages: **K03 then held only `feat.chat-canvas` and `chat-thread.ask`, and K44, K13, K24,
K12, K29, K42 and K43 all went to 0.**

### 1.1 From chat-screens-writer, on `prd/screens/part-1-chat.md`

Thirteen control ids, spelled exactly like this. The Controls table header that check.py's K05 wants
is `id | control (words shown) | where | action | who sees it | source`.

| control id | action cell | source | note |
|---|---|---|---|
| screen.bot-turn.artifact-card | canvas.open-playbook or canvas.open-request | fe:clavia/chat/ThreadScreen.tsx:110 "onClick={() => openArtifact(a)}>" | the same control navigates away for `template`, `contract` and `doc`, so the cell may need a third branch; see q.chat-three-card-kinds-leave-the-chat |
| screen.thread-screen.artifact-shortcut | canvas.open-playbook or canvas.open-request | fe:clavia/chat/ThreadScreen.tsx:436 "onClick={() => openArtifact(a)}>" | same handler as the card |
| screen.thread-screen.request-canvas | canvas.open-request | fe:clavia/chat/ThreadScreen.tsx:319 "if (draft) openRequest(draft, pathname)" | `event: auto`; nobody clicks it |
| screen.canvas.edit-with-chat | chat-thread.playbook-thread, canvas.open-playbook | fe:clavia/artifact/ArtifactPanel.tsx:487 "onClick={editWithChat}>" | two actions, not `a or b` — see §3.1 |
| screen.canvas.close | canvas.close | fe:clavia/artifact/ArtifactPanel.tsx:680 "onClick={close}>" | the request panel's Close; the playbook header's at `:544` is the same row |
| screen.canvas.back | canvas.close | fe:clavia/artifact/ArtifactPanel.tsx:456 "onClick={doClose}>" | Back to Playbooks, only on a from-a-list canvas |
| screen.canvas.route-change | canvas.close | fe:clavia/artifact/ArtifactPanel.tsx:626 "if (o && pathname !== o.route) close()" | `event: auto` |
| screen.canvas.escape | canvas.close or canvas.set-expanded | fe:clavia/artifact/ArtifactPanel.tsx:377 "document.addEventListener('keydown', key)" | `event: auto`, keyboard. One of the two per press, never both — see §3.2. **Not in the plan's §5.2 list** |
| screen.canvas.full-screen | canvas.set-expanded | fe:clavia/artifact/ArtifactPanel.tsx:677 "onClick={() => setExpanded(!expanded)}" | the playbook header's at `:540` is the same row |
| screen.canvas.version-pick | canvas.set-version | fe:clavia/artifact/ArtifactPanel.tsx:585 "onPick={(i) => setVersion(i" | |
| screen.canvas.back-to-latest | canvas.set-version | fe:clavia/artifact/ArtifactPanel.tsx:565 "onClick={() => setVersion(null)}>" | **Not in the plan's §5.2 list** — see §3.2 |
| screen.canvas.resize | canvas.set-width | fe:clavia/artifact/ArtifactPanel.tsx:651 "tabIndex={0} onPointerDown={drag} />" | |
| screen.playbooks-list-screen.open-playbook | canvas.open-playbook | fe:clavia/screens/PlaybooksScreen.tsx:13 "if (playbookId) openPlaybook(playbookId" | `event: auto`, `other part: part-2-playbooks`. **Not in the plan** — §3.2 |
| screen.project-page.open-playbook | canvas.open-playbook | fe:clavia/projects/ProjectPage.tsx:94 "openPlaybook(it.ref, { route:" | `other part: part-8-projects`. **Not in the plan** — §3.2 |

One id I did **not** mint, because the inventory already has it:
`screen.playbook-artifact.restore-this-version` (`fe:clavia/artifact/ArtifactPanel.tsx:568`). It is
an inventory control, so K44 passes on it with `--inventory`.

**There is no naming clash, and an earlier draft of this note wrongly raised one.** `ArtifactPanel.tsx`
draws three screens, and the two prefixes name two of them rather than disagreeing about one: the
canvas frame is `screen.canvas.*` (the plan's, and the inventory names none of it), the live playbook
editor is `screen.playbook-artifact.*` (the inventory's, part-2-playbooks'), and the publish bubble
is `screen.publish-pop.*`. The split is by what a control does, not by which file holds it. Every
`screen.canvas.*` id above stands, and none of mine needs an `old_ids:` rename.

### 1.2 From front-pages

- `feat.chat-canvas` — named in my thing page's `features:`.
- the Not written rows my pages point at: part-2-playbooks (for `flash`, `idxHidden`, the playbook
  editor), part-8-projects, and the `obj-lb-playbook` table.

### 1.3 From chat-writer

- `chat-thread.ask` — `started_by` on `canvas.set-version` (`fe:clavia/chat/chatStore.ts:71`).
- `chat-thread.playbook-thread` — named in prose on `canvas/open-playbook.md`, and the other half of
  `screen.canvas.edit-with-chat`.
- `q.chat-is-not-stored` — named by `canvas.r.nothing-stores-it` and by the keep row.

## 2. One question id that two owners could both define

`q.chat-three-card-kinds-leave-the-chat` is in the plan's §7 with no owner, and the plan's §5.1 gives
the matching rule to `chat-turn` (chat-writer). **I have defined the question block on
`prd/part-1-chat/canvas/00-about.md`**, because the mismatch is a fact about the canvas's own kind
list and my brief required me to write it as a question. chat-writer must **name** it and not define
it, or K02 fires on a doubly-defined id. If chat-writer has already defined it, mine is the one to
drop; the integrator should check before the build.

## 3. What I found wrong in the plan or the brief

### 3.1 `canvas.open-playbook` is not `started_by` `chat-thread.playbook-thread`
Plan §6 says "also `chat-thread.playbook-thread` via `started_by`". It is not: `playbookThread`
(`fe:clavia/chat/chatStore.ts:258-280`) makes or finds a thread and returns its id, and never touches
`useArtifactStore`. The Edit-with-Chat handler calls the two in turn
(`fe:clavia/artifact/ArtifactPanel.tsx:357`, `:361`). So one control runs two actions, and
`started_by` on my page is `[]`.

### 3.2 The plan's list of canvas starts is short by four
Plan §5.2's "Canvas frame" group is 6 rows and §6's `started_from` cells miss these, all verified:

1. `/playbooks/:id` opens a playbook canvas on mount, full screen and from a list
   (`fe:clavia/screens/PlaybooksScreen.tsx:13`). The brief named it; the plan's §6 row for
   `canvas.open-playbook` does not.
2. A project page's item does the same (`fe:clavia/projects/ProjectPage.tsx:94`). Also named in the
   brief, missing from the plan's §6.
3. **Escape** starts `canvas.set-expanded` **or** `canvas.close` — one of the two per press and
   never both, because the handler is a single branch:
   `fe:clavia/artifact/ArtifactPanel.tsx:374 "if (expanded && !open.fromList) setExpanded(false)"`
   and `fe:clavia/artifact/ArtifactPanel.tsx:375 "else doClose()"`. The screens cell is therefore
   `canvas.close or canvas.set-expanded`, not `canvas.close, canvas.set-expanded`. Not a row in
   §5.2 at all. **Corrected on 2026-10-29**: an earlier draft of this note read the branch as two
   writes, which came from the brief this agent was given; both rules on the pages
   (`canvas.close.r.escape-closes-only-a-playbook` and
   `canvas.set-expanded.r.escape-leaves-full-screen-on-a-playbook`) always stated it as a branch, so
   nothing in the book carried the wrong reading.
4. **Back to latest** in the older-version banner writes `canvas.set-version`
   (`fe:clavia/artifact/ArtifactPanel.tsx:565`). Not a row in §5.2.

So the plan's §10.1 figure of 65 control ids for part-1 is low by at least these four, and the
"Canvas frame | 6" row is really 8 plus the two other parts' rows.

### 3.3 The brief's `idxHidden` question, answered
The brief asked me to establish whether `idxHidden` has a consumer. **It does, and it is not in the
canvas frame.** `fe:clavia/playbooks/PlaybookView.tsx:148` reads it, `:446` and `:837` draw from it,
and two controls write it: Hide Clause List (`:460`) and Show Clause List (`:842`). It is one value
for the whole app, not one per playbook, exactly as its own comment says
(`fe:clavia/artifact/artifactStore.ts:26 "Hides the clause list on every playbook"`), and nothing
puts it back when a canvas closes. Written on the thing page under the Fields table and carried by
`canvas.r.the-width-and-the-hidden-clause-list-outlive-it`. The field and its write stay
`not-written: part-2-playbooks`, as the plan has them.

### 3.4 The brief's state list for `useArtifactStore` is right, and `OpenArtifact` has five fields
The brief listed `open`, `expanded`, `width`, `flash`, `idxHidden` — correct. What it did not say is
that `OpenArtifact` itself carries five fields, `kind`, `id`, `vi`, `route` and `fromList`
(`fe:clavia/artifact/artifactStore.ts:7-17`), and `fromList` is load-bearing: it decides the back
arrow, where Close goes, and whether the full-screen control is drawn at all. My Fields table is
seven rows for that reason.

### 3.5 `ArtifactPanel.tsx` is 690 lines, and line 365 is dead
`if (open.fromList) return editWithChat()` inside `toggleFull`
(`fe:clavia/artifact/ArtifactPanel.tsx:365`) cannot run. Both ways of opening from a list set full
screen on at the same moment (`PlaybooksScreen.tsx:13`, `ProjectPage.tsx:94`), the full-screen
control is drawn only when `!(fromList && expanded)` (`:347`, `:539`), and the only three calls that
put full screen off are each guarded by `!open.fromList` or change which kind is open (`:366`,
`:374`, `artifactStore.ts:47`). So a from-a-list canvas is always full screen, its full-screen
control is never drawn, and the branch is unreachable. Written as
`canvas.set-expanded.r.a-playbook-opened-from-a-list-can-never-leave-full-screen` with
`q.canvas-a-list-canvas-can-never-leave-full-screen`.

### 3.6 A finding I chased and dropped, so nobody chases it again
I expected a request canvas to be openable beside a conversation that is **not** its own, which would
have made the panel's Submit (`fe:clavia/artifact/ArtifactPanel.tsx:676`, which rebuilds the thread
id from the draft id rather than reading `open.route`) post into a conversation that is off the
screen. It cannot happen: the only `request` card in the app is made at
`fe:clavia/chat/chatStore.ts:95` with `href: /chat/${threadId}` for the thread it is already on, so a
request card never leaves its own conversation. Said as a `match: yes` screen-text row on
`canvas/open-request.md` rather than as a question.

## 4. New findings rows for `prd-work/findings.md`

Whoever owns findings should carry these across. The first is the brief's own filed defect, recorded
with the canvas's half of it; the other three are new.

| id | kind | what |
|---|---|---|
| f.chat-playbook-flow-writes-the-seed-beside-a-live-canvas | code | already in the plan's §13. The canvas's half, which the plan does not have: the turn also calls `setVersion(null)` (`fe:clavia/chat/chatStore.ts:71`), so the frame is put back to a "latest" that does not hold the change the turn has just claimed. Carried as `canvas.r.the-playbook-panel-is-live-and-the-chat-beside-it-is-not` (status `conflict`) and `canvas.set-version.r.the-chat-puts-it-back-to-the-latest` (status `conflict`) |
| f.canvas-toggle-full-has-a-dead-branch | code | `fe:clavia/artifact/ArtifactPanel.tsx:365 "if (open.fromList) return editWithChat()"` cannot run; §3.5 traces why. Delete it, or draw the control it was written for |
| f.canvas-resize-separator-answers-no-key | code | the separator is given `tabIndex={0}`, `role="separator"` and the name Resize artifact panel, and the only handler on it is `onPointerDown` (`fe:clavia/artifact/ArtifactPanel.tsx:651`). A person working without a pointer is told the canvas resizes and has no key that resizes it. `q.canvas-the-resize-line-answers-no-key` |
| f.canvas-escape-is-registered-every-render | code | the Escape effect at `fe:clavia/artifact/ArtifactPanel.tsx:370-379` has no dependency array, so the listener is removed and added again on every render of the playbook canvas. Harmless today and not written as behaviour; recorded because it is the kind of thing that stops being harmless |
| f.canvas-hides-the-clause-list-for-every-playbook | code | `idxHidden` is one value for the whole app and is never put back when a canvas closes (§3.3), so hiding the clause list on one playbook hides it on the next, on a canvas nobody has hidden it on. Behaviour belongs to part-2-playbooks; the frame's share of it is `canvas.r.the-width-and-the-hidden-clause-list-outlive-it` |

## 5. End-of-life cells and K53

Both of my link rows answer every end-of-life cell from one rule,
`canvas.r.the-frame-never-checks-what-it-points-at`: the canvas keeps the handle and the panel finds
out when it next draws. The playbook's own `delete` and `archive` pages are part-2-playbooks and are
not written, so K53 has nothing to compare yet. **When part-2 is written, its
`obj-lb-playbook.delete` and `obj-lb-playbook.lb-playbook-archive-archive` ripple rows for
`canvas.l.playbook` must both answer `keep`**, or one of the two sides has to change.

`canvas.l.request-draft`'s target is not an inventory thing and not a stored record at all — it is a
`RequestDraft` in `useDraftStore`. The `to` cell says so rather than naming a thing id.

## 6. Nothing on my pages is `decided`

`prd-work/pm/answers.md` has no row about the chat, so no rule of mine carries a decision. The PM's
request is quoted on exactly one rule, `canvas.r.the-canvas-follows-the-flow`, with status `unknown`
and the question that has to be answered before it can hold.

## 7. Review round 1 — the five findings against my pages, and what I did

`prd-work/review/chat-round-1.md`. The coordinator's message said one finding was mine; the review
has **five**. Read the review, not a summary of it — which is what the review itself says about this
run's six summary-borne errors.

| finding | blocking | page | what I changed |
|---|---|---|---|
| r1.05 | yes | `open-playbook.md` `r.a-list-opens-it-full-screen` | the clause "the control that would otherwise shrink the canvas offers the conversation instead" is replaced by "the full-screen control is not drawn at all — Edit with Chat is drawn in its place, as a separate control of its own". Two sources added, `:539 "{!full && ("` and `:486 "{full && ("`, and a paragraph saying the two controls **swap** rather than change jobs, pointing at `canvas.set-expanded.r.a-playbook-opened-from-a-list-can-never-leave-full-screen`. The two pages now agree; the example on this page was already right |
| r1.06 | yes | `00-about.md` `canvas.x.on-a-narrow-window-it-covers-the-conversation` | the false line "the resize separator takes no pointer" is gone. The example now says the separator **keeps** the pointer at this width, that a drag can be started, and that the drag changes nothing visible because the narrow layout does not read the dragged width |
| r1.22 | yes | `set-version.md` | the restore half of `r.back-to-latest-and-a-restore-both-clear-it` is narrowed to a restore "that finishes without failing", and a new rule carries the failure path: `canvas.set-version.r.a-restore-that-fails-leaves-the-older-version-on-screen`, `today`, sourced on `:428`, `:437`, `:438`, with its own example and a `match: no` screen-text row. The early refusal at `:417` is written in the prose under the first rule |
| r1.23 | no | `00-about.md` `r.the-frame-never-checks-what-it-points-at` | "only its kind, its handle and the page" is replaced by all five fields of `OpenArtifact`, and "says on screen when there is none" by the three messages the panel really has. A paragraph now names the four outcomes (`:604`, `:610`, `:612`, and drawing the playbook) and says plainly that a failed read and a missing record are told apart. The field id is `canvas.f.vi`, not `canvas.f.version` as the review has it |
| r1.24 | no | three pages | the substring quote `fe:clavia/clavia.css:1443 ".split { pointer-events: none; }"` stays, because the parser cannot carry a quote with a `"` in it, but it can no longer be read as universal: it is dropped entirely from the narrow-window rule, which it never supported, and on `set-expanded.md` and `set-width.md` a paragraph beside it names both selectors and both states |

**The pointer-events rule, written down once so it is not misread again.** The separator loses the
pointer in exactly two states, by two selectors spread over `fe:clavia/clavia.css:1442-1443`: the
canvas closed, and the canvas full screen. With the canvas open and not full screen it keeps the
pointer — **including on a window under 1000 pixels**, where the conversation is hidden by the
columns alone (`fe:clavia/clavia.css:1517`). So the narrow-window rule is about layout and not about
the pointer, and `canvas.set-width.r.the-line-takes-no-pointer-with-nothing-open-or-while-full-screen`
names its two states in its own title for the same reason.

The review also confirms what §3.5 of these notes reported and what
`canvas.r.the-playbook-panel-is-live-and-the-chat-beside-it-is-not` says: the panel is live
(r1.08). `ArtifactPanel.tsx:242`, `:265`, `:393`, `:423` run real callables and
`usePlaybookEditor.ts:170-225` writes clause records, so "the whole surface makes no request of any
kind" was false on front-pages' feature page and is theirs to narrow. Nothing on my pages claimed it.

## 8. The PM's answers, carried 2026-10-29

Found by id in `prd-work/pm/answers.md`, not from a summary. Three rows are mine — lines 65, 66 and
70 — and `grep` confirms **no row** names `q.chat-three-card-kinds-leave-the-chat` or
`q.canvas-a-list-canvas-can-never-leave-full-screen`, so both are left open and untouched, and D3
does not want them.

All three answers are carried the same way, which is the shape the action-page-writer card and
`CONTRACT.md` give for a PM answer row: `status: decided`, `decision:
dec.2026-10-27.pm-is-the-reference`, and a `pm:answers.md:<line>` quote. That decision is
`reference: [pm]` with `changes: []`, so R16, D2 and K68 skip it and K46 only asks that every rule
naming it quotes a `pm:` source — which all three new rules do. **I wrote no decision page**: none is
mine to write, and the floor decision already carries this shape.

| question | answer | new `decided` rule | kept as the record of today |
|---|---|---|---|
| q.canvas-playbook-panel-and-the-chat-read-two-stores | the conversation and the panel work on the same records; which store is the data layer's part | `canvas.r.the-chat-and-the-panel-must-work-on-the-same-records` (00-about) | `canvas.r.the-playbook-panel-is-live-and-the-chat-beside-it-is-not` and `canvas.set-version.r.the-chat-puts-it-back-to-the-latest`, both moved from `conflict` to `today` |
| q.canvas-escape-is-playbook-only | Escape closes nothing; Close is the only way out. **Not the recommended option** | `canvas.r.escape-answers-nothing` (00-about) | `canvas.close.r.escape-closes-only-a-playbook` and `canvas.set-expanded.r.escape-leaves-full-screen-on-a-playbook`, both still `today` |
| q.canvas-the-resize-line-answers-no-key | arrow keys move the line a step, Home and End to each limit | `canvas.set-width.r.the-keyboard-moves-the-line` | `canvas.set-width.r.the-line-can-be-reached-by-the-keyboard-and-not-used-by-it`, still `today` |

Why the two `conflict` rules had to move: K50 blocks a `conflict` rule whose questions are all
answered. They are now `today`, each naming the decision (K57) with a `pm:` quote beside their code
quotes, so K48 still holds — a `today` rule may not rest on `pm:` alone. The two conflict rows in
section 13 of the thing page are **kept**, each with a dated sentence saying what the answer settles;
that is the pattern part-4 set with `obj-lb-request-activity.conflict.history-personal`, and K57
skips conflict rows.

**What I deliberately did not write.** The two-stores answer names no store, so neither does the
rule — and the book must not read the PM's silence as a choice of either the live records or the
seed. The keyboard answer names no step size, so the rule names none (R22 would catch an invented
number anyway). And `canvas.r.escape-answers-nothing` records that it was **not** the recommended
option, with the reason the PM's choice answers the same complaint without adding a second way out.

### 8.1 For chat-screens-writer: the `screen.canvas.escape` row

Under `canvas.r.escape-answers-nothing` the key is to answer nothing on either kind, so that row's
action cell — `canvas.close or canvas.set-expanded`, which is right for today — is a record of
behaviour on its way out. It needs the same treatment my two Escape rules got: kept as what the code
does, pointing at the decided rule. **I have not touched their page.**

### 8.2 For the lead: INV1 fires on all thirteen part-1 action pages, six of them mine

`check.py prd --inventory prd-work/repoint/inventory.json --done` reports
`INV1 block 15`: my six canvas actions, chat-writer's seven, and three pre-existing part-4 rows of a
different kind (`is not in its inventory row`). The message on all thirteen part-1 rows is
`... is not in the inventory (the action is not in it)`.

This is exactly the shape `prd-work/plan-chat.md` §12 flagged to the lead and nothing new: the
inventory's 32 actions are all backend automations, the chat calls none of them, and every part-1
action is a frontend write with a real frontend start. **I have not put `ours: no-code-yet` on my
pages and the lead should not either** — the code does have these six actions, so the key would be a
false statement, and R23 would then list them as silently skipped. What is needed is a shape
`CONTRACT.md` does not yet have: an action the code has and the inventory does not.

INV2 (15), INV3 (14) and INV4 (6) are the `legal-*` rows the open repoint note owns, and INV4's 6
matches plan §10.2's prediction exactly. K36 (25) is `build.py` not yet run, which is the
integrator's step.
