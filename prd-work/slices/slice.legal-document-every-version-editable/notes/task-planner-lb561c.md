# task-planner-lb561c (S5 update, 2026-11-11)

Carried in: Sujal Aggarwal's three answers (dec.2026-11-11.the-submit-run-adds-the-askers-papers, dec.2026-11-11.the-next-open-ask-is-a-mark-on-the-version, dec.2026-11-11.a-request-delete-is-refused-until-every-copy-can-be-erased), signing following LB-595, and the kept-comparison remake deferred to slice.legal-document-comparison-editable (decision review rv7.01).

For the people who come next:
- write-proofs: proof.ana-sends-edited-v1-from-the-send-dialog types into the kept comparison 'Northwind MSA — v1 vs v2' and expects no read-only line. This slice makes no editable doc for a comparison (legal-document.add.k.version-that-is-never-a-doc). That part passes only if the comparison is the MSA's newest version, which has the row's live doc. Otherwise it needs slice.legal-document-comparison-editable.
- write-proofs / build: proof.only-legal-and-priya-while-submitting-add says no Legal Document | Add run exists as Priya for a submit. Create Request v7 calls Add with a CALL_WORKFLOW today. If the platform counts that child run as a run of its own, the submit run has to make the papers itself (task:create-request-makes-the-askers-papers-in-its-run).
- The gated undo has to erase each paper's editable doc, so it is blocked on o.06, like part (b) of task:add-removes-what-a-failed-add-made. Both tests of the proof wait on it.
- slice.legal-request-delete: the request-delete refusal is planned here (task:delete-request-refuses-while-a-copy-cannot-be-erased and task:delete-request-reads-every-document-before-the-refusal). Re-check it there, don't build it twice.
