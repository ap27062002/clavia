# task-planner-lb561b: S5 update after the PM's LB-561 answers (2026-11-11)

For write-proofs:
- proof.a-delete-takes-the-runs deletes the Northwind NDA, whose versions each have their own editable doc. Under dec.2026-11-11.a-delete-is-refused-until-every-copy-can-be-erased (9B) that delete is refused while the platform erase call is unproven (today.md o.06), so the row cannot pass as written. Its setup needs a document with no per-version copy (stored before every version was editable, as the Acme MSA in proof.a-delete-is-refused-while-a-copy-cannot-be-erased), or the row must say it runs only once o.06 is proven, as proof.a-delete-erases-every-versions-doc now does.

For decide-cases / the book:
- The four no-build delete ripple rows (legal-document.delete~legal-comment.l.document, ~legal-request.l.main-document, ~legal-email.l.document, ~legal-email.l.attachment-document) are re-checked only on task:test-deleting-the-nda-takes-its-threads-and-keeps-the-email-stored, whose proof row is not run until o.06. They have no running re-check now.
- task:add-checks-who-may-add needs the server to tell the requester's submit calls from later calls. If nothing stored tells them apart, a new stored mark is a one-way door; no q. id exists for it yet.

Waits: waits on accepts q. ids only (check.py P10), so o.06 is written in each blocked task's cell and in section 6. The blocked tasks name q.legal-document-delete-when-a-copy-cannot-be-erased (answered 9B), the delete-erase question.

## Fix pass after size check round 1 (tasks-review-round-1.md), 2026-11-11

Count correction: the first pass added 18 tasks since the last passed plan (8 build, 10 test; 150 + 18 = 168), not 19 as the earlier report said.

This pass: 168 -> 170 tasks, range 89 to 297 (weigh.py --why), rows to cover 113 (build 90).
- f.1: task:add-checks-who-may-add now waits on q.legal-document-add-who-is-still-submitting; built now is only the caller and roles read with legal let through (every other caller still goes through, the question's default). New task:request-form-sends-its-papers-with-the-submit (code-app, waits on the same q.) covers legal-document.add.k.asker-still-submitting; a build task on Add could not take a fourth row (P08) and only proof.only-legal-and-priya-while-submitting-add proves who-may-add (P05). Both tests of that proof wait on the q.
- f.2: new task:docusign-sends-the-version-picked-and-refuses-a-comparison (DocuSign v12): refuse a comparison, send exactly the version picked (latest not a comparison when none named), every version's Word session checked before the envelope. For write-proofs: no proof row runs DocuSign itself (both signing proofs call Signing by hand).
- f.3: part (a) of task:add-removes-what-a-failed-add-made is unproven (ev.c2-size-check-file-removal.1); its first step finds or proves a file-remove call without a destructive tenant call; a probe is left for the build, approved by Sujal Aggarwal. The removal parts of task:test-an-empty-docx-adds-nothing-and-says-why-stored are not run now.
- f.4: task:test-a-delete-takes-the-runs-stored/-screen are NOT RUN NOW, blocked on o.06, waiting on q.legal-document-delete-when-a-copy-cannot-be-erased; write-proofs must restate proof.a-delete-takes-the-runs (feat.request-doc-playbook-ask) for 9B.
