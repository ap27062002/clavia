---
id: hard-parts.slice.legal-request-rules
kind: hard-parts
slice: slice.legal-request-rules
change: chg.2026-11-24.a-person-reads-the-requests-they-are-on
status: done
skill_version: git:746d10f0 files:882d9a07
---
<!-- TEMPLATE for <book>-work/slices/slice.legal-request-rules/hard-parts.md. The hard-part judge writes it.
     Section 1: one row per finder file. rows: how many rows the file has.
     Section 2: id hp.<slug>. found by: finder row ids (book.1, scale.2). Every finder row appears here once.
     becomes: one or more targets split by "; ". Each is a row id in cases.md, a q. id, "proof: <what to prove>", or "out of slice: <slice id>" (a risk left for later: the slice that will take it).
     Example: "label.delete~task.l.labels; proof: a label on task 501 is gone after the delete". check.py H05 checks each target.
     status: kept, or dropped (reason in becomes). Two finder rows of one fault go in one kept row's found by.
     (Older files may have a merged row, "same as hp.<id>" in becomes; H02 counts it with its kept row.)
     Section 3: every prompt, with the hard parts it led to, or "does not apply: <reason>". -->

# Hard parts: slice.legal-request-rules

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | the book pages of the touched things and actions | finders/book.md | 4 |
| code | the code of the touched actions, at the newest version | finders/code.md | 8 |
| reference | the reference product docs (the docs of the product this app copies, if any) | finders/reference.md | 0 |
| findings | the findings file of bugs already written down | finders/findings.md | 5 |
| scale | read limits and sizes in the code (limits.md) | finders/scale.md | 3 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.senior-reportee-half-has-no-store | The rule says a Senior reads their reportees' requests but no store holds a reporting line, so a Senior reads as a Junior until one exists | the page and its proofs say a Senior reads reportees' requests while the build can only do the base and the Admin half | book.1, findings.1 | findings:part-4-requests.md "reportee half cannot, and is written" | out of slice: slice.legal-request-senior-reportees | kept |
| hp.ungated-reads-copy-the-old-test | Get Request (not gated), Request Summary and Refresh Summary still let the whole legal side in, and Get Request has no assignee branch | narrowing them follows the decided rule, the same permission applied to three more reads; dropping legal without adding the assignee refuses the assigned lawyer | code.1 | be:entities/WORKFLOW_DEFINITION/6adca357a9322f77ca4a339d_24.json "boolean seesAll = legal \|\| (signedIn" | legal-document.update.k.ungated-reads-follow-the-rule; proof: the assigned lawyer reads their request and a lawyer not on it reads nothing through Get Request and Request Summary | kept |
| hp.a-draft-is-read-by-different-people | Get Request lets only a draft's submitter or an Admin in, while List Activity, List Documents and List Comments let in the assignee and deal team of a draft too | the book's rule says on it and a draft has no number, so who reads a draft's thread is a permission the book does not settle (o.03 has no PM answer) | book.2, code.2 | be:docs/access-rollout/after/6ae72c41bd879d1920d323be_v24.ts "if (draft ? (all \|\| mine) :" | legal-document.update.k.a-draft-is-read-by; q.legal-request-who-reads-a-draft; proof: a reader refused a draft by Get Request is refused its thread, documents and comments too | kept |
| hp.old-proof-expects-the-blanket-read | proof.each-level-widens-who-reads-a-request expects a Legal Senior and Junior to list every request, and the base rule has no proof row; 70 more agreed rows give access through old markers | the old row passes only against the old behaviour and an old marker makes a failure look like the new rule failing | book.3, findings.4 | proof.each-level-widens-who-reads-a-request | proof: legal-request.r.who-may-read-a-request has a row where a lawyer not on a request reads nothing and the stale level proof is rewritten to the decided rule | kept |
| hp.other-pages-assume-the-legal-read | The contract page, the Repository no-access message and the Ana example were written on the blanket legal read, so a lawyer who owns a contract can be refused its linked request | each page needs a row for what the screen shows when the linked request is refused | book.4, code.6 | fe:data/contracts.ts "must not become the way round" | out of slice: slice.legal-contract-linked-request-when-refused | kept |
| hp.list-comments-accepts-a-half-setting | List Comments accepts a setting with only the side and Admin ids filled while the other four gates refuse until Senior and Junior ids are filled too | a half-filled setting opens comments where the request itself reads nothing | code.3 | be:docs/access-rollout/after/6ae7293f2d67f044dba616d4_v23.ts "ACCESS_SET_T = !LEGAL_SIDE_T.isEmpty() && !ADMIN_LEVEL_T.isEmpty()" | proof: with the setting half filled all five reads answer alike | kept |
| hp.saved-exports-keep-the-old-test | The repo exports of List Activity, List Documents and List Comments still carry the old legal-or-Admin test | a redeploy or changeset from backend/entities brings the blanket legal read back | code.4 | be:entities/WORKFLOW_DEFINITION/6ae7293a2d67f044dba61625_22.json "boolean seesAll = legal \|\| (signedIn" | proof: the saved export of each of the five gated reads holds the narrowed test | kept |
| hp.builder-text-says-legal-reads-all | The gated-reads header and the agent tool table still say the legal side reads every request | the next builder starts from the blanket read | code.8 | fe:data/gatedReads.ts "legal (the app's Legal role) reads every request," | out of slice: slice.legal-request-stale-read-notes | kept |
| hp.a-failed-roles-read-loses-the-admin | The roles read runs with onError CONTINUE and the Default role cannot read users, so an Admin whose roles read fails reads only the requests they are on, silently | a Legal Admin's read now rests on the level role alone, and the failure looks like a missing request | code.5, findings.5 | be:docs/access-rollout/after/6ae72a5f6c50a7193ca4b114_v22.ts "var seesAll = holds(ADMIN_LEVEL)" | proof: when the roles read fails the caller reads only the requests they are on and no more | kept |
| hp.seeded-requests-share-a-submitter | Twenty seeded requests share one submitter id, so the submitter test passes for people who did not raise them | the base test leans on submitter, assignee and deal team ids alone | code.7 | fe:data/intakeRecords.test.ts "twenty seeded requests share one submitter id" | proof: a person who did not raise a seeded request does not read it though the seeded rows share one submitter id | kept |
| hp.change-deal-team-checks-no-caller | Change Deal Team checks nothing about who is calling, and a deal team entry is now a way to read a request | a caller can add themselves and then read the request | findings.2 | findings:part-4-requests.md "add or remove anybody on any request" | out of slice: slice.legal-activity-legal-intake-change-deal-team | kept |
| hp.a-removal-must-drop-every-read | A person taken off the deal team must lose the list, the page, the thread, the documents and the comments on their next call | one read left on the old test keeps R-30 a Fail | findings.3 | findings:part-4-requests.md "keeps the request today" | legal-activity.legal-intake-change-deal-team~legal-request.l.deal-team-member; proof: after a removal the person reads the request through none of the five gated reads | kept |
| hp.every-lawyer-runs-the-slowest-filter | Every non-Admin lawyer now runs an OR filter with a deal team JSON path over all requests, capped at 100 rows a call | the slowest lookup now serves the most callers | scale.1 | be:docs/access-rollout/after/6ae72a5f6c50a7193ca4b114_v22.ts "if (lim > 100) lim = 100" | proof: a lawyer on more than 100 requests reaches all of them | kept |
| hp.comments-read-the-newest-1000-threads | List Comments reads the newest 1000 threads and filters in memory, so an older thread that tags the caller is never read | an Admin of either side now reads every request, and a long request hides old threads | scale.2 | be:docs/access-rollout/after/6ae7293f2d67f044dba616d4_v23.ts "// at most 200 threads, as before" | out of slice: slice.legal-comment-read-limits | kept |
| hp.documents-read-100-and-text-for-25 | List Documents reads at most 100 documents and text for 25 paths, so a newly allowed reader gets a clipped list | the clip is older than this change and not caused by the narrowing | scale.3 | be:docs/access-rollout/after/6ae7293d2d67f044dba6168a_v25.ts "if (keysByPath.size() >= 25) return" | out of slice: slice.legal-document-read-limits | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| How the data is stored | hp.senior-reportee-half-has-no-store (no store for a reporting line); hp.seeded-requests-share-a-submitter |
| Scale and read limits | hp.every-lawyer-runs-the-slowest-filter; hp.comments-read-the-newest-1000-threads; hp.documents-read-100-and-text-for-25 |
| Abuse | hp.change-deal-team-checks-no-caller; hp.a-removal-must-drop-every-read |
| Who may do it | hp.ungated-reads-copy-the-old-test; hp.a-draft-is-read-by-different-people; hp.a-failed-roles-read-loses-the-admin; hp.list-comments-accepts-a-half-setting |
| How it reaches people | does not apply: the change narrows who reads a request and sends nothing to anybody |
| Links to other things | hp.other-pages-assume-the-legal-read; hp.old-proof-expects-the-blanket-read; hp.builder-text-says-legal-reads-all |
| History that must survive a delete | does not apply: no delete runs and thread lines are kept as they are; the one history row is already in cases.md with its question |
| People part way through | does not apply: no run, queue or member list is part way through; a removal only changes who reads next call (hp.a-removal-must-drop-every-read) |
| Different behaviour per kind | hp.a-draft-is-read-by-different-people (a draft against a submitted request) |
| Two things at the same time | does not apply: the narrowed reads only read and the save race of Change Deal Team belongs to slice.legal-activity-legal-intake-change-deal-team |
| A trigger or timer that runs twice | does not apply: no trigger or timer is touched; the reads run on a call only |
| Old data and the move to the new rule | hp.saved-exports-keep-the-old-test; hp.seeded-requests-share-a-submitter; hp.old-proof-expects-the-blanket-read |
