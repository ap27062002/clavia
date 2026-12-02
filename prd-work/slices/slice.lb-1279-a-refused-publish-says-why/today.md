---
slice: slice.lb-1279-a-refused-publish-says-why
kind: today
from: request
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: lb-1279-reader
made_at: 2026-11-28T14:10:00Z
status: draft
slice_kind: bug
skill_version: git:37cdd11a5 files:882d9a07
---

# Today: a refused publish that names no clause leaves the dialog with nothing to say

## 1. The ask
> A refused publish does not say why in the Publish dialog, and a playbook deleted elsewhere closes it

Atlas LB-1279 (case qa.flow.playbooks-publish.deleted-while-dialog-open), LB-1297
(qa.flow.playbooks-publish.no-clauses-refused) and LB-1298 (qa.flow.playbooks-publish.too-many-clauses),
filed from the automated QA run of 2026-11-28. Reproduced on a local dev server against QA: the
no-clauses playbook playbook-cqvt1t, Publish: no message in the dialog, only a toast. With the
dialog open, the playbook deleted in a second tab, Publish: a toast, and the dialog went away. The
over-500 case was not seeded; it takes the same code path (t.04, t.06).

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:obj-lb-playbook-version.lb-playbook-publish.r.an-unknown-playbook-is-refused.dialog-closes | rule-differs | obj-lb-playbook-version.lb-playbook-publish.r.an-unknown-playbook-is-refused | the refusal only toasts; the catch reads the playbook again, and the gone playbook unmounts the dialog |
| rule-differs:obj-lb-playbook-version.lb-playbook-publish.r.a-playbook-with-no-clauses-is-refused.no-message-in-dialog | rule-differs | obj-lb-playbook-version.lb-playbook-publish.r.a-playbook-with-no-clauses-is-refused | the refusal has no clause list, so the dialog's notice line stays empty; the words show only in a toast |
| rule-differs:obj-lb-playbook-version.lb-playbook-publish.r.more-than-500-clauses-is-refused.no-message-in-dialog | rule-differs | obj-lb-playbook-version.lb-playbook-publish.r.more-than-500-clauses-is-refused | the same as the no-clauses refusal |

Seeds given to find_touched.py: obj-lb-playbook-version.lb-playbook-publish.r.the-dialog-waits-while-it-publishes, obj-lb-playbook-version.lb-playbook-publish.r.an-unknown-playbook-is-refused, obj-lb-playbook-version.lb-playbook-publish.x.deleted-while-the-dialog-was-open, obj-lb-playbook-version.lb-playbook-publish.r.a-playbook-with-no-clauses-is-refused, obj-lb-playbook-version.lb-playbook-publish.r.more-than-500-clauses-is-refused (and the slice's gap rows).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| obj-lb-playbook-version.lb-playbook-publish.r.the-dialog-waits-while-it-publishes | part-2-playbooks/obj-lb-playbook-version/lb-playbook-publish.md | changes | seed; "keep the dialog open with a message in the failure's own words" is what the code misses for a refusal with no clause list; the book text is kept, the code follows it, and its toast source line is replaced | t.05, t.07, t.09 |
| obj-lb-playbook-version.lb-playbook-publish.r.an-unknown-playbook-is-refused | part-2-playbooks/obj-lb-playbook-version/lb-playbook-publish.md | changes | seed; gap row of LB-1279; the automation's refusal is right, the dialog loses it; the book text is kept, the code follows it | t.01, t.08 |
| obj-lb-playbook-version.lb-playbook-publish.x.deleted-while-the-dialog-was-open | part-2-playbooks/obj-lb-playbook-version/lb-playbook-publish.md | changes | seed; "the dialog stays open with that message" fails today; the book text is kept, the code follows it | t.08 |
| obj-lb-playbook-version.lb-playbook-publish.r.a-playbook-with-no-clauses-is-refused | part-2-playbooks/obj-lb-playbook-version/lb-playbook-publish.md | changes | seed; gap row of LB-1297; the book text is kept, the code follows it | t.02, t.05 |
| obj-lb-playbook-version.lb-playbook-publish.r.more-than-500-clauses-is-refused | part-2-playbooks/obj-lb-playbook-version/lb-playbook-publish.md | changes | seed; gap row of LB-1298; the book text is kept, the code follows it | t.03, t.06 |
| obj-lb-playbook-version.lb-playbook-publish.x.nda-has-no-clauses | part-2-playbooks/obj-lb-playbook-version/lb-playbook-publish.md | reads | the example of the no-clauses rule; its then lines hold with the fix, so its text is not changed | t.05 |
| obj-lb-playbook-version.lb-playbook-publish.x.five-hundred-and-one-clauses | part-2-playbooks/obj-lb-playbook-version/lb-playbook-publish.md | reads | the example of the over-500 rule; its then lines hold with the fix, so its text is not changed | t.06 |
| obj-lb-playbook-version.lb-playbook-publish.x.ana-presses-twice | part-2-playbooks/obj-lb-playbook-version/lb-playbook-publish.md | reads | the example of the waiting rule; the busy guard is not changed | t.10 |
| obj-lb-playbook-version.lb-playbook-publish | part-2-playbooks/obj-lb-playbook-version/lb-playbook-publish.md | reads | the action of every seed | t.01 |
| obj-lb-playbook-version | part-2-playbooks/obj-lb-playbook-version/00-about.md | reads | the thing a refused publish writes no row of | n/a: the thing page is not changed; nothing is written on a refusal |
| obj-lb-playbook-version.lb-playbook-publish.k.call-fails | part-2-playbooks/obj-lb-playbook-version/lb-playbook-publish.md | not touched | names the waiting rule for a failed call, which still holds | n/a: the case row is not changed |
| obj-lb-playbook-version.lb-playbook-publish.k.input-while-busy | part-2-playbooks/obj-lb-playbook-version/lb-playbook-publish.md | not touched | names the waiting rule for a second press; not this bug | n/a: the busy guard is not changed |
| obj-lb-playbook-version.lb-playbook-publish.k.empty-input | part-2-playbooks/obj-lb-playbook-version/lb-playbook-publish.md | not touched | names the no-clauses rule; the row is not changed | n/a: the case row is not changed |
| obj-lb-playbook-version.lb-playbook-publish.k.deleted-link | part-2-playbooks/obj-lb-playbook-version/lb-playbook-publish.md | not touched | names the deleted-while-open example; the row is not changed | n/a: the case row is not changed |
| q.obj-lb-playbook-version-publish-no-clauses | part-2-playbooks/obj-lb-playbook-version/lb-playbook-publish.md | not touched | answered; it decided the refusal, which the automation already does | n/a: answered question, not changed |
| dec.2026-11-02.playbook-versions-and-history | decisions/dec.2026-11-02.playbook-versions-and-history.md | not touched | carries the no-clauses answer; not changed | n/a: the decision is not changed |
| obj-lb-playbook-version.lb-playbook-publish.r.a-clause-with-no-starting-position-is-refused | part-2-playbooks/obj-lb-playbook-version/lb-playbook-publish.md | reads | added by reader: the one refusal with a clause list, which the dialog already shows as Finish these N clauses | t.04, t.05 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| be:entities/ENTITY_TYPE/OBJ_lb_playbook_version_10.json | 10 | 10 | no | skipped: names table OBJ_lb_playbook_version; it neither words a publish refusal nor draws the Publish dialog |
| be:entities/WORKFLOW_DEFINITION/6ab4da6257877b064e8fe265_79.json | 79 | 79 | no | skipped: names table OBJ_lb_playbook_version; it neither words a publish refusal nor draws the Publish dialog |
| be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_49.json | 49 | 49 | no | skipped: writes legal_intake_settings, which a seed or called automation reads (inventory version 49); it neither words a publish refusal nor draws the Publish dialog |
| be:entities/WORKFLOW_DEFINITION/6adde3a9fabd1f57db8a6177_14.json | 14 | 14 | no | skipped: writes legal_intake_settings, which a seed or called automation reads (inventory version 14); it neither words a publish refusal nor draws the Publish dialog |
| be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_21.json | 21 | 21 | no | skipped: writes OBJ_lb_playbook, OBJ_lb_playbook_clause, OBJ_lb_playbook_version, which a seed or called automation reads (inventory version 21); names table OBJ_lb_playbook_version; it neither words a publish refusal nor draws the Publish dialog |
| be:entities/WORKFLOW_DEFINITION/6ae185a10b29da15b96fce87_24.json | 24 | 24 | yes | the publish automation: its check step answers ok no with a Refused: message and an empty problems list for a missing playbook, more than 500 clauses and no clauses; only the Starting Position check fills problems; unchanged by this slice |
| be:entities/WORKFLOW_DEFINITION/6ae185a8dd4a2e2af451e16b_23.json | 23 | 23 | no | skipped: writes OBJ_lb_playbook, OBJ_lb_playbook_clause, which a seed or called automation reads (inventory version 23); names table OBJ_lb_playbook_version; it neither words a publish refusal nor draws the Publish dialog |
| be:entities/WORKFLOW_DEFINITION/6ae185aef0959a6e5a716110_17.json | 17 | 17 | no | skipped: writes OBJ_lb_playbook, OBJ_lb_playbook_clause, OBJ_lb_playbook_version, which a seed or called automation reads (inventory version 17); names table OBJ_lb_playbook_version; it neither words a publish refusal nor draws the Publish dialog |
| be:entities/WORKFLOW_DEFINITION/6ae1882cc683b83e439326f7_14.json | 14 | 14 | no | skipped: writes OBJ_lb_playbook, which a seed or called automation reads (inventory version 14); it neither words a publish refusal nor draws the Publish dialog |
| be:entities/WORKFLOW_DEFINITION/6ae1a21ce88be842a131aa2f_25.json | 25 | 25 | no | skipped: names table OBJ_lb_playbook_version; it neither words a publish refusal nor draws the Publish dialog |
| be:entities/WORKFLOW_DEFINITION/6ae1a3d90b29da15b98ab40e_25.json | 25 | 25 | no | skipped: writes OBJ_lb_playbook, OBJ_lb_playbook_clause, OBJ_lb_playbook_version, which a seed or called automation reads (inventory version 25); names table OBJ_lb_playbook_version; it neither words a publish refusal nor draws the Publish dialog |
| be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_46.json | 46 | 46 | no | skipped: writes legal_intake_settings, which a seed or called automation reads (inventory version 46); it neither words a publish refusal nor draws the Publish dialog |
| be:entities/WORKFLOW_DEFINITION/6ae661adbd879d1920bebfd9_8.json | 8 | 8 | no | skipped: names table OBJ_lb_playbook_version; it neither words a publish refusal nor draws the Publish dialog |
| be:entities/WORKFLOW_DEFINITION/6ae66c7b659a54485dfe7843_29.json | 29 | 29 | no | skipped: names table OBJ_lb_playbook_version; it neither words a publish refusal nor draws the Publish dialog |
| be:entities/WORKFLOW_DEFINITION/6ae6c2536c50a7193c1c20dc_45.json | 45 | 45 | no | skipped: names table OBJ_lb_playbook_version; it neither words a publish refusal nor draws the Publish dialog |
| be:entities/WORKFLOW_DEFINITION/6ae914b59be7ac5b0797cd3c_17.json | 17 | 17 | no | skipped: writes OBJ_lb_playbook, which a seed or called automation reads (inventory version 17); it neither words a publish refusal nor draws the Publish dialog |
| be:entities/WORKFLOW_DEFINITION/6ae9156156566c7449e7fec5_19.json | 19 | 19 | no | skipped: writes OBJ_lb_playbook, OBJ_lb_playbook_clause, which a seed or called automation reads (inventory version 19); it neither words a publish refusal nor draws the Publish dialog |
| be:entities/WORKFLOW_DEFINITION/6ae9162c9be7ac5b0797fb4b_29.json | 29 | 29 | no | skipped: writes OBJ_lb_playbook, OBJ_lb_playbook_clause, which a seed or called automation reads (inventory version 29); it neither words a publish refusal nor draws the Publish dialog |
| be:entities/WORKFLOW_DEFINITION/6af4cb85b9a14c13dd4ff411_1.json | 1 | 1 | no | skipped: writes legal_intake_settings, which a seed or called automation reads (inventory version 1); it neither words a publish refusal nor draws the Publish dialog |
| be:entities/WORKFLOW_DEFINITION/6af83fd420fee3154361e22d_0.json | 0 | 0 | no | skipped: writes OBJ_lb_playbook, OBJ_lb_playbook_version, which a seed or called automation reads (inventory version 0); names table OBJ_lb_playbook_version; it neither words a publish refusal nor draws the Publish dialog |
| be:entities/WORKFLOW_DEFINITION/6af8406120fee31543620db7_0.json | 0 | 0 | no | skipped: writes OBJ_lb_playbook, OBJ_lb_playbook_clause, OBJ_lb_playbook_version, which a seed or called automation reads (inventory version 0); names table OBJ_lb_playbook_version; it neither words a publish refusal nor draws the Publish dialog |
| be:entities/WORKFLOW_DEFINITION/6af84244e9bfd92d845eafe0_8.json | 8 | 8 | no | skipped: writes OBJ_lb_playbook, OBJ_lb_playbook_clause, which a seed or called automation reads (inventory version 8); it neither words a publish refusal nor draws the Publish dialog |
| be:entities/WORKFLOW_DEFINITION/6af846b57286f67d88fa4015_0.json | 0 | 0 | no | skipped: writes OBJ_lb_playbook, OBJ_lb_playbook_clause, which a seed or called automation reads (inventory version 0); it neither words a publish refusal nor draws the Publish dialog |
| be:entities/WORKFLOW_DEFINITION/6af873796201ab116dd82039_6.json | 6 | 6 | no | skipped: names automation 6ae185a10b29da15b96fce87; it neither words a publish refusal nor draws the Publish dialog |
| be:entities/WORKFLOW_DEFINITION/6afa18a6e8190f4d6232ac95_3.json | 3 | 3 | no | skipped: writes legal_intake_settings, which a seed or called automation reads (inventory version 3); it neither words a publish refusal nor draws the Publish dialog |
| be:entities/WORKFLOW_DEFINITION/6afb30065d7fcf776683ccb1_3.json | 3 | 3 | no | skipped: names automation 6ae185a10b29da15b96fce87; it neither words a publish refusal nor draws the Publish dialog |
| be:entities/WORKFLOW_DEFINITION/6afb41035d7fcf7766b33e57_1.json | 1 | 1 | no | skipped: writes legal_intake_settings, which a seed or called automation reads (inventory version 1); it neither words a publish refusal nor draws the Publish dialog |
| be:entities/WORKFLOW_DEFINITION/6afb410b5d7fcf7766b33ff9_0.json | 0 | 0 | no | skipped: writes legal_intake_settings, which a seed or called automation reads (inventory version 0); it neither words a publish refusal nor draws the Publish dialog |
| be:entities/WORKFLOW_DEFINITION/6afb41105d7fcf7766b34258_1.json | 1 | 1 | no | skipped: writes legal_intake_settings, which a seed or called automation reads (inventory version 1); it neither words a publish refusal nor draws the Publish dialog |
| be:entities/WORKFLOW_DEFINITION/6afc40367be01c18daea091a_0.json | 0 | 0 | no | skipped: writes legal_intake_settings, which a seed or called automation reads (inventory version 0); it neither words a publish refusal nor draws the Publish dialog |
| be:entities/WORKFLOW_DEFINITION/6afd501e239ff519d561b4da_10.json | 10 | 10 | no | skipped: names table OBJ_lb_playbook_version; it neither words a publish refusal nor draws the Publish dialog |
| fe:clavia/data/playbooks.ts | n/a | n/a | no | skipped: names table OBJ_lb_playbook_version; it neither words a publish refusal nor draws the Publish dialog |
| fe:clavia/playbooks/PublishPlaybookDialog.tsx | n/a | n/a | yes | the Publish dialog: run(), its catch, the pbp-notice line; the code this slice changes |
| fe:clavia/playbooks/playbookModel.ts | n/a | n/a | yes | refusedClauseNames, which names refused clauses; the fix adds refusalWords beside it |
| fe:data/bindings.ts | n/a | n/a | no | skipped: names table OBJ_lb_playbook_version; it neither words a publish refusal nor draws the Publish dialog |
| fe:data/callables.ts | n/a | n/a | yes | binds usePublishPlaybook to the publish automation; unchanged |
| fe:data/playbooks.ts | n/a | n/a | no | skipped: names table OBJ_lb_playbook_version; it neither words a publish refusal nor draws the Publish dialog |
| live:playbook.publish.v3.ts | n/a | n/a | no | skipped: source of obj-lb-playbook-version.lb-playbook-publish.r.an-unknown-playbook-is-refused; it neither words a publish refusal nor draws the Publish dialog |
| fe:data/callable.ts | n/a | n/a | yes | added by reader: failureMessage and failureResult, which the dialog's catch reads the refusal's words and problems through |
| fe:clavia/artifact/viewers/PlaybookArtifact.tsx | n/a | n/a | yes | added by reader: mounts the Publish dialog with onPublished={reload}, and only while the playbook row is read |
| fe:clavia/playbooks/playbookRowDialogs.tsx | n/a | n/a | yes | added by reader: Publish from the list's share modal; its onPublished reloads the editor, and a playbook that fails to read closes the dialog |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The publish automation refuses a playbook key that no playbook has, writes nothing, and answers "Refused: No playbook found with key <key>." | obj-lb-playbook-version.lb-playbook-publish.r.an-unknown-playbook-is-refused | be:entities/WORKFLOW_DEFINITION/6ae185a10b29da15b96fce87_24.json "message = 'Refused: No playbook found with key ' + key + '.'" | yes |
| t.02 | It refuses a playbook with no clause rows, and says to add at least one clause first. | obj-lb-playbook-version.lb-playbook-publish.r.a-playbook-with-no-clauses-is-refused | be:entities/WORKFLOW_DEFINITION/6ae185a10b29da15b96fce87_24.json "Refused: Add at least one clause before you publish." | yes |
| t.03 | It refuses a playbook whose clause read was cut at 500 rows, saying it has more than 500 clauses. | obj-lb-playbook-version.lb-playbook-publish.r.more-than-500-clauses-is-refused | be:entities/WORKFLOW_DEFINITION/6ae185a10b29da15b96fce87_24.json "has more than 500 clauses, which this automation does not publish." | yes |
| t.04 | Only the Starting Position check fills the answer's problems list; the three refusals above answer with it empty. | obj-lb-playbook-version.lb-playbook-publish.r.a-clause-with-no-starting-position-is-refused | be:entities/WORKFLOW_DEFINITION/6ae185a10b29da15b96fce87_24.json "problems << [clause_key: ck.toString()" | yes |
| t.05 | Before the fix, the dialog's catch kept a refusal in the dialog only as its clause list: the pbp-notice line is drawn only for "Finish these N clauses", so with an empty list the dialog showed nothing, and the no-clauses words went only to a toast that goes away. | obj-lb-playbook-version.lb-playbook-publish.r.a-playbook-with-no-clauses-is-refused | fe:clavia/playbooks/PublishPlaybookDialog.tsx "setProblem(problems.length > 0 ? refusedClauseNames(problems) : null)" · fe:clavia/playbooks/PublishPlaybookDialog.tsx "Finish {problem.length === 1 ? 'this clause'" | no |
| t.06 | The over-500 refusal takes the same path: no clause list, so no line in the dialog, only the toast. | obj-lb-playbook-version.lb-playbook-publish.r.more-than-500-clauses-is-refused | fe:clavia/playbooks/PublishPlaybookDialog.tsx "const problems = failureResult<PublishResult>(failure)?.problems ?? []" | no |
| t.07 | Before the fix the catch's only words were the toast of failureMessage(failure, 'Something went wrong. Please try again') (that line is now split in two by the fix); nothing kept the failure's own words in the dialog unless it named clauses. For a stopped run failureMessage returns the automation's sentence with its Refused: tag. | obj-lb-playbook-version.lb-playbook-publish.r.the-dialog-waits-while-it-publishes | fe:data/callable.ts "return refusal \|\| payload.message" | no |
| t.08 | Before the fix the catch also called onPublished(), which reads the playbook again. On the playbook's page that is reload, and the dialog is drawn only while the row is read, so a playbook deleted elsewhere unmounts the dialog (the page says it no longer exists); from the list's share modal a failed read toasts and closes it. The refusal's words go with it. | obj-lb-playbook-version.lb-playbook-publish.x.deleted-while-the-dialog-was-open | fe:clavia/artifact/viewers/PlaybookArtifact.tsx "{publishing && publisher && row && (" · fe:clavia/artifact/viewers/PlaybookArtifact.tsx "saveNow={saveNow} onPublished={reload}" · fe:clavia/playbooks/playbookRowDialogs.tsx "toast('This playbook could not be opened. Try again.')" | no |
| t.09 | The button reads Publishing… and takes no second press while a publish runs; this part of the waiting rule holds. | obj-lb-playbook-version.lb-playbook-publish.r.the-dialog-waits-while-it-publishes | fe:clavia/playbooks/PublishPlaybookDialog.tsx "{busy ? 'Publishing…' : published ? 'Publish Changes' : 'Publish'}" | yes |
| t.10 | A second press while busy does nothing, as the example of two quick presses says. | obj-lb-playbook-version.lb-playbook-publish.x.ana-presses-twice | fe:clavia/playbooks/PublishPlaybookDialog.tsx "const canPublish = gate.canPublish && !busy" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | touched.json lists no JSON id path; a refused publish writes nothing, so no stored id is involved | 0 |
| used-by | grep app/src for PublishPlaybookDialog: two callers, PlaybookArtifact.tsx (onPublished={reload}) and playbookRowDialogs.tsx (editor.reload() and refresh(ENTITY.playbook)); both read the playbook again | 0 |
| history | a refused publish writes no history row; the automation's history write is after the version write | 0 |
| timer | grep PublishPlaybookDialog.tsx for setTimeout: only the link name's settle timer, which this change does not touch | 0 |
| shared-code | failureMessage in data/callable.ts is shared by every automation call; this slice only calls it, and strips the tag in a new helper beside refusedClauseNames | 0 |
| copy | grep app/src for refusedClauseNames and pbp-notice: only this dialog draws a publish refusal | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

None: a refused publish writes nothing, so it moves no stored link.

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.07 | obj-lb-playbook-version.lb-playbook-publish.r.the-dialog-waits-while-it-publishes | keep the dialog open with a message in the failure's own words | a refusal that names no clause leaves only a toast; the dialog holds no message | wrong-fact |
| d.02 | t.05 | obj-lb-playbook-version.lb-playbook-publish.r.a-playbook-with-no-clauses-is-refused | refuse, write nothing, and say to add a clause first | the automation says it, but the dialog shows nothing; only a passing toast does | wrong-fact |
| d.03 | t.06 | obj-lb-playbook-version.lb-playbook-publish.r.more-than-500-clauses-is-refused | refuse, write nothing, and say it has more than 500 clauses | the same as d.02 | wrong-fact |
| d.04 | t.08 | obj-lb-playbook-version.lb-playbook-publish.x.deleted-while-the-dialog-was-open | the dialog stays open with that message | the catch reads the playbook again, and the gone playbook unmounts the dialog | wrong-fact |

d.01 to d.04 are code errors: the book is right, and its text is kept. The code follows it. The waiting
rule's source quote of the old toast line is replaced, because the fix splits that line (chg.md).

## 7. Already true?
Answer: no
- t.05, t.06 and t.07: a refusal with no clause list leaves no message in the dialog.
- t.08: a playbook deleted elsewhere unmounts the dialog on the refusal.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | Over 500 clauses is not seeded on QA; it is shown by reading the code (t.03, t.04, t.06), not by a run. A proof row for it needs a 501-clause playbook. | no | t.06 |
