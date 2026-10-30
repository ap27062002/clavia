# front-pages notes (2026-10-28)

Way 2, part-4-requests only. The PM team is the reference (`dec.2026-10-27.pm-is-the-reference`).

## What I wrote
- `prd/part-0-front/overview.md`, `glossary.md`, `actors.md`, `features.md`, `goals-duties-cost.md`
- `prd/part-4-requests/feature-intake-list.md`, `feature-intake-submit.md`, `feature-intake-triage.md`,
  `feature-intake-work.md`, `feature-intake-requester-view.md`, `feature-intake-documents.md`
- One added paragraph in `prd/README.md` (the four alias rows are untouched)
- New rows in `prd-work/findings.md`

## Ids I invented, for the planner to keep
Features: `feat.intake-list`, `feat.intake-submit`, `feat.intake-triage`, `feat.intake-work`,
`feat.intake-requester-view`, `feat.intake-documents`.

Actors: `actor.requester`, `actor.lawyer`, `actor.legal-admin`, `actor.clavia`, `actor.channel`,
`actor.link-guesser` (attacker).

Targets: `target.intake-list-page`, `target.intake-search-pause`, `target.intake-acknowledge`.
Duties: `duty.intake-keep-request`, `duty.intake-note-never-reaches-requester`.
Cost: `cost.intake-first-pass`.

Questions: `q.intake-depth`, `q.intake-documents-in-or-out`, `q.intake-prototype-is-the-target`
(all on `features.md`), `q.intake-keep-years`, `q.intake-due-date-winner`
(both on `goals-duties-cost.md`).

## Screen control ids the journey tables name
These are the exact ids the screens-page owner has to define, from `fe:` quotes. Nothing else in my
pages depends on how they are grouped.

`screen.intake-list`: `.view`, `.filter-type`, `.search`, `.page-next`, `.row-open`,
`.row-complete`, `.assignee-reroute`, `.new-request`, `.new-with-ai`.
`screen.request-form`: `.counterparty`, `.submit`.
`screen.request-artifact`: `.answer`, `.submit`.
`screen.request-page`: `.status`, `.tab-summary`, `.tab-docs`, `.say-kind`, `.say`, `.ask-clavia`,
`.check-all`, `.dots-reroute`, `.dots-check`, `.dots-requester-view`, `.version`, `.download`
(`.download` is already in the inventory, marked browser only).
`screen.requester-portal`: `.open`, `.send-answer`, `.exit`.

## Why the feature cut came out this way
The inventory has five live intake actions. I did not cut features to match them one for one: a
feature is a job somebody has, and two of the five actions (`route_request`, `check_details`) are
one job — triage — while `change_status` is reached from two jobs, the list and the request page.

- `feat.intake-list` — one write (`change_status` from the row menu), everything else a read.
- `feat.intake-submit` — `create_request`. The only feature with an action that does not exist on
  one of its two paths (see `f.ai-path-never-reaches-the-automation`).
- `feat.intake-triage` — `route_request` and `check_details`. The routing RULE record and the
  CHANNEL record are part-9; the action that runs the rules is here, as the PM decided.
- `feat.intake-work` — `change_status` and `post_activity`.
- `feat.intake-requester-view` — `post_activity` only, from the requester's side.
- `feat.intake-documents` — proposed out; no action of its own.

The per-request-type required-details checklist stayed on `feat.intake-triage` (PM decision 3):
`check_details` writes `OBJ_lb_request`, so the checklist shapes the request record.

## Wave 2 (2026-10-28): the 15 screen-control renames

`prd/screens/part-4-requests.md` is the authoritative control list, not the map in `plan.md` §8. The
two agree on all 15 renames; every target id was checked against the screens page before use. Three
places where the screens page settled something the map did not:

1. `screen.request-page.status` → the map says `screen.request-page.status-button`, and that row's
   action cell is `no action: opens the status menu, whose options are screen.intake-list.status-option`.
   The rename alone would have left the journey with no step reaching `change_status`. The step table
   now has two rows: open the menu (`status-button`, n/a) and pick a status
   (`screen.intake-list.status-option`, `change_status`). Cancelled is its own control,
   `screen.request-page.status-option-cancelled`.
2. `screen.requester-portal.open` → `screen.request-page.more-requester-view`. Taken literally this
   left the requester-view page with two journey steps naming one control, because `step.preview`
   already used the id that `dots-requester-view` renames to. The two are merged into one
   `feat.intake-requester-view.step.preview`, whose text says legal reaches the page from the
   request's menu and the requester from the link in the acknowledgement. No control id is lost.
3. `screen.request-artifact.submit` kept its id, but the screens page gives it
   `no action: sends the words Submit the request into the chat thread`, not `create_request`. My
   journey step's action cell was wrong and is now `n/a:`, pointing at
   `feat.intake-submit.scope.ai-path-writes-nothing-real`. Only the form path reaches the automation.

`screen.request-artifact.answer` was deleted, not renamed: the step row for answering Clavia's
questions is gone from `feature-intake-submit.md`.

## Wave 2: target controls now in the journeys

`dec.2026-10-28.prototype-is-the-target` made the prototype's controls targets, and wave 1 wrote four
target action pages (`obj-lb-request.follow`, `.delete`, `.assign`, `.add-stakeholder`). The journey
tables now reach all four: `screen.intake-list.row-follow`, `.row-delete` and `.assignee-option` on
the list, and `screen.request-page.assignee-option`, `.add-stakeholder`, `.more-delete` and
`.status-option-cancelled` on the request page, plus `screen.requester-portal.tracker-step` on the
requester view. The two target controls with no action of their own
(`screen.intake-list.view-needs-my-approval` and `.filter-due`) stay as scope rows only: they narrow
a read and write nothing, so neither is worth a journey row.

## Wave 2: the review-complete default

`obj-lb-request-activity.lb-review-complete` stays not-written. Its reason now says it writes a
part-4 table from a part-7 job, points at `obj-lb-request-activity/00-about.md` for the row it
writes, and records that the planner's own named default was taken rather than spent as a PM
question.

# ============ part-1-chat (run of 2026-10-29) ============

## What I wrote
Four feature pages (`prd/part-1-chat/feature-chat-ask.md`, `-chat-threads.md`, `-chat-flows.md`,
`-chat-canvas.md`), the decision `prd/decisions/dec.2026-10-29.a-thing-with-no-table.md`, and edits
to `part-0-front/features.md` (4 feature rows, 3 new not-written rows, 1 reworded, `q.chat-depth`,
two recounted paragraphs), `glossary.md` (11 rows) and `actors.md` (2 sentences, no new actor).

## Two ids I needed, and what happened to each
- **`screen.shell.history-item`** — I derived the slug from the inventory's own convention
  (component name, kebab-cased: `bot-turn`, `user-turn`, `request-page`, and the action pages' own
  `screen.thread-screen.*` and `screen.home-screen.send`). `Shell.tsx` gives `shell`. The screens
  page landed mid-run using **`screen.rail.*`** instead, so I swapped to `screen.rail.history-item`.
  Worth knowing for the next part: the slug convention is not actually derivable, and canvas-writer
  hit the same thing (`screen.canvas.*` against the inventory's `screen.playbook-artifact.*` for one
  file). The screens page is the only authority; derive nothing.
- **`q.chat-see-all-has-no-screen`** — named in `feat.chat-threads.scope.see-all` as an `unknown`.
  The screens page says it will be asked on `conventions/not-built-yet.md`, which does not exist
  yet, so it is one of the six `K03` items outstanding. If `prd/conventions/` is never created, that
  row of mine has to come off `unknown`; it is the one thing of mine that depends on another owner's
  unwritten file.

## Where I checked the plan rather than inheriting it, and the one place I would sharpen it
The decision page's reasoning is the planner's and it holds. I re-read `STRUCTURE.md`'s two bullets
and both `agents/planner.md` precedents myself: the split test really is three legs with no mention
of storage, the id sentence really does state its own purpose, and `checklist-item` (leg 1) and
`party` (leg 3) really do get folders with no table.

**One gap the plan glides over, and the decision page now states instead of leaning on it.** Both
precedents are things that are *stored* — a checklist item is JSON in a saved task row, a party is
JSON in two saved things — just not in a table of their own. A chat conversation is not stored
anywhere at all. So the decision goes one step further than either precedent, from "no table of its
own" to "no persistence of any kind". That step is the thing actually being decided, and §3 of the
decision says so in those words rather than implying the precedents cover it. Everything else in the
planner's §1 I verified and kept.

## One check behaviour worth recording
`K02` fired on `chat-thread`, `chat-turn` and `canvas` the moment my decision page landed, because a
table whose first column header is literally `id` **defines** every id in that column
(`parse.py:356`). My decision page had an `| id | the shape it names | source |` table listing the
three, which defined them a second time. Renaming the header to `the id it gets` cleared it. Any
decision page that tabulates ids has to avoid an `id` column header.

## What is left in the gate, and whose
`check.py prd --changed-since origin/main`, after my pages:

| check | count | whose |
|---|---|---|
| K03 | 6 | 5 are `conv.money.*` and `conv.not-built-yet.*` rules cited by the screens page — **chat-screens-writer**, whose `prd/conventions/` folder does not exist yet. The 6th is `obj-lb-request.add-stakeholder.r.a-stakeholder-reads-but-does-not-own`, pre-existing part-4 |
| K06, K24 | 1 each | both `screens/part-1-chat.md:135` — **chat-screens-writer** |
| K13 | 1 | `chat-thread.request-thread` — **chat-writer**/screens, down from 10 once the screens page landed |
| K42 | 1 | `part-1-chat/canvas/close.md:94` — **canvas-writer** |
| K36 | 40 | the build; **integrator** |

`K44` went from 29 to 0 and `K13` from 10 to 1 when the screens page landed, which is the wave order
working. **Nothing in the gate is mine.** My own pages are clean on K03, K06, K23, K24, K27, K28,
K32, K42, K43, K49 and R02.

## q.chat-depth answered: full for all four, and what the three still owe (2026-10-29)

Found by question id: `q.chat-depth` at `answers.md:64`, *"full for all four Chat features"*. Not the
medium/medium/full/medium I proposed. All four pages are now `depth: full` in front matter and in the
`features.md` table, the question is `status: answered` with the row quoted, and the `answer` records
that it is **not the option as proposed** — three of the four were written at medium and owe the
difference.

**I have not written the missing depth.** The scope below is so it can be planned.

### What the numbers say before any opinion
| | part-1 controls | named by a journey step of mine | not named | of those, reaching an action |
|---|---|---|---|---|
| | 70 | 17 | 53 | **5** |

That fifth column is the finding that shapes the whole scope. Full depth is **not** 53 new journey
steps: 48 of the 53 reach no action at all — they open a menu, toggle screen state, or are a stub
whose one rule lives on `conv.not-built-yet`. A feature page carries one row per step that *calls*
something. The five that do and are missing are `screen.composer.enter`,
`screen.thread-screen.request-canvas`, `screen.canvas.back`, `screen.canvas.escape` and
`screen.canvas.route-change`.

### Per page, what full adds
| page | today | the actions it reaches | their rules | their other-case rows | what full adds |
|---|---|---|---|---|---|
| `feature-chat-ask` | 13 scope, 6 steps, 0 work-with-no-screen | 2 | 22, of which 4 are refusals | 11, 3 of them `n/a` | 1 journey step (`composer.enter`); 4 scope rows, one per refusal, so a reader of the feature knows the refusals are in it; the `Work with no screen` section becomes a table rather than a `None:` line, because the display pace is a real unattended behaviour; and the 3 `n/a` other-cases have to be re-read, since `n/a` is a medium-depth answer and full wants a reason or a row |
| `feature-chat-threads` | 12 scope, 4 steps, 0 work | 3 | 13, of which 1 is a refusal | 16, **10 of them `n/a`** | the 10 `n/a` cases are the bulk of the work here and the reason this page is the furthest from full; 1 refusal scope row; and `chat-thread.seed` has no journey step at all, because the five conversations arrive without a person, so it needs the `Work with no screen` table |
| `feature-chat-canvas` | 13 scope, 7 steps, 2 work | 6 | 26, of which 5 are refusals | 30, **15 of them `n/a`** | 3 journey steps (`canvas.back`, `canvas.escape`, `canvas.route-change` — the last two being the cases where the canvas closes without anybody closing it); 5 refusal scope rows; and 15 `n/a` other-cases to re-read. Most actions per feature in the part, so most surface |
| `feature-chat-flows` | 12 scope, 8 steps, 1 work | 5 | — | — | nothing: already written at full |

**The one honest caveat.** Those `n/a` counts are the biggest number in the table and they are not all
work. `n/a: <reason>` is a legitimate answer at any depth — K26 requires the six other cases be
*answered*, and "this action writes only its own thing, so a half-finished run cannot split it" is an
answer. What full depth changes is that each `n/a` must be re-read to confirm it is a reason and not a
shrug. My estimate is that most survive. **This is chat-writer's and canvas-writer's call, not mine** —
the other-case rows are on their pages. They were asked the same question and their counts should
match the table above; if they do not, the difference is the thing to look at.

### What I would do, and what I would not
Worth doing in one pass: the 5 missing journey steps, the 10 refusal scope rows, and the two
`Work with no screen` tables. That is ~17 rows across three pages and it is mechanical.

**Two caveats that would badly over-scope this if dropped, matching chat-writer's.**
1. **The nine message-only controls are control and conventions rows, not action rules, and not
   journey steps.** When Pin, Archive, Mark as unread, View files and the rest become real they land
   on the screens page and on `conv.not-built-yet`; a feature page gains a row only for the ones that
   call an action. This is the same fact as the 48-of-53 column above, counted from the other end, and
   it is why full depth here is tens of rows and not hundreds.
2. **The two flows' substance stays `not-written` for part-2.** `feat.chat-flows` is the page that
   would otherwise swell: full depth does not make this chapter write what the playbook flow does to
   a playbook, its versions or its clauses. That stays part-2's, with one ripple row pointing out of
   `chat-thread.ask`, exactly as it is today — which is also why `feature-chat-flows` needs nothing
   from this pass.

Worth raising before doing: **all four pages say `None:` under Targets**, because
`part-0-front/goals-duties-cost.md` was out of scope for the 2026-10-29 run. A feature at full depth
with no target at all is a gap a reviewer will find, and the honest reasons on those pages
("no number on this surface is worth a target while nothing measured produces one") are a medium-depth
answer. Opening that page for part-1 is a decision, not a row — it was explicitly not touched this
run — so I have not done it.

## Three rows came off `unknown`, and one is the opposite of its default

| row | was | now | why |
|---|---|---|---|
| `feat.chat-threads.scope.see-all` | `unknown (q.chat-see-all-has-no-screen)` | **in** | the PM chose that the History screen is built, design left to the devs. The default was *remove it* — so holding this at `unknown` rather than writing the default was worth it twice over now |
| `feat.chat-threads.scope.into-a-project` | `unknown (q.chat-move-to-project-says-two-things)` | **out** | dropped everywhere until Projects is written; no menu offers it in any wording |
| `feat.chat-threads.scope.presence` | `unknown (q.chat-presence-is-empty)` | **in**, behaviour open | see below |

One row of mine is still `unknown`: `feat.chat-threads.scope.pin-unread-archive`, on
`q.chat-thread-has-no-pin-unread-or-archive`.

### The four developer choices, written as choices
The PM answered these four by **handing the choice to the developers**, which is an answer and not a
deferral — so `unknown` was wrong for them, and so would be any row saying what the control will do.
All four are now `in`, each saying what the control does *today* and then naming the open choice and
who holds it:

- `feat.chat-ask.scope.cost` — whether a money figure, a measure of use, or nothing is shown
- `feat.chat-ask.scope.model-picker` — whether the picker stays, carries the choice onto the record, or comes out
- `feat.chat-ask.scope.apps` — what the menu shows and whether it claims anything about being connected
- `feat.chat-threads.scope.presence` — whether the slot is removed, shows who is reading, or shows the answering agent

Each `§7` now says in words that none of them may be written as though its outcome were known.

### duty.intake-keep-request's "None is built"
The cell now names the three that became decided rules —
`...post-activity.r.the-read-asks-for-marked-rows-only`,
`...check-details.r.is-gated-like-the-others` and
`obj-lb-request.add-stakeholder.r.a-stakeholder-takes-part-and-does-not-own` — and says the fourth,
keeping a lawyer's note off the status row that reaches the requester, is still only what the code
does today (`r.writes-the-move` is `today`, not `decided`). It ends "None of the four is built."

### The gates
`--changed-since origin/main` is **exit 1**, and I am reporting that rather than claiming otherwise.
Neither failure is mine and neither is caused by my edits:
- `K05` on `screens/part-1-chat.md` — a Controls table header shape, chat-screens-writer's file, which
  I have never touched.
- `K50` on `conv.money.r.a-sum-under-a-cent-is-never-rounded-to-nothing` — a `conflict` rule whose
  every question is now answered, which fired the moment the PM's `q.chat-cost-is-invented` answer
  landed. chat-screens-writer's rule, needing the same carry-in I have just done.

Both are the same answers batch reaching another owner's pages. From my pages: `K03 0`, `K05 0`,
`K23 0`, `K24 0`, `K28 0`, `K32 0`, `K42 0`, `K43 0`, `K50 0`, `K57 0`, `K58 0`, `R02 0`.

## Masking is gone, and the duty now states the whole position (2026-10-29)

Two things on `duty.intake-keep-request` were false at once, and I read `answers.md` **by question
id** rather than by line number, as asked — the ids I needed are at rows 26, 34 and 36 in the file as
it stands, and quoting a line number would have been the third mistake of that kind this run.

### What the five answers actually leave
| answer | what it settles |
|---|---|
| `q.intake-keep-years` | kept for ever, nothing sweeps |
| `q.obj-lb-request-what-else-is-masked-at-completion` | **nothing is masked at all** — masking dropped, including the free text the earlier answer the same day had masked |
| `q.obj-lb-request-member-name-erasure` | **nothing takes a name out: it stays.** No erasure path, and none to be built for now |
| `q.obj-lb-request-activity-portal-is-the-only-boundary` | the requester view's read asks the server for marked rows only |
| `q.obj-lb-request-check-details-gate`, `q.obj-lb-request-stakeholder-boundary-first`, `q.obj-lb-request-activity-status-rows-reach-the-requester` | the three other rules the protection needs |

### The duty, corrected
It had said *"mask the free text once the request is done"* and that
`q.obj-lb-request-member-name-erasure` stays open — the second of which is what `K58` blocked on. It
now reads: keep for ever, **mask nothing, erase nothing**, and let who may reach a request be the
whole of the protection. The rule sentence spells out that nothing is masked or erased at any point —
not a requester's typed words, not a message body, not a member's name on a status row or inside the
routing sentence — and that what keeps any of it from the wrong reader is access and nothing else.

The part worth having is what the "rows that follow it" cell now carries. The protection is no longer
merely absent: **four answers of the same day give it rules**, and the cell names all four — the
requester view asking the server for marked rows only so an unmarked row never leaves it;
`check_details` gated like the other four; the requester view resolving who is asking and refusing a
stranger before any stakeholder is given a seat; and a status change reaching the requester while the
note typed with it does not. It ends *"None is built."*

### The id I used, and the one I could not write
Decision: **`dec.2026-10-29.nothing-is-masked-access-is-the-protection`**, taken from request-writer's
page, which has `duty.intake-keep-request` in its `changes`. I point at its section on what the
position rests on rather than restating the five facts, which K42 would have caught.

The open item is the **finding**, not a question, and I wrote it as
`` `f.embedded-people-have-no-erasure-route` `` **in backticks on purpose**. A bare `f.<slug>` parses
as an action id and `K03` would demand it be defined — the same trap I hit early in part-4 with a
findings id. Backticks put it in `code_words` (`parse.py:279`), which K03 skips. That is the way to
name a work-folder id inside the book.

### Every other place of mine that assumed masking
I grepped for the fact and not the sentence, which is now the third time that has been the lesson.
Three places, all corrected:
1. the duty's own name and rule sentence (above);
2. the subsection's second paragraph, which was headed *"A member's name is kept for ever, and nothing
   can erase it"* and explained what masking covered. It is now **"Nothing is masked and nothing is
   erased, so access is the whole of the protection"**, and it says openly that masking was the other
   half of this page as recently as the same morning;
3. `q.intake-keep-years`'s `answer`, which quoted the masking half of row 26 faithfully. That row is
   still in `answers.md` unchanged, so the quote stays true as a quote — but it is superseded, and the
   `answer` now says so and names the decision that superseded it. A reader comparing the page to
   `answers.md` would otherwise have found the book agreeing with a withdrawn answer.

**No cost or target row assumed masking.** The three targets are a list read, a keystroke pause and an
acknowledgement; `cost.intake-first-pass` is one pass per request; `cost.intake-person-per-request`
counts rows and says a hard delete is the only way the count falls. None of the four claimed masking
reduced what is held, so none moved. `q.chat-depth`'s `ask` says nothing about masking either — it is
about the chat's four features.

### Both gates
`check.py prd --changed-since origin/main` — **exit 0**.
`check.py prd --inventory prd-work/repoint/inventory.json --done` — **exit 1**, and nothing in it is
mine: `K36` (the build, integrator's), `INV1/INV2/INV3/INV4` (the repoint note's `legal-*` layer and
part-1's non-inventory action pages, the shape plan-chat §12 flagged), and `D3` 7, every one of whose
questions sits on an activity-writer or request-writer page. From my pages: `K03 0`, `K06 0`,
`K23 0`, `K24 0`, `K42 0`, `K43 0`, `K50 0`, `K57 0`, **`K58 0`**, `R02 0`.

## The cost-tier fact, corrected (2026-10-29)

`feat.chat-ask.scope.cost` said the two tier names *"match none of the models the picker offers"*.
False, and I verified the true shape myself before rewriting rather than taking it on report:

- `Composer.tsx:86-93` offers six — Auto, Claude Fable 5, **Claude Sonnet 5 (`sonnet`)**, GPT-5,
  Qwen 3, Luna.
- `cost.ts:7-8` has two tiers, `opus` and `sonnet`. So **`sonnet` is a picker id**; only `opus` is
  offered nowhere.
- `cost.ts:21` is `const R = art || rows > 4 ? TIER.opus : TIER.sonnet` — the cheaper `sonnet` tier is
  the **default** branch; `opus` applies only when the reply carded something or claimed more than
  four rows.

The row now says that, and it is a worse fact than the false one, which is why it was worth carrying:

> the cheaper tier is named sonnet, which is one of the six models a person really can pick, while
> opus is offered nowhere. Picking Sonnet changes nothing, which is
> q.chat-model-picker-does-nothing, and the cheaper tier is the default branch, taken unless the
> reply carded something or claimed more than four rows — so the commonest case prices at the tier
> whose name the person just chose, and confirms a belief that the choice took effect.

It points at `q.chat-model-picker-does-nothing` for the picker rather than restating it (K42), and it
gained three running-line sources where it had one comment: the tier table at `cost.ts:8`, the
picker's own entry at `Composer.tsx:89`, and the default branch at `cost.ts:21`.

**One near-miss worth recording.** The natural quote for the default branch is the whole of
`cost.ts:21`, which contains `||` — two table pipes. I checked every quote for a pipe before writing
this time (the trap that bit me two rounds ago on `flash: string | null`) and cut it to
`? TIER.opus : TIER.sonnet`, which carries the same fact with no pipe.

### Grepping for the fact, not the sentence
My own r1.08 diagnosis applied here, so I ran the search the way that diagnosis says to: not for the
phrase I remembered writing, but for every token the fact could be worded with — `tier`, `opus`,
`sonnet`, `two-row`, `rate table`, `six models`, `models the picker`, `price`, `cost` — across all
four feature pages, `features.md`, `glossary.md`, `actors.md` and the decision.

**One place had it, and only one.** Two others touch the picker and are already true:
`feat.chat-ask.scope.model-picker` and the glossary's `word.model-picker` both say the choice is
never read when the message is sent, and neither makes a claim about tier names. Nothing in
`feat.chat-canvas`, the `features.md` cells or the decision page words it at all.

That is the fifth place this one wrong fact has lived, and it reached me the same way the blanket
no-automation claim did: through a brief, from the plan's §7. The pattern across both is that a wrong
fact in a plan propagates to every page written from it, and the only reliable way to clear it is to
grep the book for the fact once it is known to be wrong — which is now written into the two findings
above as well as here.

### Two confirmations, no action
Rename was already right (`screen.title.rename` carries
`n/a: it turns the title into a box and writes nothing yet`), and the presence slot stays `unknown`
with the question landing on chat-screens-writer's new convention rule.

Gate: **exit 0**.

## r1.08, the second home of the blanket claim (2026-10-29)

chat-screens-writer was right that r1.08 was unresolved, and the reason is worth recording: **the
false claim lived in two places and the review cited one.** I fixed
`feat.chat-flows.scope.nothing-behind-it` last round and stopped there, because that is the row the
finding named.

The other home was **`q.chat-depth`'s own `ask`**, on `features.md`:

> One thing is worth knowing before answering: the master chat reaches no model and no automation,
> and stores nothing, so most of what there is to write is what the surface does not do.

That is the blanket version, in the worst possible place — the one sentence of mine a person outside
the project reads, framing a decision they are about to make, and carried into
`prd-work/pm/questions.md` by the script. It now reads:

> the conversation itself reaches nothing — no model, no automation, nothing stored — so for three of
> the four features most of what there is to write is what the surface does not do yet. The fourth is
> not like that: the canvas frames a panel that does call real automations and does write records, so
> what is open there is how much of the frame's own behaviour to write down.

That is also a better question, not just a truer one: it tells the PM why one of the four features is
unlike the other three, which is the thing the depth answer turns on.

**How I verified it this time, having got it wrong twice.** Not a keyword grep over folders I chose.
I listed every import in `clavia/chat/` and `clavia/artifact/` and followed the ones that leave the
chat layer: `clavia/chat/` has **no** live import at all — no `@/data`, no `usePlaybookEditor`, no
callable, nothing. `clavia/artifact/ArtifactPanel.tsx` has two, at `:18` (`@/data`, bringing in
`usePublishPlaybook`, `useArchivePlaybook`, `useRestorePlaybookVersion`) and `:25`
(`usePlaybookEditor`, used at `:600`). So the boundary is exactly the folder line, which is why "the
chat layer" is the right scope for the claim and "the surface" never was. Following the import graph
out of the directory is the test; grepping inside it cannot find this.

### The lesson, since it is the same one a fourth time
A finding names the row where a reviewer *found* a claim, not every row that *makes* it. Three times
this run I have fixed the cited instance and left a copy: the due-date gloss, the K63/K64 wording,
and now this. When a claim is wrong, the job is to grep the whole book for the claim, not to patch
the line in the finding. I did grep last round — but only for the exact phrases I remembered writing
("no request of any kind", "whole surface"), and the `ask` said it in different words. Grep for the
fact, not for the sentence.

### Nothing else of mine in that review
Four findings name `front-pages` — r1.08, r1.27, r1.28, r1.33 — and I scanned every finding in the
file for a path of mine regardless of its owner column: no other one cites `part-0-front/`,
`feature-chat-*`, `part-4-requests/feature-*` or the decision. The three besides r1.08 were done last
round and the reviewer's own summary lists them as such.

### One thing for the question audit
`q.chat-depth` is in the review's **fit to send** list, and its `ask` contained a false sentence at
the time. The audit checked each question's `blocks`, options, door and default — its shape — and not
the truth of its prose. Worth a line in whatever the next review's floor is: a question can be
perfectly formed and still tell the PM something untrue.

### Two from the other owners, neither needing action
- **The presence slot.** chat-screens-writer solved it from their side with
  `conv.not-built-yet.r.a-reserved-element-draws-nothing-and-gets-no-row`, which the question now
  blocks alone. My `feat.chat-threads.scope.presence` stays `unknown` — it does no harm, it is still
  the honest cell while the question is open, and the row no longer needs to be the landing place.
- **Rename.** My rows were already right: `screen.title.rename` carries
  `n/a: it turns the title into a box and writes nothing yet`, and `screen.thread-rename.commit` is
  the row that carries `chat-thread.rename`. Checked rather than assumed.

Gate: **exit 0**.

## chat-round-1 review: the blanket claim, and three smaller fixes

### r1.08 (blocking) — the no-automation claim was too wide, and had nothing holding it
The row read *"no flow here reaches a model or an automation: **the whole surface makes no request of
any kind**"*. The canvas is a thing of this same part and its panel calls four real automations
(`ArtifactPanel.tsx:242` publish, `:265` and `:393` archive, `:423` restore) and writes clause
records through `usePlaybookEditor`. I verified all five before rewriting. `canvas/00-about.md`
already said so, so the chapter contradicted itself.

The row now says the narrow thing: **the conversation itself reaches nothing** — no model, no
automation, no stored data anywhere in the chat layer, so a reply comes from a function in the same
file as the words it returns — and then points at
`canvas.r.the-playbook-panel-is-live-and-the-chat-beside-it-is-not` for the panel rather than
restating its facts, which is what K42 would have caught. The reason cell says in words why the
narrow version is the only true one: *widened to the whole surface it is false, because the panel the
canvas frames does call real automations and does write records.*

It also gained a running line. The row's only source was a code **comment**
(`chatStore.ts:18 "There is no model behind this"`), which is why the overstatement had nothing
holding it — the reviewer's point, and the right one. `chatStore.ts:193 "const turn = planTurn(prompt)"`
is now beside it: the dispatch landing in a local function is the running evidence that the
conversation calls out to nothing.

**My own grep is what let this through.** I ran it over `clavia/chat/`, `clavia/artifact/` and
`draftStore.ts` and got zero hits, and read that as "the surface calls nothing". But
`ArtifactPanel.tsx` lives in `clavia/artifact/` and delegates to `usePlaybookEditor`, which lives in
`clavia/playbooks/` — outside the scope I searched. A grep that returns zero over the folders you
chose is evidence about those folders, not about the feature. The claim needed following one import
out of the directory.

### No other row had inherited it
I grepped my pages for every wording of the blanket claim. One row carried it, the one above.
`feat.chat-ask.scope.no-model` was already scoped to replies and the planner; `feat.chat-canvas.scope.playbook-contents`
already said the panel is **live**; `features.md`'s cells carry no such claim. Nothing else moved.

### r1.27 + r1.28 (one blocking, one not) — a sentence about four tables evidenced by one
`feat.chat-flows.scope.four-stored-things-unused` names a stored conversation, stored turns, a stored
canvas and a stored agent pointer, and all three of its sources were lines of one automation about
the conversation. It now carries **one running line per table**: `service_hub_case` and the
`properties.subject` write, `service_hub_message` at `6adcef0b…:390`,
`e_ai_agent_conversation_state` at `…:1082`, `e_artifact_detail` at `6adf523f…:574`.

And I **dropped the node-name quote** (`:1052 "Title the chat after the request"`). Last round I kept
it deliberately, as the part-4 shape, and offered to drop it; the reviewer's r1.28 is the second
voice saying a `"title"` field is prose whose words stay true while the step under them changes. With
a running line now there for every table, the name was the only non-running source left and it earned
nothing. **`R32` for the chapter is 0** — the whole book's count went 28 → 27, and none is mine.

### r1.33 (not blocking) — quoting the PM, not the file's gloss of the PM
`feat.chat-flows.scope.intake-substance` cited `pm:request-2026-10-29-chat.md:27`, which is inside
the request file's own "What the PM did not say" section — my summary of the PM, not the PM. Now
`:13 "rest remains the same flow"`, which is the PM's own sentence. The claim was never in doubt; the
quote was of the wrong speaker.

### r1.12 — the presence question now lands on a row, and the row is mine
The question's two blocked rows were a Share stub and a convention rule, neither of which an answer
about the presence slot settles, and the slot had no row anywhere. It does have one, and it was
mine: `feat.chat-threads.scope.presence`, which I had written **out**.

That was the wrong cell for the same reason r2.10 caught on `feat.intake-list.scope.reopen`: `out` is
the question's own first option, so writing it asserted the recommendation. The row is now
`unknown (q.chat-presence-is-empty)` and its reason names all three scopes the three options give —
take it out, show the other readers once sharing exists, or show the agent that is answering. So an
answer to that question now changes a row, without my touching chat-screens-writer's file.

**For chat-screens-writer:** please add `feat.chat-threads.scope.presence` to
`q.chat-presence-is-empty`'s `blocks:` on `conventions/not-built-yet.md:229`. That closes r1.12 from
both sides; the two rows already there are the ones the reviewer called unrelated, and whether they
stay is yours.

### The 26 → 25 count
No cell of mine carries a count of controls reaching an action. The only count I had of that kind was
the `feat.chat-threads` "two do something, nine are toasts", which I removed last round for being
uncheckable. Nothing to correct.

### Gate
`check.py prd --changed-since origin/main` — **exit 0**, no blocking lines. From my pages: `K03 0`,
`K24 0`, `K42 0`, `K43 0`, `R02 0`, `R32 0`.

## part-1-chat, the report-only pass (2026-10-29)

`R02` is back to **0** and `K24` to 0. Seven citations had moved line; every one was mine and every
one is now verified against the file rather than against the check's suggestion:

| page | was | is | what is on that line |
|---|---|---|---|
| feature-chat-canvas | ArtifactPanel.tsx:622 | **:626** | `if (o && pathname !== o.route) close()` |
| feature-chat-canvas | ArtifactPanel.tsx:644 | **:655** | `PlaybookArtifactLive` |
| feature-chat-canvas | RequestArtifact.tsx:31 | **:30** | `ask(threadId, 'Submit the request')` |
| feature-chat-canvas | artifactStore.ts:33 | **:24 and :26** | the `flash` and `idxHidden` declarations |
| feature-chat-flows | …6adcfd7f…:1051 | **:1039, :1040, :1052** | see below |
| feature-chat-threads | ThreadScreen.tsx:248 | **:256** | `onKeyDown={(e) => {` |
| feature-chat-threads | ThreadScreen.tsx:360 | **:371** | `Share` |

None of chat-screens-writer's four corrections was a citation of mine (the trace toggle, Delete, the
rail handler and the vault's Ask Clavia are all control rows on its page, not sources on mine), but I
checked each against the file before concluding that.

### The pipe trap, walked into once
Fixing the `flash` citation I first wrote `"flash: string | null"` — a quote containing a table pipe,
which broke the cell and put `K24` to 1. The quote is now the comment above the field. Writing a
source quote always means checking it holds no `|`; I have avoided this all run and still did it once
when copying a declaration verbatim.

### The subTitle citation
`feat.chat-flows.scope.four-stored-things-unused` rested on a node's `subTitle`, which is evidence of
what a thing is *called* and not of what it does. It now carries **three** sources, the two running
lines first: `:1039 "properties.subject"` and `:1040 "n_merge.outputs.result.subject"` — the field
write that actually renames the platform's chat case — and then the node's own name at `:1052`,
which is the one thing that tells a reader *which* automation does it. That is the shape the part-4
pages settled on, so `R32` still lists this row by design: 1 of 28, and the other 27 are part-4's
documented residue and one other agent's decision page. Say the word if you would rather I drop the
name quote and take it to 0.

### Three things from the screens pass
- **The third Ask Clavia** (`VaultPage.tsx:64`, the quick look) shares its handler with the file row,
  and the screens page folded both into `screen.vault-file.ask-clavia`. No count of mine was wrong,
  but `feat.chat-flows` had one journey step spanning a whole vault and a single file on one control
  id. It is now two steps, one per control: `step.ask-about-a-vault` and `step.ask-about-a-file`.
- **A project item is one button with two starts.** No row of mine counts project controls, so
  nothing moved.
- **`q.chat-see-all-has-no-screen` has a home** (`conventions/not-built-yet.md:208`), so `K03` is
  clear on it. I **kept** `feat.chat-threads.scope.see-all` at `unknown`, and that is deliberate: the
  question having a home does not settle it, and the row genuinely turns on the answer. This is the
  same judgement r2.10 corrected me into on `feat.intake-list.scope.reopen` — writing a row `out` or
  `in` while its question is open asserts one option. It comes off `unknown` when the PM answers.

### One count of mine I could not verify, so I removed it
`features.md`'s `feat.chat-threads` cell said *"two of its controls do something and nine only say
they will"*. The two is right. The **nine** I inherited from the plan's §2.1, and counting the
screens page I get seven message-only stubs in this feature's menus, an eighth if Share is counted,
and a ninth only if See All is called a stub when it has no handler at all. So the number is not
checkable as written. The cell now says it without a number: only renaming and deleting do anything,
and every other item in its menus shows a message and changes nothing. Given how many times an
inherited number has gone wrong this run, an uncountable count does not belong in the book.

### Three part-4 cells of mine that the screens pass made false
The part-4 screens page corrected three controls from `no action:` to the part-1 actions they start.
The same three appeared in my part-4 journey tables with `n/a:` cells, true when part-1 was unwritten
and false now:

| row | was | now |
|---|---|---|
| `feat.intake-submit.step.say-it` | `n/a: the conversation fills a draft…` | `chat-thread.request-thread` |
| `feat.intake-submit.step.submit-draft` | `n/a: it sends the words into the chat thread…` | `chat-thread.ask` |
| `feat.intake-work.step.ask-clavia` | `n/a: it opens a conversation…` | `chat-thread.start` |

The fact those `n/a:` cells carried — that the conversation path files nothing — is not lost: it is
`feat.intake-submit.scope.ai-path-writes-nothing-real`, which is its one home, and the submit-draft
step's own text now points at it in words. The gate is at **exit 0**.

## The delegated scope calls of 2026-10-28

The three decision pages dated 2026-10-28 rest on this and on nothing else. Recorded here because the
reviewer was right that a reader could not check it (r1.31).

The project owner was asked for five answers at the end of the first pass and instead handed the
scope calls over, in chat on 2026-10-28, with: *"keep going, just give me the questions at the end"*.
Under that, three of the five were taken by the skill's delegation step 1 — the option the question
itself marked recommended — and two were kept back for the PM, because they are not scope calls:

| question | door | taken or kept | by what |
|---|---|---|---|
| `q.intake-depth` | two-way | taken | `dec.2026-10-28.intake-depth`, step: recommended |
| `q.intake-documents-in-or-out` | two-way | taken | `dec.2026-10-28.intake-documents-out`, step: recommended |
| `q.intake-prototype-is-the-target` | two-way | taken | `dec.2026-10-28.prototype-is-the-target`, step: recommended |
| `q.intake-due-date-winner` | two-way | kept for the PM | a product rule about whose date wins, not a scope call |
| `q.intake-keep-years` | one-way | kept for the PM | a one-way door about law and personal data; the skill reserves those for a person |

No row of `prd-work/pm/answers.md` was written for any of them, and no rule anywhere in the book is
`decided` on the strength of one. All three doors are two-way, so the PM can reopen any of them
without unpicking anything.

## Round-1 review: what I fixed

Nine findings name `front-pages`. All nine are fixed.

| finding | fix |
|---|---|
| r1.03 | `actor.link-guesser`'s "may" cell said "nothing". It now says what the attacker really gets today and names the two book rules that say so, `...post-activity.r.requester-view-reads-every-row` and `...check-details.r.runs-without-resolving-the-actor`. The layout source `fe:App.tsx:47` is gone, replaced by the route line `:48` and the activity read's own filter |
| r1.09 | Share came out of `feat.intake-work.scope.prototype-controls` (four controls now, not five) and became its own `out` row, `feat.intake-work.scope.share`, because `dec.2026-10-28.prototype-is-the-target`'s list never held it. The decision's choice is untouched; the row was what was wrong |
| r1.10 | New `out` row `feat.intake-list.scope.status-filter`. Same reasoning: the PM saw it, the code declares four filter keys and none is status, and the decision's list omits it, so it is neither code nor a target |
| r1.11 | `duty.intake-note-never-reaches-requester` now names `r.portal-comes-from-the-kind` as the row that follows it and `r.requester-view-reads-every-row` as the one that qualifies it |
| r1.12 | `duty.intake-keep-request` now names `obj-lb-request.keep.until-the-period-ends` and `obj-lb-request-activity.keep.with-request` |
| r1.23 | `q.intake-due-date-winner`'s `ask` no longer reports an inference as something the walkthrough said. It names the `today` rule that already keeps a requester date, and says the real gap is that the conversation path records no date for the rule to defer to. `default_if_no_answer` moved to today's behaviour, "the date asked for always wins". Still open, still `recommended: the earlier of the two wins` |
| r1.24 | `scope.row-actions` lists two things again, matching its own "the two things" reason |
| r1.26 | New `out` row `feat.intake-list.scope.option-counts`, with the cost reason: a count per option is a second read per option, which one paged read does not give |
| r1.31 | The section above this one, plus a paragraph on each of the three decision pages pointing at it |

### Done is terminal, folded in
`feat.intake-list.scope.row-actions` no longer lists Reopen, and the new `out` row
`feat.intake-list.scope.reopen` says why: the control is on the menu but can only ever be refused, by
`obj-lb-request.lb-intake-change-status.r.refuses-a-move-that-is-not-allowed`. `word.status` in the
glossary now says Done is the end of the road and names `obj-lb-request.c.status-move-allowed`.
Nothing else of mine implied a request can come back from Done; `feat.intake-work.step.move-status`
already read "Completed at the end".

### Overview: the honest mental model
A reader of `overview.md` alone would have thought every ask becomes a stored request. One sentence
now says two lines of that paragraph are promises the code has still to keep — an ask raised in the
conversation, and the drafts on a request — and sends the reader to the feature pages for both. I did
not put either in "What it is not": neither is out of scope, and a row there would have told the
reader the opposite of what the book decided.

## Round-2 review: what I fixed

Three findings name `front-pages`: r2.11 (blocking), r2.10 and r2.13.

| finding | fix |
|---|---|
| r2.11 | `dec.2026-10-28.prototype-is-the-target` §3 told whoever wrote the route and check pages to mark them `ours: no-code-yet`. That was wrong, and the reviewer is right that it must not be done: both are live saved automations with starts in the inventory. §3 now separates the two shapes. Follow, Delete, the assignee picker and Add a stakeholder have no code at all, so each is an `ours: no-code-yet` page — the four `R23` lists. Clavia's unattended first pass is not a missing **action**, it is a missing **start**: every start of both actions today is a screen control or the create automation, and nothing fires either on its own. The target is carried in two places only, `actor.clavia`'s "starts actions" cell and `feat.intake-triage`'s "Work with no screen" rows, and §3 now says in so many words that neither action page should claim a start the code does not have |
| r2.10 | `feat.intake-list.scope.reopen` was `out`, which asserted the **default** of an open question as though it were settled, and §7 then called the whole page settled. The row is now `unknown (q.obj-lb-request-reopen-a-done-request)` and says why the answer changes the scope: the question's recommended answer makes Reopen a real journey step of this feature, its default makes it nothing. §7 now names the one open row and where its question lives |
| r2.13 | `scope.status-filter`'s "four filter keys" claim cited `:195`, which names two. It now cites `:49`, the line that declares all four, with a sub-quote that holds no table pipe (`"type FilterKey = 'types'"`); a reader who opens line 49 sees the four |

### word.stage: the ladder is not one-way
Round 1 had me fix `word.status` for Done being terminal. `word.stage` carried the opposite error by
implication: it read as a forward ladder ("Intake, then Drafting, then Negotiation..."). The only test
a stage move makes is `obj-lb-request.c.stage-in-ladder` — membership of this request's own ladder,
never direction — so a Signed request can be set back to Intake. The meaning cell now says a stage is
a position and not a point of no return, and the "not the same as" cell names both ways the two words
differ: a request can be In progress at any stage, **and** status stops at Done while no stage is an
end a request cannot leave. That pair is what the glossary exists to keep apart.

### Two things I checked and am leaving alone, with the reason
- **`f.rule-text` becoming `personal: yes`.** Neither of my duty rows enumerates the personal fields.
  `duty.intake-keep-request` says only "the personal values in them are erased when it ends", and
  `duty.intake-note-never-reaches-requester` is about the portal mark, not about fields. So
  activity-writer's change cannot leave either row understating a list, and adding a list here would
  make a second home for a fact that lives on the thing pages. If R14 rises from 3 to 4, no row of
  mine moves.
- **What Delete promises.** `q.obj-lb-request-delete-is-really-a-delete`'s options mention no document
  and no contract (r2.04), so the question as written cannot settle the ripple. Nothing of mine
  promises it can: the two journey steps say only "delete one that should never have been raised" and
  "delete the request", and `feat.intake-list.scope.prototype-controls` names Delete as a target
  without saying what it reaches. I deliberately did not add a sentence about documents or contracts —
  that fact's one home is the ripple table on `obj-lb-request/delete.md`, and request-writer is
  rewriting the options.

### K36 and the build
`check.py` reports `K36 block 3` (`answers/obj-lb-request-lb-intake-change-status.md`,
`generated/action-index.md`, `screens/part-4-requests.md`): the generated book trailing the hand pages
while three of us edit in parallel. The build is the coordinator's to run, and none of the three is a
page I own.

## Round-3 review: narrowing q.intake-keep-years

r3.01 (blocking). One finding, two defects, both fixed on `goals-duties-cost.md`. This was the
coordinated fix: activity-writer repointed `obj-lb-request-activity.conflict.history-personal` at
`q.obj-lb-request-history-personal`, request-writer broadened that question into the one home for the
store-a-name decision, and I narrowed mine to the duration.

**Defect 1 — the `blocks` list.** It named one row while eight rows named it, and the eighth was a
privacy conflict no duration could settle. It now names seven, every one of which genuinely turns on
*how long*:

| row | why it turns on the duration |
|---|---|
| `duty.intake-keep-request` | the duty itself; its "link to rule text" is `unknown (q.intake-keep-years)` |
| `obj-lb-request.keep.until-the-period-ends` | names the period it cannot state |
| `obj-lb-request-activity.keep.with-request` | names the erase it has no trigger for |
| `obj-lb-request.history.submitted` | its `kept for` cell is `unknown (q.intake-keep-years)` |
| `obj-lb-request.history.status-moves` | same |
| `obj-lb-request.history.routed` | same |
| `obj-lb-request-activity.history.timeline` | same |

What is deliberately **not** in the list is `obj-lb-request-activity.conflict.history-personal`. Its
`question` cell now reads `q.obj-lb-request-history-personal`, so F2's route for `history.timeline`
runs through the question that can actually resolve it. I checked the route rather than the count:
`F2 block 0`, `R14 report 4`, and the conflict's own reason cell now spells out that the period and
the whether are two decisions.

**Defect 2 — option 4.** "Unknown until legal names a rule, and the book writes no keeping period
yet" was a non-answer on a one-way door: choosing it would have marked the question `answered` while
every row it blocks stayed `unknown`, and it duplicated the door's own `default_if_no_answer: wait`.
It is gone, replaced by a fourth real position — *12 months from the day the request is done, with
anything that must outlive it carried on the contract the request produced*. Four options now, all
four periods a records policy could actually set. `recommended` and `default_if_no_answer: wait` are
unchanged.

The `ask` now says in its own words that this question settles the period and nothing else, and names
`q.obj-lb-request-history-personal` as the home of the other half, so a PM reading the question alone
cannot think they have answered both.

### The two person-per-request doors
`q.obj-lb-request-follow-per-person` and `q.intake-stakeholder-store` both recommend minting one row
per person per request (r3.10). Two rows of mine are touched by either, and both now name both:

- `duty.intake-keep-request`'s sentence covers it — "a per-person record minted against a request, by
  following it or by joining its deal team, is erased with it" — and its "rows that follow it" cell
  says no such record exists yet and names both doors as what decides whether one is minted.
- New row `cost.intake-person-per-request`: rows of a per-person record, one per follower plus one
  per deal-team member, `per` request, ceiling `unknown` naming both questions, "who set it" nobody
  yet. It is the one cost on this page that scales with people rather than with requests, and nothing
  recorded it before.

### Re-checked after the narrowing
`duty.intake-keep-request` is the only row on the page that names `q.intake-keep-years`, and it now
means only the period. The three targets and `cost.intake-first-pass` name no question at all, which
is right: all four rest on code or on the PM's own number.

## The PM's answers of 2026-10-28, and the tension they created

Four of the five one-way doors came back answered (`prd-work/pm/answers.md:7-10`, Apoorva Ankit).
`q.intake-keep-years` on `goals-duties-cost.md` is the fifth and stays open: `pm_questions.py` now
reports **1 one-way door**, and it is mine.

### The tension, written where it can be seen
The PM's Delete answer — take the request, its thread, its documents and their versions away for good
at once — collides with whatever period `q.intake-keep-years` eventually sets. They were offered two
ways out, restricting Delete to error-correction or a soft delete that purges at the end of the
period, and chose neither: **Delete wins over retention, and the collision is to be recorded.**

They asked for it to be visible rather than buried, so it is not only a table cell. It is a named
subsection under the Duties table, *"A known tension: Delete ends a record before the keeping period
does"*, and it says in plain words that the period is unset and is the last open one-way door, that
`obj-lb-request.delete` under `dec.2026-10-28.delete-is-a-hard-delete` can end the record before the
period runs, that the choice was made with the collision in view, and that it is deliberate. It
quotes the PM's own answer row, `pm:answers.md:8`. The last paragraph is the part that earns the
record: the period will describe what the app keeps *when nobody deletes it*, not what it guarantees
to hold, so if the records rule being quoted does guarantee the latter, it is Delete that has to
change, and that is a new decision rather than a reading of this one.

`duty.intake-keep-request` carries the same tension in its own cells: the duty name now says a person
may end a record sooner and points at the subsection, the rule sentence ends "and Delete ends all of
it at once, whether or not the period has run", and "rows that follow it" names
`obj-lb-request.delete` under its decision as what stands against all of them. I wrote it as a
choice, not as a defect — no "may need review" anywhere.

### Rows that assumed a request survives its period
I re-read all six. Only `duty.intake-keep-request` assumed it, and it no longer does. The three
targets are about a list read, a keystroke pause and an acknowledgement, none of which outlives a
request. `cost.intake-first-pass` is one pass per request however long the request lasts.
`cost.intake-person-per-request` now says the hard delete takes its rows too, "so the count falls as
well as rises".

### The two person-per-request doors, now one record
Both were answered the same way, so `cost.intake-person-per-request` is rewritten: one record, one row
per person per request, with a column for the part the person plays, storing a follower and a
deal-team member alike. It names `dec.2026-10-28.follower-is-a-person-row` and
`dec.2026-10-28.stakeholder-is-a-person-row`, says the shape is settled and the ceiling is not, and
cites `pm:answers.md:10`. `duty.intake-keep-request` no longer names two open questions; it names the
decided shape and the two decisions, with `pm:answers.md:9` as its source.

### q.intake-keep-years is now load-bearing twice
`q.obj-lb-request-history-personal` was answered with "keep every name until the keeping period ends,
then erase the names and the composed routing sentence". So the erasure of people's names waits on a
period nobody has set. The `ask` now says so: two things wait on it and not one, the records duty and
the erasure of names, and until the period has a number nothing erases anybody's name. It names
`dec.2026-10-28.history-keeps-a-name-until-erasure` as the decision now riding on it, and points at
the Delete tension on the same page. The question is still `status: open`, `answer: none`,
`door: one-way`, `default_if_no_answer: wait`.

## The PM's two-way answers of 2026-10-28: front-page knock-ons

`prd-work/pm/answers.md` now holds 18 rows (lines 7-24). Four reach my pages, and **three of the four
are not the recommended option**, so each was read off the answer row rather than assumed.

### Rows that came off `unknown` — two, and both now cite the PM's own row
| row | was | now | authority |
|---|---|---|---|
| `feat.intake-triage.scope.due-date` | `unknown (q.intake-due-date-winner)` | **in** | `pm:answers.md:11 "the date asked for always wins"` |
| `feat.intake-list.scope.reopen` | `unknown (q.obj-lb-request-reopen-a-done-request)` | **out** | `pm:answers.md:12 "no: Done is the end, and Reopen is taken off the row menu"` |

No `unknown` is left on any page of mine.

The due-date row carries the consequence the coordinator flagged: the answer **reverses** what the PM
saw on RQ-1052, where the rule's two working days beat their "Next week". The row says so — that run
is now a defect measured against this row, not evidence for it.

The Reopen row is the pleasing one. Last round I refused to write it `out`, because `out` was the
question's *default* while its *recommendation* said the opposite, and asserting a default is what
r2.10 was about. The PM has now chosen the default on purpose, so `out` is finally the honest cell,
and the reason says in words that it went against the recommendation the row was holding open for.
`word.status`'s "Done is the end of the road" is confirmed rather than changed.

### The glossary: status and stage came closer without becoming the same word
- `word.status` gains Cancelled as a fifth value, reachable from New, In progress and Waiting and
  never from Done (`pm:answers.md:14`), and the backward-move warning.
- `word.stage` now separates **what the code does** from **what was decided**, which it had to,
  because the two no longer agree. Decided: next rung or back one, last rung final, and a backward
  move warns first. Today: the only test is `obj-lb-request.c.stage-in-ladder`, membership of the
  request's own ladder, so a Signed request can still be put back to Intake in one hop.
- The "not the same as" cell is where the work is. Both words now have a final value and both warn on
  a move backwards, so I wrote the three things that still separate them: a request can be In
  progress at any stage; status is one ladder while a stage's ladder depends on the request's
  pipeline; and status is what legal reads while a stage is what the person who asked is shown.

### A new actor, because the widest option was chosen
`q.obj-lb-request-stakeholder-may-read` went to **read, reply and take part freely**, so a stakeholder
is a participant and not a reader. New row `actor.stakeholder` on `actors.md`: may read the request
and post a reply the person who asked can see, and go on taking part as freely as the requester does;
must not read a comment or an internal note, because only rows marked for the requester's side are
theirs. It starts its actions from the requester view's own screens, which is the point —
`feat.intake-requester-view` now lists the actor, has a journey step for the stakeholder's reply, and
its `scope.visibility` row says the mark separates three parties and not two.

`duty.intake-note-never-reaches-requester` is retitled from "never reaches the person who asked" to
"never reaches anybody outside legal, and that is now more than one person", and its rows cell says a
third party now sits inside a boundary policed by nothing but the `portal` mark, on a page that
carries no authority check of its own. That is the same hole `actor.link-guesser` names, now with an
invited person standing in it.

### q.intake-keep-years: mechanism recorded, period still open
The PM settled **how** the period is held — a setting each customer sets for itself, not a number in
the product — and left the shipped default open. I first put that in a `mechanism:` key and checked
what `pm_questions.py` does with it: **it drops it**, so the PM would never have seen it. It is in the
`ask` instead, which `questions.md` does carry (verified). The question is still `status: open`,
`answer: none`, `door: one-way`, `default_if_no_answer: wait`, and no answer row was written. It is
the only one-way door left: `pm_questions.py` reports **1**. D1 failing on it is correct — the book
cannot be signed off until a period exists, and `dec.2026-10-28.history-keeps-a-name-until-erasure`
has no date to fire on until then.

### K06, the one blocking fault of mine
`cost.intake-person-per-request`'s ceiling was `unknown` with no question id. There is no question
that would set it and I did not mint one to manufacture an answer: the cell is now
`n/a: there is no ceiling`, with the reason — both person-row decisions settled the record's shape and
neither capped how many people may hang off one request, and nothing in the app counts them, so there
is no number here a test could fail. `K06 block 0`.

## The four revised answer rows (2026-10-28, second pass)

The coordinator went back to the PM on ambiguities in their own answers and four rows of
`prd-work/pm/answers.md` were rewritten **in place**, same line numbers. Two of my quotes went stale
with them and both are replaced.

| line | question | effect on me |
|---|---|---|
| 11 | `q.intake-due-date-winner` | material. Quote replaced, scope row redone, question marked answered |
| 13 | `q.obj-lb-request-routed-status` | extended. `actor.clavia` gains a fourth action; `actor.lawyer` reworded |
| 21 | `q.obj-lb-request-stakeholder-may-read` | narrowed. Quote replaced; the duty's overstatement undone |
| 22 | `q.obj-lb-request-counterparty-enforced` | none. Checked and no row of mine assumes a counterparty |

### D3: the due-date question is answered, against the revised row
`q.intake-due-date-winner` was still `status: open` with a PM answer sitting on line 11, which is
exactly what D3 catches. It is now `status: answered`, and its `answer` quotes the **revised** wording
and then says what the shape actually is: the date asked for wins, a relative phrase is resolved to a
definite working day at submission, and the rule's working days are a floor under it, so a requester
may ask for more time than the rule gives and never for less. The `answer` also records that this is
**neither option as it was offered** — a floor is not winner-takes-all — so nobody reads the chosen
option off the list and gets it wrong. `D3 block 0`.

### The due-date scope row, rebuilt on a floor
`feat.intake-triage.scope.due-date` had gone `in` on "the date asked for always wins", which made the
rule's days a fallback. It now says the due date is the **later** of the two — the date asked for, and
the rule's working days counted from today — and that a phrase like "next week" is turned into a
definite working day at the moment of submission.

I also corrected what I had written about RQ-1052. I was told last round that the answer reversed it
and wrote that into the row; that was wrong, and under a floor the rule's two working days beating
"Next week" was the **right** outcome. The row now says RQ-1052 is not a counter-example, and names
what did go wrong there: the conversation path never recorded the date asked for, so there were never
two numbers to compare. That is the other half of the same row, and it is the half still unbuilt.

### actor.clavia writes a status now
Routing was settled to leave the status alone and Clavia to move it itself when it starts work, so
`obj-lb-request.lb-intake-change-status` joins its `starts actions` cell — four actions, all still
targets under `dec.2026-10-28.prototype-is-the-target`, with the cell saying the status move is the
new one and why. `actor.lawyer`'s "may" now reads "move its status by hand with the status control,
which is how a request Clavia never starts gets moved at all", which is the PM's own second clause.

### The stakeholder narrowing vindicated the conservative reading
"Freely" turned out to mean freedom of participation, not breadth of visibility, which is how
`actor.stakeholder` was already written — read and post on the requester-visible layer, never a
comment or a note. Only the quote changed, to `pm:answers.md:21 "read and post on the
requester-visible layer only"`.

What did need undoing was my own overstatement on `duty.intake-note-never-reaches-requester`. I had
written that a third party now sits **inside** the boundary. They do not: they stand on the
requester's side of it. The duty is retitled "never reaches anybody on the other side of the boundary,
and there is now more than one person there", and the rows cell says the duty covers two people
rather than one while the mark is what it always was. The hole underneath stays
`actor.link-guesser`'s — the requester view has no authority check — and the cell now says in words
that **nobody was invited into it**. `feat.intake-requester-view.scope.visibility` lost the same
"three parties and not two" phrasing.

The lesson worth keeping: I wrote "inside the boundary" from a one-word summary of an answer
("freely") instead of from the answer's own sentence. The narrowing did not change the facts, it
revealed that I had over-read them.

## The due-date floor, read the third time (and the right way round)

I wrote the RQ-1052 sentence twice from a gloss of the PM's answer rather than from the answer's own
words, and both times it was wrong in the opposite direction. request-writer caught it by reading
line 11.

The sentence is: the rule's working days are a floor, "so a requester may ask for **more** time than
the rule gives and never for less". More time is a **later** date. So the floor is a floor on the time
legal gets, not a ceiling on the due date, and **the stored date is the later of the two**. Asking for
a later date than the rule allows is granted; asking for a sooner one is where the floor bites.

Applied to RQ-1052: "Next week" is later than the rule's 30 October, so it was more time, so the
requester's date should have been stored and the 30th was wrong. **RQ-1052 is a counter-example on
both counts** — the wrong date was stored, and the date asked for was never recorded. The row now
says exactly that. The second half survives unchanged and request-writer confirmed it: the
conversation path recorded no date, so there were never two numbers to compare, which is why the
tighter one was stored.

### What else had quietly picked up the rule-wins reading
The RQ-1052 sentence was the only outright error, but three other places said a routing rule *sets*
the due date, which under a floor is no longer true and leans the same way. All three are corrected
to the floor:

| page | now reads |
|---|---|
| `overview.md`, the main-flow sentence | a routing rule decides who owns it, how much Clavia does alone and **the soonest it may be due** |
| `glossary.md`, `word.routing-rule` | sets its owner and its handling, and **puts a floor under its due date rather than fixing it**: the rule's working days are the soonest it may be due, and a requester who asks for longer gets the longer date |
| `feat.intake-triage.scope.route` | sets the owner, how much Clavia does alone, and **the floor under the due date**, pointing at `scope.due-date` |

`word.status` needed nothing — it carries no due-date content. No journey step of mine sets a due
date. No duty or target of mine mentions a due source, so request-writer's new
`q.obj-lb-request-due-source-when-the-floor-wins` does not reach this page; `word.due-source` in the
glossary states the three stored values and stays true whichever way that question goes.

The question's own `answer` kept the clause that was fine and gained one line, because this is the
sentence the next reader will re-gloss: **"In one line: the stored date is the later of the two."**

### The lesson, written down because it cost three rounds
Every one of my three wrong versions came from a summary of the PM's answer — "always wins", "not a
counter-example" — and never from the answer's own sentence, which was on disk and unambiguous the
whole time. A one-word gloss of a decision ("freely", "floor") is not the decision. The only reading
that held was request-writer's, and the only thing it did differently was open `answers.md`.

## word.due-source: the field names the answerer, not the number

The last hand-off from request-writer, and the fourth place a reader looks. The entry promised the
one thing the field cannot do.

It read "where the due date came from ... which of three things set the due date". After the PM's
answer on `answers.md:25`, that is false in exactly one case and it is the case that matters: when the
person asks for a date **sooner** than the matched rule allows, the floor bites, the rule's date is
stored, and `due_source` still reads `requester` — because they did answer, and only their number was
overridden.

So the entry is rebuilt around what the value actually is:

- the **word** is no longer "where the due date came from", which was the misleading claim sitting in
  the heading. It is "who answered on timing".
- the **meaning** keeps all three stored values, as asked, and then says to read it as the answerer
  and never as the provenance of the date on screen, with the sooner-date case spelled out.
- the **not the same as** cell carries the sharp end: not the due date itself, and *"not a stamp
  saying where that date came from, which is what the field's name suggests and the one thing it
  cannot be trusted for"*. That is the sentence a reader needs, and the glossary is the right home
  for it, because the trap is the field's own name.
- `pm:answers.md:25 "the source records the requester"` is added beside the code source, so the
  caveat rests on the decision rather than on my reading of it.

I wrote it in my own words and checked theirs first to stay clear of all three: the kind row's
"whether or not the date stored is theirs", the kinds page's "who decided this due date", and the
field's "except that it records the requester whenever the person asked for one". `K42 block 0`.

### The new question is named, because the entry turns on it
`q.obj-lb-request-due-source-hides-the-real-origin` is named in the meaning cell, as what decides
"whether the date that person really asked for survives anywhere". It belongs there: the recommended
option is a second field holding the date actually asked for, and if that lands the gap this caveat
describes closes and the entry gets shorter. No duty row of mine reads differently either way, so it
is named once, here, and nowhere else on my pages.

## q.intake-keep-years answered: for ever, and only Delete erases (2026-10-29)

The last one-way door. I read `answers.md:26` rather than the summary, which my own notes already
said was the only reading that has held this run.

What the row says: a request and its thread are kept **for ever** and nothing sweeps them away; what
is masked once the request is done is the **free text only**, the words a requester typed and the
bodies of messages; **a member's name stays**, because a member is staff acting in their job, so the
name a status row holds and the name composed into the routing sentence both stay for ever. It
supersedes `dec.2026-10-28.history-keeps-a-name-until-erasure`.

### The question
`status: answered`, with the `answer` quoting the row twice — once for "kept for ever" and once for
"the name of a member stays" — and recording that it is **none of the four options as written**,
because every option I had offered made something expire. The `ask`'s sentence about names being
erased at the end of a period was the thing the answer overturned, so it is reworded to the neutral
form it should have had: the period decides "whether people's names are ever erased at all". The
per-customer mechanism recorded earlier still holds and is untouched; this is the default a customer
who sets nothing gets. `D1 block 0`, `R06 0`.

### What the duty now says the period is
**For ever, with nothing sweeping.** The duty reads "Keep a request and its activity thread for ever,
mask the free text once the request is done, and accept that Delete is the only thing that ever
removes one", and its rule sentence spells out the three parts: everything stays readable for ever;
free text is masked at completion; a member's name is not free text, stays on both the status row and
inside the routing sentence, and **has no erasure path at all**.

The "link to rule text" cell was `unknown (q.intake-keep-years)` with the question now closed behind
it, which K50 exists to catch. It is now `n/a:` with the real reason — the answer names no outside
rule, keeping for ever is the customer's own choice, and the period is a per-customer setting of
which this is the shipped default.

### The tension re-worded, because it was not a tension any more
It was "A known tension: Delete ends a record before the keeping period does", written when a period
was expected to expire. There is no expiry, so the two were never rivals. It is now **"Two recorded
choices: nothing expires, and only Delete erases"**:

1. Retention never removes anything, so there is exactly one route by which a request, its thread,
   its documents and their versions ever leave the store, and it is a person pressing Delete. The
   paragraph says in so many words that Delete is not beating retention, it is **standing in for
   it**, and that a legal admin's hand is the whole of the erasure story.
2. A member's name is kept for ever with nothing able to erase it — "a former employee's name sits in
   every request they ever touched, and there is no operation in the book or the code that takes it
   out". Stated as the PM's express choice of 2026-10-29, not as an oversight, and it records that
   the rows carrying it are left to **fail** the checks that look for an erase path rather than
   worded until the checks pass.

The closing logic is kept and sharpened: the period no longer says when things go, it says they do
not, so a records rule demanding destruction at a date or removal of a name on request cannot be met
by setting a period — there is nothing to set. Delete would have to change or a new erase be built,
and either is a fresh decision.

### Swept for the superseded promise
Nothing of mine still says names are erased when a period ends. The only two places that said it were
the duty's rule sentence and the question's `ask`, both rewritten. `word.due-source` was already
clean, and no other glossary entry speaks about keeping. `cost.intake-person-per-request` gained one
clause: since nothing expires, a hard delete is now **the only way the count ever falls**.

### Both hanging items closed (2026-10-29)
- `dec.2026-10-29.kept-for-ever-and-only-free-text-masked` exists, so it is named in the duty's
  "rows that follow it" cell beside `dec.2026-10-28.delete-is-a-hard-delete`, as "the whole of it was
  settled by". `pm:answers.md:26` stays in the source cell: the decision and the PM's own row are
  both worth having, and the row is the thing a reader can check.
- `obj-lb-request.keep.until-the-period-ends` is now `obj-lb-request.keep.for-ever`. I had the id in
  two places, not the one R15 named: the duty's rows cell **and** the question's `blocks` list.
  Both swapped. `R15` is down from 2 to 1, and the one left is request-writer's.

### Correcting my own wording about K63 and K64
I had written, in both the duty's rows cell and the tension subsection, that the rows carrying the
name exposure "are left to fail the checks that look for an erase path rather than worded until the
checks pass". That was my inference from how the fix was being planned, and it is wrong: the checks
**pass**. K63 is satisfied because the keep row names a real erase, `obj-lb-request.delete`, which is
literally what it asks for; K64 never gates at all, because its trigger looks for "kept forever" as
one word while the row says "kept for ever", and this book has no `person` thing for its cascade test.

So both sentences are rewritten to say what is true: no check will raise this, the keep row satisfies
the erase-path check by naming a real erase, and destroying an entire business record is not something
a person asking to be forgotten can be offered — so the check passing says nothing about the
obligation. **This duty and its subsection are the only record of the exposure in the repo.** That is
now stated on the page rather than implied, which is the point of it being there.

It is the same mistake in miniature as the three due-date rounds: I wrote a claim about the checks
from how the work was described to me instead of from the checks' own behaviour. The difference this
time is that it was caught before anyone relied on it.

### The two new questions are named
Both touch the duty, so both are in it:
- `q.obj-lb-request-member-name-erasure` — how a member's name leaves the record when that member must
  be erased. Named in the rows cell and in the subsection, because the duty asserts there is no path.
- `q.obj-lb-request-what-else-is-masked-at-completion` — the duty says the masking covers typed words
  and message bodies; that question asks whether it reaches the four other personal values,
  `source_json` among them. The duty's own claim about what is masked turns on it, so it is named
  beside it.
Neither is a one-way door, so `D1` stays 0.

## Still open for other agents
- `K03` is 0. Every `screen.*` and action id my pages name is now defined.
- `INV1` fails on 3 actions. Not mine: it is a defect in the check itself, logged as skills-todo
  todo.1 and raised to the devs.
- `prd/decisions/dec.2026-10-27.pm-is-the-reference.md:11` still says "no real backend yet"
  (`f.decision-premise-stale`). Not mine to fix.
- `R06` now lists three open one-way doors: mine is `q.intake-keep-years`; the other two,
  `q.intake-stakeholder-store` and `q.obj-lb-request-delete-is-really-a-delete`, came with wave 1's
  target action pages and are the request-writer's.
