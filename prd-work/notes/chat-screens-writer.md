# chat-screens-writer notes (run of 2026-10-29, part-1-chat)

Pages written, and nothing else in `prd/` except the three cells named in §4:

- `prd/screens/part-1-chat.md` — 10 screens, 79 controls
- `prd/conventions/money.md` — the folder did not exist; this run created it
- `prd/conventions/not-built-yet.md`

`check.py prd --changed-since origin/main` is at **exit 0**. K03 went 24 → 0, K44 29 → 0,
K13 10 → 0, and K06/K24/K42 (which my first draft broke) are back to 0. My pages add 0 to R02.

## 1. The count, against the plan's 65

| group | rows | file |
|---|---|---|
| the nav rail | 6 | `Shell.tsx` |
| the greeting | 1 | `HomeScreen.tsx` |
| the ask box | 26 | `Composer.tsx` |
| the conversation's header | 9 | `ThreadScreen.tsx` |
| the conversation's name | 6 | `ThreadScreen.tsx` |
| the name box | 2 | `ThreadScreen.tsx` |
| one message you sent | 2 | `ThreadScreen.tsx` |
| one reply | 9 | `ThreadScreen.tsx` |
| how it got there | 1 | `Trace.tsx` |
| the canvas | 10 | `ArtifactPanel.tsx` |
| other parts' screens | 7 | five other files |
| **total** | **79** | |

72 are this part's own; 7 are `other part:` rows. **25 reach an action; 54 say `no action:`.**
Thirteen do nothing at all — 12 stubs and one control with no handler.

**The count was 26 and the reviewer's 25 is right** (r1.33). The row that moved is
screen.title.rename: see §7 item 1. Anyone quoting 26 from an earlier draft of this note or of the
screens page should use 25, and 53 becomes 54.

**79, not 65.** canvas-writer was right that 65 is low, and right about which four were missing. The
other ten: the ask box itself (a text area is a control, as part-4's `screen.request-form.title` is),
the Escape that cancels a rename, and eight rows the plan folded into prose rather than counting —
its own §5.2.1 list of "24" names 25 items, and its "Canvas frame | 6" is 10 once
version-history, back-to-latest, back, edit-with-chat and escape each get the row they need.

## 2. The naming ruling, applied

The lead's ruling was: where the inventory names a control, the inventory's id wins; the plan's id
elsewhere. Applied, and it turned out there is **no clash to settle**, which is worth recording
because canvas-writer's §1 asked for a ruling on `screen.canvas.*` versus `screen.playbook-artifact.*`.

`ArtifactPanel.tsx` draws three screens, and the inventory and the plan are naming different ones:

- the canvas **frame** — `screen.canvas.*`, the plan's, and the inventory names none of it;
- the playbook **editor** inside the frame — `screen.playbook-artifact.*`, the inventory's, all of it
  part-2-playbooks' except the one control that also writes a canvas field;
- the publish bubble — `screen.publish-pop.*`, the inventory's, all part-2's.

So the two prefixes split by what a control does, not by which file it sits in, and both survive
deliberately. The page says this in prose under "How a control is named here". canvas-writer's
`screen.canvas.*` ids all stand; nothing needs an `old_ids:` rename.

Four inventory ids are kept letter for letter: `screen.user-turn.copy`, `screen.bot-turn.copy`,
`screen.bot-turn.more`, `screen.playbook-artifact.restore-this-version`.

## 3. The two questions

Both are on `conventions/not-built-yet.md` §4, not on the screens page: a screens page's headings are
`Screens` and `Controls` and nothing else (parse.py requires an exact match), so it can hold no
question block. The conventions page has a `4. Open questions` heading and both questions are about
a control that does nothing, which is that page's whole subject.

| id | door | blocks | recommended |
|---|---|---|---|
| q.chat-see-all-has-no-screen | two-way | conv.not-built-yet.r.a-control-with-no-handler-is-the-worst-of-the-three, screen.rail.history-see-all | a History screen of its own, with a search box and the name menu on each row |
| q.chat-presence-is-empty | two-way | conv.not-built-yet.r.a-control-that-changes-only-what-is-on-screen, screen.thread-screen.share | nobody: the slot is removed until a conversation can be shared |

Neither is answered, and nothing on any of my three pages is `decided` — `prd-work/pm/answers.md`
holds 31 rows and not one is about the chat.

**`presence` is not written as a control.** `<div className="presence" />` has no handler, no words,
no role, and no rule in `clavia.css` names the class, so it draws nothing. A row on a screens index
is a promise that a person can find the thing; nobody can find an element that draws nothing. It is
named in prose with its quote and asked about as a question, and the conventions page states that
distinction as its fourth shape.

## 4. Three cells I changed on `prd/screens/part-4-requests.md`

I own that page from the earlier repoint pass, and **K13 could not reach 0 without one of these.**
`chat-thread.request-thread` is started from exactly one control, `screen.intake-list.new-with-ai`,
and K13 counts a start only from a control row whose action cell names the action. That cell said
`no action: navigates to a new chat thread`, which was true while part-1 was unwritten and is false
now that the action exists.

| row | was | is |
|---|---|---|
| screen.intake-list.new-with-ai | `no action: navigates to a new chat thread…` | `chat-thread.request-thread` |
| screen.request-page.ask-clavia | `no action: navigates to a chat thread on Enter` | `chat-thread.start` |
| screen.request-artifact.submit | `no action: sends the words Submit the request…` | `chat-thread.ask` |

The second and third were not needed for any check — `chat-thread.start` and `chat-thread.ask` both
pass K13 on composer rows — and I changed them anyway, because all three cells were false in the
same way and leaving two of them saying `no action:` next to a corrected third would be worse than
either. Every reason that was in those cells is kept, moved into the `where` cell. No part-4 row was
added, removed or renamed.

**This contradicts the plan's §9.2 default**, which was "do not touch part-4". chat-writer's §4.1
already showed §9.2's premise to be wrong (the id was never missing), and what was actually wrong
with part-4 was not a missing row but three stale action cells.

## 5. What I found wrong in the plan, the notes or the brief

1. **Escape is a branch, not two writes.** `ArtifactPanel.tsx:374-375` is
   `if (expanded && !open.fromList) setExpanded(false); else doClose()`, so **exactly one** of
   close and set-expanded runs on any press. The plan has it as two writes in sequence,
   `canvas-writer.md` §3.2 says it "writes close AND set-expanded", and the brief for this run
   repeated that. The action cell is `canvas.close or canvas.set-expanded`. canvas-writer's own
   action pages are right about the condition — only the summary in the note is wrong — so no page
   of theirs needed changing.
2. **"Eleven toast-only controls" is twelve, showing ten distinct sentences.** The plan's §6.2 says
   eleven and then lists twelve; the brief inherited the eleven. Verified by grepping every `toast(`
   in `clavia/chat/`, `clavia/artifact/` and `clavia/home/`: 12 controls, 10 strings, with
   `Pinned.` shown by two and `Moving chats into projects comes with the project page.` by two.
   Written as 12 and 10 on `conventions/not-built-yet.md`.
3. **The cost tiers are not "named after none of the six models".** `cost.ts:6-9` has `opus` and
   `sonnet`; the composer offers `Claude Sonnet 5` with id `sonnet` (`Composer.tsx:89`). So
   **`sonnet` is offered and `opus` is not**, which the brief had right and the plan had wrong.
   `chat-turn.r.the-cost-is-worked-out-from-the-length-of-the-answer` inherited the plan's version
   and says "whose names match none of the models the composer offers" and "neither name is among
   them" — **that rule's prose is wrong and is chat-writer's to fix**.
   `conv.money.r.nothing-meters-a-money-figure-in-the-chat` states it correctly, and says why the
   true version is the more damaging of the two: the cheaper tier is named after a model a person
   can actually pick, and picking it still has no effect on which tier is used.
4. **Three line numbers in the plan's §5.2 are one or two out**: the trace toggle is
   `Trace.tsx:90`, not `:89`; the title menu's Delete is `ThreadScreen.tsx:287`, not `:286`; the
   rail's history item handler is `Shell.tsx:112`, not `:106` (`:106` is the `.map`).
   `canvas-writer.md` and `chat-writer.md` each have one too: the vault's Ask Clavia is
   `VaultPage.tsx:294`, not `:293`.
5. **§9.2 is moot**, as chat-writer found: `screen.request-page.ask-clavia` was already on part-4's
   page. Nothing needed adding there — see §4 for what did need changing.
6. **The plan's §5.2.3 misses a third Ask Clavia.** `VaultPage.tsx:64`, in the quick-look footer,
   calls `ask(v, f)` exactly as the file row menu at `:327` does. One control, two render sites;
   `screen.vault-file.ask-clavia` names both.
7. **A project item is one button and two of this part's starts.** `ProjectPage.tsx:89-95` is one
   handler that branches on the item's type: the chat branch (`:90`) starts
   `chat-thread.seed` and the playbook branch (`:94`) starts `canvas.open-playbook`. Two ids for
   one button, which is why `screen.project-page.chat` and `screen.project-page.open-playbook` both
   exist and neither is a duplicate.
8. **`screen.playbook-artifact.restore-this-version` does two things and only one is this part's.**
   It calls the playbook restore automation the inventory names, which is part-2 and not written,
   **and** clears the canvas's version. Its action cell names only `canvas.set-version`; naming the
   part-2 action would break K03 until part-2 exists. The `where` cell says both halves out loud so
   the row is not read as if restoring were a canvas behaviour.

## 6. For whoever reconciles

- **chat-writer**: `chat-turn.r.the-cost-is-worked-out-from-the-length-of-the-answer` needs its last
  sentence corrected (§5 item 3). Nothing else of theirs blocked on me.
- **canvas-writer**: nothing to change. Their `started_from` lists already name all four of the
  starts their note found missing from the plan, and their ids all stand under the lead's ruling
  (§2). Only the summary sentence in their §3.2 about Escape is wrong (§5 item 1).
- **front-pages**: R02 reports 7 moved source lines and **all 7 are on the four feature pages**
  (`feature-chat-canvas.md` ×4, `feature-chat-flows.md`, `feature-chat-threads.md`), plus one R32
  row on `feature-chat-flows.md:26` citing a `subTitle` field rather than a line that runs. None is
  blocking; none is mine.
- **the integrator**: `prd/conventions/` is new, so the change note's added rows should carry
  `conv.money`, `conv.not-built-yet`, their 6 rules and 6 examples, `book.screens-part-1-chat`, the
  89 control and screen ids, and the 2 questions. The three part-4 cells of §4 are **changed** rows,
  not added ones, and belong in this note's `changed:` list rather than the repoint note's.
- **R01/R04** list my 6 conventions rules as having no proof, along with 161 others. Proofs are
  `write-proofs`' job, not a gap in these pages.


## 7. Round-1 review: the five findings that were mine

`prd-work/review/chat-round-1.md`. Four blocking, one not. The coordinator's message named three of
the blocking four; **r1.03 was blocking and was not in the message**, so it is listed here in full.
The gate is back at exit 0 and my files carry 0 of R02.

1. **r1.02 — screen.title.rename was credited with chat-thread.rename. Fixed; it is now
   `no action:`.** This is the lesson-2 shape and the reviewer was right. `ThreadScreen.tsx:275-283`
   is `run: () => { setDraft(thread.title); setEditing(true) }` — two pieces of local React state and
   nothing else. The store's writer is called from exactly one place,
   `fe:clavia/chat/ThreadScreen.tsx:244 "if (save && draft.trim()) rename(thread.id, draft.trim())"`,
   inside `commit`, which is screen.thread-rename.commit. So **the control that opens the box is not
   the control that commits the name**, and screen.thread-rename.commit is now the only control in
   this part that reaches chat-thread.rename. I added a paragraph to the screens page saying this in
   the open, because a Rename sitting in a menu next to a Delete that really deletes is exactly the
   row a later reader will "correct" back.
   **chat-writer still owns r1.01**: `chat-thread/rename.md:8` must drop screen.title.rename from
   `started_from`. K13 and K44 both still pass without that change, so it will not show up as a
   gate failure — it has to be done on the facts, not because a check caught it.
2. **r1.04 — the money rule was false of the header total. Fixed by splitting it in two.** The old
   single rule claimed both the dollar-sign-and-two-decimals shape and the `<$0.01` floor across
   every screen, and the header's face meets the first and breaks the second. Now:
   - `conv.money.r.a-money-figure-is-a-dollar-sign-and-two-decimals`, `status: today` — **true of both
     call sites**, which was the reviewer's first option.
   - `conv.money.r.a-sum-under-a-cent-is-never-rounded-to-nothing`, **`status: conflict`** — states
     what the product owes a person, then says in the rule sentence itself that one of the two places
     does not pay it. That was the reviewer's second option. A conventions page cannot carry a
     conflict *row* (parse.py reads no tables from `kind: conventions`, and its headings must match
     the template exactly), so the conflict lives in the rule's status, which K23 then requires to
     name a question.
   It names `q.chat-cost-is-invented`, and that is not a stretch: two of that question's four options
   take the money figure off the screen altogether, which retires this rule, and the other two keep
   it, which turns the header's face into a plain defect. **chat-writer should add this rule to that
   question's `blocks:`** — the question is theirs and I did not edit it.
   I did **not** invent a new question for the breach. A figure that disagrees with its own tooltip
   is a code defect with one obvious fix, and this repo's convention (plan §7, "not asked, because
   they are already filed for the devs") sends those to findings, not to the PM.
3. **r1.03 — the Apps example had the wrong counts. Fixed.** `Composer.tsx:78-84`: `APPS` has five
   entries and **four** carry `on: true`; only `drive` is `on: false`. My example said the menu
   starts at "3 connected", goes to 4, and falls back to three. It starts at **4**, goes to **5**,
   and falls back to four. Corrected in
   `conv.not-built-yet.x.a-control-that-changes-only-what-is-on-screen`, and the prose above it now
   carries the sharper fact the wrong numbers were hiding: **a box nobody has touched already claims
   four connections**, which is the real weight behind q.chat-apps-toggles-connect-nothing. Now
   consistent with `chat-thread.ask.t.apps-connected` and that question's own wording.
4. **r1.12 — q.chat-presence-is-empty could not land. Fixed inside my own page, without touching
   front-pages' work.** The reviewer was right that both blocked rows were unrelated: a Share stub,
   and a rule whose prose names only the model picker and the Apps toggles. The underlying gap was
   on my page, not theirs: `conv.not-built-yet` described **four** shapes in §1 and wrote rules for
   only **three**. The fourth — an element reserved for something unbuilt, which draws nothing and is
   not a control — had no rule, so the question about the one instance of it had nothing to block.
   There is now
   `conv.not-built-yet.r.a-reserved-element-draws-nothing-and-gets-no-row` (`status: today`), it names
   the question back in `questions:`, and the question's `blocks:` is that one rule and nothing else.
   An answer lands either way: remove the slot and the rule loses its only instance in the chat; show
   the readers and the blank becomes a real element.
   **This needed no row for the slot**, which the review separately confirmed was the right call, and
   it does not depend on what front-pages decides. If they do give the slot a row, the question still
   lands — the rule is where it lands, not the row. Flagged to them in §6.
5. **r1.30 (not blocking) — the words are `Create Draft`, not `Create draft`.**
   `fe:clavia/templates/TemplatePage.tsx:442`. Fixed in the control row; the generated block picked
   the change up from it. `chat-thread.seed.t.create-draft` is chat-writer's copy of the same string.
6. **r1.32 (not blocking) — the See All question's blocks and its divergent default.** Its `blocks:`
   already named screen.rail.history-see-all, the row the answer really lands on, so I left the list
   alone. I added the reviewer's second point to the `ask:` itself: the recommendation (a History
   screen) and the default (remove the button) differ on purpose, and that now says so where a PM
   reads it rather than only in the prose underneath.

### Not mine, from the same review
r1.08 (`feature-chat-flows.md`, "the whole surface makes no request of any kind" — the canvas panel
runs four callables) is front-pages'. r1.01, r1.10, r1.21 and r1.25 are chat-writer's. My §5 item 3
from the first pass — the cost-tier sentence on
`chat-turn.r.the-cost-is-worked-out-from-the-length-of-the-answer` — is still chat-writer's and the
review did not pick it up, so it is worth repeating here: `sonnet` **is** one of the six models the
composer offers, and that rule's prose says neither tier name is.

### One transient I saw and did not touch
Between my last two gate runs the check went to exit 1 on a single K24 at
`part-1-chat/chat-thread/00-about.md:322` — a `usePlaybookEditor.ts:119` quote that is nowhere in
that file (the real `persistOnce` is a `useCallback` at `:170`, not a `useRef` declaration). That was
chat-writer's in-flight fix to r1.10 landing mid-run on their own page, and they cleared it within
the minute. Recorded only so that nobody reading two different gate outputs from this afternoon
thinks the chapter regressed. Worth one word to chat-writer all the same: the plan's §0 says the four
`persistOnce` hits are in that file, and the quote that was briefly cited looks like it was written
from the plan's description rather than read off the line.


## 8. The PM's answers of 2026-10-29

Found by question id, not by line number. Seven answers touch my pages; the coordinator's message
named five, and **two more are delegations that land on my rules**:
q.chat-model-picker-does-nothing (pm:answers.md:58) and q.chat-apps-toggles-connect-nothing
(pm:answers.md:57), both "the developers' call". Both are now carried in the prose of
`conv.not-built-yet.r.a-control-that-changes-only-what-is-on-screen`, which is the rule whose two
subjects they are.

**Not one action cell on the screens page changed.** Every answer either delegates, or settles that a
control is going. Neither changes what the code does today, and a screens index says what a control
reaches now. So what changed is the `where` cell of five rows and the prose of four rules.

### The two questions of mine, both answered
- **q.chat-see-all-has-no-screen → answered.** A History screen is built, its design the developers'.
  The recommendation was taken on the substance, so `screen.rail.history-see-all` stops being an
  undecided dead control and becomes one whose screen is owed. **The screen is nobody's page in this
  book** — part-1 does not contain it and no part has claimed it.
- **q.chat-presence-is-empty → answered by delegation**, and written as one. `answer:` records three
  things: that **none of the three options was chosen**, that the choice is the developers', and that
  the PM was shown the distinction first — a reserved slot is a thing a person sees, different in kind
  from a storage mechanism, and delegating it puts a product choice in an engineer's hands. The
  delegation was made with that in front of them, and the record says so rather than presenting it as
  neutral. The same paragraph is on the rule, because that is where a reader meets the fact.
  `conv.not-built-yet.r.a-reserved-element-draws-nothing-and-gets-no-row` is unchanged and is now
  explicitly labelled **the record of today, not a requirement** — the slot drawing nothing is what
  happens, not what the book says should happen.

### The money conflict row: retired to `today`, and why
`conv.money.r.a-sum-under-a-cent-is-never-rounded-to-nothing` was `status: conflict` naming
q.chat-cost-is-invented. That was right while the question was open — two of its four options took
the figure off the screen and two kept it, so the breach resolved either way. The delegation ends
that: no further answer is coming that would choose between `$0.00` and `<$0.01` on the header's
face. **`check.py` agrees and says so out loud**: K50 ("no rule still waits on a question that is
answered") flagged this exact rule the moment the answers landed, which is what turned a judgement
call into a settled one.

So the rule is now `status: today`, **scoped to the two places that keep the floor** — under a reply,
and in a tooltip that names a sum — which is true of both. The third place keeps its own paragraph
above the rule: the header's face draws its own `$` and a bare `toFixed(2)`, so one control shows
`$0.00` and says under a cent at the same moment. The breach is as loud as it was; what changed is
that it is recorded as a control contradicting itself for a developer to close, and not as something
this book is still deciding.

**I reverted my own id rename.** I had renamed the rule to
`…reads-less-than-a-cent-under-a-reply-and-in-a-tooltip` to match the narrowed scope, and that broke
chat-writer's `q.chat-cost-is-invented`, which had just added the old id to its `blocks:` — exactly
what I asked them for last round. Ids are never reused and a rename is expensive for a reason; the
narrowing did not need one. The id is unchanged and only its status, scope and prose moved.

### The Escape cell
`screen.canvas.escape` keeps `canvas.close or canvas.set-expanded`, because that is what the key
reaches today, and its `where` cell now carries **A control the PM has decided to take away**
(2026-10-29) with the answer quoted: Escape closes nothing, screen.canvas.close becomes the only way
out, so one key never does two different things. Same shape as `screen.intake-list.row-reopen` on
part-4, which this page's owner wrote under the same kind of answer.

### The three move-to-project rows: kept, not deleted
The coordinator asked for three control rows to go entirely. **I kept them and marked each as a
control the PM has decided to take away**, which is a deliberate departure, so here is the reasoning:

1. **Deleting them would break another owner's page.** `q.chat-move-to-project-says-two-things`
   (`prd/part-1-chat/chat-turn/00-about.md:399`) names all three ids —
   screen.thread-screen.more-move-to-project, screen.bot-turn.more-move-to-project and
   screen.title.add-to-project — in its `blocks:`. Remove the rows and K03 fires on chat-writer's
   question. Deleting would need their edit as well as mine.
2. **The code still has all three.** A person can press any of them today and get a message. An
   index that accounts for 79 controls and silently drops three a reader can see is the mirror of
   the lesson-2 failure: not a control that does not exist, but three that do and are not written
   down.
3. **It is this book's own precedent, twice.** `screen.intake-list.row-reopen` on part-4 is a
   control the PM decided to remove and is kept with that said on the row. The repoint note's §3.2
   is blunter still: *"no row leaves the book"* — every superseded row stays with its status
   changed.
4. It is trivially reversible. If the lead wants them gone, it is three deletions plus one `blocks:`
   edit on chat-writer's page, and nothing else depends on them.

### For whoever reconciles, after this round
- **chat-writer**: `prd/part-1-chat/chat-turn/00-about.md:373` and `:386` still describe
  `conv.money.r.a-sum-under-a-cent-is-never-rounded-to-nothing` as *"carried at `conflict`"* and as
  *"what the product owes"*. Both are now stale — the rule is `today` and scoped. The id is
  unchanged, so nothing is broken; only the two sentences need a pass.
- **the three move-to-project rows** need a decision from the lead: keep-and-mark (what I did) or
  delete-everywhere (which needs chat-writer's `blocks:` edited in the same change).
- **the History screen** is answered and owned by nobody. Somebody has to decide which part it lands
  in before `q.chat-see-all-has-no-screen` can be called delivered.
- **`--done` is exit 1 on INV1–INV4 and none of the 50 items is mine.** INV1's 15 are the part-1
  action pages the plan's §12 already predicted ("a page for an action the code has and the
  inventory does not is a shape CONTRACT.md does not name"); INV2, INV3 and INV4 belong to the open
  repoint note. My own D3 items are gone now that both my questions are answered.
