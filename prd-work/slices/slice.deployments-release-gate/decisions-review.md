---
slice: slice.deployments-release-gate
kind: decision-review
round: 1
reviewer: decision-reviewer-deployments-release-gate
judged: 0f065a765f6e56e936eee65b5d462572bbcc2f93535dcdd9c447685d6a6efc6c
---

# Decision review, round 1: slice.deployments-release-gate

| measure | count |
|---|---|
| outcomes checked | 1 |
| reference quotes opened | 0 |
| two-way doors re-tested | 0 |
| pre-mortems written | 1 |

This slice has no agent outcome: `questions.md` holds no question, and make-decisions' check counts 0
decisions (R7). The one decision is a person's book decision,
`dec.2026-11-24.deployments-shows-only-where-the-tenant-turns-it-on` (door one-way, decided_by Harshal
Kotti, status agreed), which chg.md names under `decisions:`. I checked it as if it were an outcome.
There is no reference quote to open: the PM team is the reference, and the decision quotes none.
`blind-doors/` does not exist, because blind_doors.py copies only two-way decisions; I wrote my own
door row below before reading the decision's reason and section 3.

## Blind door tests
| outcome | stored data | people part way | deletes data | sends to real people | money | law or privacy | permissions |
|---|---|---|---|---|---|---|---|
| dec.2026-11-24.deployments-shows-only-where-the-tenant-turns-it-on | yes: a new optional `features` json column on the settings object, and a value on QA's row | no: nobody is in a run or queue; an open Deployments modal is the only state, and that screen is not built | no: nothing is erased | no: hiding a menu row sends nothing | no | no: the switch holds no personal data | no, a release gate on top of the unchanged legal admin test; the server's DEPLOY check is untouched |

My blind tests make it one-way (stored data), which matches the decision's `door: one-way`, and a
person decided it. No wrong door.

## Findings
| id | outcome | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| f1.01 | dec.2026-11-24.deployments-shows-only-where-the-tenant-turns-it-on | unclear | prd/decisions/dec.2026-11-24.deployments-shows-only-where-the-tenant-turns-it-on.md "door: one-way" has no `door_tests`, `cases` or `slice` keys, so no script can re-test its door; it is a person's decision, not a make-decisions outcome, so D4 does not apply. My blind row above agrees it is one-way. | no | open |
| f1.02 | dec.2026-11-24.deployments-shows-only-where-the-tenant-turns-it-on | unclear | Part-way: prd-work/slices/slice.deployments-release-gate/hard-parts.md "a modal open when the switch turns off stays open until closed" is not what app/src/clavia/RailUser.tsx does ("{deployments && <DeploymentsModal />}" unmounts it, and a failed later settings read reads off). Same as the legal admin test today, and screen.deployments is not built, so it does not change the pick. See review-cases.md r1.02. | no | open |

What I checked and found to hold:
- **It does not answer the open question.** `answers: []`; its reason says "Who may connect channels and
  where stays q.legal-intake-settings-where-channels-are-connected, which this does not answer". That
  question is still `status: open`, `answer: none` in
  prd/part-9-settings/legal-intake-settings/connect-slack.md. The rows it changes keep the legal admin
  test (`const deployments = admin && switchOn`) and still name the question
  (screen.rail.account-deployments, screen.deployments "Where it lives and who sees it is
  q.legal-intake-settings-where-channels-are-connected").
- **Its `changes` rows carry it.** `legal-intake-settings.r.deployments-shows-only-where-switched-on` has
  `decision: dec.2026-11-24.deployments-shows-only-where-the-tenant-turns-it-on` and `status: decided`;
  `legal-intake-settings.f.features`, `screen.rail.account-deployments` and `screen.deployments` each
  name the decision in their text. D20 is 0.
- **The pick lands.** The rule, the field row, both screen rows and the code
  (fe:data/featureSwitches.ts "return (value as Record<string, unknown>).deployments === true") hold it.
  It adds no id use, so no link row is owed.
- **Nothing added that no one chose.** The rule sentence ("leave Deployments out of the account menu,
  even for a legal admin") is the chosen option.
- **Options.** One left out: a build-time flag per environment. The decision's reason rules it out
  (a changeset carries the app build, so a build flag would travel to UAT and prod). Fair.
- **Law.** Nothing personal is stored, sent or erased: n/a.
- **Proof.** The rule's `proofs: []` is empty; hard part hp.switch-read-strictly hands the proof to
  write-proofs (R6), with every case (true as object or text; missing, false, other, bad text,
  loading, error). A tester can run it, and it fails if the switch is not read.

## Pre-mortems
It is 3 months later and dec.2026-11-24.deployments-shows-only-where-the-tenant-turns-it-on failed. The
likely reason: someone sets `features.deployments: true` on a UAT or production row by hand (or a row
copy carries it) before the deploy flow is finished, and people meet an unfinished screen; or the flow is
finished and nobody takes the gate out. Does the outcome guard against it? Partly: the field row says the
switch is set by hand per tenant and is off everywhere but QA, and `may_change_if` names when the gate
is taken out, but no check or ticket watches the other tenants' rows. Not a finding: it is a release
gate a person runs, and the server's DEPLOY check still refuses anyone without the right.
