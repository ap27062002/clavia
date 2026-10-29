# Review round 3 — reviewer-3 (wrote none of these pages; not reviewer-1 or reviewer-2)

Book: `prd`. Work folder: `prd-work`. Date: 2026-10-28. Final round; the skill allows no more.
Last check run read **after** my own pass: `prd-work/check/round-3.txt`.
Known defects **not** re-reported, all logged for the devs: `INV1 block 3` (skills-todo `todo.1`); the K15/K54
contradiction on end-of-life ripple rows (`todo.2`); R32's blindness to comment-line citations and K54's
blindness to links whose holder is `not-written`.

## Counts

| what | floor | done |
|---|---|---|
| **open questions audited for substance** | — | **40 of 40**, plus the 3 answered scope questions on `features.md` |
| action pages checked | 100% | 9 of 9 |
| `started_from` refs resolved | 100% | 19 of 19, by script, against `screens/part-4-requests.md` (100 controls) and `prd-work/inventory.json`. I ran the **reverse** direction too — every index control whose action cell names an action, against that action's front matter. One gap: r3.07 |
| automations checked for version | 100% | 7 cited. This round I read the **export headers**, not only the saved-file suffix: `"version"` against `"deployedVersion"`. One gap, and it is the worst thing I found: r3.06 |
| `today` rows read against the code around them | 20%, min 30 | 15 rules read in the surrounding groovy (resolver line 396 in full, change_status 919 in full, route 1047, create 900, post_activity 384) + all 3 conditions + a scripted sweep of every `today` rule whose sentence holds a number (21 of them), with the 9 load-bearing numbers checked by hand: 200 rules, 500 characters, 1/5 working days, a `due` of `0`, 7 channels, the floor of 1037, the 3 key shapes, the 7 activity writers, 4-of-5 gated automations |
| cases tried that the rules do not answer | — | 3 (section D) |
| `pm:` quotes opened | the new/changed ones | 6 (`pm:38`, `:89`, `:90`, `:91`, `:96`, `:97`, `:163`). Rounds 1 and 2 opened all 50 |
| eye-read controls | 100% | 0 — no frames inventory; `gaps` has no `read_by_eye` |
| "silent" claims re-searched | 100% | 3. `cancel` / `void` / `abandon` / `withdraw` / `dropped` in `OBJ_lb_request_2.json`: 0 each — holds. "the stage has nothing of the kind": the status table is `MOVES`, the stage has only `LADDER`, no `STAGE_MOVES` of any name on the line — holds. "the last two are silent" on the route rule: `unknown <<` collects a `field` only, never a value — holds |
| round-2 findings re-checked | 16 | 16 of 16 (14 new, plus r1.27 and r1.30) |

---

## A. The questions (priority 1)

**29 of the 40 are fit to send to a PM as written. 11 are not: 5 would leave a gap the answer cannot
close, and 6 would mislead or be answered incoherently.** Every finding below is a `blocks` list or an
option set measured against the rows the answer must change, not against the prose.

The one-way doors first, because they are the ones that cannot be unpicked.

| id | page | kind | evidence (path:line "quote") | blocking |
|---|---|---|---|---|
| r3.01 | part-0-front/goals-duties-cost.md:35 | missing | **`q.intake-keep-years` is a one-way door whose options cannot settle what it is named by.** `blocks: [duty.intake-keep-request]` — **one** row. Eight rows name it: `obj-lb-request.keep.until-the-period-ends` (00-about.md:247), `obj-lb-request-activity.keep.with-request` (00-about.md:300), the `kept for` cell of all four history rows (`obj-lb-request/00-about.md:240,241,242` and `obj-lb-request-activity/00-about.md:295`, each "unknown (q.intake-keep-years)"), and — the one that matters — `obj-lb-request-activity.conflict.history-personal` (00-about.md:305), whose `question` cell **is** this question. That conflict is the only thing holding F2 open for `obj-lb-request-activity.history.timeline`, and it is about whether a person's **name** may be stored at all: ":305 \"the store marks no field as personal and encrypts none, and nothing erases or masks any of them\"". All four options here are **durations**. Not one of them says whether the name may be stored. A PM who answers this question has not answered the conflict that cites it, and R14's fourth row goes on standing with no owner. Second defect, same block: option 4, "unknown until legal names a rule, and the book writes no keeping period yet", is a **non-answer dressed as an answer** on a door whose `default_if_no_answer` is `wait`. Choosing it makes the question `answered` while every row it blocks stays `unknown`, and D1 would then want an `answer` naming a decision that decides nothing | yes |
| r3.02 | part-4-requests/obj-lb-request/00-about.md:271 | missing | **`q.obj-lb-request-history-personal` asks about rows it does not block.** Its `ask` is about the activity thread — ":273 \"The activity thread keeps the submitter key and, in its wording, the full name of whoever moved a request or was given it\"" — and its `recommended` is ":275 \"keep the member key and build the name at read time, so no name is stored twice\"". The names are stored in `obj-lb-request-activity.f.who-label` and `obj-lb-request-activity.f.rule-text`, both now `personal: yes` (00-about.md:37, :46). Carrying that answer means editing those two field rows, `obj-lb-request-activity.history.timeline`'s `copies fields` (00-about.md:295) and `obj-lb-request-activity.conflict.history-personal`. **None of the four is in `blocks`**, which lists only `obj-lb-request.conflict.history-personal` and the three request-page history rows. So the recommended answer to the book's own personal-data question leaves standing the exact row R14 lists fourth. Taken with r3.01: the request page's question has the right options and the wrong blocks list, the activity page's question has the right blocks and the wrong options, and between the two **nobody owns the activity row's personal-data decision** | yes |
| r3.03 | part-4-requests/obj-lb-request/delete.md:204 | missing | **`q.obj-lb-request-delete-is-really-a-delete`: the round-2 rewrite is good, and one checkable id is still missing.** The four options now each settle all four things, `r.takes-the-documents-and-the-contract` exists, `x.documents-go-too` exercises it. But `blocks` names the ripple row `obj-lb-request.delete~obj-lb-request-activity.l.request` and **not the link row it is tied to**. `obj-lb-request-activity/00-about.md:70` reads "`cascade obj-lb-request.delete.r.takes-the-thread`", and K53 blocks a delete's ripple row "whose answer word differs from the first word of the link row's end-of-life cell". Options 3 and 4 both replace `cascade` with hide-then-erase. Carrying either answer fails K53 until `obj-lb-request-activity.l.request` — defined on another page, named in no `blocks` list — is edited with it. One id, and without it the recommended answer cannot be carried past the checks | yes |
| r3.04 | part-4-requests/obj-lb-request/assign.md:163 | missing | **`q.obj-lb-request-assign-beats-the-rules` does not block the row that must change.** Both its `recommended` (":167 \"a hand-picked owner is kept and the rules may still change the handling and the due date\"") and option 1 contradict a live `today` row on another page: `obj-lb-request.lb-intake-route-request~obj-lb-request.l.assignee` (lb-intake-route-request.md:313), answer `new-for-all`, "the request is pointed at the member the rule names, or at nobody when no rule fits", status `today`, under `r.first-rule-that-fits-wins`. `grep -n "assign-beats-the-rules" prd/part-4-requests/obj-lb-request/lb-intake-route-request.md` returns nothing: the route page does not know this question exists. `blocks` names three rows, all on `assign.md`. Answer it as recommended and the book says two things — a `decided` rule on the assign page and an unchanged `today` ripple row on the route page — with no `recheck` row joining them. The assign-side ripple row does name the question (assign.md:139); the row the answer actually overturns does not | yes |
| r3.05 | part-4-requests/kinds-request-activity-kind.md:55 | missing | **`q.obj-lb-request-activity-status-rows-reach-the-requester` blocks one kind row and every option changes more.** `blocks: [kind.obj-lb-request-activity-kind.status]`. I read the write: `be:entities/WORKFLOW_DEFINITION/6ae1a2dedd4a2e2af4580aec_1.json:1454 "message_body": "{{ n_bnjq2.outputs.result.note }}"` and `:1458 "portal": true` — the typed note goes into the message field and the row is marked for the requester unconditionally. The recommended option, "its note is kept off it", changes `obj-lb-request.history.status-moves`'s `copies fields` (which lists `obj-lb-request-activity.f.message-body`, 00-about.md:241), `r.writes-the-move` and `f.portal`'s meaning (00-about.md:48). Option 3, "a status row is internal like a comment", changes `f.portal`, `obj-lb-request-activity.c.requester-may-see` and `r.portal-comes-from-the-kind`. **Not one of those six ids is in `blocks`.** Answering this question settles a row in a kinds table and nothing else, on the one question in the book about what crosses the legal/requester line | yes |
| r3.06 | part-4-requests/obj-lb-request/lb-intake-create-request.md (and 5 other pages) | stale | **9 `today` rules rest on an automation definition that is not the one running.** `be:entities/WORKFLOW_DEFINITION/6ae1a4eee88be842a1321ac6_3.json:6 "version": 3` against `:17 "deployedVersion": 2`. `R34 report 1` names exactly this file. Round 2 checked that each cited id has one saved file and that the citation is the highest **saved** — true, and not the whole test: the export says itself that the running definition is one version behind the words every quote is taken from. Six hand pages cite it (`lb-intake-create-request.md`, `obj-lb-request/00-about.md`, `obj-lb-request-activity/00-about.md`, `delete.md`, `kinds-request-activity-kind.md`, `kinds-request-due-source.md`) and 9 rules marked `status: today` — the whole of Submit — quote it. Nothing anywhere in the book says the gap exists. The book already knows how to say it: `lb-intake-post-activity.md:31` "The automation behind it is `LB \| intake.post_activity`, at saved version 1". One sentence on the create page, plus the two numbers, and the rows become honest. Blocking because "today" is the claim, and for this file nobody has checked what today is | yes |
| r3.07 | part-4-requests/obj-lb-request/lb-intake-change-status.md:8 | unclear | `started_from` is three list controls. The screens index gives this action **five**: `screens/part-4-requests.md:163 "screen.request-page.more-mark-completed ... obj-lb-request.lb-intake-change-status"` (the r1.27 fix, correctly added) and the Cancelled option, which `t.cancelled` already names. So `answers/obj-lb-request-lb-intake-change-status.md:16` lists five starts and the hand page declares three. Same hand-page-against-generated-page divergence as r2.06, the other way round: there the answer page inflates, here it deflates. No check reads this direction (I had to script it) | no |
| r3.08 | part-4-requests/obj-lb-request/assign.md:176 | unclear | `q.obj-lb-request-assign-who-may-be-picked` asks two questions — ":178 \"Who may a request be given to, and who may give it?\"" — and `blocks` holds one rule, `r.only-the-legal-side-may-be-picked`, which is only about who may be **picked**. The "who may give it" half lands on `who_may: [actor.lawyer, actor.legal-admin]` in the front matter, which is not a row and is in no `blocks` list, so option 2 ("picked by a legal admin only") changes nothing the book can carry. Second, option 3's reason argues the opposite of its own option: "any member at all, on the grounds that the team record already says who is on which side" — that the record records a side is a ground for **testing** it, which is what `r.only-the-legal-side-may-be-picked` says, with `be:entities/ENTITY_TYPE/OBJ_lb_member_2.json:93 "side"` behind it | no |
| r3.09 | part-4-requests/obj-lb-request/add-stakeholder.md:163 | unclear | `q.intake-stakeholder-store` is a one-way door whose option 3, ":166 \"no store at all: keep the tab as the owner and the person who asked, and drop Add a stakeholder\"", silently reverses an agreed decision. `dec.2026-10-28.prototype-is-the-target:11` names "\"Add a stakeholder\" on the Deal Team tab" in its own question, `:19` chose "all of them are targets", and `feat.intake-work.scope.prototype-controls` is `in` under it. The decision does leave a door (`:26 "may_change_if: ... a control turns out to have been a sketch nobody asked for"`), so option 3 is legitimate — but the question does not name the decision or say that taking it unwinds one | no |
| r3.10 | part-4-requests/obj-lb-request/follow.md:157 and add-stakeholder.md:163 | unclear | Two one-way doors, each recommending a new person-per-request record, neither naming the other. `q.obj-lb-request-follow-per-person:161 "a new record, one row per person per request, which also lets two people follow the same request at once"` and `q.intake-stakeholder-store:167 "a new record, one row per person per request, carrying the part they play"`. A PM may well want one record with a part column covering both, and nothing in either question puts the two side by side. On a one-way door that is the choice worth showing | no |
| r3.11 | obj-lb-request-activity/00-about.md:351, lb-intake-post-activity.md:606, obj-lb-request/lb-intake-route-request.md:378 | unclear | **Three questions share one mechanism and can be answered incoherently.** `q.obj-lb-request-activity-key-shape` option 1 puts the clock in every writer's key; `q.obj-lb-request-route-same-time` option 4 does the same thing in its own words (":381 \"put a clock in the key, as the posting and status automations do\""), so the key shape can be decided twice, differently. Worse, `q.obj-lb-request-activity-seq-collides`'s `recommended` is ":610 \"a unique index on request and order number, so the second write is refused and tried again with the next number\"", which contradicts the premise key-shape rests on — that the clock makes a shared order number harmless — and would make the tiebreak in `obj-lb-request-activity.r.ordered-by-seq` ("then by `at`, then by the row's own id", 00-about.md:149, `status: today`) dead letter. `r.ordered-by-seq` is in none of the three `blocks` lists. None of the three questions cross-references the others. I would merge the key half of #25 and #39 into #33 before sending | no |
| r3.12 | part-4-requests/obj-lb-request-activity/lb-intake-post-activity.md:606 | unclear | `q.obj-lb-request-activity-seq-collides`'s `ask` says "The code names ticket LB-52 as the fix". The rule it blocks earned a caveat the ask drops: `r.seq-is-max-plus-one` says "the ticket is the comment's word, not the code's", and the only source is a comment block — I read it, `app/src/clavia/intake/RequestPage.tsx:9 "so two writes landing together can share a number (LB-52 covers the index)"`. An option is even labelled "(recommended, and what LB-52 covers)". A PM reading the ask will think a ticket exists that the book cannot confirm exists | no |

### The 29 I would send unchanged

I checked each against its `blocks` list, its options, its `ask`'s facts and the other 39. The four
one-way doors all have `default_if_no_answer: wait` and a `recommended` (K49 holds, and `R06 report 4`
names the right four). Spot checks on the asks, all of which held:

- `q.intake-due-date-winner`'s "the PM's own words were that it is unclear which one should win" is
  the PM's own words: `pm:request-2026-10-28.md:163 "It's unclear which one should win."` Not an inference.
- `q.obj-lb-request-activity-mentions`' "The walkthrough's comment box lets you name a colleague with an
  at sign" is in the walkthrough, not only in the prototype: `pm:97 "A comment box with @mentions lets
  you write internal notes."` This was the r2-class trap and the page did not fall into it.
- `q.obj-lb-request-check-details-gate`'s "Four of the five intake automations resolve the acting member":
  create, change_status, route and post_activity each call `6ae1ad46c683b83e43c3378f`; check_details does not. Correct.
- `q.obj-lb-request-activity-key-shape`'s "Seven automations write activity rows" — exactly seven
  definitions write `activity_key`, and all three Contracts runs build `ck + '-act-' + next`. Correct.
- `q.obj-lb-request-routed-status`'s "the thread already says Clavia has taken it on" is a fair reading
  of `HANDLING_WORDS = ['clavia': 'Clavia end to end', ...]` joined into `ruleText`. Not a smuggle.
- `q.obj-lb-request-route-rule-read-cap`'s two hundred is `:686 "limit": 200` on an `OFFSET`-paginated
  read ordered by `properties_rule_order`, so "the first two hundred in rule order" is exactly right.
- `q.obj-lb-request-cancelled-stored`'s "the word cancel appears nowhere in it" survives five terms.

Several are genuinely good questions and I want that on the record: #3 (delete, after its rewrite), #24
(the rule cap), #36 (the portal boundary), #37 (the read cap) and #18 (a due of zero) each name the fact,
give the real option space, and recommend something other than the status quo.

---

## B. The round-2 fixes (priority 2)

**12 of the 14 new findings fixed. 1 fixed but still the weakest available quote. 1 not fixed, and its
cause is the logged `todo.2`. Both carried-over round-1 findings fixed. No fix broke a page.**

| id | verdict |
|---|---|
| r2.01 | **fixed.** `x.waiting-on-legal-cleared` now reads ":329 \"the activity thread says it moved to In progress, and never that it is no longer waiting\"", and the unreachable branch is its own rule, `r.leaving-waiting-reads-as-the-new-status`. I dumped line 919 in full and traced it: `leavingWaiting = (curStatus == 'waiting' && newStatus != 'waiting')`, `newStatus = wantStatus` only when one is given, and the `what` chain takes the "moved to" branch first. The rule is right and the example no longer asserts text no run can write |
| r2.02 | **fixed, and the §3 prose was fixed with it.** All three stage rows are `final? no` with a `leaves by` of `obj-lb-request.lb-intake-change-status`, and §3 now says why: ":71 \"The stage is guarded only by its own ladder, which is why no stage row below is final.\"" The new rule `r.a-stage-may-move-backwards` is `today`, cites `"} else if (!wantStage.isEmpty() && !ladder.contains(wantStage)) {"` and `"newIndex = (ladder.indexOf(wantStage)) as Long"`, and names `q.obj-lb-request-stage-moves-one-way`. **Confirmed against the code, three ways:** the line holds `LADDER`, `MOVES` and `STAGE_LABEL` and no stage-move table of any name; `changed = (newStatus != curStatus) \|\| (newStage != curStage) \|\| ...`, so a pure stage move is written and logged; and the rule's last clause — "no screen can send a stage at all" — holds, because `changeStatus(` has exactly one caller in the whole front end (`fe:clavia/intake/common.tsx:160 "await changeStatus({ requestKey: r.request_key, status, note })"`) and it passes no stage, although the client API declares one (`fe:data/intakeActions.ts:308 "stage: input.stage,"`). The best fix of the round |
| r2.03 | **fixed, and all four R14 rows are genuinely held open — I checked the route, not the count.** `f.rule-text` is `personal: yes` with the name-building line on it (`:1047 "ruleText = ruleText + ', assigned to ' + nameOf(assignee)"`), `history.timeline`'s `copies fields` now lists it, and the activity conflict now enumerates "the owner's own full name inside the routing rule sentence". `R14 report 4`. Three of the four rows hang on `q.obj-lb-request-history-personal`, which is `status: open` and lists all three in `blocks`. **The fourth does not survive the same test:** `history.timeline` is held by `obj-lb-request-activity.conflict.history-personal`, whose question is `q.intake-keep-years`, whose `blocks` is one row and whose options are four durations. F2 passes on the conflict row's wording alone (`open_conflicts` accepts `hid in named` **or** `hid in blocks`), so the check cannot see it. That is **r3.01/r3.02** — the fix is right and the question behind it is not |
| r2.04 | **fixed, and §1 is honest about the limit.** The new rule `r.takes-the-documents-and-the-contract` is there with the two foreign keys, the version chain and the create line behind it, `x.documents-go-too` exercises it including the refusal, and `x.thread-goes-too` hands the documents off rather than implying coverage. §1 says exactly what the ripple table can and cannot answer: ":28 \"The ripple table below answers the activity thread, whose link row exists in this book. It cannot answer the other two: `OBJ_lb_request_document` and `OBJ_lb_contract` have no thing page this run, so neither has a link row for a ripple row to point at.\"" That is honest, and §4's own heading repeats it. The question now settles all four things. **Yes — the wording carries the limit, and names where the answer lives instead.** The one thing left is r3.03, one id in `blocks` |
| r2.05 | **fixed.** `f.activity-key`'s meaning no longer claims one construction: ":33 \"Seven automations write rows and they build it three different ways; see obj-lb-request-activity.r.key-is-built-three-ways\"". I verified the rule's three shapes against all seven definitions: `+ '-' + now` in post_activity and change_status, `rk + '-a1'` in create, `+ '-a' + nextSeq` in route, and `ck + '-act-' + next` in all three Contracts runs. `q.obj-lb-request-route-same-time` is rewritten and now says the collision out loud (":380 \"two runs that read the same last sequence build the same key and only one row can exist under it\""), and option 1 no longer claims both entries stay. The leftover is that three questions can now each decide the key — r3.11 |
| r2.06 | **not fixed, and I am not re-reporting it.** `delete.md:11 touches: [obj-lb-request-activity.l.request]` is unchanged; `generated/grid.md:15` and `:19` still print the same pair twice; `answers/obj-lb-request-delete.md:19` still says "**Linked things it reaches:** 2 rows" and `:20` still reads "obj-lb-request-activity.l.request → cascade; obj-lb-request-activity.l.request → cascade"; the built block on `obj-lb-request-activity/00-about.md:86-87` still prints two rows for one pair. The cause is the K15/K54 contradiction logged as `todo.2` — K15 demands the id be in `touches` and CONTRACT.md says a touches id is never a link's target — so the writer cannot fix it without failing a check. Flagging it here only so the integrator knows the **symptom is still in the book**: a reader of the delete answer page is told the delete reaches two linked things when the book answers one, and r2.04's real gap is now carried by a rule rather than by that inflated count |
| r2.07 | **fixed.** `f.via`'s meaning now reads ":40 \"The composer's automation does write it, from whatever the caller passes, and refuses a value outside the seven; what no screen does is pass one\"", with `:912` and `:384` on the row. The two pages agree, and the `ALLOWED_VIA` list really holds seven values |
| r2.08 | **fixed.** `r.refuses-a-bad-payload` now names both faults and quotes both lines. I listed every `errors <<` on line 900: fourteen of them, and every clause of the sentence has one. One soft spot — "an attachment ... carries no title" is covered by the quote `"title is required"`, which on that line is the **request** title's error; the attachment's is `at + '.title is required'`. A script re-finding the quote finds the wrong fault. Round 2's suggestion of a quote per clause would close it |
| r2.09 | **fixed.** The sentence now reads "a due date is given that is neither blank nor zero and is not a whole number of milliseconds", `r.due-date-and-where-it-came-from` carries the other side ("so a caller that sends zero meaning the epoch gets a date it did not ask for under a source saying nobody asked"), and `x.due-of-zero` and `q.obj-lb-request-create-due-zero` exist. The guard is `if (dueRaw != null && text(dueRaw) != '' && text(dueRaw) != '0') {`, exactly as the rule now says |
| r2.10 | **fixed.** `feat.intake-list.scope.reopen` is now `unknown (q.obj-lb-request-reopen-a-done-request)`, its reason names the question, the recommendation and the default and says "Written out would be asserting the default", and §7 now reads "One scope row is open" |
| r2.11 | **fixed, well.** `dec.2026-10-28.prototype-is-the-target:36` now says the opposite of what round 2 caught: "neither page is `ours: no-code-yet` and neither may be marked so ... What is missing is not the action but the **start**", and names the two places the target start is carried. `grep -n "ours: no-code-yet" prd` returns the right four pages, and `R23 report 4` agrees |
| r2.12 | **fixed.** `r.nowhere-to-write-it-today` now reads "can show nobody but the owner and the person who asked, **each only when that field is set**, and shows that nobody is on the request when neither is", with `:714 "Nobody is on this request yet."` on the row, and `x.the-tab-shows-two-people` gained a fourth then-line for the one-person and no-person cases |
| r2.13 | **fixed.** `scope.status-filter` now cites `fe:clavia/intake/IntakeListScreen.tsx:49 "type FilterKey = 'types'"`, the line that holds four keys |
| r2.14 | **fixed.** `r.deal-value-needs-a-deal` now names all four ways the test fails and quotes five lines including both `BigDecimal` guards, and says the last two are silent. `x.threshold-that-is-not-a-number` exercises it |
| r1.27 | **fixed.** `screen.request-page.more-mark-completed` is a new target row at `screens/part-4-requests.md:163`, with both the PM line and the prototype line on it, and a reason that says the menu holds four items today and that this is a shortcut to a move the app already makes. The right call — better than an `out` row |
| r1.30 | **fixed.** `screens/part-4-requests.md:14-18` now carries two sources: `fe:clavia/Shell.tsx:21 "Contracts is the module once called Requests;"` and `:30 "{ to: '/requests', label: 'Contracts', icon: 'requests' },"` |
| r1.20 | **third attempt, and still the weakest quote on the shelf.** The rule is now honest — it admits "no code settles this today, and the actor resolver this would have to extend reports a role without ever treating an admin differently from a lawyer" — and that is the real improvement. But the quote chosen for it is `:396 "role = lower(effective.role)"`, which carries only "there is a role". The clause that does the work, "without ever treating an admin differently from a lawyer", is on the same line and was the quote round 2 objected to: `if (role == 'admin' \|\| role == 'lawyer')`. With the sentence rewritten, that line no longer contradicts the rule — it **proves** it. The fix swapped a contradicting quote for a vacuous one when the right quote was two clauses away. Not blocking (the rule is `unknown` under an open question), but after three attempts I would just put that line back |

### The four rules moved to `today` (R20 18 → 15, conflict 5 → 2)

All four moves are right, and no question was closed in the move.

| rule | now | question still open? | code-settled? |
|---|---|---|---|
| `r.the-waiting-side-needs-no-waiting-status` | today | `q.obj-lb-request-waiting-side-without-waiting`, open | yes — `} else if (!wantWaiting.isEmpty()) { effWaiting = wantWaiting ... }` sits in the else-branch of `leavingWaiting` and tests no status |
| `r.clearing-the-finish-time-is-unreachable` | today | `q.obj-lb-request-reopen-a-done-request`, open | yes — `if (curStatus == 'done' && newStatus != 'done') { clearCompleted = 'yes' }` is guarded upstream by `MOVES['done'] = []`, both on the rule |
| `r.one-mark-for-everybody-today` | today | `q.obj-lb-request-follow-per-person`, open | yes — one boolean on the object, one server filter on it, one view reading it; three agreeing running lines |
| `r.nowhere-to-write-it-today` | today | `q.intake-stakeholder-store`, open | yes — four running `fe:` lines including the empty state |

`conflict` is now 2, and both are real disagreements between two sources:
`r.runs-without-resolving-the-actor` (the definition against `fe:data/intakeActions.ts:26 "Every intake
automation resolves the acting member"`) and `r.status-is-left-alone` (code against `pm:165 "The status
contradicted the activity"`). That is what `STRUCTURE.md` means by the word. The three conflict **rows**
on the thing pages are untouched and each still names an open question.

### R33 rose 0 → 2: honest, and the check's wording is wrong about these two

`follow.md` and `add-stakeholder.md` are `ours: no-code-yet` and each carries one `today` rule. R33's
message is "the page says the product cannot do this and its own rows say the code already does". That is
not what these two rows say. `r.one-mark-for-everybody-today` and `r.nowhere-to-write-it-today` are facts
about **today's store and today's screens** — the one boolean, the two-field tab — and each is the
reason its target cannot be built yet. Both are the honest half of the page, both have running code
behind them, and both are what makes their one-way door answerable. **I would not cut either.** R33 is
earning its keep as a report line (the pattern it describes is real and worth listing), but on this book
the two rows it found are the opposite of the defect it is looking for. Worth a note to the devs beside
`todo.1` and `todo.2`, with round 2's suggestion of *a condition in a rule sentence with no quote naming it*.

---

## C. A fresh sample of my own (priority 3)

R04 is 42 and I agree with round 2 that it must not be cut. I came at it from the angle round 2 said was
missing — **a number or a condition in the sentence with no quote behind it** — and scripted it: every
`today` rule whose sentence holds a number, its numbers against the words in its own quotes. 21 rules
flagged. I read all 21 by hand. **Every one is a false positive of my own script and not a defect:**

- Spelled-against-digit, verified by hand in all five cases: "two hundred" against `"limit": 200`,
  "five hundred characters" against `"title must be at most 500 characters"`, "one working day for an
  urgent ask and five working days otherwise" against `dueDays = urgent ? 1 : 5`, "zero" against
  `text(dueRaw) != '0'`, "seven" against `ALLOWED_VIA = ['teams', 'slack', 'outlook', 'gmail', 'jira',
  'servicenow', 'salesforce']` (the quote is truncated at two, the line holds exactly seven).
- Counting words, not quantities: "one row", "one of three", "two posts".
- One cross-reference instead of a quote, which is the book's own correct shape:
  `r.requester-view-reads-every-row` gets its 200 from `r.read-caps-at-200` and names it.

Five more rules read against code neither earlier round reports reading:

- `obj-lb-request.c.may-touch`'s "or failing that by the address on it" — true: the resolver loops
  `platform_user_id` first, then `if (actor == null && email != '') { ... resolvedBy = 'email' }`.
- `r.needs-something-to-change` — true, and tighter than the rule needed to be: `changed = (newStatus !=
  curStatus) || (newStage != curStage) || (setWaiting == 'yes') || (clearWaiting == 'yes')`, and a false
  `changed` gives `ok = 'noop'` with no activity row written.
- `r.requester-box-needs-the-button` — true. The claim rests on an **absence**, and I checked it rather
  than the quotes: `app/src/clavia/intake/RequesterPortal.tsx` has no `onKeyDown` and no `e.key` anywhere;
  the textarea at :152 has `onChange` alone. The cited lines are the best evidence an absence can have.
- `r.key-is-built-three-ways` — all three shapes verified across all seven writers, as above.
- `r.a-stage-may-move-backwards` — verified three ways, under r2.02.

**No new wrong fact found in the sample.** The code-facing half of this book is in good shape; everything
blocking I found is in the questions, in one version number, and in one `blocks` list.

---

## D. Cases the rules do not answer (tried, 3)

1. **The PM answers the keeping period and the thread still holds the name.** Given the PM picks
   `q.intake-keep-years`' recommended "as long as the matter it belongs to, and then 6 years". Then
   `duty.intake-keep-request` is settled and `obj-lb-request-activity.conflict.history-personal` — which
   names that very question — is not, because nothing in the answer says whether `who_label` and
   `rule_text` may hold a name at all. The conflict is the only thing keeping F2 quiet on
   `history.timeline`, so the row the whole F2/R14 machinery exists to surface ends with an answered
   question and an unanswered conflict (r3.01).
2. **A hand-picked owner meets the next routing run.** Given RQ-1052 is given to Priya by hand and a
   lawyer then presses Run the routing rules again. Then `obj-lb-request.lb-intake-route-request~obj-lb-request.l.assignee`
   says `new-for-all` with status `today` and `q.obj-lb-request-assign-beats-the-rules` says the
   hand-picked owner is kept. Both are in the book now, and after the PM answers only one of them changes
   (r3.04). No example, condition or recheck row covers the pair.
3. **The delete is answered as a soft delete.** Given the PM picks option 3 on the one-way door. Then the
   ripple row's answer word moves off `cascade` and `obj-lb-request-activity.l.request`'s end-of-life cell
   does not, because it is in no `blocks` list — and K53 blocks the merge (r3.03). The answer is right
   and cannot be carried.

---

## E. Would I sign this book off as ready to hand over?

**No — not the questions file. Yes, nearly, for the book.**

The book itself is in the best state of the three rounds. Every blocking round-2 finding about a page is
genuinely fixed, several of them better than I would have written them (r2.02, r2.04 §1, r2.11, the
r1.27 target row). The code-facing half survived a fresh adversarial sample with nothing new. `today=50
unknown=13 conflict=2 decided=0` is the right shape for Way 2 with an empty `answers.md`, and I confirmed
the table at `prd-work/pm/answers.md` is header-only, so nothing is `decided` and nothing could be.

What I would not hand over is `prd-work/pm/questions.md` as it stands, for one reason: **five of the forty
questions cannot close the gap they exist to close.** Four of those five are failures of the `blocks` list
rather than of the thinking — r3.03 is one id, r3.05 is six, r3.04 is two plus a cross-reference — and
they are an afternoon's work. The fifth, r3.01 with r3.02, is not a list problem: the activity thread's
personal-data decision has fallen between two questions, one with the right options and the wrong scope
and one with the right scope and the wrong options, and a PM answering both as recommended would still
leave a person's full name stored in two fields with nobody having agreed to it. That is the single worst
thing left in this run, and it is worse than r2.04 was, because r2.04 announced itself as a missing
answer while this one looks answered from every side.

Add r3.06 — nine `today` rules quoting a definition the export itself says is one version behind what is
deployed, with not a word about it in the book — and the handover order is: fix r3.01/r3.02, then r3.06
(one sentence), then the three `blocks` lists (r3.03, r3.04, r3.05), then send. The six non-blocking
question findings (r3.08 to r3.12) are worth half an hour before the PM's time is spent, not after.

**Blocking findings still open after this round: 6** (r3.01–r3.06). **New non-blocking: 6** (r3.07–r3.12).
**Round-2 findings still open: 1** (r2.06, cause logged as `todo.2`, not re-reported). **Round-1: 0.**
