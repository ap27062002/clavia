---
slice: slice.legal-repository-document-delete-edge
kind: decision-review
round: 2
reviewer: decision-reviewer (fresh agent, wrote no decision or question of this slice)
judged: badef00a97f22794c8d815ebb6e9e01e0fd0af360f5e9bbdde19fbbc56af7ec7
skill_version: git:3c1df3f5 files:a85c1012
---

# Decision review, round 2: slice.legal-repository-document-delete-edge

This slice still has 0 two-way decisions in `prd/decisions/` and exactly 1 outcome: the one-way
question `q.legal-repository-document-delete-when-the-browser-is-cut-off` in `questions.md`,
now `status: answered`, answered by
`dec.2026-11-15.a-cut-off-browser-still-deletes-on-the-servers-own-timer`. There is still no
`blind-doors/` content to test (0 two-way decisions), so "Blind door tests" below stays empty,
same as round 1's note.

Since round 1 (`decisions-review-round-1.md`, judged `7023a36e62ca8e7d4ac3cc7d38b5c73f417b42d30324377fed58b8ac4411588f`),
the question moved from `open` to `answered`, `name_decisions.py` wrote `row_answer: keep` for
`legal-repository-document.delete.k.same-time` into `cases.md`, and the decision page's "Why"
section gained a paragraph justifying that `row_answer`. This round re-verifies the question end
to end and specifically checks that new reasoning.

| measure | count |
|---|---|
| outcomes checked | 1 |
| reference quotes opened | 9 |
| two-way doors re-tested | 0 |
| pre-mortems written | 1 |

## Blind door tests
| outcome | stored data | people part way | deletes data | sends to real people | money | law or privacy | permissions |
|---|---|---|---|---|---|---|---|

No rows: this slice has 0 two-way decisions and an empty `blind-doors/` folder, so none apply.
(This question is a one-way door, decided by the person, not a blind-tested two-way pick.)

## Method notes (round 2)

**1. The `row_answer: keep` reasoning for `legal-repository-document.delete.k.same-time`.**
I re-read the decision's new paragraph independently of its own framing, then traced the actual
automation rather than taking the claim at face value. The groovy node quoted by the book
(`be:entities/WORKFLOW_DEFINITION/6af6f0ddf3a78544d06d13b3_8.json`) only recognizes `op: hold`,
`op: undo` and `op: now`, each gated on the same `properties.deleteHoldId` match; the `now`
branch returns `branch: 'now'` with no deletion of its own. I traced where that branch and the
schedule actually finish the delete and found both paths converge on one call: the scheduler node
`n_sched` ("Delete it when the Undo window ends") schedules a `CALL_WORKFLOW` with
`"op": "erase"` and `holdId: "{{ n_plan.outputs.result.holdId }}"` at `n_plan.outputs.result.at`
(the hold time plus grace), and the `now` branch's own node `n_eraseNow` ("Delete it now") makes
the identical synchronous call — `"op": "erase"` with the same `holdId` expression. So the
frontend's explicit send and the backend's own timer are not two independent mechanisms that can
race to different outcomes; they are two triggers for the one `erase` call, gated by the one
`holdId`. This confirms the decision's claim exactly: "the server-held schedule is the one
mechanism that must act regardless... so that send... only moves the already-held delete earlier
rather than racing a second, independent trigger." I checked `cases.md` line 39: it now reads
`answer: keep`, with the reason text ending "Decided:
dec.2026-11-15.a-cut-off-browser-still-deletes-on-the-servers-own-timer." — correctly naming the
decision. No `wrong-door` or `pick-lands-nowhere` finding.

**2. Quotes.** I re-opened, byte for byte: `pm:request-2026-11-12-repository.md` lines 564 ("The
document is deleted and that message also disappears"), 610-611 (the paired
"Does each Repository document have its own web address...?" / "Dev Team" and "When someone
presses Delete and the deleted message with Undo shows, when is the document actually removed?" /
"Dev Team" — confirmed the rule's source pairs the *second* "Dev Team" with the delete-timing
question, not the web-address question, so there is no `quote-does-not-say-it`); `pm/answers.md`
line 481 (Sujal Aggarwal, 2026-11-15, the exact chosen-option sentence, matching the decision
block's `reason` and `chosen` word for word); and the four code quotes (`code.1` pendingDelete.ts
"pagehide only: beforeunload fires before a", `code.3` callable.ts
"useExecuteWorkflowNodeMutation", `code.4` and `code.5`, both still present verbatim in the
workflow definition). All 9 quotes say what the book claims they say.

**3. Doors (the question's own 7 tests, answered fresh before reading the maker's).** stored
data: yes (the hold's sole-truth mechanism differs by option). people part way: yes (a
held-not-erased document is itself part-way, and `k.same-time` touches it). deletes data: yes
(this is the question). sends to real people: no. money: no. law or privacy: yes (GDPR Art.
17(1), no 17(3) exception for a crash). permissions: no (same `who_may` either way). These match
the question's own `door_tests` cell for cell; no `wrong-door` finding.

**4. Proof (step 10).** Unchanged from round 1: `holdSeconds = 10` matches
`conv.messages.r.repository-messages-copy-intakes`'s decided 10-second Intake-copy duration, the
12-second Given/When ties to `holdSeconds + 2s` grace, and the proof fails under option B. No
`weak-proof` finding.

**5. R9 (book decisions this slice uses needing re-test).** Ran `check.py` fresh: `R9 report 0
[]`. No book decision this slice reuses (`dec.2026-10-27.pm-is-the-reference`,
`dec.2026-11-12.a-deleted-document-is-gone-for-good`) is flagged as a two-way pick whose text
names a door still needing a question — both are already person-decided, consistent with this
slice's one reused "person's book decision" outcome.

## Findings
| id | outcome | kind | evidence | blocking | status |
|---|---|---|---|---|---|

No findings carried forward from round 1 (it had none) and no new blocking finding this round.
One non-blocking observation, not written as a finding because it changes nothing this slice's
own rules or proof depend on: `hard-parts.md`'s `hp.browser-cutoff-architecture-open` row still
describes the frontend's "now" send and the backend's schedule as "a same-time race" — written
before this decision resolved that framing. The decision's own "Why" paragraph (and the traced
`n_eraseNow`/`n_sched` call graph above) show it is one `erase` call on one `holdId`, triggered
early or on time, not a race to different outcomes. `hard-parts.md` is explicitly `kept` for
another step's record and this review does not edit it, but a future reader should not build
locking or conflict-resolution logic for a race that the decided architecture does not have.

## Pre-mortems

**q.legal-repository-document-delete-when-the-browser-is-cut-off (round 2).** It is 3 months
later and this outcome failed. The likely reason: an engineer, reading `hard-parts.md`'s
still-"race" framing of `hp.browser-cutoff-architecture-open` rather than the decision's resolved
reasoning, builds the "leaving/opening/closing sends it" trigger as a genuinely separate deletion
path (its own erase logic) instead of calling the same `n_eraseNow`/`holdId`-gated erase the
schedule already uses — so a future change to one path's grace window or error handling silently
stops matching the other, and Raj's same-time reload (`k.same-time`) can then see a document in a
state neither path alone predicts. Does the outcome guard against it? Partially: the decision
text itself states plainly that the frontend's send "only moves the already-held delete earlier
rather than racing a second, independent trigger," which is the correct instruction for whoever
builds it, and the actual automation already enforces this (one `erase` call, one `holdId`, from
both `n_sched` and `n_eraseNow`). But nothing in the book or in `hard-parts.md` tells a future
reader to keep both triggers calling the exact same erase path rather than re-implementing one of
them; that is carried only by this round's review and by reading the automation directly, not by
a rule or proof row. This is not a new blocking finding — it is a risk already latent in
`hp.browser-cutoff-architecture-open`'s unresolved status — but it is the most likely way this
exact outcome's "one mechanism, not a race" guarantee could quietly stop being true.
