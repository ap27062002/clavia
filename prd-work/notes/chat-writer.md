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

## 9. The six PM answers: rows 32 and 33 done, rows 34, 36 and 37 declined

I read rows 32 to 37 of `prd-work/pm/answers.md` directly. **Two of the six are mine and are
carried in. Three are not mine and I have not touched them.**

### Row 32, q.chat-is-not-stored — answered, and none of the five options was taken
`status: answered`, with the answer quoting `pm:answers.md:32`. New rule
**chat-thread.r.a-conversation-is-kept**, `status: decided`, `decision:
dec.2026-10-27.pm-is-the-reference`, sourced on two quotes from row 32. It states the requirement — a
conversation survives a reload — and says in terms that the choice of store is the developers' call,
so no option is presented as chosen. Its prose carries three things: that the delegation is part of
the answer, that nothing in the code does it yet, and what the choice of store still decides (whether
a turn gets an id, and whether a second person can ever be given access).

### Row 33, q.chat-conversation-ownership — answered
`status: answered`, quoting `pm:answers.md:33`. New rule
**chat-thread.r.only-the-starter-may-read-it**, `status: decided`, same floor decision. It carries
the second half of the answer explicitly: sharing is a grant the starter makes, so no role, seat or
membership of the legal team is a route in. And it says the grant **has no mechanism** — Share is a
message-only stub (`ThreadScreen.tsx:366`) and the presence element is empty — so the rule is met by
accident today and Share has to be built with the store, not after it.

`chat-thread.r.who-may` stays at `today` as the record of what runs, with its prose rewritten to say
it is superseded as a requirement and that the only thing protecting a conversation now is that the
list is in the reader's own page. Fourteen other pieces of prose across eight pages that treated
either door as open were rewritten; K58 is 0.

### Rows 34, 36 and 37 are not mine, and I did not do them
Every page they touch is outside what I own, and three separate rules in my brief and the plan
forbid me from touching them on my own initiative: part-4-requests is "not touched by this run",
decision pages belong to front-pages, and "no writing agent of this run edits a part-4 page,
features.md or a decision page on its own initiative".

| row | what it needs | whose |
|---|---|---|
| 37, masking dropped | a new decision page dated 2026-10-29 with a `changes` list; a forward note on `dec.2026-10-29.kept-for-ever-and-only-free-text-masked`; removal of the masking half of `obj-lb-request-activity.r.names-stay-and-free-text-is-masked`, its example, the history row, the keep rows on both part-4 things, and any screen-text row resting on it | front-pages (decision) + whoever owns part-4-requests |
| 34, no erasure path | closing `q.obj-lb-request-member-name-erasure` on `obj-lb-request-activity/00-about.md` and its keep row | part-4-requests |
| 36, keep the requester's date | a new field beside the stored one on `obj-lb-request`, and its due-source kinds row | part-4-requests |

**Rows 34, 36 and 37 have no footprint on any page of mine.** I grepped all eleven for `mask`,
`erasur` and `due-source`: the only hit was the word "mask" in `chat-turn.keep.with-its-conversation`,
and it was mine — a sentence saying there is "nowhere to mask" in this part. With masking dropped
book-wide that sentence could be read as implying masking exists somewhere, so I removed the word.
That keep row now says plainly that a reload erasing a turn is the whole of what happens to a
person's words, that the settled requirement takes that accidental erasure away and puts nothing in
its place, and that nothing anywhere takes a kept turn away.

### D3 proves the boundary
`check.py --inventory --done` gives **D3 = 3**, and the three are exactly
`q.obj-lb-request-member-name-erasure`, `q.obj-lb-request-due-source-hides-the-real-origin` and
`q.obj-lb-request-what-else-is-masked-at-completion` — rows 34, 36 and 37. D3 will stay at 3 until
part-4's owner carries them in. **D1 is 0**: both one-way doors are answered.

### INV1 is now the shape the planner flagged and nobody resolved
`--inventory` gives **INV1 = 15**, and 7 of them are my action pages: "the action is not in it" —
the inventory holds no chat action at all, because every one of its 32 actions is a backend
automation. plan-chat.md §12 predicted exactly this and said these pages "cannot carry `ours:
no-code-yet` — the code *does* have them; what it lacks is storage", and flagged it to the lead as a
shape `CONTRACT.md` does not name. **I have not added `ours: no-code-yet` to make the check pass,
because it would be a false statement on all seven pages.** It needs either a re-run of the
frontend reader so the inventory holds frontend actions, or a new front-matter key. The other 8 are
canvas-writer's 5 and three pre-existing part-4 rows. INV2, INV3 and INV4 are the open repoint
note's `legal-*` rows; plan §10.2 predicted INV4 = 6 and it is 6.

## 10. The 34-answer pass: five carried, one not mine, and what full depth adds

I matched by question id, not by line number. **Five of the six you named are defined on my pages
and are carried. `q.chat-see-all-has-no-screen` is not mine** — it is defined on
`prd/conventions/not-built-yet.md` (row 63), chat-screens-writer's, along with
`q.chat-presence-is-empty`.

| id | row | carried as |
|---|---|---|
| q.chat-apps-toggles-connect-nothing | 57 | answered, delegated; no new rule |
| q.chat-model-picker-does-nothing | 58 | answered, delegated; no new rule |
| q.chat-cost-is-invented | 59 | answered, delegated; no new rule |
| q.chat-thread-has-no-pin-unread-or-archive | 61 | answered; new decided rule chat-thread.r.pin-unread-and-archive-are-real |
| q.chat-move-to-project-says-two-things | 62 | answered; the offer withdrawn in two actions-table rows and in the dead-controls prose |

### How I wrote the four delegations
**I wrote no `decided` rule for the three pure delegations, deliberately.** A rule is a sentence
saying what the system shall do, and for the Apps menu, the model picker and what a reply shows the
PM declined to choose — so there is nothing the book may assert. Inventing a rule out of a
delegation would be the exact failure the brief warns about: a guess dressed as a rule. Instead each
question carries `status: answered` with the pm row quoted in `answer:`, saying in terms that none of
the options was taken, that the choice is open, and who holds it. The existing `today` rule stays
as the record of what runs, with a paragraph above it saying it is the thing the developers' choice
will change rather than the target.

Each of the three also records, on the row, that **the PM was shown these are things a person sees
rather than storage mechanisms and delegated them anyway** — so the delegation cannot later be read
as the distinction not having been put.

The fourth, pin/unread/archive, is different in kind: the PM chose the widest option, so there **is**
behaviour to state. `chat-thread.r.pin-unread-and-archive-are-real` is `decided` on two quotes from
row 61, says all three work and survive a reload, and delegates only how each is stored and how the
rail is sorted. Its prose notes that all three need somewhere new to live — the record has four
fields and none of them fits — so it is part of the same store choice as
chat-thread.r.a-conversation-is-kept, and that marking unread needs to know who is reading, which the
ownership answer now supplies.

### Two knock-ons I caused and may not fix
1. **K50 now blocks `conv.money.r.a-sum-under-a-cent-is-never-rounded-to-nothing`** — it is carried
   at `conflict` and the only question it waits on is `q.chat-cost-is-invented`, which is now
   answered. A delegation settles who chooses, not what is shown, so the rule names an answered
   question without having been answered. It is on `prd/conventions/money.md`, chat-screens-writer's.
   I wrote the problem onto my own page beside the question rather than touching theirs.
2. `q.chat-move-to-project-says-two-things` governs four rows, none on my pages: three control rows
   on the screens index and `feat.chat-threads.scope.into-a-project`. Their owners carry it in.

### What full depth would add to my seven action pages — for scoping, not started
`q.chat-depth` is answered full for all four features; three were written at medium. On my side the
work is not evenly spread: `chat-thread.ask` is already effectively full (17 rules), and the other
six are thinner. My estimate is **12 to 16 new rules, each with an example**, plus one boundary
question that has to be settled before any of it is written.

| page | what full depth owes |
|---|---|
| chat-thread.ask | **4 rules, and a boundary call.** The intake flow has four refusal replies this book does not state: the already-filed reply, the attach-a-file reply, and the two submit refusals (nothing said yet, and no counterparty draft). They are composed in `chatStore.ts`, which is this part's file, but they are *about* a request, which is part-4's thing. Somebody has to say whether a chat reply refusing a submit is part-1's rule or part-4's before I write it |
| chat-thread.start | 2 rules. A message that is only pills becomes a title of the pill labels and a dash (it follows from chat-thread.ask.r.pills-with-an-empty-box-still-send and nothing states it); and the home screen does not wait for its own navigation |
| chat-thread.seed | 1 rule. A template draft's handle is five random base-36 characters, so two drafts can collide, and the collision silently reopens the first conversation under chat-thread.seed.r.a-handle-already-in-the-list-is-left-alone |
| chat-thread.request-thread | 2 rules. Two presses in a row leave two conversations both named New request; and the canvas opening is an effect of the screen rather than of this action, which is currently only prose |
| chat-thread.rename | 1 rule. Renaming while the intake flow is about to write the draft's title over it — today only a sentence in the part-way row |
| chat-thread.remove | 2 rules. Deleting a conversation whose request is open in the canvas; and, once chat-thread.r.a-conversation-is-kept is built, whether the starter may delete a conversation somebody they shared it with is reading |
| chat-thread.playbook-thread | 0 new rules; its three cover the branches the code has |

Two things full depth does **not** add, and should not be scoped as though it does: the nine
message-only controls now become real under row 61, but those are control rows on the screens index
and conventions rows, not action rules; and the two flows' substance stays `not-written` for
part-2-playbooks, which no depth answer changes.

## 11. The four intake-flow refusals, classified under the ruled seam

Ruling applied: part-1 owns what the chat says and when it refuses to act; part-4 owns what a
request permits; where a refusal exists *because the request would not accept the submit*, part-1
cites part-4 with `see <id>` and does not restate the reason.

Checked each of the four against part-4's actual rules. **One of the four cites part-4. Three stand
alone, and one of those three stands alone for a reason worth knowing.**

| the reply | part-1 rule to write | cites part-4? |
|---|---|---|
| "Tell me what you need first, and I will put the request together." (`!d.type`) | the conversation refuses the submit and asks for what is needed | **yes** — `see obj-lb-request.lb-intake-create-request.r.refuses-a-bad-payload`, which refuses a payload whose title or type is missing. The reason is part-4's and has one home there |
| "This one is already with legal as RQ-nnnn." (`st.done`) | the conversation declines to act on a draft that has already produced a request, and offers to open it | **no** — stands alone. Nothing in part-4 refuses a second create, and the marker it tests is `done` on the draft store, which is this part's own `chat-thread.l.draft` target. It is a statement about a spent draft, not about what a request permits |
| "Attach their draft first — it is the one thing legal needs before it can start." (`needsDoc`) | the conversation refuses the submit until a document is attached | **no** — stands alone, and this is the interesting one. Part-4 refuses a missing title or type and **not** a missing attachment, so the backend would take this request. The refusal exists only in the browser, on a three-condition test written into the frontend, while the workspace holds a per-type checklist the conversation never reads. So there is no part-4 rule to cite, and writing this at full depth needs a call on whether the frontend's test *is* the behaviour. Filed as `f.chat-submit-refusal-ignores-the-workspace-checklist` |
| "Attaching files to a request comes with file storage, in a later phase." | the conversation has no file handling and says so | **no** — stands alone, and your guess was right. Part-4 does not refuse an attachment; it *accepts* them (`obj-lb-request.lb-intake-create-request.r.stores-each-attachment` inserts a document row per attachment), and documents are out of scope by `dec.2026-10-28.intake-documents-out`. The gap is wholly the conversation's |

One thing the seam exposes that neither side has: part-4 already carries two rules about the
conversation submitting —
`obj-lb-request.lb-intake-create-request.r.the-conversation-submits-for-real` and
`...r.conversation-stores-nothing`. They are about what the *automation* does and does not receive,
so they do not collide with the four above, which are about what the conversation *says*. Whoever
writes the depth should read those two first, because they are the nearest thing in the book to the
same subject and the K42 risk sits exactly there.

## 12. Findings: the seed collision is filed, with five others

Added a section to `prd-work/findings.md` — "For the devs, from chat-writer (2026-10-29,
part-1-chat)", following the file's own per-writer convention — holding six rows:

- **`f.chat-template-draft-handles-can-collide-and-silently-reopen`** — the one you asked for. Framed
  as the defect rather than as a missing rule: the second Create draft is handed the first draft's
  conversation, with the first counterparty's name on it, and nothing fails or warns. The book's
  `chat-thread.seed.r.a-handle-already-in-the-list-is-left-alone` is correct about the code, and that
  is precisely the problem.
- `f.chat-two-replies-can-run-at-once`
- `f.chat-playbook-turn-can-leave-a-reply-running-for-ever`
- `f.chat-submit-refusal-ignores-the-workspace-checklist` (new, from the seam check above)
- `f.chat-trace-source-six-values-are-never-produced`
- `f.chat-live-handle-counter-resets`

§6 of these notes listed four of them before they had a home; they are now in the findings file
itself rather than only here.

**Depth not started**, as instructed. The 12–16 estimate stands, with the two caveats you asked me
to keep: the nine message-only controls becoming real under row 61 are control and conventions rows,
**not** part of the 12–16, and the two flows' substance stays `not-written` for part-2-playbooks.
The one change to the estimate is that the `chat-thread.ask` block of 4 now has its seam ruled, so
it is writable — one of the four cites part-4 and three are self-contained.

