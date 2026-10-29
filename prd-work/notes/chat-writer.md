# chat-writer notes (run of 2026-10-29, part-1-chat)

Pages written, and nothing else touched:

- `prd/part-1-chat/chat-thread/00-about.md`
- `prd/part-1-chat/chat-thread/start.md`, `ask.md`, `seed.md`, `request-thread.md`,
  `playbook-thread.md`, `rename.md`, `remove.md`
- `prd/part-1-chat/chat-turn/00-about.md` (no action pages, as §3.2 of the plan requires)
- `prd/part-1-chat/kinds-trace-source.md`, `prd/part-1-chat/kinds-chat-artifact.md`

## 1. Ids I needed and did not find, in the plan or the inventory

The plan's §5.2 is the one id list, and it names control ids in prose rather than as ids for five
of the seven `started_from` refs. These are the ids I used; **chat-screens-writer owns every one of
them** and must define them on `prd/screens/part-1-chat.md`, with the `fe:` quote beside each, or
rename them and tell me.

| id I used | the control | source I read it from | which part's screen it is on |
|---|---|---|---|
| screen.home-screen.send | the home screen's send | fe:clavia/home/HomeScreen.tsx:22 | part-1 |
| screen.composer.send | the box's send, in both shapes | fe:clavia/chat/Composer.tsx:526 | part-1 |
| screen.composer.model | the model button | fe:clavia/chat/Composer.tsx:487 | part-1 |
| screen.composer.apps | the Apps cascade, and its "{n} connected" | fe:clavia/chat/Composer.tsx:463 | part-1 |
| screen.bot-turn.suggestion | a suggestion under a reply | fe:clavia/chat/ThreadScreen.tsx:190 | part-1 |
| screen.title.rename | Rename in the title menu | fe:clavia/chat/ThreadScreen.tsx:276 | part-1 |
| screen.thread-rename.commit | the name box, saved on Enter or on blur | fe:clavia/chat/ThreadScreen.tsx:248 | part-1 |
| screen.title.delete | Delete in the title menu | fe:clavia/chat/ThreadScreen.tsx:286 | part-1 |
| screen.vault-page.ask-clavia | Ask Clavia on a vault | fe:clavia/vault/VaultPage.tsx:293 | **part-6-vault, not written** — an `other part:` row |
| screen.vault-file.ask-clavia | Ask Clavia on one file | fe:clavia/vault/VaultPage.tsx:327 | **part-6-vault, not written** |
| screen.project-page.chat | a chat inside a project | fe:clavia/projects/ProjectPage.tsx:45 | **part-8-projects, not written** |
| screen.template-page.create-draft | Create draft on a template | fe:clavia/templates/TemplatePage.tsx:264 | **part-3-templates, not written** |
| screen.canvas.edit-with-chat | the canvas's own Edit-with-chat button | fe:clavia/artifact/ArtifactPanel.tsx:487 | part-1 (see §4 below) |

Two refs I did **not** have to invent, because part-4's screens page already defines them:
`screen.intake-list.new-with-ai` (line 88) and `screen.request-artifact.submit` (line 199). So is
`screen.request-page.ask-clavia` (line 170) — see §4.

Feature ids I named in front matter and do not own: `feat.chat-ask`, `feat.chat-threads`,
`feat.chat-flows`. `front-pages` defines them on `part-0-front/features.md`.

## 2. Questions: how I split the ten, and one collision already found

`canvas-writer` had already defined **q.chat-three-card-kinds-leave-the-chat** on
`part-1-chat/canvas/00-about.md` by the time I ran a check, so I removed my copy and point at
theirs. Its `blocks` list does not name my rows; whoever reconciles should add
`chat-turn.r.three-card-kinds-leave-the-chat`,
`chat-turn.conflict.the-contract-card-points-at-a-handle-nothing-answers`,
`kind.chat-artifact.template`, `kind.chat-artifact.contract` and `kind.chat-artifact.doc` to it.

The five I define, on the page of the first row each blocks:

| question | where I wrote it | door |
|---|---|---|
| q.chat-is-not-stored | chat-thread/00-about.md | **one-way** |
| q.chat-thread-has-no-pin-unread-or-archive | chat-thread/00-about.md | two-way |
| q.chat-model-picker-does-nothing | chat-thread/ask.md | two-way |
| q.chat-apps-toggles-connect-nothing | chat-thread/ask.md | two-way |
| q.chat-cost-is-invented | chat-turn/00-about.md | two-way |
| q.chat-move-to-project-says-two-things | chat-turn/00-about.md | two-way |

Three of the plan's ten are **not mine and I did not write them**: `q.chat-depth` (features.md,
`front-pages`), `q.chat-see-all-has-no-screen` and `q.chat-presence-is-empty` (both block only
screen control rows, so `chat-screens-writer`'s). If nobody writes those three, the plan's ten are
not all asked.

Nothing I wrote is `decided`. `prd-work/pm/answers.md` has no chat row, so there was nothing to
carry in.

## 3. What the check says, and why it is not clean

`check.py prd --changed-since origin/main` has three non-zero blocking counts, and **every item
that comes from my pages is an id another owner has not written yet**:

- **K03** — `feat.chat-ask`, `feat.chat-threads`, `feat.chat-flows` (front-pages) and the eight
  part-1 control ids in §1 (chat-screens-writer).
- **K44** — the same control ids, as `started_from` values on my seven action pages.
- **K13** — all seven of my actions, because K13 counts a start only from a screen control row, a
  kind row or an actor row, and the screens page that would carry those rows is not written.

So the gate cannot be clean for an owner whose pages are written before the screens page: K13 in
particular can only pass once `prd/screens/part-1-chat.md` exists with an action cell naming each of
my seven actions. The plan's wave order (thing pages in wave 1, action pages in wave 2, the screens
page in wave 3) guarantees this window. It is not a defect in what I wrote; it closes when
chat-screens-writer and front-pages land. The rest of the blocking items in a full run are
canvas-writer's own sources and `K36`, which only a `build.py` run clears.

**Two kinds pages of mine will stay in K29 until canvas-writer's pages are complete**:
`kind.chat-artifact.playbook` calls `canvas.open-playbook` and `kind.chat-artifact.request` calls
`canvas.open-request`. Both existed when I checked.

## 4. Where I found the plan wrong

1. **§9.2 is wrong.** It says `screen.request-page.ask-clavia` "is missing from part-4's screens
   page" and proposes two ways to add it. It is already there:
   `prd/screens/part-4-requests.md:170`, with its own `fe:` quote and `no action: navigates to a
   chat thread on Enter`. So §9.2's whole item is moot; I cited the existing id and nobody needs to
   touch part-4.
2. **§5.1's action cell for a kinds row is the wrong shape.** It says three card kinds take
   `no action: navigates away, see …`. `no action: <reason>` is the **screens** page's shape; K29
   requires a kinds row to name actions that exist or to say `n/a: <reason>`. I used `n/a:`.
3. **§5.2 misses the control that starts `chat-thread.playbook-thread`.** It lists the playbook
   header's back, full-screen, close and version-history, and resolves Edit-with-chat into the
   full-screen toggle's second behaviour. There is a button of its own:
   `fe:clavia/artifact/ArtifactPanel.tsx:487 "title=\"Open the conversation and change this\""`,
   whose `onClick` is `editWithChat`. That is the control, and `ArtifactPanel.tsx:363 toggleFull` is
   a second, indirect way in.
4. **§5.4's quote for the fallback is one line out.** The sentence "Nothing in our playbooks or
   vaults answers that directly." is `planner.ts:222`, not `:221`.
5. **A template conversation's handle is random, not counted.** §5.3 writes it as
   `tpl-ses-<uid>`; `pbUid` is `Math.random().toString(36).slice(2, 7)`
   (`fe:clavia/data/playbookStore.ts:12`), so nothing in the handle says which draft it is. I wrote
   the rule as five random characters.
6. **`chat-thread.f.id`'s `stored as` is deliberately written as `` `id` on `Thread` ``** rather
   than as `` `id` ``. K62 compares every field across things that share a stored name, and
   `canvas.f.id` is a pointer with link rows while this one is a bare handle, so the two would have
   blocked on type and "holds ids of". Worth saying in the change note rather than leaving as a
   puzzle.
7. **§7's `q.chat-cost-is-invented` rests on a false fact, which I carried onto four rows before
   fixing it.** The plan says the two cost tiers `opus` and `sonnet` "name none of the six models
   offered". `sonnet` **is** one of the six (`fe:clavia/chat/Composer.tsx:89 "sonnet', n: 'Claude Sonnet 5'"`);
   only `opus` is offered nowhere. The true version is the worse one, because the cheaper tier is the
   one named after a model a person can pick while the pick reaches nothing, so a short question
   answered at the cheap tier confirms a belief that was never true. The fact now has one home,
   `conv.money.r.nothing-meters-a-money-figure-in-the-chat`; my rule and my two questions point at it
   instead of restating it, because K42 blocks the repeat.

## 5. Two facts the plan did not have, which changed what I wrote

1. **The refusal while a turn runs is in the box, not in the action.** `ThreadScreen.tsx:417-419`
   guards the composer; `onAsk` at `:321-324`, which every suggestion goes through, has no such
   guard, and a reply's suggestions are not cleared when a later turn starts. So an older reply's
   suggestion is taken while a reply is running, and two replies then draw into two positions of
   one list at once. Written as
   `chat-thread.ask.r.a-suggestion-is-not-refused-while-a-reply-runs`, and the toast's own text
   gets `match: no`.
2. **A suggestion whose words are "Open RQ-nnnn" never becomes a turn.** `ThreadScreen.tsx:322-323`
   tests the words of the suggestion and navigates to `/intake/:key` instead of asking. The intake
   flow is what produces those words (`chatStore.ts:116`), so the one route out of a chat into
   Intake is a string test on a reply's own text.

## 6. For the findings file

Plan §13's five rows all hold, with these corrections and additions:

- `f.chat-project-and-template-threads-have-no-flow` — confirmed, named on
  `chat-thread.ask.r.a-project-or-template-conversation-has-no-flow`.
- `f.chat-thread-meta-is-a-literal` — confirmed, named on
  `chat-thread.r.meta-is-the-word-now-for-ever`. The five seeds read `12m`, `40m`, `2h`, `5h`, `1d`.
- `f.chat-artifact-card-links-a-wrong-handle` — confirmed and written as
  `chat-turn.conflict.the-contract-card-points-at-a-handle-nothing-answers`.
- **New: `f.chat-two-replies-can-run-at-once`** — §5 item 1 above. A suggestion bypasses the busy
  guard, so two timed runs patch two positions of one conversation together. Nothing cancels either.
- **New: `f.chat-trace-source-six-values-are-never-produced`** — `read`, `edit`, `drive`, `gmail`,
  `slack` and `teams` are declared, labelled and given icons, and no written turn anywhere in the
  app produces one. Marked `planned` on `kinds-trace-source.md`.
- **New: `f.chat-live-handle-counter-resets`** — `liveN` is a module variable
  (`chatStore.ts:43`), so `live-1` is handed out again after every reload and an address copied from
  the bar can open a different conversation on the next visit.

## 7. Review round 1: what I changed, and one reviewer sub-claim that is wrong

All eleven blocking rows against me are fixed, plus the four non-blocking ones. The coordinator's
message named four of the eleven; the file named eleven, so I worked from the file.

| row | fix |
|---|---|
| r1.01 | `screen.title.rename` is **out** of `chat-thread.rename`'s `started_from`; the action's only start is `screen.thread-rename.commit`. New rule `chat-thread.rename.r.the-menu-item-only-opens-the-box` plus a screen-text row with `match: no`, and the thing page's `update` verb row now cites the commit line instead of the menu label |
| r1.07 | `STARTS` holds three, not four. Fixed in the rule, the intro and the scenario, and `requestDraft.ts:21` added as a source so the count is now carried by a quote |
| r1.09 | `chat-thread.r.who-may` dropped from `q.chat-is-not-stored`'s `blocks` and given a question of its own, **`q.chat-conversation-ownership`** — a second one-way door, for the same irrecoverability reason |
| r1.10 | browser-local persistence added as the first option, with what it does and does not buy |
| r1.11 | the false cost sentence replaced by an exists / does-not-exist split, naming the planner, the cost chip, the canvas frame, the three flows, the six prefixes and the control bindings as unpriced under every option |
| r1.13 | `q.chat-move-to-project-says-two-things` now blocks the four rows its answer governs, not the `today` code fact |
| r1.14 | that question's default is now "take the picker out", which can be carried out under the door's `wait` |
| r1.15 | the tier test in its `ask` is now "a card **or** more than four claimed rows" |
| r1.16 | `titleFor`: upper-casing happens to every title, and the part-word is dropped only when the first 38 characters hold a space |
| r1.17 | new rule `chat-thread.ask.r.a-playbook-turn-with-no-playbook-leaves-the-reply-running-for-ever` — the empty reply is pushed before dispatch, so this path leaves a reply spinning and the box refuses for ever after |
| r1.18 | new rule `chat-thread.ask.r.pills-with-an-empty-box-still-send` |
| r1.19 | the model rule now says the menu is absent altogether in a project's ask box |
| r1.20 | the cost rule no longer says "each time it is drawn"; it is worked out once and kept, recomputed only while running |
| r1.21 | `cost.ts:22`, `:25`, `:26` and `:27` added, so every number the prose prices is now carried by a quote |
| r1.25 | fifteen and a half seconds, not fourteen |
| r1.26 | the rule now says "whose own set has not been pressed before", and the prose bounds concurrency by earlier replies with an unpressed set |
| r1.31 | the who-may rule's brace quote replaced by the four field lines, which is what carries the absence |

**One sub-claim in r1.18 is wrong, and I did not write it in.** It says the Web search and Deep
research ticks "are never joined into the text either way". They are: `Composer.tsx:158` folds them
into `sorted` as `src` pills, and `:240` joins every label in `sorted`, so ticking Web search puts
the words `Web search` into the message. I wrote that as the correction, with both lines quoted. The
rest of r1.18 — pills with an empty box sending as `<labels> — ` — is right and is now a rule.

**And one thing in the coordinator's message is not on my pages.** The 26-reaching-an-action count
is on `prd/screens/part-1-chat.md`, which is chat-screens-writer's; neither of my thing pages states
a control count. My `chat-turn` page says only that five controls act on one turn by itself, which
the reviewer did not challenge.

**Two new one-way doors now, not one.** `q.chat-conversation-ownership` is deliberately one-way: a
conversation stored with no record of who started it cannot be given an owner afterwards. That is
worth the lead's attention, because it means two doors have to be answered before the first
conversation is written, and `D1` will now report both.

## 8. Round-1 follow-up: the four reported outstanding, and a citation audit

**r1.01, r1.10, r1.21 and r1.25 were already fixed when they were reported outstanding.** Verified
on disk: `rename.md:8` is `started_from: [screen.thread-rename.commit]`; no page of mine cites
`usePlaybookEditor.ts` any more; `cost.ts:22`, `:25`, `:26`, `:27` are on the cost rule; and both
`fourteen`s are `fifteen and a half`. chat-screens-writer was reading a pre-fix snapshot.

**The sonnet claim is still live, on a page that is not mine.**
`prd/part-1-chat/feature-chat-ask.md:27` (`feat.chat-ask.scope.cost`, front-pages') still says the
rate table's "tier names match none of the models the picker offers". `sonnet` is one of the six
(`fe:clavia/chat/Composer.tsx:89`). Mine are all corrected; this one needs front-pages.

**`conv.money.r.a-sum-under-a-cent-is-never-rounded-to-nothing` added to
`q.chat-cost-is-invented`'s `blocks`**, with a paragraph saying why it is a real dependency: the
first two options retire the rule along with the breach, the last two leave it standing and make the
breach a developer's defect.

### Citation audit (asked for after r1.10)
Every `alias:path:line "quote"` on my eleven pages, mechanically extracted: **25 distinct files, all
of which exist, and all of which I opened before citing.** The `usePlaybookEditor.ts:119` quote was
the only one written from a description of the code rather than from the line, and it is gone.

I also re-ran r1.31's shape — a structural quote carrying a behavioural claim — across every rule
block of mine rather than only the row the reviewer named. **No rule block rests entirely on
structural quotes.** But the bare brace `export interface Thread {` was carrying an *absence* claim
in three more places the review did not flag (the `archive` and `move` n/a rows in the actions table,
and the conflict row) plus the States prose. All four now cite the four field lines
(`types.ts:82`, `:83`, `:85`, `:86`), which is what actually shows the record has nowhere to put a
pin, an unread mark or an archive. That is r1.31 fixed at the four other places it occurred, not
just the one.

