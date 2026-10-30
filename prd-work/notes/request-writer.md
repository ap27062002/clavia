# request-writer notes (2026-10-28, part-4-requests / obj-lb-request)

Pages written: `prd/part-4-requests/obj-lb-request/00-about.md`, 8 action pages in that folder, and
`prd/part-4-requests/kinds-request-type.md`, `kinds-request-source.md`, `kinds-request-due-source.md`.

## 1. Ids I need from other owners

| id | owner | why | state |
|---|---|---|---|
| `obj-lb-request-activity.l.request`, with `if target deleted` = `cascade obj-lb-request.delete.r.takes-the-thread` | activity-writer | my `obj-lb-request.delete~obj-lb-request-activity.l.request` ripple row answers `cascade`; K53 compares the two, and now that obj-lb-request has a delete action an `n/a` cell there would fail K55 | **done** — activity-writer wrote exactly that |
| `kind.obj-lb-request-activity-kind.event` | activity-writer | `writes_history` of create-request | done |
| `kind.obj-lb-request-activity-kind.status` | activity-writer | `writes_history` of change-status | done |
| `kind.obj-lb-request-activity-kind.assign` | activity-writer | `writes_history` of route-request and of the target assign | done |
| `screen.request-form.submit`, `screen.intake-list.status-option`, `screen.intake-list.row-mark-completed`, `screen.intake-list.row-reopen`, `screen.intake-list.assignee-reroute`, `screen.request-page.more-reroute`, `screen.request-page.more-check`, `screen.request-page.check-again` | screens-writer | `started_from` of the four live actions | done |
| `screen.intake-list.row-follow`, `screen.intake-list.row-delete`, `screen.request-page.more-delete`, `screen.intake-list.assignee-option`, `screen.request-page.assignee-option`, `screen.request-page.add-stakeholder`, `screen.request-page.status-option-cancelled` | screens-writer | `started_from` and screen-text rows of the four target actions, and of the cancelled-status rule | done |
| `screen.intake-list.new-with-ai`, `screen.request-artifact.submit`, `screen.intake-list.view-following`, `screen.intake-list.assignee-button`, `screen.request-page.assignee-button`, `screen.request-page.tab-deal-team`, `screen.request-page.ai-summary-toggle` | screens-writer | named only in my screen-text tables | done |

## 2. Rule ids of mine that other pages name
- `obj-lb-request.delete.r.takes-the-thread` — named by activity-writer's link row.
- `obj-lb-request.r.who-may` — the condition `obj-lb-request.c.may-touch` and this rule are the one home of
  the actor gate. Every who-may cell in part-4 should point here rather than retype it.

## 3. What I could not find, and what I did instead

| what was needed | what exists | what the page does |
|---|---|---|
| a thing page for `obj-lb-counterparty`, `obj-lb-deal`, `obj-lb-member`, `obj-lb-routing-rule` | none this run (all four are `not-written` rows on features.md) | K03 blocks a link row whose `to` names a thing with no page, and the Not written table does not help it. The five outgoing link rows therefore say `n/a: <the record, with its stored table name in backticks>, whose thing page is not written this run`. **This is a shape gap in the skill, not a fact about the app**: there is no way to write a link to a thing the run has deliberately left out. See §5. |
| a stored place for a deal-team stakeholder | nothing on `OBJ_lb_request`, and its own description calls the deal team a child object that does not exist | `q.intake-stakeholder-store`, a one-way door with a recommended option, on `add-stakeholder.md`. No field invented. |
| a stored `cancelled` status | the object declares new, progress, waiting, done and the word cancel appears nowhere in it | target state `obj-lb-request.s.cancelled` plus rule `obj-lb-request.lb-intake-change-status.r.cancelled-is-a-target`, both open under `q.obj-lb-request-cancelled-stored`. Nothing marked `today` or `decided`. |
| a per-person follower | one boolean `followed` on the request | `q.obj-lb-request-follow-per-person`, a one-way door. The rule that says one boolean cannot say who follows is `conflict`, not `today`. |
| anything that starts `create_request` or `change_status` in the inventory | both inventory rows have `started_from: []` | INV1 fails on both pages. See §5. |
| `points_to` for `split_ids[]`, `thread_ref.thread_id`, `thread_ref.message_id` | the inventory says unknown for all three | three link rows with `to: unknown`, naming `q.intake-split-ids-target` and `q.intake-thread-ref-target`. |

## 4. Where the plan or the findings were wrong

1. **Plan §4a lists `screen.request-page.status-button` as a start of change-status.** It only opens the
   menu. Corrected by screens-writer mid-run; my page cites `screen.intake-list.status-option`, the shared
   menu option row, and the two row-kebab items.
2. **Plan §9.4 says the three questions on `features.md` still say `answer: none`.** All three are already
   `status: answered` and name their decision pages. Nothing of mine names them, so K50/K57/K58 stay clear,
   but the plan's gate is already closed.
3. **Plan §4a gives route-request and check-details the same inventory start** (automation
   `6ae1a4eee88be842a1321ac6`) **and the same verb, update.** K12 blocks two actions on one verb row that
   share a `started_from`. Both are written with `verb: domain` under their own verb rows (`route`,
   `check what is missing`), so only change-status sits on the `update` row.
4. **Plan §9.2 expects create-request's `part-done` other case to be required by K26.** It is not: K26 counts
   the stored things named in `writes_fields`, and the document and version fields have no ids in this book,
   so create-request reads as a single-thing write. The `part-done` row is written anyway, pointing at
   `q.obj-lb-request-create-half-done`.
5. **`LB | intake.check_details` is not gated by `intake.resolve_actor`.** The plan and
   `fe:data/intakeActions.ts:26` both say every intake automation resolves the acting member. Four do; this
   one has no `CALL_WORKFLOW` node at all, so anybody signed in can run it on any request and overwrite what
   it stores. Written as `obj-lb-request.lb-intake-check-details.r.runs-without-resolving-the-actor`, status
   `conflict`, with `q.obj-lb-request-check-details-gate`. **New finding, not in `findings.md`.**
6. **Reopen on a Done request always fails.** The list row offers Reopen whenever a request is not open, and
   the allowed-moves table gives Done no onward move at all, so the item can only ever end in a refusal.
   Written as a screen-text row with `match: no`. **New finding, not in `findings.md`.**
7. **A check that finds no checklist still clears the stored list.** `check_details` always writes
   `missing_details`, so a run that could not read the settings empties what an earlier run recorded and the
   panel then reads "Nothing is missing." `q.obj-lb-request-check-clears-the-list`. **New finding.**
8. **The create automation's saved version 3 is ahead of the deployed version 2** (`deployedVersion: 2` in
   `6ae1a4eee88be842a1321ac6_3.json`). The inventory names 3 and the brief says to cite the highest saved
   version, so every quote is from 3; `check.py`'s R34 lists it. Worth a findings row.

## 5. Blocking faults my pages leave behind, and why

- **INV1 ×2** (`obj-lb-request.lb-intake-create-request`, `obj-lb-request.lb-intake-change-status`). This is
  `f.reader-missed-controls`. INV1 only accepts a `started_from` the inventory itself names, and both
  inventory rows are empty, so defining the control on the book's own screens page cannot satisfy it. The
  skip paths do not apply either: `ours: no-code-yet` is false (the automations run), and `started_by` only
  skips a page whose `started_from` is empty, which these are not. activity-writer's post-activity page has
  the same shape, so the real count is 3. Fix is to re-run the reader with the frontend control reader, or
  to let INV1 accept a control defined in the book.
- **K03 ×15**, every one on a `feature-*.md` page: the `screen.*` renames in plan §8. front-pages' wave-2 job.

Nothing else blocks. A narrow run over my twelve pages gives 0 on every other blocking check, including
F2, K61, K26, K49, K53, K54, K55 and K27.

## 6. Personal values in history, handled deliberately
Three history rows on the thing page carry a personal value the code really copies: the submitted row copies
`obj-lb-request.f.submitter`, and the status and routing rows keep a member's full name inside the words they
store. `obj-lb-request.conflict.history-personal` names all three and `q.obj-lb-request-history-personal`,
which blocks all three. F2 and K61 pass through the open-conflict road, and R14 lists the submitted row so the
finding stays visible in every check run.

## 7. Round-1 review fixes (2026-10-28)

Findings owned by request-writer, all fixed.

| finding | what changed |
|---|---|
| r1.01 | `obj-lb-request.s.done` is now `final? yes`, `leaves by` is `n/a:` naming the new `q.obj-lb-request-reopen-a-done-request`, and its source quotes the **Done** entry `'done': []]`, not the Waiting one. |
| r1.02 | `r.stamps-and-clears-the-finish-time` is split (its id is in `old_ids`): `r.stamps-the-finish-time` (today) and `r.clearing-the-finish-time-is-unreachable` (unknown, under the reopen question). `x.finish-time-stamped` no longer invents a routing path; `x.finish-time-never-cleared` is new. |
| r1.07 | `r.makes-the-row` now says the number is one above the higher of the highest stored key and the allocator's floor of 1037, and quotes `long highest = 1037L`. |
| r1.08 | `r.a-number-is-never-used-again` now states the reservation as the target **and** what the allocator really does, so its quotes (`if (n > highest) { highest = n }`, `request_key: ('RQ-' + (highest + 1L))`) carry the sentence instead of contradicting it. `x.number-not-handed-out-again` says what today's code would do. `q.obj-lb-request-delete-is-really-a-delete` gained the key-reuse option (reviewer case 3). |
| r1.13 | `r.a-date-the-requester-asked-for-is-kept` drops the false "otherwise": a rule that counts no working days changes neither the date nor the due source. New sources are the `hasDue` and `dueSource` lines. `x.rule-with-no-due-days` is new (reviewer case 4), and `kinds-request-due-source.md` no longer implies routing always sets `rule`. |
| r1.14 | `r.sets-and-clears-the-waiting-side` loses the Waiting guard the code does not have. New `r.the-waiting-side-needs-no-waiting-status` (conflict) with `q.obj-lb-request-waiting-side-without-waiting` and `x.waiting-side-on-a-new-request` (reviewer case 1). |
| r1.15 | `obj-lb-request.history.status-moves` copies fields now lists `obj-lb-request-activity.f.message-body` and `obj-lb-request-activity.f.who-label`, both personal, and cites the two running lines that copy them. R14 lists 3 rows, as it should. `history.routed` names `obj-lb-request-activity.f.rule-text`. |
| r1.17 | `r.first-rule-that-fits-wins` leads with `properties_on` and `properties_rule_order`; the node label moved to last. The 200-rule read cap is now its own `today` rule, `r.reads-at-most-two-hundred-rules`, with `q.obj-lb-request-route-rule-read-cap` (reviewer case 5). |
| r1.18 | `r.only-the-legal-side-may-be-picked` drops the member-fetch node label; it cites the member record's own `side` column and the resolver line that reads it, and the sentence now says no code refuses this today. |
| r1.19 | `add-stakeholder.r.nowhere-to-write-it-today` drops the object description that said the opposite; it cites the three running lines that build the Deal Team list from the owner and the submitter alone. |
| r1.20 | `delete.r.only-an-admin-deletes` drops the out-of-context `ADMIN-ONLY OVERRIDES` comment for the resolver's own role test. The same comment also left `create-request.r.requester-files-for-themselves`, replaced by the running default `if (submitter == '') { submitter = actorKey }`. |
| r1.21 | `fe:data/intakeActions.ts:26` is no longer cited **for** `obj-lb-request.r.who-may`; that rule now quotes the three `may_act` guard lines in the create, change-status and route definitions. The comment stays only on `check-details.r.runs-without-resolving-the-actor`, where it is the aspirational side of a comment-against-code conflict, beside the running write lines. Two `fe:` comment citations remain on my pages, both as the stated side of a conflict, each with a running line before it. |
| r1.22 | `r.who-may` retitled "Creating, moving, routing and posting each resolve who is acting", and its sentence points at the check-details rule for the fifth. |
| r1.29 | `r.refuses-a-bad-payload` now names the attachment title, the attachment side and the epoch-milliseconds due date, with a quote each, and `x.no-title` covers an attachment with no title. |

Not fixed, by judgement: **R04 (rules over 40 words) rose from 28 to 36 book-wide, 27 of them mine.** Nine of my
rule sentences got longer because r1.07, r1.08, r1.13, r1.14 and r1.29 each demanded a condition the short
sentence had left out. Three were trimmed again without losing a fact. The rest are long because they are now
correct; splitting them further is a round-2 call for the reviewer, not a silent cut of the facts just added.

## 8. Round-2 review fixes (2026-10-28)

| finding | what changed |
|---|---|
| r2.04 (worst) | `delete.md` §1 no longer claims to cover "everything that points at it": it names all three records that declare a key to a request, says the ripple table answers only the activity thread, and says why the other two cannot have a ripple row here. New rule `r.takes-the-documents-and-the-contract` (unknown) carries them, quoting the two `foreignKey` references, the version object's own reference and the create automation's document writer, with `x.documents-go-too`. `q.obj-lb-request-delete-is-really-a-delete` is rewritten: the ask names all four things at stake and each of its four options settles the request, the thread, the documents and their versions, the contract and the number. `x.thread-goes-too` now points at the other rule rather than reading as the whole story. |
| r1.20 (re-fix) | the `if (role == 'admin' \|\| role == 'lawyer')` quote proved the opposite and is gone. The rule now cites `role = lower(effective.role)`, which carries only what it says, and the sentence admits no code settles this and that the resolver treats an admin and a lawyer alike. |
| r2.02 | `s.stage-notice-sent`, `s.stage-answered` and `s.stage-signed` are `final? no` with a real leaves-by. New rule `r.a-stage-may-move-backwards` (today) with `x.signed-sent-back-to-intake` and `q.obj-lb-request-stage-moves-one-way`; it also records that no screen can send a stage at all. `c.stage-in-ladder` now says the test is membership only. I re-read every other `final?` cell: the five non-final status and stage rows are right, and `s.done` and `s.cancelled` stand. |
| r2.01 | `x.waiting-on-legal-cleared` says the thread reads "moved to In progress", never "no longer waiting". New rule `r.leaving-waiting-reads-as-the-new-status` (today) names the second unreachable branch, with `q.obj-lb-request-thread-line-on-leaving-waiting`. I swept the other 23 examples for asserted-but-unreachable text and found no third instance. |
| r2.05 (my half) | `q.obj-lb-request-route-same-time`'s ask now explains that this run builds the activity key from the request number and the next sequence with no clock, so two runs build the same primary key. The impossible option is replaced, and a fourth option (put a clock in the key, as the other two writers do) is added. |
| r2.08 | `r.refuses-a-bad-payload` adds the missing submitter and the attachment-is-not-an-object faults, with `x.no-submitter-and-no-actor`. It also now carries a quote per value list (source, paper, team, urgent), which round 2 §C asked for. |
| r2.09 | the due rule and the refusal rule both say a date of zero or blank skips the test; `x.due-of-zero` and `q.obj-lb-request-create-due-zero` are new. |
| r2.12 | `r.nowhere-to-write-it-today` now gives the ceiling, not a floor: nobody but those two, each only when set, and an empty state when neither is. The empty-state line is cited and the example carries the one-person and no-person cases. |
| r2.14 | `r.deal-value-needs-a-deal` names all four ways the test fails, with a quote each, and says the two parse failures are silent. New `x.threshold-that-is-not-a-number` and `q.obj-lb-request-route-value-threshold-unreadable`. |
| R20 (§D) | four parked facts moved to `today`, every question left open: `r.the-waiting-side-needs-no-waiting-status`, `r.clearing-the-finish-time-is-unreachable`, `follow.r.one-mark-for-everybody-today`, `add-stakeholder.r.nowhere-to-write-it-today`. R20 is 15 (the one above 14 is the new delete rule, genuinely unconfirmable). R33 rose 0 → 2 as a direct consequence: two of the four live on `ours: no-code-yet` pages, and a page that says "no code yet" now carries a `today` rule about what the code does instead. That tension is real and belongs in the open, not hidden behind `conflict`. |

### r2.06 — cannot be fixed on the page; it is a check-and-build defect

`touches: [obj-lb-request-activity.l.request]` on `obj-lb-request.delete` names a link held by another thing,
and the generated views print that (action, link) pair twice. I tried both ways out and both block:

* drop it from `touches`, keep the ripple row → `K15 block 1`: "obj-lb-request.delete~obj-lb-request-activity.l.request is a ripple row for a link not in touches".
* drop both → `K54 block 1`: "is missing: the link row [if target deleted] says 'cascade obj-lb-request.delete.r.takes-the-thread', and obj-lb-request.delete has no ripple row for it".

K54 requires an end-of-life ripple row for every non-`n/a` link **into** the thing; those links live on other
things' pages; K15 then requires every ripple row's link to be in `touches`. So an end-of-life action must put
another thing's link in `touches`, which is exactly what `CONTRACT.md`'s note on K26 says a touches id never
is. The duplicate rows in `generated/grid.md` and `answers/obj-lb-request-delete.md` are `build.py` counting
one pair twice, once from the end-of-life grid and once from `touches`. For the devs, beside skills-todo
`todo.1`: either K15 should exempt a link whose holder is another thing, or `build.py` should de-duplicate.

### Why r2.04's two missing ripple rows are a rule and not rows

A ripple row's `link` cell must name a link id that is defined, and a link id is defined only on its holder's
thing page. `OBJ_lb_request_document` and `OBJ_lb_contract` are `not-written` this run, so neither has a link
row, and writing `obj-lb-request.delete~obj-lb-request-document.l.request` would fail K03 on an undefined id.
I own neither folder, so I cannot create the link rows either. The facts are therefore carried by a rule, an
example and the one-way door's options. **When either thing gets a page, that page's `if target deleted` cell
and a ripple row here must be added together** — and K54 will then demand the row, so it cannot be forgotten.

## 9. Round-3 review fixes (2026-10-28)

### The coordinated fix: r3.02, one home for the store-a-name decision

`q.obj-lb-request-history-personal` is now the only question in the book that asks whether a person's name
may be stored, and it covers both things. Its `blocks` is eight ids:

| id | page it lives on |
|---|---|
| obj-lb-request.conflict.history-personal | obj-lb-request/00-about.md |
| obj-lb-request.history.submitted | obj-lb-request/00-about.md |
| obj-lb-request.history.status-moves | obj-lb-request/00-about.md |
| obj-lb-request.history.routed | obj-lb-request/00-about.md |
| obj-lb-request-activity.f.who-label | obj-lb-request-activity/00-about.md |
| obj-lb-request-activity.f.rule-text | obj-lb-request-activity/00-about.md |
| obj-lb-request-activity.history.timeline | obj-lb-request-activity/00-about.md |
| obj-lb-request-activity.conflict.history-personal | obj-lb-request-activity/00-about.md |

The `ask` now names all three stored places a person sits — the submitter key copied onto the create row,
the acting member's full name in a field of its own on a status row, and the owner's full name composed
into the routing sentence on an assign row, where it is words and not a field — and says the keeping
period is asked separately on the goals page.

The options were rewritten for the wider scope, because the old recommended one ("build the name at read
time") did not read correctly for `f.rule-text`, where no name field exists to leave empty. There are now
four, and each says what happens to a composed sentence as well as to a field: keep everything as stored;
store no name anywhere, keeping the member key and composing the routing sentence with the owner's key so
both names are built at read time; keep the name in its own field where it can be found and erased but
take it out of the composed sentence; or keep everything until the keeping period ends and then erase the
names and the sentence. The recommended option is the second.

**It is now a one-way door**, `default_if_no_answer: wait`. Taking any option but the first means erasing
or re-composing names already stored, which cannot be undone. R06 is 5 one-way doors, not 4.

I did not touch `obj-lb-request-activity/00-about.md` or `goals-duties-cost.md`: activity-writer is
repointing the conflict row's `question` cell and front-pages is narrowing `q.intake-keep-years` to
duration only.

### The other six

| finding | what changed |
|---|---|
| r3.06 | **reversed — the finding was false. See §10.** |
| r3.03 | `q.obj-lb-request-delete-is-really-a-delete`'s `blocks` gains `obj-lb-request-activity.l.request`, and the `ask` now says in words that options 3 and 4 move off a straight cascade, so the link row's own end-of-life cell has to be rewritten in the same change as the ripple row or K53 will hold the merge. |
| r3.04 | both ends. `q.obj-lb-request-assign-beats-the-rules` gains three ids — the assign ripple row, the route page's `~obj-lb-request.l.assignee` ripple row and `r.first-rule-that-fits-wins` — and its `ask` states that the route row answers `new-for-all` with status `today` today, so options 1 and 3 change the route page too. On the route page the ripple row's own cell now names the question, and `r.first-rule-that-fits-wins` lists it under `questions`. |
| r3.08 | `q.obj-lb-request-assign-who-may-be-picked` is narrowed to the half the book can carry — who may be picked — and says who may do the picking is settled by `who_may` and `obj-lb-request.r.who-may`, not here. Option 3's self-arguing reason is gone: it now rests on who may work a request being a matter for the people in it, not on the record carrying a side, which is a ground for testing it. `blocks` gains `x.a-requester-cannot-be-given-it`. |
| r3.09 and r3.10 | `q.intake-stakeholder-store`'s `ask` names `dec.2026-10-28.prototype-is-the-target`, says that decision chose to make every such control a target and that its `may_change_if` is what makes option 3 allowed, and says option 3 reverses an agreed choice rather than declining a new one. Option 3's own words say so too. Both one-way doors now name each other and say a single record with a column for the part a person plays could answer both; the shared shape is in the recommended option on each. |
| r1.20 | fourth and last attempt. `if (role == 'admin' \|\| role == 'lawyer')` is back. Round 2 was right that it contradicted the old sentence; round 3 is right that with the sentence rewritten — "the actor resolver this would have to extend reports a role without ever treating an admin differently from a lawyer" — the same line now proves it. |
| r3.07 | `lb-intake-change-status.md` `started_from` is five, matching the screens index: the three list controls plus `screen.request-page.more-mark-completed` and `screen.request-page.status-option-cancelled`. §1 says two of the five are targets with no code yet and what each needs. |

### Left alone, on instruction
R04 stays at 42: round 3 scripted the test round 2 asked for (a number in a rule sentence with no quote
behind it), read all 21 flags by hand and found every one a false positive. r2.06 stays as it is; its cause
is the logged K15/K54 contradiction, `todo.2`.

## 10. r3.06 reversed (2026-10-28)

**The finding rested on reading `deployedVersion` as a workflow version. It is a deployment counter.** The
number that says which workflow version is live is `entity.deploymentState.workflowVersion`. I checked all
17 saved automations myself rather than taking the correction on trust:

```
file                                        top  depVer  ds.ver  ds.wfVer status
6ae1a4eee88be842a1321ac6_3.json               3       2       2         3 DEPLOYED
...
files: 17   top-level version != deploymentState.workflowVersion: 0
```

In every one of the 17, top-level `version` equals `deploymentState.workflowVersion`, and `deployedVersion`
runs one *above* `workflowVersion` in the other sixteen (0 against 1, 1 against 2) — which is only possible
for a counter. create_request reads 3 against 2 because that workflow was saved three times and deployed
twice; version 3 is both the highest saved and the deployed definition, and its `status` is `DEPLOYED`.
Nothing in this backend is saved ahead of what is deployed.

What I did:

1. **The version paragraph in `lb-intake-create-request.md` §1 is replaced**, not deleted. It now says the
   automation is at saved version 3, that this is the version the platform has live, with both lines cited,
   and that every quote below is therefore from the definition that runs. A false caveat is worse than none
   — it would have taught every future reader to distrust the whole of Submit for no reason — but the
   accurate statement is worth keeping, because it is the one thing a reader of a `today` rule wants to know.
2. **`q.obj-lb-request-create-saved-ahead-of-deployed` is deleted.** `grep -rn "create-saved-ahead-of-deployed" prd`
   returns nothing. The three rules it blocked are unblocked: `r.makes-the-row` and
   `r.requester-files-for-themselves` are back to `questions: []`, and `r.due-date-and-where-it-came-from`
   keeps only `q.obj-lb-request-create-due-zero`, which is the real r2.09 question and unrelated.
3. **Nothing was kept from the deployment notes as prose**, because every behaviour they describe is already
   in the book as a rule with a running-code quote: the filing member resolved from the signed-in user and
   the refusal without writing are `obj-lb-request.r.who-may`; the submitter defaulting to that member and a
   requester filing only for themselves are `r.requester-files-for-themselves`; the optional due input and
   its source are `r.due-date-and-where-it-came-from`. Restating them in §1 would have duplicated rule
   sentences as prose, which is what K42 exists to stop.

**R34 is the defective check, logged as `todo.3`.** It compares a workflow version against a deployment
counter and never reads `workflowVersion`, so it reports this file forever. `R34 report 1` still names it
and the book now correctly says nothing about a gap. For the devs: the fix is to read
`entity.deploymentState.workflowVersion`, which every one of the 17 files carries.

**A note for my own future self, and the reason this got into the book at all.** Round 2 verified "highest
saved version" and round 3 said that was the wrong test; I accepted round 3's sharper-sounding test without
opening the file to see what the second number meant. Two numbers in an export are not a comparison until
you know what each one counts. The check agreeing with the reviewer was not evidence — it was the same
mistake twice, because the finding was derived from the check's output.

## 11. The PM's four answers carried in (2026-10-28, Way 2 step 4.3)

Four one-way doors answered by Apoorva Ankit on 2026-10-28. Four decision pages, one per door, each
`decided_by: Apoorva Ankit`, each quoting its own row in the reason.

| decision | answers | rows it changes |
|---|---|---|
| `dec.2026-10-28.history-keeps-a-name-until-erasure` | q.obj-lb-request-history-personal (option 4, not the recommended one) | `obj-lb-request.r.history-keeps-a-name-until-erasure` (new, decided), the three history rows, `obj-lb-request.conflict.history-personal`, and activity-writer's four rows |
| `dec.2026-10-28.delete-is-a-hard-delete` | q.obj-lb-request-delete-is-really-a-delete (option 1, not the recommended one) | `r.takes-the-thread`, `r.takes-the-documents-and-the-contract`, `r.a-number-is-never-used-again`, the ripple row, `k.time`, and `obj-lb-request-activity.l.request` |
| `dec.2026-10-28.follower-is-a-person-row` | q.obj-lb-request-follow-per-person | `r.marks-it-followed` (decided), `r.the-same-control-stops-following`, `r.one-mark-for-everybody-today`, `k.same-time`, `obj-lb-request.f.followed` |
| `dec.2026-10-28.stakeholder-is-a-person-row` | q.intake-stakeholder-store | `r.records-the-person-and-their-part` (decided), `r.nowhere-to-write-it-today`, `k.same-time` |

### The keeping-period dependency, and how K51 was kept clear
The history answer settles **what** happens at the end of the keeping period; `q.intake-keep-years` is still
open, so **when** is not settled. K51 blocks a rule written `decided` while a one-way door it names is open,
so `obj-lb-request.r.history-keeps-a-name-until-erasure` names no question at all — the dependency lives in
the decision page's §3 instead. The three history rows keep `unknown (q.intake-keep-years)` in their
`kept for` cells, which is safe because K50 and K51 read only rules, ripple rows and part-way rows, never
history rows. No forcing was needed; K51 is 0.

### What F2 now rests on, and why R14 went to 0
Answering the question closed the open-conflict road F2 was using. All four history rows moved to F2's
decided road instead: each row names the decision in its own cell and the decision's `changes` names each
row. **R14 is 0 and R31 is 5** — the same rows, now listed as a decided exception rather than an open
conflict, which is the honest shape. activity-writer's `history.timeline` appears in R31 twice, so their
half landed: they named `dec.2026-10-28.history-keeps-a-name-until-erasure` on their row as asked. F2 is 0.

### What was recorded deliberately, at the PM's request
The delete decision page §3 states in plain words that a hard delete can pre-empt whatever retention duty
the keeping period sets, that a person could destroy in month two a record legal is meant to keep for years,
that a restricted delete and a soft delete were both offered and declined (the soft delete was the option the
question recommended), and that the PM chose the hard delete expressly on 2026-10-28 knowing it wins over
retention. `may_change_if` names the condition to reopen it. `delete.md` §1 points at that page in different
words — the account has one home, because K42 blocks the same sentence on two pages.

### Two answers, one shape
The follower and stakeholder decisions chose the same record: one row per person per request, with a column
for the part the person plays. Each decision page names the other and says that neither alone says what the
column must hold. `obj-lb-request.f.followed` is marked superseded on the fields table and names the follower
decision; nothing removes it from the store, which is a change note's job. Both actions stay
`ours: no-code-yet`: the shape is decided, not the build.

### Still open, and not mine
- `q.intake-keep-years` — the fifth one-way door, unanswered, so `D1 block 1` names it. front-pages' question.
- `K06 block 1` on `part-0-front/goals-duties-cost.md:53`, `cost.intake-person-per-request`: a cost row with
  `unknown` and no question id in the row. front-pages' page, from the same new record.

## 12. The PM's fourteen two-way answers carried in (2026-10-28, step 4.3 again)

`pm/answers.md` lines 11-24. Thirteen of the fourteen questions live on my pages; `q.intake-due-date-winner`
does not (see "could not carry" below). No decision page was written: all fourteen are two-way doors and
every answer fitted on a row.

Each rule that says an answer is `status: decided`, `decision: dec.2026-10-27.pm-is-the-reference`, and quotes
its own answer row. Where the answer reverses what the code does, the old behaviour **stays** as a `today`
rule renamed to say so ("Today a side can be stored on a request nobody has started"), and the new decided
rule names it as what must replace it. That keeps the as-built fact and the decided intent side by side
instead of overwriting one with the other.

| line | answer | new decided rule | the `today` rule kept beside it |
|---|---|---|---|
| 11 | the date asked for always wins | `lb-intake-create-request.r.a-date-the-person-asked-for-must-be-captured`; `route.r.a-date-the-requester-asked-for-is-kept` became `decided` | the create page records that no screen captures a date, so every request starts with the default source |
| 12 | Done is the end, Reopen comes off the menu | `change-status.r.clearing-the-finish-time-is-unreachable` became `decided` — dead code to remove, not a gap | — |
| 13 | routing leaves the status alone, Clavia moves it | `change-status.r.clavia-moves-it-when-it-starts-work` (new target); `route.r.status-is-left-alone` became `decided` | — |
| 14 | add Cancelled, from New, In progress and Waiting, not Done | `change-status.r.cancelled-is-a-target` became `decided`, with the refusal from Done added | — |
| 15 | refuse a side unless the move puts it into Waiting | `change-status.r.a-side-needs-the-waiting-status` | `r.the-waiting-side-needs-no-waiting-status` |
| 16 | re-read and refuse when the status moved under it | `change-status.r.refuses-when-the-status-moved-under-it` | — |
| 17 | a second run on a triaged request refuses | `route.r.refuses-a-second-run-on-a-triaged-request` | — |
| 18 | undo everything and say the submission failed | `create.r.a-failed-run-leaves-nothing-behind` | `r.ends-by-checking-and-routing` |
| 19 | leave the list alone, say nothing was checked | `check-details.r.a-check-that-checked-nothing-leaves-the-list` | `r.no-checklist-clears-what-was-there` |
| 20 | guard the stage like the status, **and warn on any backward move** | `change-status.r.a-stage-moves-one-rung-at-a-time` and `change-status.r.a-move-backwards-warns-first` | `r.a-stage-may-move-backwards` |
| 21 | a stakeholder takes part in the conversation freely | `add-stakeholder.r.a-stakeholder-takes-part-and-does-not-own` (renamed; old id in `old_ids`) | — |
| 22 | enforce the ids at the write, except the assignee | `obj-lb-request.r.ids-are-checked-at-the-write` | the five `enforced by` cells still read `nothing`, which is what the store does today |
| 23 | catch an unreadable threshold at both builder and run | `route.r.an-unreadable-threshold-is-reported` | `r.deal-value-needs-a-deal` |
| 24 | two entries on leaving Waiting | `change-status.r.leaving-waiting-writes-two-entries` | `r.leaving-waiting-reads-as-the-new-status` |

### Three answers that reached past their own question
- **Line 20's warning half is not in the options.** The PM added it, so it is quoted from their words and
  written as `r.a-move-backwards-warns-first`, which covers a backward move of a **status** as well as of a
  stage — wider than the question that produced it.
- **Line 13 created a behaviour with no code and no question behind it.** Clavia moving the status when it
  begins work writes `status`, so it belongs on the change-status page, not on route. `who_may` there gains
  `actor.clavia`. **front-pages: `actor.clavia`'s `starts actions` on `actors.md` should gain
  `obj-lb-request.lb-intake-change-status`** — it names route, check and post-activity today.
- **Line 24 means two activity rows where there was one.** activity-writer owns the kinds side: the second
  entry needs a kind for "no longer waited on", or `kind.obj-lb-request-activity-kind.status` has to cover
  both. Flagged to them; my `writes_history` is unchanged.

### Two new questions raised rather than written as settled
- `q.obj-lb-request-create-undo-is-achievable` — line 18 decides an all-or-nothing create. One run writes four
  stored things and then calls two automations, and **nothing in any saved definition rolls a write back**. The
  rule carries the decided intent; this question asks whoever builds the automations whether the platform can
  honour it, and offers two fallbacks (undo in reverse order inside the run, or write the request last).
- `q.obj-lb-request-stakeholder-boundary-first` — line 21 makes a stakeholder a full participant, and the page
  they would participate on is the requester view, which has no authority check: its route sits outside the
  shell and its activity read filters on the request alone. Granting a third kind of person a seat there
  widens who reaches an ungated page, so the question asks whether the boundary is closed first. Recorded in
  §1 of the page in plain words, as asked.

### The one answer I could not carry
**`q.intake-due-date-winner` (line 11).** Its question block lives on `part-0-front/goals-duties-cost.md`,
which is front-pages', so I cannot set `status: answered` or its `answer`. `D3 block 1` names exactly this and
will clear the moment they do. Everything on my side is carried: the route rule is `decided` and quotes the
row, the create page has the new decided capture rule, and `kinds-request-due-source.md` already says a routed
request can still carry the default source.

### Counts after this pass
`R05: today=48 · decided=24 · unknown=6 · conflict=1 · removed=0` (from today=50 decided=7 unknown=8
conflict=2). The single remaining `conflict` is `check-details.r.runs-without-resolving-the-actor`, a real
disagreement between the definition and a comment in the app. `R20` fell 15 → 7, all seven on the four
code-less target pages. `R06` is 1: only `q.intake-keep-years` is still an open one-way door.
`K50 K51 K57 K58 K60 F2 K61 D2` all 0.

## 13. Four revised answer rows re-quoted and re-carried (2026-10-29)

`pm/answers.md` lines 11, 13, 21 and 22 were revised in place. Six of my citations broke (K24 "not found")
and all six are re-quoted verbatim against the new cells. K24 and R02 are both 0.

| line | what changed in the book |
|---|---|
| 11 | `route.r.a-date-the-requester-asked-for-is-kept` retitled and rewritten: the rule's working days are a **floor**, so the stored date is the later of the requester's date and the rule's. `create.r.a-date-the-person-asked-for-must-be-captured` now carries the resolution half — a phrase such as next week becomes a definite working day **at submission**. New `x.a-date-sooner-than-the-floor`, and `x.requester-date-kept` now shows the comparison rather than an unconditional keep. |
| 13 | new `change-status.r.the-assignee-moves-it-by-hand` for the lawyer-handled class, with `x.the-assignee-moves-it-herself`. `r.clavia-moves-it-when-it-starts-work` and `route.r.status-is-left-alone` both now point at whichever of the two applies. No new control: the status menu already exists. |
| 21 | `add-stakeholder.r.a-stakeholder-takes-part-and-does-not-own` narrowed to the requester-visible layer, and now says outright that a comment and an internal note stay invisible, so `duty.intake-note-never-reaches-requester` holds unqualified. §1 says the grant is freedom of participation, not breadth of sight. |
| 22 | `obj-lb-request.r.ids-are-checked-at-the-write` rewritten as **valid if present**: all five may be empty, and only a stored key with no row behind it is refused. The assignee carve-out is gone — it was my over-reading. The example now names the three cases the walkthrough calls normal: their-paper with no template, a company kept as plain text, a request with no deal. |

### A disagreement I did not resolve silently — line 11 and RQ-1052

The brief's gloss was that "the rule's two days beating next week was right if two days is the floor and
next week was later; it was wrong only in not recording the requester's date." **By the PM's own words that
is inverted, and I wrote the PM's words.** The row says the rule's days "are a floor, so a requester may ask
for **more** time than the rule gives and never for less". More time means a later due date. "Next week" is
later than two working days, so it is *more* time, so under this answer the requester's date wins and the
stored date should have been next week — not the 30th. On that reading RQ-1052 was wrong on **both** counts:
the date and the recording.

The gloss only works if "floor" means a ceiling on the due date (the rule's date is the latest allowed),
which is the opposite of what a floor on working days is and the opposite of the clause that follows it.
I have written the floor as a floor on the amount of time legal gets: the rule's date is the **earliest** the
due date may be. If that is not what the PM meant, this is the one row to put back to them, and the two
affected rules are `route.r.a-date-the-requester-asked-for-is-kept` and
`create.r.a-date-the-person-asked-for-must-be-captured`.

### One gap the revised answer opened
`q.obj-lb-request-due-source-when-the-floor-wins` (new, two-way, open). When the requester asks for a date
sooner than the floor allows, the rule's date is stored and the answer does not say what the due source then
records. It matters: `check-details.r.a-date-counts-only-from-the-requester` counts a date detail as given
only when the source is the requester, so the choice decides whether such a request goes on reading as
missing a date.

### Counts
`K24 0 · R02 0 · D2 0 · D3 0` (front-pages marked the due-date question answered against the revised
wording in parallel) · `K50 K51 K57 K58 K60 F2 K61` all 0.
`R05: today=48 · decided=25 · unknown=6 · conflict=1 · removed=0`. `D1 block 1` is still
`q.intake-keep-years`, the one unanswered one-way door.

## 14. Line 25 carried in: the due source records who answered (2026-10-29)

`q.obj-lb-request-due-source-when-the-floor-wins` is answered from `pm/answers.md:25`. Two-way door, so no
decision page: the route rule carries it.

`route.r.a-date-the-requester-asked-for-is-kept` now says the system records the requester as the due source
either way, **including when the floor overrode the sooner date they asked for**, quoting line 25 beside line
11. `x.a-date-sooner-than-the-floor` stops pointing at an open question and states both halves of the outcome.
The floor rules themselves are unchanged — the PM confirmed the reading in §13, so
`create.r.a-date-the-person-asked-for-must-be-captured` stands as written.

### The cost, written on the row rather than left implicit
Three places now say it in their own words: the rule's own sentence, the `requester` kind row (label changed
to "Requester gave a date, whether or not the date stored is theirs"), and `obj-lb-request.f.due-source`'s
meaning cell. When the floor bites, the source reads `requester` and the stored date is the rule's, so
**`due_source` tells a reader who answered, not where the stored number came from.** The win the PM bought
with it is real and is also written down: `check-details.r.a-date-counts-only-from-the-requester` stops
reporting a date as missing on a request where somebody did give one.

### New question raised, not papered over
`q.obj-lb-request-due-source-hides-the-real-origin` (two-way, open). It blocks the route rule,
`obj-lb-request.f.due-source` and `kind.obj-lb-request-due-source.requester`. Options: a fourth value for a
requester date the floor moved; a second field holding the date the person actually asked for (recommended);
or nothing more, on the grounds that the thread already names the rule that set it.

**front-pages: `word.due-source` on `glossary.md:25` is now incomplete.** It reads "which of three things set
the due date", which is exactly the reading this answer breaks. It needs the same caveat the three rows above
carry. I have not touched it.

### Counts
`K24 0 · R02 0 · D2 0 · D3 0 · K50 K51 K57 K58 K60 0`.
`R05: today=48 · decided=25 · unknown=6 · conflict=1 · removed=0` — unchanged, because the carried answer
replaced one question on an already-`decided` rule rather than moving a rule's status.
`D1 block 1` is still `q.intake-keep-years`, the one unanswered one-way door, and `R06 1` is the same.

## 15. Line 26 carried in: kept for ever, free text masked, a member's name stays (2026-10-29)

### State check first
The previous attempt dropped on a connection error. `git status --short` and `git diff --stat` showed three
modified files, **none of them mine** (front-pages' notes, `pm/answers.md`, front-pages'
`goals-duties-cost.md`), no untracked files, no new decision page, no forward pointer on the 2026-10-28
decision, and no rename. Nothing was half-applied; I started clean rather than redoing or double-applying.

### The supersession
New decision page `dec.2026-10-29.kept-for-ever-and-only-free-text-masked`, `decided_by: Apoorva Ankit`,
`answers: [q.intake-keep-years]`, `changes` naming twelve rows across four pages. Its §3 states what it
changes in `dec.2026-10-28.history-keeps-a-name-until-erasure` and in what respect: **both halves** of that
decision are gone — there is no end to the period, so its erasure never runs, and a member's name is not
erased at all. It also records that the older decision's `may_change_if` **did not** cover this: it
anticipated keeping *less* (a law forbidding a name in a log) and what happened was the opposite, so this is
a replacement rather than that decision changing under its own terms.

The older page is kept, with a block quote at the top marking it superseded and naming what still holds from
it (that a name may be stored in a history row at all, and why). Its `changes` list now names the renamed
rule id.

### Renames, and K45
| old id | new id | why |
|---|---|---|
| `obj-lb-request.r.history-keeps-a-name-until-erasure` | `obj-lb-request.r.history-keeps-its-names-and-masks-free-text` | the old id asserted an erasure that does not happen |
| `obj-lb-request.x.names-erased-at-the-end` | `obj-lb-request.x.free-text-masked-names-stay` | same |
| `obj-lb-request.keep.until-the-period-ends` | `obj-lb-request.keep.for-ever` | there is no period |

All three old ids are in `00-about.md`'s front-matter `old_ids`, and **K45 is 0** — none is still defined.

### K63 and K64: what happened, in full
**Both are 0, and I did not reword anything to make them quiet.** Here is exactly what satisfies each, so
whoever reads this can judge it rather than trusting it.

- `obj-lb-request.keep.for-ever` **does** say "no erase of its own reaches either one" about a member's name,
  so K63's "says nothing erases" trigger matches on `no erase`.
- It passes because it also names the erasure that genuinely exists: "The one erasure that does exist is
  obj-lb-request.delete". That is K63's own test — it blocks a keep row that says nothing erases *without
  naming an erase* — and the erase it names is real, is the subject of its own decision, and after this
  answer is the only one in the book. Naming it is the honest fact, not a dodge.
- K64 never gates: its `STAY` trigger looks for "kept forever" as one word, "never deleted", "no time limit"
  and so on, and the row says "kept for ever". Even had it matched, K64 then looks for a cascade from a
  `person` delete on a link whose `to` is `person`, and this book has no `person` thing at all.

**So the exposure is in the book and the checks are quiet, which is the combination to be wary of.** It is
written in four places that no check reads as an erase-path failure: the keep row itself, the two affected
history rows, the new decision's §3, and `q.obj-lb-request-member-name-erasure`. If a later reviewer wants a
blocking signal for it, the check that would catch it does not exist yet — a keep row naming an erase that
does not reach every personal field of its thing. Worth a note to the devs beside `todo.1`-`todo.3`.

### Delete is now the only erasure
Said on `delete.md` §1 in its own words: retention removes nothing ever, so pressing Delete is the single
route by which a request, its thread, its documents and their versions leave the store, and the tension
recorded when the delete was decided is dissolved rather than sharpened — a delete cannot be early when
nothing has a date. The full account lives on `duty.intake-keep-request` (front-pages'); my page and my
decision point at it rather than repeating it, after K42 caught two sentences I had duplicated from theirs.

### Two questions raised
- **`q.obj-lb-request-member-name-erasure`** (two-way, open). How a member's name leaves the record when that
  member must be erased. Options: an erase of its own that blanks the name in every row including inside a
  routing sentence; stop storing the name and build it at read time from the member record (recommended, and
  the only one that also fixes the name buried in free words); or build nothing and meet a staff erasure by
  deleting every request they touched, which takes those requests from everybody else too. Made **two-way**
  deliberately: the irreversible half (names stay) is already decided, and the mechanism chosen here can be
  changed later. A one-way door would also have put `D1` straight back to 1.
- **`q.obj-lb-request-what-else-is-masked-at-completion`** (two-way, open). The answer names only "the words a
  requester typed and the bodies of messages". The request carries four more personal values it does not
  reach: the typed address, the AI summary and its bullets (Clavia's words about people, not the
  requester's), the people copied on a signature request, and `source_json`, which holds a whole request's
  people and activity verbatim.

### For other owners
- **activity-writer:** `obj-lb-request-activity.r.names-are-kept-then-erased` is false in its own id — names
  are not erased. Rename it (old id into your page's `old_ids`) and point it at
  `dec.2026-10-29.kept-for-ever-and-only-free-text-masked`. My decision's `changes` names your rule under its
  **current** id so K03 holds today; when you rename, your `old_ids` keeps my entry valid and R15 lists it.
  Also `R31` shows your `history.timeline` "full name" row still allowed by the **superseded** 2026-10-28
  decision; it should name the 2026-10-29 one.
- **front-pages:** `duty.intake-keep-request` still names `obj-lb-request.keep.until-the-period-ends`. The id
  is now `obj-lb-request.keep.for-ever`. `old_ids` keeps K03 green and **R15 lists it** — one of the two R15
  entries is exactly this.

### Counts
`D1 0 · D2 0 · D3 0 · K45 0 · K61 0 · K63 0 · K64 0 · F2 0 · K03 0 · K50 K51 K57 K58 K60 0`.
`R14 0 · R31 6` (all four history rows, by the decided road; one of the six is activity-writer's row still on
the old decision). `R06 0` — no open one-way door is left. `R15 2`, both expected renames.
`R05: today=48 · decided=25 · unknown=6 · conflict=1 · removed=0`.

## 16. Rows 34-39 carried in: masking dropped entirely (2026-10-29)

### The relay's line numbers were wrong; I used the file's
The brief gave row 37 for the masking answer, 36 for due-source, and 38-41 for the four access answers.
The file says **36** masking, **35** due-source, **37-40** access. Everything from due-source on was shifted
by one. Every `pm:answers.md:<line>` quote below is against the real line, verified by re-finding each quote
in its own answer cell. Of the seven answers, **five are mine**; rows 37 and 40 are activity-writer's
(`.../obj-lb-request-activity/lb-intake-post-activity.md` and `kinds-request-activity-kind.md`).

### New decision: `dec.2026-10-29.nothing-is-masked-access-is-the-protection`
`decided_by: Apoorva Ankit`, `answers: [q.obj-lb-request-what-else-is-masked-at-completion]`, quoting
row 36. `changes` names twelve rows: `obj-lb-request.r.history-keeps-every-word-for-ever`,
`obj-lb-request.keep.for-ever`, `obj-lb-request.f.detail`, the three request history rows,
`obj-lb-request.conflict.history-personal`,
`obj-lb-request-activity.r.a-thread-row-is-kept-whole-and-for-ever`,
`obj-lb-request-activity.keep.with-request`, `obj-lb-request-activity.history.timeline`,
`obj-lb-request-activity.conflict.history-personal`, and `duty.intake-keep-request`.

It supersedes the **masking half only** of `dec.2026-10-29.kept-for-ever-and-only-free-text-masked`; that
page now carries a block quote at the top saying so and saying the retention half stands. Its §3 records that
the older page's `may_change_if` did not cover this, because this removes a protection rather than adding one.

**The whole position is written once, in that decision's §3**, as five numbered facts: kept for ever, nothing
masked, nothing erased, Delete the only erasure, so access is the whole protection — followed by a section
headed "The protection this rests on does not exist yet", which names the four answers of the same day that
would make it real and says the trade is not yet made. That section is the one a reader must not miss.

### Masking rules removed, not qualified
| row | before | after |
|---|---|---|
| `obj-lb-request.r.history-keeps-its-names-and-masks-free-text` | masked the free text at completion | renamed `obj-lb-request.r.history-keeps-every-word-for-ever`; masks nothing, erases nothing |
| `obj-lb-request.x.free-text-masked-names-stay` | showed Ana's words being masked | renamed `obj-lb-request.x.every-word-stays`; shows them still stored years later |
| `obj-lb-request.keep.for-ever` | masked the free text once done | no masking at any point; names Delete as the one erasure and points at the new decision for the whole position |
| `obj-lb-request.f.detail` | "masked once the request is done" | "kept as free text for ever and never masked" |
| three history rows + the conflict row | masking mentioned in each | masking gone from all four |
Five ids are now in `00-about.md`'s `old_ids`; **K45 is 0**.

### The other four of mine
- **row 34** `q.obj-lb-request-member-name-erasure` → answered: nothing takes a name out, no path, none to be built, so a request to be forgotten cannot be met today. The keep row says it.
- **row 35** `q.obj-lb-request-due-source-hides-the-real-origin` → answered. New target field `obj-lb-request.f.due-asked-for` (`due_asked_for`, a column the object does not declare yet), and `route.r.a-date-the-requester-asked-for-is-kept` now writes it beside the stored date.
- **row 38** `q.obj-lb-request-check-details-gate` → answered. New decided rule `r.is-gated-like-the-others` with `x.the-guesser-is-refused`; the old `conflict` rule drops to `today` as the as-built fact and names its replacement. **`conflict` is now 0 book-wide.**
- **row 39** `q.obj-lb-request-stakeholder-boundary-first` → answered: the boundary is closed before any stakeholder gets a seat. §1 of `add-stakeholder.md` states it as settled rather than asked.

### Three claims in the brief that were already stale
- **`K24` failing on a broken `properties.request` quote** — `K24` is **0**; the quote is gone from the book.
- **The narrow gate at exit 1 because of it** — it was already at exit 0 before I started.
- **"54 uncommitted insertions attributed to you" in `obj-lb-request-activity/00-about.md`** — not mine. I
  have never edited that file; 17 of its added lines are the masking removal, and `notes/activity-writer.md`
  describes the change and reports its own exit codes. I did not finish or revert another owner's page.

### Hand-off: one line on front-pages' page is blocking the gate, and my carry-in caused it
`part-0-front/goals-duties-cost.md:24`, the `duty.intake-keep-request` row, needs two edits and is the only
thing keeping `--changed-since origin/main` at exit 1:
1. it says **"mask the free text once the request is done"** — row 36 dropped masking entirely;
2. it says **"q.obj-lb-request-member-name-erasure stays open"** — row 34 answered that question, so `K58`
   blocks. The id they want is the finding, `f.embedded-people-have-no-erasure-route`, which does stay open
   (`findings.md:54`).
I did not edit their page.

### Also for activity-writer
My decision's `changes` names your rule by its real id,
`obj-lb-request-activity.r.a-thread-row-is-kept-whole-and-for-ever` — I had guessed a different one and K03
caught it. Point that rule and your three masking rows at
`dec.2026-10-29.nothing-is-masked-access-is-the-protection` in place of the three bare `pm:` quotes, and
`D3`'s remaining 2 are your rows 37 and 40.

### Two further answers appeared mid-task and are carried too
`answers.md` grew to 43 lines while I worked, and `D3` named three more. Two are mine:
- **row 42** `q.obj-lb-request-route-rule-read-cap` → the cap is removed. New decided rule
  `route.r.reads-every-rule-that-is-on` with `x.every-rule-is-read`; the 200-rule rule drops to the
  as-built `today` fact and names its replacement.
- **row 43** `q.obj-lb-request-ai-path-reaches-the-automation` → the conversation calls the automation and
  shows the stored number. New decided rule `create.r.the-conversation-submits-for-real` with
  `x.the-conversation-stores-it`; `r.conversation-stores-nothing` stays as `today` and names it.
Row 41, `q.obj-lb-request-activity-read-cap`, is activity-writer's.

### A loose replacement clobbered a question, and how it was caught
Answering row 43 I matched on a generic four-line pattern (`door` / `who` / `status: open` / `answer: none`)
instead of anchoring on the question id. It hit the first such block on the page, which was
`q.obj-lb-request-create-due-zero` — a question **I raised and the PM has never answered** — and wrote row
43's answer into it. `D3` caught it by still naming the ai-path question, and a scan of every question of mine
against the answer rows found the stray. `q.obj-lb-request-create-due-zero` is back to `status: open` /
`answer: none`, and every later edit is anchored on the id. The scan now reports **0 mismatches** between my
question statuses and the rows in `answers.md`.

### Row 44, which arrived last
`q.obj-lb-request-create-undo-is-achievable` is answered: no rollback is needed, because the request is
written **last**, after its documents, their versions and the thread entry, so a failure before that point
leaves no request anybody can find. `r.a-failed-run-leaves-nothing-behind` keeps its id — still true — and now
says the write order rather than an undo. Its example changed accordingly, and says plainly that the document,
the version and the thread entry are left as orphans with nothing undoing them, which is the cost of the
chosen mechanism.

## 17. The last twelve answers carried in (2026-10-29)

Found by question id, not by line number — the numbering in the brief has been wrong twice. Five of the
twelve were already carried in §16 (`check-details-gate`, `stakeholder-boundary-first`,
`route-rule-read-cap`, `ai-path-reaches-the-automation`, `create-undo-is-achievable`); **seven were new.**

| row | question | what changed |
|---|---|---|
| 48 | `q.obj-lb-request-create-due-zero` | zero means no date and today's behaviour is the settled one, not a defect; the rule says the connector contract is where callers are told so. Quote added to `r.due-date-and-where-it-came-from`. |
| 49 | `q.obj-lb-request-delete-who-may` | `delete.r.only-an-admin-deletes` → `decided`, and it now says the control is shown to nobody but a legal admin, with the reason written out: a delete is permanent, nothing is recoverable, and this is the only hand in the product that can destroy a record. |
| 50 | `q.obj-lb-request-assign-beats-the-rules` | **not the recommended option.** Both assign rules → `decided`; `r.points-it-at-the-person-picked` now marks the request hand-assigned. New `route.r.leaves-a-hand-assigned-request-alone` (`decided`) changes nothing on such a request — not owner, not handling, not due date. The route ripple row flips from "overwritten the same way" to "not overwritten at all". |
| 51 | `q.obj-lb-request-assign-who-may-be-picked` | `r.only-the-legal-side-may-be-picked` → `decided`, picker offers nobody else. |
| 52 | `q.obj-lb-request-follow-what-arrives` | `follow.r.the-same-control-stops-following` → `decided`; a follower gets the three the requester gets — picked up, waiting on you, done — and the example says so. |
| 53 | `q.intake-split-ids-target` | `obj-lb-request.l.split-from` is now `to: obj-lb-request` — a self-link. One message asking three things gives three requests each naming the other two. |
| 54 | `q.intake-thread-ref-target` | `l.thread` and `l.thread-message` are **not** links into this app: both `to` cells are now `n/a:` naming an outside handle kept to reply into the same thread, with all four end-of-life cells `n/a:` for the same reason. No `to: unknown` row is left on the page. |

### The consequence row 50 asked me to write down
`route.r.a-date-the-requester-asked-for-is-kept` now says the floor **does not re-apply** to a request whose
owner was picked by hand, and `x.a-hand-assigned-request-is-untouched` makes it concrete: a date sooner than
the rule's days stands on a hand-assigned request, because the run that would have raised it to the floor
leaves the request alone entirely. That is the price of the option taken, and it is on the page rather than
left to be discovered.

### What row 53 forced, which the answer did not settle
Making `split_ids` a real self-link means `obj-lb-request` now has a link **into** itself, and it has a delete
action — so `K54` requires a delete ripple row for it, and `K15` requires it in `touches`. Both are added. But
the PM settled only the *target*, not what a permanent delete does to the two siblings that name the deleted
number, so that cell is `unknown` against a new question, **`q.obj-lb-request-split-sibling-deleted`**
(two-way, open, recommended: clear it). `K53` holds — the link cell and the ripple row both read `unknown`.
It is the only question of mine still open, and it is one I raised rather than one left unanswered.

### Counts
`D1 0 · D2 0 · D3 13`, **none of the thirteen mine** — two are activity-writer's on
`kinds-request-activity-kind.md` and the rest belong to the chat and canvas owners from the re-point.
Of my 37 questions, **0 mismatches** against `answers.md`.
No rule on any page of mine is `unknown` or `conflict` any more: every one is `today` or `decided`.
`K03 0 · K45 0 · K24 0 · K42 0 · K50 0 · K51 0 · K53 0 · K54 0 · K55 0 · K57 0 · K58 0 · K61 0 · K63 0 ·
K64 0 · F2 0 · R14 0`. `R05: today=131 · decided=44 · unknown=1 · conflict=3 · removed=5` — the one
`unknown` and all three `conflict` rules are other owners'.

## 18. The split_ids chain reversed (2026-10-29)

`q.intake-split-ids-target` was re-read by id, as the quote no longer matched. The corrected row: three asks
in one message go into **one** request, not three, so no message is ever split and splitting is not a
behaviour this product has.

### Removed
| what | why it existed |
|---|---|
| `obj-lb-request.delete~obj-lb-request.l.split-from` | K54 demanded it only because the link pointed at `obj-lb-request` |
| `obj-lb-request.l.split-from` in `delete.md`'s `touches` | K15 demanded it only because that ripple row existed |
| `delete.md` §4's "Two rows" paragraph | back to "One row", the activity thread |
| `q.obj-lb-request-split-sibling-deleted` | **withdrawn, not answered** — it asked what a delete does to sibling requests, and there are no siblings. `grep -rn "split-sibling-deleted" prd` returns nothing |
| the `to: obj-lb-request` self-link | a message is never split, so nothing is on the other end |

The `merge` verb row no longer rests on splitting either: it used to read "two asks from one message are
linked by split_ids", which was the old answer leaking into an unrelated cell.

### What the field says now
`obj-lb-request.l.split-from` keeps its row, because the inventory still lists the `json_id_paths` entry and
INV3 wants one, but `to:` now reads `n/a: nothing is on the other end` with the reason, and all four
end-of-life cells say the column names no request. `obj-lb-request.f.split-ids`'s meaning says it was declared
for the numbers of asks split out of one message and that nothing writes it and nothing will.

The fact itself is `decided`, not a cell: new always-true rule **`obj-lb-request.r.one-message-is-one-request`**
(`decided`, `dec.2026-10-27.pm-is-the-reference`, two quotes from the corrected row) with
`obj-lb-request.x.three-asks-one-request`, which shows one email asking three things becoming one request with
an empty `split_ids`.

### Why this is worth recording
Second reversal of the run, and the second where the question did the work. I raised
`q.obj-lb-request-split-sibling-deleted` because the PM had settled the *target* of `split_ids` and not what a
permanent delete does to the siblings — a gap I could have filled by guessing "clear the reference", which is
what the recommended option said. Had I guessed, the book would now carry a `decided` delete ripple rule, a
`touches` entry and a self-link for a case that cannot arise, and **no check could ever have found it**: K54,
K15 and K53 would all have been satisfied by the invented link, and they were in fact satisfied by it for an
hour. The only thing that surfaced the wrong premise was asking rather than filling in.

The same shape as §13: there, reading the PM's own sentence instead of a paraphrase caught an inverted floor;
here, asking instead of guessing caught an invented behaviour. Both failures would have been invisible to the
checks, which is the argument for the question block over the confident default.
