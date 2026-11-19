---
slice: slice.legal-repository-document-grouped-list-one-call
kind: decision-review
round: 1
status: started
reviewer: decision-reviewer-fresh-1
judged: 32b1567c9b481f88bf209990fae39353642f6a43a866495c5bf0769b91d22f82
skill_version: git:746d10f0 files:882d9a07
---

# Decision review, round 1: slice.legal-repository-document-grouped-list-one-call

## 0. Edge case this slice is
This slice has zero decision pages and zero questions. `questions.md` says `None: no one-way
doors`. `chg.md`'s `decisions: []` line is empty. No file under `prd/decisions/` names this
slice (`grep -rl "slice.legal-repository-document-grouped-list-one-call" prd/decisions/` found
nothing; `blind-doors/` is an empty directory, consistent with zero two-way decisions). So there
is one real outcome in effect to review: "no one-way door, nothing to ask the person," reached
by judging the 4 kept hard parts in `hard-parts.md` as either `proof:` (3 of them) or
`out of slice: slice.legal-repository-document-grouped-list-backend-bounds` (1 of them).

| measure | count |
|---|---|
| outcomes checked | 1 |
| reference quotes opened | 5 |
| two-way doors re-tested | 0 |
| pre-mortems written | 2 |

Notes on the counts: "outcomes checked" (1) is the "no one-way door" outcome in effect, since 0
decision pages exist for this slice. "reference quotes opened" (5) is chg.md's book-id quote
`screen.repository-list.k.speed` plus hard-parts.md's 4 evidence quotes (for
hp.combined-call-failure-widens-blast-radius, hp.seeded-group-not-refreshed-by-background-refetch,
hp.backend-bounds-allow-up-to-5000-rows, hp.book-speed-row-names-no-numbers). "two-way doors
re-tested" is 0 because no decision pages exist for this slice (see Blind door tests below).

## 1. Quotes checked
- `book id legal-repository-document.r.the-list-loads-as-the-intake-list-does` — opened; the
  cited `piece-fails` case language (`screen.intake-list.k.piece-fails`) matches hard-parts.md's
  use of it for hp.combined-call-failure-widens-blast-radius: the book decided a piece-level
  failure case for the Intake-style list before this change, and the hard part is right that the
  combined call now makes the "piece" bigger than before, not that the book never considered
  failure at all. Fair reading, not a finding.
- `fe:data/repository.ts "const refused = refusalOf(out, 'The Repository could not be read.')"`
  and `fe:clavia/repository/RepositoryListScreen.tsx "This group could not be loaded."` — both
  strings exist in the files named (confirmed by grep below); the hard part's claim that both
  failure messages still exist side by side is supported.
- `fe:clavia/repository/RepositoryListScreen.tsx "Seeded once per ask, not on every render"` /
  `"if (!seed || seededFor.current === asked) return"` — confirmed present; the guard is read
  correctly as "fills once per `asked` key, not refilled on a later background revalidation."
- `be:docs/automations/exports/6af6f0d52b51f02afcc9084b_51.QA.json "int fg = Math.min(50, fgIn); ... int gl = ... Math.min(100, glIn)"` — confirmed; the bounds are exactly as hard-parts.md
  states (`firstGroups` capped at 50, `groupLimit` capped at 100, default 25).
- `limits.md`'s `legal_repository_document` 5000-row cap
  (`be:entities/WORKFLOW_DEFINITION/6af6f0d52b51f02afcc9084b_8.json:685`) — confirmed as a
  pre-existing object-read limit, not a new limit introduced by this change; this matters for
  the door test below.

No `wrong-quote` or `quote-does-not-say-it` finding.

## 2. Silent claims
Section 7 ("Other rows") of `cases.md` is empty ("None: no other rows yet"), and no outcome in
this slice is marked "silent" on a reference page — hard-parts.md's "does not apply" rows each
name the reason a prompt does not apply (no field/table shape change, no message sent, no
members/runs/queues, etc.) rather than claiming a reference is silent. I grepped the feature's
own words to check these claims are not actually covered elsewhere:
- "no message, email or notification is sent to anyone" — grepped
  `screens/part-6-vault.md` and `RepositoryListScreen.tsx` for `email|notif|reminder|sms`: no
  hits tied to this list read. Holds.
- "no field or link on `legal-repository-document` changes" — the change note (`chg.md`) only
  touches `screen.repository-list.k.speed`; no entity/field row is in its "Rows" table. Holds.
No `missed-reference-page` finding.

## Blind door tests
None: no two-way decision pages exist for this slice, so there is nothing to put through
`scripts/blind_doors.py` and no blind-door row to write. (`blind-doors/` is present but empty.)

| outcome | stored data | people part way | deletes data | sends to real people | money | law or privacy | permissions |
|---|---|---|---|---|---|---|---|

## 3. Doors — re-examining the judge's "becomes" choices (main substantive check)
Ran `common.door_hits()` (the same DOOR_WORDS machinery decide-cases and make-decisions use)
directly against the three hard-part texts that stayed in-slice as risk notes, to check none of
them was quietly a one-way door dressed up as a deferral or a proof:

- `hp.backend-bounds-allow-up-to-5000-rows` text → `door_hits()` returns `[]` (no hit, including
  "permissions," whose patterns need a *new* cap being added/set/tightened by the words
  themselves — "allows up to 5000" matches no verb in that pattern's `holds?|allows?|takes?|
  accepts?|keeps?` list used with the "up to \d+" construction the way the regex requires, and in
  any case the bound is pre-existing, not newly introduced by this change). Re-reading
  `DOOR_TESTS`/"permissions" by hand against the book's rules today: the automation's `Math.min(50,
  fgIn)` / `Math.min(100, glIn)` bounds predate this slice (confirmed via `limits.md` and
  `scale.md`: the 5000-row object-read cap on `legal_repository_document` is the automation's
  existing cap, "not new or changed by this slice"). This slice's own app-side inputs
  (`FIRST_SCREEN_GROUPS = 12`, page size 25) sit far inside those bounds and change nothing about
  who may read what — `who_may` and `accessOf` are explicitly unchanged per hard-parts.md's "Who
  may do it" prompt row. So "permissions" is correctly `no` for this change: the hard part is a
  latent scale risk in a shared automation, not a permission this change grants or withholds. The
  judge's choice to send it `out of slice: slice.legal-repository-document-grouped-list-backend-bounds`
  (a named sibling slice, not a dropped risk) is the right size: a one-way door test failing
  would require the *ask* to send new door-shaped inputs, which it does not — the app still asks
  for exactly 12×25. Not a wrong-door.
- `hp.seeded-group-not-refreshed-by-background-refetch` text → `door_hits()` returns `[]`. Checked
  by hand against "people part way": `DOOR_TESTS`'s "people part way" test is defined (per LINE.md
  rule 5 and decision-reviewer.md's own thinking example "a missed part-way state") as about
  members, runs, or queues — someone already inside a process when a change ships, e.g. a running
  campaign, an in-flight reminder, a queued send. A seeded group's rows going stale between
  background refetches is a UI caching/consistency matter inside a single read screen, not a
  person who is mid-process through an action the book tracks state for (hard-parts.md's own
  "People part way through" prompt row already rules this out: "the Repository list has no
  members, runs or queues for anyone to be part way through"). That row is correct. The hard part
  is correctly a `proof:` (make the seeded and un-seeded refetch paths behave the same), not a
  question — there is no door word and no actual door here, just an implementation detail that
  could violate chg.md's own "every loading and error state the person sees is the same as before"
  claim if left unproved.
- `hp.combined-call-failure-widens-blast-radius` → `door_hits()` returns `[]`. This is a failure
  blast-radius change (one call fails for more content at once), not a stored-data, send,
  deletion, money, law/privacy or permissions matter; and hard-parts.md itself ties it to an
  existing book-decided case (`piece-fails`) rather than a new one. Correctly `proof:`, not a
  question.
- `hp.book-speed-row-names-no-numbers` → book-row wording gap, not a door at all (no stored data,
  no send, no deletion, no money, no law/privacy, no permission is implicated by the row simply
  lacking numbers). Correctly `proof:` (tie the automation's inputs to the app's own constants).

No `wrong-door` finding in this round.

## 4. Pick lands / new use / adds-what-no-one-chose
There is no decision/"pick" in this slice (no decision pages) and `cases.md` section 2 ("Actions
the change touches") is empty, so there is no `rule_text` sentence to check for an unchosen
clause. `chg.md`'s one changed row (`screen.repository-list.k.speed`) states only what the hard
parts above already verify: no load target is set, the flat-list 25-row behavior is unchanged,
and the grouped read's first-groups batching is now recorded. Nothing here was added that no one
chose — the row's wording tracks the code's actual behavior (confirmed against
`RepositoryListScreen.tsx` and the automation export). No `pick-lands-nowhere` or
`new-use-no-book-link` or `adds-what-no-one-chose` finding.

## 5. Options and people part way
- Option not written up anywhere in the slice: raising `FIRST_SCREEN_GROUPS` or the automation's
  own bounds to actually use more of the 5000-row headroom, trading one bigger call for the
  current 12-group/300-row one. Not choosing to write this up is fine — it is exactly the option
  the judge pushed to the sibling backend-bounds slice.
- Part-way state not covered: hard-parts.md's own "People part way through" prompt row already
  states there is none (no members/runs/queues on this screen). Checked by hand (re-read
  `screen.repository-list.k.speed` and the touched action list) and agree: this is a stateless
  list read, nothing to be "part way" through.
No finding from this pass.

## 6. Law
No outcome here sends, stores or erases personal data (confirmed by hard-parts.md's "How the data
is stored," "How it reaches people" and "History that must survive a delete" prompt rows, all
"does not apply," and corroborated independently by `chg.md`'s own claim that no field/link
changes). No `law-missed` finding.

## 7. Proof
The three `proof:` targets in hard-parts.md are each runnable as stated: "the combined call's
`firstGroups`/`groupLimit` equal `FIRST_SCREEN_GROUPS`/page-size" is checkable by reading the two
constants and the one call site; "a background refetch refreshes a seeded group the same way an
un-seeded one refreshes" is checkable by forcing a window-refocus revalidation in a test and
diffing the seeded vs. un-seeded group's displayed rows; "a combined-call failure shows the
existing page-level error, never a per-group error, and Retry re-asks the same call" is directly
testable in the UI. None depends on something unbuilt. No `weak-proof` finding.

## 8. Pre-mortems
- It is 3 months later and `hp.backend-bounds-allow-up-to-5000-rows`'s deferral to
  `slice.legal-repository-document-grouped-list-backend-bounds` failed. The likely reason: that
  sibling slice never got picked up (no severity/ticket forces it), `FIRST_SCREEN_GROUPS` or the
  Repository page size later grows for an unrelated reason (e.g. a density setting), and the
  combined call silently balloons toward the automation's 5000-row ceiling, timing out or slowing
  the first screen for counterparty-heavy tenants — and someone asks "why didn't the book flag
  this as a risk." Does the record guard against it? Partially: `hard-parts.md` names the exact
  bound numbers and the exact sibling slice id, and `hp.book-speed-row-names-no-numbers`'s
  `proof:` ties the live constants back to the book row, so a future change to either constant
  would fail that proof and surface the drift. What it does *not* do is give the sibling slice any
  urgency marker or trigger — nothing says "pick this up before `FIRST_SCREEN_GROUPS` changes." I
  judge this an acceptable gap for a slice this small (the risk is named, evidenced, and routed to
  a real slice id, which is what `out of slice` is for), not a finding — but it is the thinnest
  part of the record and worth flagging in prose rather than silently passing.
- It is 3 months later and the "no one-way door" outcome overall failed. The likely reason: a
  reviewer assumed "no stored data, no send, no delete, no money, no law/privacy, no permissions"
  meant "no risk," and the seeded-group staleness (`hp.seeded-group-not-refreshed-by-background-
  refetch`) shipped unproved, so a document edited by someone else shows stale in a grouped view
  that was seeded early, contradicting chg.md's explicit claim that "every loading and error
  state the person sees is the same as before this change." Does the record guard against it?
  Yes — this is exactly what the `proof:` target for that hard part is written to catch before
  ship, and it is runnable as stated (see section 7). No finding.

## Findings
| id | outcome | kind | evidence | blocking | status |
|---|---|---|---|---|---|

(No findings survive this round — see sections 1-8 above for what was checked and ruled out.)
