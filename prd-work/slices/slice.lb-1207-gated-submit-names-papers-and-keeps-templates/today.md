---
id: today.slice.lb-1207-gated-submit-names-papers-and-keeps-templates
kind: today
slice: slice.lb-1207-gated-submit-names-papers-and-keeps-templates
tickets: [LB-1207, LB-1313]
status: done
---

# Today: the gated submit's papers, the submitted line and the picked templates (LB-1207, LB-1313)

Read on QA, 2026-11-30, `Legal Intake | Create Request (gated)` (6ae307518ca2527ac1dab5bb), before the change.

## 0. The live automation was not the v74 the book quotes
- The repo export was v74 (PR #1006, deploy 45, 2026-11-29 21:03 UTC). QA held **v75**, deployed 2026-11-30
  08:53:45 UTC with the note "Clavia's two ways found by words the old and new wording share", and Route Request
  **v32** deployed in the same second ("A channel ask's filing ... is routed").
- Node by node, v75 is older than v74 and adds nothing: it has none of LB-1157 (Clavia line deleted again,
  `Delete the provisional routing line`), LB-1154 (legal = old team id `6ae6e719…`), LB-1140 (browser-sent
  submitter forwarded), LB-1308 (no count write). Route v32 lost LB-1229 and LB-1325. One bulk move of an older
  copy (most likely a changeset from UAT, where PR #1006 never went) overwrote both.
- Another session saved v77 (LB-1577, `requestId: keepTheDraftS.result.draft_id`) on the v75 base at 17:02 UTC.
- Effect seen: RQ-2792 (legal admin 531502, 16:44 UTC) waited Unassigned, the LB-1310 symptom.

## 1. The submitted line (LB-1207)
- Create Request writes it: `be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json "ev: 'submit'"`, with
  `what: files ? ('submitted the request with ' + names) : 'submitted the request'` from its own `files` input.
- The form sends the asker's papers in `papers` (fe:clavia/intake/RequestForm.tsx "templateKey: t.id, whose: 'clavia', name: t.name"),
  which the gated run adds after Create Request, through Legal Document | Add (`Add each paper through Legal Document | Add, this run being its caller`).
  So Create Request sees no files and the line reads "submitted the request" (RQ-2389).

## 2. The picked template (LB-1313)
- The gated run passes `templateIds: t.templateIds` to Create Request; the form sends none, so `templateIds` is stored `[]`
  (RQ-2612, RQ-2380, RQ-2475) though the Mutual NDA first draft is made from the paper.
- Passing the keys into Create Request would make a second document for each (its own loop) and arm
  `Check every promised document was made` (AI Factory run lr0f03c95e1762f788aafb792e stopped on this).
- "Templates is gone": not a bug. Templates is out of this phase (LB-573, LB-623); its address opens New Chat.

## 3. Callers
The app's `createRequest` (fe:data/intakeActions.ts), the Slack form and Lift Out Joined Ask call the gated run;
none reads the submitted line's words or `templateIds` from its answer.
