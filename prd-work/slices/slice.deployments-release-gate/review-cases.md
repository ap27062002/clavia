---
slice: slice.deployments-release-gate
round: 1
status: done
checked: []
---

# Case review, round 1: slice.deployments-release-gate

Counts: rows checked 0, one-way rows checked 0. cases.md has 0 grid rows (sections 2 to 7 all say
`None:`), so there is no one-way row, no `no one is part way through` line and no every-5th sample to
check. Instead I looked for rows that should exist and do not, reading chg.md, hard-parts.md,
fe:data/featureSwitches.ts, the uncommitted fe:clavia/RailUser.tsx edit, fe:lib/data.ts (what
`loading` and `error` mean on a re-read), fe:data/signedInUser.ts, and the one automation I found that
writes the settings row (Legal Intake | Save Settings, 6afa18a6e8190f4d6232ac95 v3).

What I checked and found to hold:
- **Ripple.** `legal-intake-settings.f.features` holds no ids (chg.md "n/a: keys are deployments"), so
  no link row is owed. The one writer of the settings row I found, Save Settings, sets only
  `properties.company` field by field (`"fieldName": "properties.company", "actionType": "SET"`), so it
  keeps `features`. No ripple row is needed; cases.md does not say this, which finding r1.01 notes.
- **History.** Showing or hiding a menu row writes nothing. No history row is owed.
- **Step kinds.** No list of kinds with an outside effect is touched.
- **Part-way.** No run, queue or member list is touched. The one "part way" state is a legal admin
  with the Deployments modal open when the switch reads off; see r1.02.
- **Old data.** A tenant row with no `features` reads off, the intended default (decision section 3).

## Findings
| id | row id | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| r1.01 | cases.md section 2 (no row) | unclear | slice:cases.md "## 2. Actions the change touches" has a header and no row, though the change adds a stored field the app reads; the only row writer found keeps it: backend:entities/WORKFLOW_DEFINITION/6afa18a6e8190f4d6232ac95_3.json "\"fieldName\": \"properties.company\"". A line saying why no action is touched (the field is set by hand, never by a screen, and Save Settings writes field by field) would let the next reader see it was looked at. Outside sample. | no | open |
| r1.02 | hard-parts.md prompt "People part way through" (no row) | unclear | slice:hard-parts.md "a modal open when the switch turns off stays open until closed" does not match the code: fe:clavia/RailUser.tsx "{deployments && <DeploymentsModal />}" unmounts the modal when the switch reads off, and fe:data/featureSwitches.ts "if (read.loading" reads off when a later settings re-read errors (fe:lib/data.ts "error: query.error ??"). So a failed background re-read closes an open Deployments modal. Not new: the legal admin test already does the same (fe:data/signedInUser.ts "`NO_ACCESS` while it is read, on an error"), and screen.deployments is not built, so nothing is half saved. The prompt-list line should say what really happens. Outside sample. | no | open |
