# Gap review, round 1

Reviewer: fresh gap-reviewer (confirmed or dropped no row of this scan). Read 2026-11-15.

- Rows in the sample: 1
- Rows checked: 1
- Rows upheld: 1
- Rows refuted: 0

| id | gap row id | kind | evidence (alias:path "quote") | refuted |
|---|---|---|---|---|
| g1.01 | rule-differs:legal-request.r.a-fully-signed-request-moves-itself | upheld | be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_18.json "String k = outN == n ? 'signature'" — v18 is the highest saved version in this repo (inventory `version: 18`, only `_18.json` here); the status picks only signature, waiting or negotiation, so `k == 'done'` on the next lines is never true, and the last signature only writes be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_18.json "mark it completed when you are ready". No second path closes it: Update Field sets done only on a person's status change, and refuses it while documents are unsigned without force (be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_12.json "unsigned documents; pass force=true to mark it"); DocuSign actions v7 writes no status. The book rule is `status: decided` (pm:answers.md "once every document on a request is signed the request moves itself to Signed"), and target_says matches it. Labels hold: kind rule-differs; severity part-way fits (legal-request has `runs: yes`, and requests already fully signed stay open), none worse fits; no slices.md, and the suggested slice names this thing and change. LB-838's claim that the live tenant already moves it is not in any saved export: the main checkout's untracked v19, v20 and v21 keep the same S-30 line. If the tenant does it, the export is owed, and the gap stands for the repo | no |

## After my pass: the confirmer's notes

The confirmer's hint says the same (no saved export holds the move; v18 here, v21 in the main checkout, both S-30). Nothing it flagged changes the verdict.
