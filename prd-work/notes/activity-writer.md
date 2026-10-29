# activity-writer notes (run of 2026-10-28, part-4-requests)

Pages written, and nothing else touched in `prd/`:

- `prd/part-4-requests/obj-lb-request-activity/00-about.md`
- `prd/part-4-requests/obj-lb-request-activity/lb-intake-post-activity.md`
- `prd/part-4-requests/kinds-request-activity-kind.md`

## 1. Ids I needed from another owner

| what I needed | where I got it | what I did |
|---|---|---|
| `screen.request-page.say-send`, `screen.request-page.say-box`, `screen.requester-portal.send-answer` | `prd-work/notes/screen-controls.md` rows, as plan §4a lists them | named them in `started_from`. **screens-writer** must define all three on `prd/screens/part-4-requests.md` or K44 fails |
| `obj-lb-request.c.may-touch` | plan §3, last row | named in `.r.refuses-who-may-not-act` and the who-may case. **request-writer** must define it on `obj-lb-request/00-about.md` |
| `obj-lb-request.lb-intake-create-request`, `obj-lb-request.lb-intake-change-status`, `obj-lb-request.lb-intake-route-request` | plan §4a | named in my history row and in the kinds table's `calls actions` |
| `obj-lb-request.delete.r.takes-the-thread` | read off `prd/part-4-requests/obj-lb-request/delete.md:26` after request-writer wrote it | my `obj-lb-request-activity.l.request` end-of-life cell now says `cascade obj-lb-request.delete.r.takes-the-thread`, which is what K53 wants against their ripple row's `cascade`. I first wrote `unknown` with a question of my own and K53 fired; the question is gone and their rule is named instead |
| `obj-lb-request.f.updated-at` | **closed in round 1.** It was in neither the plan nor the inventory when I first wrote the page, so I did not invent it and said so in the prose. request-writer has since defined it at `prd/part-4-requests/obj-lb-request/00-about.md:38`, and r1.04 caught that my prose had gone stale | it is now in `writes_fields` and in `.r.writes-one-row`'s `uses`, so the action genuinely writes two stored things and K26's `part-done` case stands on `writes_fields` rather than on a question alone |

## 2. Ids I needed and did not find anywhere

| what | where it should have been | what the page does instead |
|---|---|---|
| a thing page for `OBJ_lb_member`, `OBJ_lb_document_version` and `OBJ_lb_contract` | `prd/part-4-requests/...` or another part. All three are `not-written` in plan §2, yet three of my five link rows point at them | K03 blocks a `to:` cell naming a thing with no page, so those three rows say `n/a: <the table, and why it has no page>` in `to:`. **request-writer wrote `obj-lb-member` plainly in their own link rows and K03 is failing on it** (5 of the 27 K03 items). The two of us encoded the same situation differently; the integrator should pick one. The lawful options the scripts allow are `to: n/a: <reason>` (what I did) or a `status: planned` thing page holding only "## 1. What it is" (which neither of us may create, by the file-owner rule) |
| a page or a kind row for the three Contracts automations that write `event` activity rows (`LB \| review.start`, `review.decide_clause`, `review.complete`) | plan §4d marks all three not-written | the `event` kind row names only `obj-lb-request.lb-intake-create-request`; the other three are described in words in §1 of the kinds page with a `be:` quote, with no id. This is the same gap plan §9 row 1 raises as its one must-ask |

## 3. Things found in the code that are not in `findings.md` (not my file to edit)

| id I would give it | kind | what | evidence |
|---|---|---|---|
| f.portal-filter-runs-in-the-browser | code | The requester view's read is filtered **only by request**, with no condition on `portal`. Every activity row of the request — comments and internal notes included — is returned to whoever opens that view, and the unmarked rows are dropped in the browser. So "an internal note is never shown to the requester" is true of the page, not of the read: the note's words are in the requester's browser. The file's own comment says a browser filter "would be a guess", and the filter it does run is in the browser, on a server-set flag. | `fe:data/intakeRecords.ts:536 "property: 'properties.request'"` (the only filter), `fe:clavia/intake/RequesterPortal.tsx:82 "filter((a) => a.portal === true)"`, `fe:clavia/intake/RequesterPortal.tsx:7-10`. Written up as `obj-lb-request-activity.lb-intake-post-activity.r.requester-view-reads-every-row` with `q.obj-lb-request-activity-portal-is-the-only-boundary` |
| f.status-rows-carry-the-lawyers-note-to-the-requester | code | `LB \| intake.change_status` writes its activity row with `portal: true` **and** copies the note the caller typed into `message_body`. So a status move and whatever was typed beside it are shown on the requester view. `reply` is not the only kind that crosses the line. | `be:entities/WORKFLOW_DEFINITION/6ae1a2dedd4a2e2af4580aec_1.json:1452-1458`. Written up as `q.obj-lb-request-activity-status-rows-reach-the-requester` on the kinds page |
| f.via-and-to-name-are-never-written | code | `via`, `to_name`, `message_subject`, `links` and `version_ref` are written by nothing but `post_activity`, from caller inputs that no screen passes: `RequestPage.say` and `RequesterPortal.send` both send `requestKey`, `kind` and `body` only. The timeline nonetheless draws "via <channel>" and "replied to <first name>", so the channel icon the walkthrough describes can never appear and every reply reads "replied to the requester". | `fe:clavia/intake/RequestPage.tsx:382`, `fe:clavia/intake/RequesterPortal.tsx:91`, `fe:clavia/intake/RequestPage.tsx:214` and `:234`. Written up as two `match: no` screen-text rows |
| f.post-activity-file-declares-1-and-deploys-2 | doubt | `6ae1a2d3ee6a624e0e15fa3d_1.json` is saved at version 1 but carries `deployedVersion: 2` with deployment notes for LB-50. The inventory names version 1 and there is only one saved file, so that is what I quoted, but the rule text I wrote for the actor resolution comes from the **deployment note** at `:22`, which describes the deployed definition. R34 flags the same shape on `create_request` (declared 3, deployed 2) and does not flag this one. | `be:entities/WORKFLOW_DEFINITION/6ae1a2d3ee6a624e0e15fa3d_1.json:17-27` |
| f.escaped-pipe-in-a-source-quote | book | A source quote holding the automation name needs the pipe escaped inside a markdown table (`LB \| intake.post_activity`). In a **table cell** the parser unescapes it and K24 passes; in a **rule block's `sources:` list** it does not, and `obj-lb-request.lb-intake-check-details.r.runs-without-resolving-the-actor` is the one K24 failure in the book because of it. | `check.py prd --inventory ... --full`, K24 |

## 4. Check state of my three pages

`python3 .claude/skills/write-prd/book/scripts/check.py prd --inventory prd-work/inventory.json`

Every blocking check is 0 on my three pages **except INV1**, and INV1 fails for the reason
`findings.md` already records as `f.reader-missed-controls`:

```
INV1 obj-lb-request-activity.lb-intake-post-activity started_from
     ['screen.request-page.say-send', 'screen.request-page.say-box',
      'screen.requester-portal.send-answer'] is not in its inventory row
```

The plan (§4a, and the finding's "what it blocks" cell) says defining the controls on the book's
own screens page works round this. **It does not satisfy INV1.** Reading `inv1()` in `check.py`:
when the action **is** in the inventory, the only accepted `started_from` values are the refs in
that inventory row. This action's row has `started_from: []`, so the accepted set is empty and
any value fails. The same line fails for `obj-lb-request.lb-intake-change-status` and
`obj-lb-request.lb-intake-create-request`, so it is a plan-level gap, not one page's.

Three ways out, for the integrator to choose:

1. re-run the unifyapps reader with the control reader fixed, so the inventory rows carry their
   real `started_from` (the right fix; it is what `f.reader-missed-controls` asks for);
2. hand-add the `started_from` refs to `prd-work/inventory.json` from the verified quotes in
   `prd-work/notes/screen-controls.md`, and say so in the finding;
3. mark the three pages `ours: no-code-yet`, which makes INV1 skip them. **Do not do this** — it
   is false (the automations exist, are deployed, and three verified controls call this one) and
   it would put all three pages on R23 as actions the code does not have.

Report-only lines worth a reviewer's eye on my pages:

- **R14** lists `obj-lb-request-activity.history.timeline` copying the four personal fields, with
  `q.intake-keep-years` open and named by `obj-lb-request-activity.conflict.history-personal`.
  That is the intended outcome of F2's third road, not a defect to clear.
- **R32** still flags ten of my sources as citing a `title`, `description` or `subTitle` field
  rather than a line that runs. Each one is deliberate: a stored object's field declaration and an
  automation's own description are the only places some of these facts are written, and the three
  on `.r.sends-nothing-outward` and `.r.writes-one-row` support absence claims that no running line
  can make. I cut this list from twenty by citing property-declaration lines instead of their
  `title` lines in the fields table.
- **R20/R01** list every rule of mine as not yet proved and not yet confirmed, which is right:
  `pm/answers.md` is still an empty table, so nothing on my pages is `decided`.

## 5. What I decided, and why

- **Nothing is `decided`.** `pm/answers.md` has no rows, so K47 could not be met and the brief's
  rule stands: fourteen rules are `today` on `be:`/`fe:` quotes, one (`.r.mentions`) is `unknown`
  on `proto:` quotes with a question, and the prototype's way is the recommended option.
- **The three composer mode buttons are not starts.** `screen.request-page.say-reply`,
  `say-comment` and `say-note` only set what the composer will post; `screen-controls.md` records
  them as `no action`. They appear on this page as screen text, not in `started_from`. The three
  real starts are the send button, Enter in the composer box, and the portal's Send Answer, which
  is what plan §4a lists.
- **Nine kinds, three postable.** `reply`, `comment` and `note` are the only kinds a person may
  post; `event`, `status` and `assign` are written by three other automations; `version`, `email`
  and `clavia` are declared and written by nothing saved, and are marked `planned` with
  `q.obj-lb-request-activity-three-unwritten-kinds`.
- **No states, no part-way rows.** Nothing updates or deletes an activity row — the seven
  automations that touch the table only create and read — so section 3 says `None`, and the
  action page's "People part way through" says `None` too.

## 6. Round-1 review: what I changed (2026-10-28)

Seven of the 31 findings in `prd-work/review/round-1.md` name me. All seven are fixed; I left
nothing of mine open.

| finding | blocking | what I changed |
|---|---|---|
| r1.04 | yes | `obj-lb-request.f.updated-at` is defined now, so it is in `writes_fields` and in `.r.writes-one-row`'s `uses`, and the stale sentence in §1 is replaced by one that says the run writes two stored things and that is why `part-done` is answered |
| r1.05 | yes | `t.posted-toast` was `match: yes` on two strings no successful post ever shows. They are the screen's fallback for a run that returns no message (`fe:clavia/intake/RequestPage.tsx:387 "result.message \|\|"`), and the automation always returns one (`be:...6ae1a2d3ee6a624e0e15fa3d_1.json:787`, out of the STOP node at `:988`). The row is now `match: no` and quotes what a lawyer really reads — "Replied on RQ-1052. The requester can see it." / "Commented on RQ-1052. It stays inside Clavia." — including that the written words say **Clavia** where the screen says **legal** |
| r1.06 | yes | the 200-row read cap had no home anywhere. New `today` rule `obj-lb-request-activity.r.read-caps-at-200` on the thing page, with `fe:data/intakeRecords.ts:523 "const ACTIVITY_LIMIT = 200"`, `:543 "limit: ACTIVITY_LIMIT"` and `:539` for the oldest-first order; example `x.read-caps-at-200` is the reviewer's own 201-row case; new `q.obj-lb-request-activity-read-cap` (two-way, paging recommended); §1 of the thing page no longer implies a screen shows the whole timeline; `.r.requester-view-reads-every-row` now says "up to the 200 the read is capped at" and names the cap rule in `uses`; new screen-text row `t.timeline-caps-at-200` on `screen.request-page.tab-activity`, `match: no`. Per the action-page card's own guidance, a read cap stays `today` in the as-built book and gets a question, not a rule that pretends it is product |
| r1.16 | no | the four absence rows (archive, restore, copy, merge) now say in the cell that the evidence **is** an absence, that the object's declared description is what carries it, and that no code path was found; each also cites `be:...6ae1a2d3ee6a624e0e15fa3d_1.json:887 "storage_by_unifyapps_create_record"`. R32 no longer lists any of the four |
| r1.21 | no | see the count below |
| r1.25 | no | `.r.ordered-by-seq` is retitled and reworded to name the third tiebreak, and cites `fe:data/intakeRecords.ts:541 "{ field: 'id', order: 'ASC' }"`. Its "steady order" promise now rests on the key that makes it steady |
| r1.28 | no | `obj-lb-request-activity.f.portal`'s meaning cell no longer says only "the writer sets it from the kind": it says the composer does, that the status-move automation reads no kind and writes it true on every row it logs, and it points at `q.obj-lb-request-activity-status-rows-reach-the-requester`. The cell cites `be:...6ae1a2dedd4a2e2af4580aec_1.json:1458 "portal"` as well |

### r1.21, my share: comment-only `fe:` and `proto:` sources

My three pages carried 8 citations landing on a `//` or `/* */` line. **Seven are replaced with a
line that runs:**

| was | is now | on |
|---|---|---|
| `fe:clavia/intake/RequestPage.tsx:8` | `fe:data/intakeRecords.ts:541` | `r.ordered-by-seq` |
| `fe:data/intakeActions.ts:330` | `fe:data/intakeActions.ts:340 "kind: 'reply' \| 'comment' \| 'note'"` | `r.only-three-kinds` |
| `fe:data/intakeActions.ts:28` | `fe:data/intakeActions.ts:370 "unwrap<PostActivityResult>(envelope"` | `r.refuses-who-may-not-act` |
| `fe:clavia/intake/RequesterPortal.tsx:8` and `fe:clavia/intake/RequestPage.tsx:11` | `be:...6ae1a2d3ee6a624e0e15fa3d_1.json:920 "n_pb8ew.outputs.result.portal"` and `fe:clavia/intake/RequesterPortal.tsx:82 "filter((a) => a.portal === true)"` | `r.portal-comes-from-the-kind` — the coordinator's point exactly: the file comment is prose, the filter is the line that runs |
| `fe:clavia/intake/RequesterPortal.tsx:9` | `fe:clavia/intake/RequesterPortal.tsx:49 "useRequestActivity(r?.id)"` | `r.requester-view-reads-every-row` |
| `proto:src/modules-work.js:2694` | `proto:src/modules-work.js:2709 "const tag = (anchor, typed) => menu(anchor, people()"` | `r.mentions` |

**One is kept on purpose:** `fe:clavia/intake/RequestPage.tsx:9` on `.r.seq-is-max-plus-one`, which
is where ticket **LB-52** is named. No line that runs names a ticket, and the rule's behaviour is
carried by the running `be:...:787 "seq = maxSeq + 1L"` beside it. Rather than drop the ticket or
downgrade a rule the code plainly does, the sentence now ends: "The code's own comment names ticket
LB-52 as the open fix; nothing that runs names it, so the ticket is the comment's word, not the
code's." A reader cannot now mistake the comment for behaviour.

After the pass: **29 `fe:`/`proto:` citations on my three pages, 1 on a comment line.**

### Check state after round 1

`check.py prd --inventory prd-work/inventory.json` — every blocking check is 0 on my three pages
except **INV1**, which stays at 3 (mine plus request-writer's two). I have not worked around it: it
is the check's own defect, logged as skills-todo `todo.1`. Book-wide **R32 is 26**, unchanged in
count but no longer holding any row of mine whose only source is prose: the three of mine still
listed are the object's declared description behind two `None:`/absence reasons and one field title
("Linked requests", which is the only place the store says what `links` holds).

## 7. Round-2 review: what I changed (2026-10-28)

`prd-work/review/round-2.md` confirms my seven round-1 fixes genuinely fixed, the comment-line
sweep clean, and the `history.timeline` / `conflict.history-personal` construction sound on a
second reading by a different reviewer. Three new findings name me; all three are fixed.

| finding | blocking | what I changed |
|---|---|---|
| r2.03 | yes | `obj-lb-request-activity.f.rule-text` is now `personal: yes`. It is built by joining words and, when the matched rule names an owner, ends with that person's own full name off their member row: `be:...6ae1a3f1dd4a2e2af4583dcf_1.json:1047 "ruleText = ruleText + ', assigned to ' + nameOf(assignee)"`, now cited on the field. Three consequences followed, all taken: `obj-lb-request-activity.history.timeline` lists `f.rule-text` in `copies fields` (it already named route-request as a writer, so the field was the only thing missing); the "name readable after target delete" cell names the owner's full name inside the rule sentence as a third thing that reads back; and `obj-lb-request-activity.conflict.history-personal` enumerates it, with the route quote added to the row's sources. **The reviewer was right that this is the fault the F2/R14 machinery exists to catch, and right that it was a two-cell edit — but it was four cells, because the mark is useless without the three places that read it** |
| r2.05 (shared with request-writer) | yes | the key is described properly now. `f.activity-key`'s meaning says it is the primary key, that seven automations build it three ways, and points at a new `today` rule `obj-lb-request-activity.r.key-is-built-three-ways` with one quote per construction; `x.key-is-built-three-ways` is the reviewer's own two-concurrent-routing-runs case and shows the three literal keys side by side; `obj-lb-request-activity.conflict.key-shape` sets the store's declared `<request>-aNN.` shape against the three writers that do not keep it; `q.obj-lb-request-activity-key-shape` asks what the shape should be (two-way, one shape with the clock recommended). I also closed the reasoning leak the reviewer found: `.r.seq-is-max-plus-one` now says in its own sentence that what makes a shared order number harmless **here** is the clock in **this** automation's key, and names the key rule, so nobody can carry that reasoning across to a writer where it does not hold |
| r2.07 | no | `f.via` said "Nothing saved ever writes it", and post_activity writes it: `be:...6ae1a2d3ee6a624e0e15fa3d_1.json:912 "n_ql5ty.outputs.result.via"`, with a refusal for an unknown value. The cell now says the automation does write it from what the caller passes and refuses a value outside the seven, and that what no screen does is pass one. The two screen-text rows that leaned on the same wrong claim (`t.channel-icon`, `t.replied-to-name`) now say "posted from a screen" rather than "no post ever" — both stay `match: no`, because the facts they report are unchanged |

### The key facts, for request-writer — r2.05's other half

I own the key description; `q.obj-lb-request-route-same-time` is yours. Here is what the code
actually does, so the question can be rewritten against it. **Seven writers, three constructions:**

| construction | writers | keeps the declared `<request>-aNN.` shape? | can two runs at once collide? |
|---|---|---|---|
| `<request key>-a<seq>-<clock>` | `post_activity` (`:787 "activityKey = key + '-a' + seq + '-' + now"`), `change_status` (`6ae1a2dedd4a2e2af4580aec_1.json:919 "activityKey = key + '-a' + seq"` — same line appends `+ '-' + now`) | **no** | **no** — the clock separates them, so two rows may share a `seq` and still both be stored |
| `<request key>-a<seq>`, no clock | `route_request` (`6ae1a3f1dd4a2e2af4583dcf_1.json:1047 "activity_key: (text(value('request_key')) + '-a' + nextSeq).toString()"`), `create_request` (`6ae1a4eee88be842a1321ac6_3.json:1687 "activity_key: (rk + '-a1').toString()"`, where the number is fixed at 1 and the run happens once) | yes | **yes, for routing** — `int nextSeq = lastSeq + 1` off a read, so two runs both build `RQ-nnnn-a<n>` |
| `<contract key>-act-<seq>` | the three Contracts review runs (`6ae1a21ce88be842a131aa2f_0.json:1997 "activity_key: (ck + '-act-' + next).toString()"`, and the same line in `6ae1a26a0b29da15b9799184_0` and `6ae1a2b0ee6a624e0e15f782_1`) | no — different separator, and keyed off the contract, not the request | yes, by the same read-then-add |

**The consequence for your question.** `q.obj-lb-request-route-same-time`'s option "the later write
wins and both entries stay, as the code does today" cannot be what the code does: two concurrent
routing runs build the **same primary key**, so the store cannot hold both rows. That option needs
replacing (or re-labelling as a target that needs the clock in the key first). My
`q.obj-lb-request-activity-key-shape` asks the shape question; it does not decide yours.

Note also that `q.obj-lb-request-activity-seq-collides` on my action page is sound **only** for
post_activity, and its rule now says so explicitly. Do not reuse its reasoning on the route page.

### F2, R14 and the personal mark

- **F2 is 0.** Marking `f.rule-text` personal did **not** make F2 fire. Both history rows that copy
  it were already held open by the accepted route: mine by `conflict.history-personal` naming the row
  and `q.intake-keep-years`, and `history.routed` on request-writer's page by their own conflict row
  naming `q.obj-lb-request-history-personal`, whose `blocks` already listed `history.routed`. The
  mark did not create a gap; it made an existing one visible.
- **R14 is now 4**, the number the reviewer said it should be: `history.submitted`,
  `history.status-moves`, `history.routed` and `history.timeline`. `history.routed` reaches R14 only
  because the field is marked personal — before this round it was in the question's `blocks` and
  invisible to the report. My own row's line now lists five fields rather than four.
- **K61, K63, K64 all 0**, re-run after the change.

### The cross-cutting status point (reviewer's §D)

Checked my own pages for the shape the reviewer flagged — a rule in `conflict` or `unknown` whose
every source is a running line and where nothing disagrees. **I have none.** My 16 rules are 15
`today` and one `unknown`, `.r.mentions`, which the reviewer's §D itself lists among the twelve
genuinely unconfirmable: no code exists for it at all, its sources are `proto:` plus one running
line showing the plain text area, and its options differ in what gets built. The two new rules this
round, `r.key-is-built-three-ways` and (last round) `r.read-caps-at-200`, both follow the model the
reviewer named: `status: today` on running lines, with an open question beside them and, for the
key, a conflict row for the one place the sources really do disagree.

### Check state after round 2

`check.py prd --inventory prd-work/inventory.json` — every blocking check 0 on my three pages
except **INV1**, still 3, still untouched (`skills-todo todo.1`). Book-wide **R32 is 20**, down from
26, and three of those twenty are mine: a field *title* ("Linked requests", the only place the store
says what `links` holds), a node *subTitle*, and the object description behind a `None:` absence
line. The reviewer said they would leave all twenty; I agree and left mine.

## 8. Round-3 review: what I changed (2026-10-28)

`prd-work/review/round-3.md` audited the 40 PM questions as the deliverable. My r2.03 and r2.05 work
was verified, including the seven-writers / three-constructions table against all seven definitions.
Four items were mine; all four are done.

### A. The coordinated fix — `conflict.history-personal` repointed

`obj-lb-request-activity.conflict.history-personal`'s `question` cell was `q.intake-keep-years`,
whose four options are all **durations**, while the conflict is about whether a person's name may be
stored at all. It is the only thing holding F2 open for `history.timeline`, so F2 passed on a conflict
pointing at a question that could not resolve it.

- the `question` cell now names **`q.obj-lb-request-history-personal`**;
- `source b says` is rewritten to be unambiguously about **whether**, not **how long**: it says the
  duration is a different decision, that `obj-lb-request-activity.keep.with-request` carries it and
  names its own question for it, and that this row asks only the whether;
- I deliberately removed the *id* `q.intake-keep-years` from the conflict row. With it in the text,
  F2's `open_conflicts` collected both questions and R14 printed the row as held by the duration
  question as well — which is the very blur the fix exists to remove. The chain is still one hop:
  the conflict row names the keep row, and the keep row names `q.intake-keep-years`.

**F2 re-run after the repoint: 0 — it still passes by the accepted route, with the new question.**
`obj-lb-request-activity.conflict.history-personal` names `history.timeline` by id in its own text
(so `hid in named` holds regardless of what request-writer's `blocks` ends up saying) and names one
open question, `q.obj-lb-request-history-personal`. R14's line for my row now reads
`open: q.obj-lb-request-history-personal (obj-lb-request-activity.conflict.history-personal)` and
nothing else. **F2 did not fire.**

`q.intake-keep-years` is still named by eight real duration rows — the duty, four history `kept for`
cells and both keep rows — so front-pages can narrow it to duration only without leaving it blocking
nothing.

### B. request-writer: the `blocks` set for `q.obj-lb-request-history-personal` is six, not four

You proposed adding `f.who-label`, `f.rule-text`, `history.timeline` and the conflict row. All four
are right. **Two more of my rows change under your own recommended option** ("keep the member key and
build the name at read time"), and neither is in the list:

| row | why your recommended answer moves it |
|---|---|
| `obj-lb-request-activity.f.to-name` | `personal: yes`, and it holds a person's **first name as free text the caller passed** — there is no member key behind it (`be:entities/ENTITY_TYPE/OBJ_lb_request_activity_1.json:181 "to_name"`). "Build the name at read time" cannot be carried for this field at all: the answer has to either drop it or say where the key comes from. Leave it out and the one field your recommendation has no mechanism for is the one field nobody looks at |
| `obj-lb-request-activity.l.who` | its `depends on` cell is `id only` today. Building the name at read time makes every reader depend on a **field of the target**, the member's full name, which is what that cell exists to record — and `STRUCTURE.md`'s third fix then wants a ripple row from every update of that field |

So: `f.who-label`, `f.rule-text`, `f.to-name`, `l.who`, `history.timeline`,
`obj-lb-request-activity.conflict.history-personal` — six of mine, plus your four.

I have **not** edited your question; the `blocks` list is on your page.

Two things I checked and am deliberately **not** asking you to add: `f.message-subject` and
`f.message-body` are `personal: yes` but hold what people wrote, not a name the app looked up, so the
whether-a-name-may-be-stored answer does not settle them — their decision is the keeping period, and
they stay named by `q.intake-keep-years` through `keep.with-request`. Adding them would re-merge the
two decisions the round-3 fix separates.

### C. r3.05 — `q.obj-lb-request-activity-status-rows-reach-the-requester` now blocks six rows

Was one kinds row. Now: `kind.obj-lb-request-activity-kind.status`,
`obj-lb-request.history.status-moves`, `obj-lb-request.lb-intake-change-status.r.writes-the-move`,
`obj-lb-request-activity.f.portal`, `obj-lb-request-activity.c.requester-may-see`,
`obj-lb-request-activity.lb-intake-post-activity.r.portal-comes-from-the-kind`. Two of the six are
request-writer's rows, named anyway, which `blocks` allows. The `ask` now spells out which option
moves which, so a PM can see that "keep the note off it" and "make it internal like a comment" reach
different rows. **request-writer:** `history.status-moves`'s `copies fields` and `r.writes-the-move`
are now named by a question on my kinds page; nothing of yours needs changing unless the answer lands.

### D. r3.12 and r3.11 — the seq question

- the `ask` now carries the caveat the rule earned: a comment in the screen code names LB-52, nothing
  that runs names it, and the book could not confirm the ticket exists, so it is the comment's word
  and not a commitment. The option label is `(recommended; this is what the code comment says LB-52
  covers, unconfirmed)` instead of `(recommended, and what LB-52 covers)`;
- `blocks` gains `obj-lb-request-activity.r.ordered-by-seq`, the `today` rule whose second and third
  tiebreaks the recommended answer would make dead letter, and the `ask` says so;
- both of my key questions now name the other two by id. `q.obj-lb-request-activity-key-shape`'s
  `ask` says `q.obj-lb-request-activity-seq-collides` and `q.obj-lb-request-route-same-time` can each
  decide the same mechanism and must be answered together; the seq question says the same back.
  **request-writer:** `q.obj-lb-request-route-same-time` is the third of the three and names neither
  of mine — one sentence each way closes r3.11.
- I left `default_if_no_answer` as the recommended option. A no-answer default of "nothing changes"
  reads more honestly, but the action template says the default on a two-way door is the guess, and
  the caveat is already carried in the `ask` and the option label.

### E. r3.06, my own half

Not my finding to fix — the sentence the reviewer asked for belongs on
`obj-lb-request/lb-intake-create-request.md`. But one of my own `today` rules quotes that file:
`obj-lb-request-activity.r.key-is-built-three-ways` cites
`6ae1a4eee88be842a1321ac6_3.json:1687` for the `-a1` construction. Its sentence now ends with the two
numbers — the export declares `:6 "version"` 3 while `:17 "deployedVersion"` says 2 — and says the
`-a1` shape is the highest **saved** definition and not necessarily the one running. Both numbers are
cited on the rule. **request-writer:** the create page still needs its own sentence; nine `today`
rules there rest on the same file.

### Check state after round 3

`check.py prd --inventory prd-work/inventory.json` — every blocking check 0 on my three pages except
**INV1**, still 3, still untouched (`skills-todo todo.1`). **F2 0, R14 4, K23 0, K50 0, K57 0,
K61 0, K63 0, K64 0.** The reviewer judged my two `today`-on-a-`no-code-yet`-page R33 rows honest and
the check's wording wrong about them; I changed nothing there.

## 9. Round-3 correction: the K24 form fix stands; the "gap" it looked like it found was mine, and false

Two separate things came out of this, and only the first was real.

### The K24 form fix — right, and it stays

`obj-lb-request-activity.r.key-is-built-three-ways` was failing K24 twice. The cause was the **form**,
not the facts: I had written two version references as `alias:path:line "quote"`, and the lines hold
`"version": 3` and `"deployedVersion": 2`. A source quote cannot contain a double quote, so neither
citation could ever match the file. Fixed by using the plain line pointer with no quoted text, the
shape I had already used at `lb-intake-post-activity.md:31`. **K24 is 0.**

**Lesson worth keeping: a version number is a line pointer, never a quote**, because the thing that
carries it is a JSON key and the key brings its own quotes.

### The finding I built on top of it — withdrawn, it was false

While fixing the form I compared top-level `version` against `entity.deployedVersion` across the
seven definitions my pages quote, concluded that six of seven disagreed and that five were "deployed
ahead of saved", and wrote that into the book: a "What 'today' means on this page" paragraph saying
all 14 `today` rules on the action page might describe code that is not running, four mismatch
pointers on the key rule, and a PM question, `q.obj-lb-request-activity-deployed-ahead-of-saved`.

**All of that was wrong.** `deployedVersion` is a count of deployments, not a version of the
workflow. The number that says which workflow version is live is
`entity.deploymentState.workflowVersion`, and I checked all 17 saved automations myself rather than
taking the correction on trust: **`entity.version` equals `deploymentState.workflowVersion` in every
one of the 17.** Nothing in this backend is deployed ahead of what is saved, and nothing is saved
ahead of what is deployed.

The decisive proof is on the file that started it. `LB | intake.create_request` reads
`entity.version` 3, `workflowVersion` 3, `deployedVersion` 2 — the "deployed version" is **lower**
than the live workflow version, which no real version pair can be. One line of arithmetic would have
caught it, and I did not do it before writing three book edits and a PM question. R34 makes the same
mistake by matching the two keys on line prefix and never reading `workflowVersion` (devs' queue,
`skills-todo todo.3`); request-writer's `create_request` finding has the same root.

**What I did about it, all of it reverted:**

| what I had written | now |
|---|---|
| the "What 'today' means on this page" paragraph, saying the running definition is a version ahead of every quote | rewritten to say the accurate thing: **version 1 is the version that is live**, cited at `...6ae1a2d3ee6a624e0e15fa3d_1.json:25` where `workflowVersion` is 1 and matches the saved version at `:6`, with one parenthesis explaining that `deployedVersion` at `:17` is a deployment count and how the creation automation gives that away. So a `today` rule on this page means what the running definition does |
| four mismatch pointers on `r.key-is-built-three-ways` | stripped. The sentence ends at "Only the first can never collide, because only it carries the clock." The three key constructions and their four quotes are untouched — those were never in doubt |
| `q.obj-lb-request-activity-deployed-ahead-of-saved`, blocking two rules | **deleted**, and both rules unblocked. `r.author-is-the-signed-in-member` is back to `questions: []`; `r.key-is-built-three-ways` names only `q.obj-lb-request-activity-key-shape`. Nothing anywhere in the book still refers to it |

**What I kept, because it is real and was verified by reading the graph:** the deployment note at
`:22` describes what the last change to this automation was for — ticket LB-50, the author resolved
from the signed-in user rather than the caller's input, the refusal without writing when that person
may not act, and `who_member_key` as an admin-only override — and all three are present in the node
graph this page is written from (`:492`, `:581`, and the override path on
`r.author-is-the-signed-in-member`). The paragraph now frames that as the note and the definition
agreeing, so the two rules carrying it are the automation's newest behaviour and not a leftover. The
LB-50 reading was the useful half; the saved-versus-deployed framing was the invented half.

**request-writer:** withdraw `q.obj-lb-request-create-saved-ahead-of-deployed` on the same evidence —
`create_request` is `entity.version` 3 and `workflowVersion` 3, so it is neither ahead nor behind. My
offer in the previous note to merge the two questions is withdrawn with them: there is no mechanism
to ask about.

### Check state

`check.py prd --inventory prd-work/inventory.json` — **K24 0, F2 0, R14 4, K23 0, K49 0, K50 0,
K51 0, K61 0, K63 0, K64 0.** Every blocking check 0 on my three pages except **INV1**, still 3,
still untouched (`skills-todo todo.1`).

## 10. The PM's answer carried in (Way 2 step 4.3, 2026-10-28)

`prd-work/pm/answers.md:7` — Apoorva Ankit, option 4: "keep every name until the keeping period ends,
then erase the names and the composed routing sentence while leaving the rest of each row readable".
Four of my rows are in that question's `blocks`. All four carry it now.

### I measured the F2 outcome instead of predicting it

The warning was right that F2's conflict route dies when the question behind it is answered, so I
copied the book to a scratch folder twice and ran the real checks rather than reasoning about them.

| scratch run | F2 | R14 | what it showed |
|---|---|---|---|
| question flipped to `answered`, no decision wired to my rows | **9** (4 of them on `history.timeline`) | 0 | the gap is real: "no conflict row on its page names it with an open question, and no decision a person made allows it" |
| question `answered`, rows naming `dec.2026-10-28.history-keeps-a-name-until-erasure` | **0** | 0, and **R31 2** for my row | F2 passes by the **decided** route, and the exception is visibly listed instead of disappearing |

So F2 would have fired, and it fires for a real reason: a decision to keep personal values is an
exception, and the check only accepts it when a person's decision names the row in `changes` and the
row names the decision back. Both halves now hold. `dec.2026-10-27.pm-is-the-reference` cannot carry
this on its own — it is a `reference:` decision with `changes: []`, so `decided_personal` can never
match it. That is worth knowing for the next PM answer: **the floor decision gives a `decided` rule
its provenance, but only a decision page with the row in `changes` opens F2's door.**

request-writer's decision page had landed by the time I ran the second scratch copy, and its `changes`
already listed all four of my rows, so I took the id from the page rather than waiting for a note.

### Which row is decided, and which is still waiting on the period

| row | the **what** | the **when** |
|---|---|---|
| `obj-lb-request-activity.f.who-label` | names `dec.2026-10-28.history-keeps-a-name-until-erasure`: stored as it is, erased at the end of the period | — |
| `obj-lb-request-activity.f.rule-text` | names the same decision, and says the name **stays composed into the sentence** rather than being built at read time | — |
| `obj-lb-request-activity.history.timeline` | its "name readable after target delete" cell names the decision and quotes `pm:answers.md:7` | its `kept for` cell is still `unknown (q.intake-keep-years)` |
| `obj-lb-request-activity.conflict.history-personal` | source b now says the PM has agreed, names the decision and the rule that carries it, and quotes the answer | — |
| `obj-lb-request-activity.keep.with-request` | **not decided** — it is the row that genuinely turns on the period | still names `q.intake-keep-years`, the only unanswered one-way door |

The split the brief asked for holds, and K50 and K51 are both 0 with it: nothing of mine is `decided`
while naming an open one-way door, because the only row that names `q.intake-keep-years` in a
`questions:` key is none of them — the keep row and the `kept for` cell name it in their text, and
neither is a `decided` rule.

### The new rule, and what it is careful not to claim

`obj-lb-request-activity.r.names-are-kept-then-erased`, `status: decided`,
`decision: dec.2026-10-28.history-keeps-a-name-until-erasure`, two `pm:answers.md:7` quotes,
`questions: []`, with `x.names-are-kept-then-erased` exercising all three names at the end of the
period. Three paragraphs beneath it say what the answer does **not** do, because a reader must not
come away thinking the composed-sentence problem is solved:

- nothing in the store changes — `who_label` still holds a full name in a field, `rule_text` still has
  the owner's name composed into a sentence where it is words and not a field, `to_name` still holds a
  first name the caller passed;
- the PM was shown the alternatives (store no name and build each at read time; keep the name in a
  field and take it out of the sentence) and chose to keep and erase instead, so the problem is
  **deferred by choice, not solved**;
- **when** the end falls is not settled here: the row that turns on it is `keep.with-request`, which
  names the question that asks for the period, and until that is answered this rule has no date to
  fire on.

I did not touch the question, its page, or the decision page.

### For request-writer

- `dec.2026-10-28.history-keeps-a-name-until-erasure`'s `changes` lists my four rows and your five,
  and all four of mine name it back. **It does not list my new rule**
  `obj-lb-request-activity.r.names-are-kept-then-erased`, which is the rule that carries the answer on
  my thing. Adding it would make the decision's own `changes` complete; nothing fails without it.
- in my second scratch run, with the question answered, **F2 was 0 but K60 fired 8 times, all on your
  pages** (`delete.r.*`, `follow.r.*`, `add-stakeholder.r.*` saying `decision: none` while a
  decision's `changes` names them). In the live book it is 5. None is mine. The same scratch run had
  your `history.submitted`, `history.status-moves` and `history.routed` passing F2 by the decided
  route, so your wiring works too.

### Check state

Live book, question already `answered`: **F2 0 · R14 0 · R31 5 (two lines of it mine, both the
designed visible exception) · K24 0 · K46 0 · K47 0 · K50 0 · K51 0 · K57 0 · K58 0 · K61 0 · K63 0 ·
K64 0.** Every blocking check 0 on my three pages except **INV1**, still 3, still untouched
(`skills-todo todo.1`). The K06, K21, K42, K43 and K60 failures in the narrow run are on
`goals-duties-cost.md`, request-writer's rule pages and two decision pages — none of them mine.

## 11. The two-way door answers carried in (2026-10-28)

`prd-work/pm/answers.md` is 18 rows now. Two reach my pages, and one of the two is **not** the
option the book recommended.

### Line 24 — two thread entries, not one. How I split them

`q.obj-lb-request-thread-line-on-leaving-waiting` → "say both, as two entries: one for the status
move and one saying who is no longer being waited on". The book had recommended the single line, so
this is the PM overruling the recommendation.

What is mine is which kind each entry carries and who may read it. Both answers come out the same way,
and both come from the code rather than from the answer:

| | entry 1, the status move | entry 2, who is no longer waited on |
|---|---|---|
| kind | `status` | **also `status`** — it is the only kind the status-move automation ever writes (`be:...6ae1a2dedd4a2e2af4580aec_1.json:1452 "status"`) |
| marked for the requester | yes | **yes** — that automation sets the flag on every row it logs without reading a kind at all (`:1458 "portal"`) |
| order number | one write, one number | the next number: the two take consecutive ones |
| holds a person's name? | no | **no** — it names a *side*, legal or the requester (`pm:answers.md:24 "one saying who is no longer being waited on"`) |

So the honest consequence for my thing: **the person who asked now sees two entries for one move.**
Written in three places, each the one home for its half:

- the kinds page's §1 carries the whole of it (it went from "two further facts" to three), names
  `obj-lb-request.lb-intake-change-status.r.leaving-waiting-writes-two-entries` as the rule that
  writes them, and says this list says only what kind they are and who may read them — I did not
  restate request-writer's behaviour, which would trip K42;
- `obj-lb-request-activity.f.portal`'s meaning now ends "and under the PM's answer a move that stops
  a request waiting logs **two** such rows, not one, so the requester sees both";
- `r.portal-comes-from-the-kind` gains a "What this rule does not cover" paragraph: the rule is about
  what the composer writes, where the flag really does follow the kind; the status automation reads no
  kind, and for this move the flag is set twice and the kind decides neither.

The fourth place is the question. `q.obj-lb-request-activity-status-rows-reach-the-requester`'s `ask`
now says that since this answer a leaving-Waiting move writes two such rows, **so whatever is decided
there is decided twice over for that move**. That matters: its recommended option is "keep the move,
drop the note", and there are now two moves to keep.

**The rule id came from request-writer's page, not from a guess.** Their notes still named the old
`r.leaving-waiting-reads-as-the-new-status`; by the time I looked at the page itself they had written
`r.leaving-waiting-writes-two-entries`, so I took that. Worth remembering: on a coordinated answer the
page is ahead of the notes.

### Line 17 — the routing collision is prevented upstream, and the key question is still open

`q.obj-lb-request-route-same-time` → "a second run on a request that is already triaged refuses unless
somebody asks for it again on purpose, so the second entry never arises". This is the answer most
likely to be misread as settling my key question, so I said in the book that it does not:

- `r.key-is-built-three-ways` **stands unchanged**. A paragraph beneath it — below the rule block, not
  between the sentence and the block, which is what K21 fired on when I first put it there — says the
  PM settled the refusal, that it closes the one case this book had an example for, that it does
  **not** put a clock in the routing key, that the PM was shown the clock option and chose the refusal
  instead, and that `q.obj-lb-request-activity-key-shape` is still where the shape gets decided and
  this answer did not answer it.
- **`x.key-is-built-three-ways` had to be rewritten, and this is the part worth flagging.** Its
  then-lines asserted "both routing runs read 1, both work out 2, and both build the key RQ-1052-a2" —
  a path the answer now prevents. Left alone it would have been exactly the fault rounds 1 and 2 found
  three times (`x.finish-time-stamped`, `x.waiting-on-legal-cleared`, `x.the-tab-shows-two-people`):
  an example asserting what the code cannot do. It now shows the collision on the construction where
  **nothing** prevents it — two Contracts review runs on one contract both building `C-7-act-2`,
  `ck + '-act-' + next` being read-then-add with no refusal in front of it — and states the routing
  refusal as a refusal upstream rather than a key that can tell two writes apart.

So after this answer: one of the three constructions is safe (the clock), one is prevented upstream
(routing), and one is still exposed (the Contracts review runs). That is the live reason
`q.obj-lb-request-activity-key-shape` stays open.

### What did not change, and should not

`q.intake-keep-years` is still open — the PM settled that retention is configurable per customer and
deliberately left the default period open — so `obj-lb-request-activity.keep.with-request` keeps
naming it and `history.timeline`'s `kept for` cell stays `unknown (q.intake-keep-years)`. The
name-erasure decision I carried in §10 still has no date to fire on, and
`r.names-are-kept-then-erased` says so in words. Nothing of mine became `decided` this round: neither
answer is a rule of mine, and both are carried as facts with their `pm:` quote.

I touched nothing under `prd/part-4-requests/obj-lb-request/`, `prd/part-0-front/` or `prd/screens/`,
and nothing in `prd-work/pm/answers.md`.

### Check state

**F2 0 · R14 0 · R31 5** (two lines mine, the designed visible exception) **· K50 0 · K51 0 · K57 0 ·
K58 0 · K21 0 · K22 0 · K24 0 · K42 0 · K47 0 · K61 0 · K63 0 · K64 0.** Every blocking check 0 on my
three pages except **INV1**, still 3, still untouched (`skills-todo todo.1`).

## 12. The last one-way door, and the rename it forced (2026-10-29)

`pm:answers.md:26` answers `q.intake-keep-years`: a request and its thread are kept **for ever**,
nothing sweeps them away, what is masked once the request is done is the **free text only**, and a
member's name **stays**, because a member is staff acting in their job. The new decision is
`dec.2026-10-29.kept-for-ever-and-only-free-text-masked`, and it replaces **both halves** of
`dec.2026-10-28.history-keeps-a-name-until-erasure` — the one I carried a day earlier.

### 1. The rule was false in its own id

`obj-lb-request-activity.r.names-are-kept-then-erased` said names are erased. They are not, ever.

- renamed to **`obj-lb-request-activity.r.names-stay-and-free-text-is-masked`**, which says what it
  does: the row is kept for as long as its request, which is for ever; the free text is masked once
  the request is done; a member's name stays readable in the field that holds it and inside the
  routing sentence it is composed into;
- `decision:` now `dec.2026-10-29.kept-for-ever-and-only-free-text-masked`, sources now three
  `pm:answers.md:26` quotes;
- `questions:` now names `q.obj-lb-request-member-name-erasure` and
  `q.obj-lb-request-what-else-is-masked-at-completion`. Both are **two-way**, so K51 does not block a
  `decided` rule from naming them — I checked the door before adding them;
- `x.names-are-kept-then-erased` was renamed with it and **rewritten**: it asserted names disappearing
  at the end of a period, which cannot now happen. It runs Ana leaving the company a year later and
  shows her name still readable in both places, the message masked, and her erasure request
  unmeetable without deleting the request. Same class as the three asserted-but-unreachable examples
  rounds 1 and 2 found; renaming without rewriting would have left a fourth;
- **both old ids are in the front matter's `old_ids`** and are defined nowhere. K45 0, K03 0. I also
  took the old id out of my own prose, where I had kept it as a historical aside, so it now appears in
  `old_ids` and in no other place on my pages.

### 2. R31's stale pointer

`history.timeline`'s "name readable" cell and both its R31 lines pointed at the superseded decision.
Both now name the 2026-10-29 one, and the `kept for` cell went from `unknown (q.intake-keep-years)`
to "for ever: nothing sweeps a row away". **R31 2 lines for my row, both naming the new decision.**

**One thing I had to work out rather than being told.** My first pass left
`q.obj-lb-request-member-name-erasure` named in the conflict row, and that moved the row out of R31
and into **R14** — F2 checks the open-conflict route first and never reaches the decided route, so the
row read as "nobody has agreed to this yet", which is false: the PM agreed twice. The conflict row now
names only the answered question and says the sources no longer disagree and the row is kept for the
history of how they came to agree. The open question lives on the keep row and in the rule's prose,
which is where it belongs. **R14 0, R31 6.**

### 3. The rows that changed, and the two new questions they name

| row | what it says now | question it names |
|---|---|---|
| `f.who-label` | stays stored, never erased, because a member is staff; nothing reaches it but deleting the whole request | `q.obj-lb-request-member-name-erasure` |
| `f.rule-text` | the name stays composed into the sentence and neither is ever erased; of all the places a name sits this is the hardest to reach, because it is words and not a field | same, and why its recommended option is the only one that reaches the sentence |
| `f.message-body` | the one field on this thing the masking plainly reaches | — |
| `f.message-subject` | a subject is not a message body, so the masking may not reach it | `q.obj-lb-request-what-else-is-masked-at-completion` |
| `f.to-name` | a name in a field rather than a typed message, so the masking may not reach it either | same |
| `history.timeline` | the new decision is why the names are there and why they stay; `kept for` is "for ever" | — |
| `keep.with-request` | kept for ever, no date falls, free text masked at completion, a member's name outside the masking; **not one line of it is built**; the only erasure is a delete of the whole request | `q.obj-lb-request-member-name-erasure` |

`f.message-subject` and `f.to-name` are my own contribution to the masking question: the answer names
typed words and message bodies, and neither of those two is either, yet both are `personal: yes`. On
request-writer's side the same gap is `source_json` and three others.

### 4. K63 and K64 read 0, and neither one gated

Checked rather than assumed, because a 0 here would be easy to mistake for cover:

- **K63 never fired.** Its trigger is the literal phrase `nothing erases` / `never erased` / `no erase`.
  My keep row says "no code masks a field and no code sweeps a row", which matches none of them, so the
  check never looked for an erase to balance it. It is not passing because the row names
  `obj-lb-request.delete`; it is passing because the trigger does not recognise the sentence. (And
  `plain_words` strips every id except `person.delete`/`user.delete`, so naming `obj-lb-request.delete`
  could not have satisfied it anyway.)
- **K64 never fired either**, for two independent reasons: its trigger wants `kept forever` as one
  word and the row says "kept for ever", and its cascade test needs a `person` thing, which this book
  does not have.

So the exposure — a member's name kept for ever with no erase that reaches it — is written in seven
rows and two questions, and **no check in the book calls it a failure.** I have not reworded anything
to make one fire, and nothing of mine implies the problem is handled: the keep row says in so many
words that not one line of it is built and that a member who must be taken out of the record cannot be.

### 5. For request-writer

`R15` lists `obj-lb-request-activity.r.names-are-kept-then-erased` as still named in
`dec.2026-10-28.history-keeps-a-name-until-erasure`'s `changes`. K03 holds because the id is in my
`old_ids`, which is the mechanism working as intended — but the **new** decision's `changes` would be
better carrying the new id, `obj-lb-request-activity.r.names-stay-and-free-text-is-masked`. The
superseded page can keep the old id, since that is the id the rule had when it was decided.

### Check state

`check.py prd --inventory prd-work/inventory.json --done`: **K03 0 · K45 0 · K22 0 · K42 0 · K50 0 ·
K51 0 · K57 0 · K58 0 · K61 0 · K63 0 · K64 0 · F2 0 · R14 0 · R31 6 · D1 0 · D2 0 · D3 0.** Every
blocking check 0 on my three pages except **INV1**, still 3, still untouched (`skills-todo todo.1`),
and K36, which is `build.py`'s to settle.

## 13. Masking dropped (2026-10-29, `pm:answers.md:36`)

Read row 36 directly. Masking is not narrowed, it is **gone** — including the free text that
`dec.2026-10-29.kept-for-ever-and-only-free-text-masked` had masked at completion — because the PM
judged masking the wrong tool and access the right one: "One protection done properly rather than two
done partly". Row 34 settles the other half: nothing takes a name out, no erasure path, none to be
built. The retention half of the 2026-10-29 decision stands.

### What I removed, and what the rename chain looks like

There was one masking rule on my pages and it is gone as a rule about masking:

| | |
|---|---|
| removed | the whole second clause of the rule — masking the free text at completion — and every caveat built on it: `f.message-body` ("the one field the masking plainly reaches"), `f.message-subject` and `f.to-name` ("the masking may not reach it"), the keep row's masking sentence, the history row's "the masking reaches the message body only", and the example's "the comment's message is masked" |
| kept | kept for ever, nothing sweeps; no name ever taken out; no erase of any kind |
| **not** done | I did not leave masking standing with a caveat. Nothing masks, so the book says nothing masks |

**The rename chain, three names in one day, all four ids in `old_ids`:**

```
r.names-are-kept-then-erased          (2026-10-28, from the erase-at-the-end decision)
  → r.names-stay-and-free-text-is-masked   (2026-10-29, from the kept-for-ever decision)
    → r.a-thread-row-is-kept-whole-and-for-ever   (2026-10-29, masking dropped)
x.names-are-kept-then-erased → x.names-stay-and-free-text-is-masked → x.a-thread-row-is-kept-whole-and-for-ever
```

`old_ids` now holds all four superseded ids, two rules and their two examples. **K45 0 and K03 0**:
none of the four is defined anywhere, and `R15` still shows the oldest rule id being referenced from
`dec.2026-10-28.history-keeps-a-name-until-erasure`'s `changes`, which is `old_ids` doing its job.
I checked the chain by grep rather than by trusting the rename: the only occurrence of any superseded
id on my pages is the `old_ids:` line itself.

I also found and fixed a real hazard of renaming by `replace`: five field and table cells still
pointed at the previous rule id after I renamed the heading and the block, because I had rewritten
those cells in an earlier round and my `old` anchors no longer matched. I swept every line except
`old_ids:` for both superseded ids rather than patching cell by cell.

The rule's `decision:` is now `dec.2026-10-27.pm-is-the-reference` with three `pm:` quotes (rows 26,
34, 36), **not** the 2026-10-29 decision, whose own title says only free text is masked and would
contradict the rule it carries. request-writer is writing the superseding page; when it lands the
rule should point at it, and I say in the prose that I do not have its id rather than minting one.

### The conflict row: shape changed, and here is the reasoning

It was holding F2 open on an open question, then moved to the decided road. With masking dropped
there is no masking rule left for it to qualify, and — the real problem — **its two sources had
stopped disagreeing.** Source a said "nothing erases or masks any of them"; source b now said nothing
ever will. A conflict row whose sources agree is not a conflict.

Three options. **Delete it**: breaks K03, because request-writer's question `blocks` and two
decisions' `changes` name it, and I cannot edit those. **Keep it as a settled conflict**: honest about
history but records no live disagreement, and a reviewer would rightly call it out. **Re-point it at
the disagreement that is now live** — which is what I did, keeping the id so the cross-owner
references stay valid:

- **source a:** the code keeps every personal value in full and for ever, nothing masks or erases any
  of it, and nothing asks who is reading or writing it — the requester view resolves nobody and the
  posting automation never loads the request it writes on;
- **source b:** the PM settled that keeping all of it is right *and* that the protection is who may
  reach a request, with `dec.2026-10-29.only-people-on-the-request-may-post` choosing only the people
  on a request may post. So the decision names a boundary the code has on neither side;
- **question:** `q.obj-lb-request-activity-who-may-post`, which is **answered** and has that decision.

That last choice is deliberate and worth stating: naming an **open** question there would have flipped
F2 back to the open-conflict route and pulled `history.timeline` out of R31 into R14, which is the
mistake I made and caught last round. Naming an answered question keeps F2 on the decided road.
Sources re-pointed to the live lines too — the re-point moved the activity filter to
`fe:data/intakeRecords.ts:1044 "property: 'properties.requestId'"` and the portal filter to
`RequesterPortal.tsx:84`; the old `:536` citation no longer resolved and K24 caught it.

**F2 0. R14 0. R31 8** book-wide, three lines of them mine: `history.timeline` twice (the five copied
fields, and "full name" in plain words) and now `keep.with-request` once for "first name" — all three
allowed by `dec.2026-10-29.kept-for-ever-and-only-free-text-masked`, whose retention half still
stands and whose `changes` names both rows.

### The statement the PM chose, written plainly

On the keep row, in the rule's prose, and on the conflict row: the thread holds every message body,
every subject, every `to_name`, every `who_label` and the owner's name inside the routing sentence —
for ever, unmasked, with no erasure of any kind. That is not written as a defect, because the PM chose
it knowingly. What is written as the defect is what was chosen instead: **the protection is who may
reach a request, and it does not exist in the code.** `f.requester-view-leaks-every-request` is the
read half, `f.add-note-is-not-gated` the write half, both mine, both open findings.

`q.obj-lb-request-activity-who-may-post` is now load-bearing and says so. Its `ask` ends: answering it
is no longer one safeguard among several — a thread kept whole and for ever has nothing between it and
anybody who can guess a request number except this answer and its read half, and both are unbuilt. The
rule under it carries the same paragraph, and I cut my first draft of it because K42 caught me
re-listing the fields the thing page's rule already enumerates. One home per sentence.

### Exit codes

- `check.py prd --changed-since origin/main` → **exit 0.** The one blocking item was that K42
  duplicate, now fixed.
- `check.py prd --inventory prd-work/repoint/inventory.json --done` → **exit 1**, and nothing in it is
  mine to fix: `INV2 15`, `INV3 14`, `INV4 6` are the re-point's new `legal-*` things and actions with
  no pages yet; `INV1 15` is the same shape, 14 of them canvas and chat actions plus my known
  `todo.1` entry; `K36 15` is `build.py`'s; `D3 3` is three answers in `answers.md` whose questions
  are not yet marked answered in the book — two of them the very rows this change came from, which
  request-writer is flipping. Every per-row check is 0: **K03 0 · K45 0 · K24 0 · K42 0 · K47 0 ·
  K50 0 · K51 0 · K57 0 · K58 0 · K61 0 · K63 0 · K64 0 · F2 0 · D1 0 · D2 0.**

## 14. The remaining 34 answered: my eleven carried (2026-10-29)

Found mine by question id, not by relayed line numbers. Eleven, all two-way, all `open` before this
pass, all now `answered` with the `pm:` row quoted in the `answer:` line.

### The two that carry the privacy position

| id | answer | what I wrote |
|---|---|---|
| `q.obj-lb-request-activity-portal-is-the-only-boundary` | the read asks the server for marked rows only | new `decided` rule `...r.the-read-asks-for-marked-rows-only`, with `x....`. It says in so many words that **this is the rule that closes `f.requester-view-leaks-every-request`**, that `r.requester-view-reads-every-row` is what runs until it is built, and that with masking dropped **this rule and `r.only-people-on-the-request-may-post` are the whole privacy position between them, one on the read and one on the write, with no second line of defence behind either.** Both decided, neither built |
| `q.obj-lb-request-activity-status-rows-reach-the-requester` | the move reaches, the typed note does not | the kinds page's `status` bullet now says the second half is settled against the code: the kind stays `status`, the mark stays on, and the message body comes off the row that reaches the requester's page. The rule and the field are request-writer's, named rather than restated |

### The other nine

- **`read-cap`** → new `decided` rule `obj-lb-request-activity.r.the-whole-timeline-is-reachable` (page
  through, newest page first) with its example. It also notes that newest-first inverts the order the
  `today` rule records — oldest-first is exactly what makes the cap lose the *newest* rows.
- **`half-written`** → new `decided` rule `...r.a-half-written-run-keeps-the-row`: the row stands, the
  stamp is retried, nothing a person wrote is taken back because a timestamp failed. The
  `k.part-done` case row now points at the rule instead of at the question.
- **`seq-collides`** → new `decided` rule `...r.the-store-issues-the-order-number`. LB-52 closed by
  making the race impossible rather than catching it.
- **`key-shape`** → the developers' call. `r.key-is-built-three-ways` stays as the record of today,
  with a paragraph saying so.
- **`links-target`** → the developers' call; written into `f.links`'s meaning.
- **`three-unwritten-kinds`** → all three stay; each `planned` row now names the part that owes it
  (documents for `version`, part-9 channels for `email`, Clavia's first pass for `clavia`) instead of
  reading like a row waiting to be dropped.
- **`mentions`** → see below.
- **`reply-goes-back-to-the-thread`** → new `decided` rule `...r.a-reply-goes-back-to-the-thread`,
  which also names the two things it needs that do not exist: `f.via`, which nothing writes, and a
  connector, which is part-9.
- **`what-names-people`** → the developers' call, **with the consequence on the row**, which is the
  part that makes it not neutral: because nothing is masked and nothing is erased, a name written into
  the description line sits in free text no operation can find, while `f.to-name` and `f.who-label`
  are at least marked personal and locatable. So the choice decides whether a name is findable at all.

### The `unknown` mentions rule

`obj-lb-request-activity.lb-intake-post-activity.r.mentions` was the **last `unknown` rule on my
pages**. The PM built it in full, so it is now `decided` — renamed in its title from "is not settled"
to what it does, `ears` changed from `unwanted` to `event`, `questions:` emptied, and the two `proto:`
sources joined by two `pm:answers.md:69` quotes. Three things I added that the answer implies but does
not say:

- **nothing of it is built** — the live box is a plain text area, and the prototype's own version
  offers and stores names but tells nobody, so *telling the person named is the half that exists
  nowhere*;
- **telling somebody is an outside effect**, which makes this the first thing on the page that reaches
  beyond the store, so its `cases` is now `[outside]` and its example is an `outside` case;
- it lands on a thread kept whole and for ever, so a name picked into a message body is stored in free
  text no operation can find — the same consequence `conflict.what-names-people` records for the
  description line.

### The split the PM made, preserved

The order number and the key shape were one mechanism in my book and are two decisions now, and I
wrote the reason on both: **the order number stayed with the product** because it is what lets a legal
thread prove what was said in what order, and **the key shape went to the developers** because it is
storage. `r.the-store-issues-the-order-number` says that in its prose and
`r.key-is-built-three-ways` says it from the other side.

### One check caught me

**K58** fired on the kinds page: I had left "q.obj-lb-request-activity-status-rows-reach-the-requester
asks whether it should" standing beside the answer I had just written into the same bullet. Reworded
to "is where the PM settled what should cross and what should not". Worth remembering — carrying an
answer means sweeping the sentences that called the question open, not just the `status:` line.

### Counts and exit codes

- **`check.py prd --changed-since origin/main` → exit 0.**
- **`check.py prd --inventory prd-work/repoint/inventory.json --done` → exit 1**, nothing in it mine:
  `K36 24` is `build.py`'s, `INV1 15`/`INV2 15`/`INV3 14`/`INV4 6` are the re-point's `legal-*`,
  `canvas` and `chat-thread` things and actions with no pages yet, and **`D3` is 11, down from 29** —
  all eleven are chat and canvas questions on other owners' pages; **not one activity question is
  left in it.** `D1 0`, `D4 0`.
- Per-row checks all 0 on my three pages: K03, K24, K42, K45, K47, K50, K51, K57, K58, K59, K60,
  K61, K63, K64, F2.
- **No `unknown` rule is left on my pages.** My rules are now `today` (the as-built record) and
  `decided` (what the PM settled), with nothing in between.

