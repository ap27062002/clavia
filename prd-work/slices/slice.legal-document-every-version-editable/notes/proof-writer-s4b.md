# S4 write-proofs notes, round b: proof-writer-lb561-s4b (LB-561)

Written from the book, the 2026-11-11 PM answers (LB-561 "1A", "2A", "3B", "4A", "8B", "9B") and chg.md section 3. No code, plan or brief read.

## New draft rows (5)
- proof.an-empty-docx-adds-nothing-and-says-why: add.r.a-versions-editable-doc-cannot-be-made + add.r.a-failed-add-removes-what-it-made (stored file removed, person told; the doc-removal step waits on o.06 and is said so in the setup).
- proof.only-legal-and-priya-while-submitting-add: add.r.who-may-add (Priya at submit, Ana; Sam the stakeholder and Priya after submit refused, one call forged with Ana's name).
- proof.a-delete-is-refused-while-a-copy-cannot-be-erased: delete.r.refused-until-every-copy-can-be-erased (an old Acme MSA with no editable doc still deletes).
- proof.a-closed-tab-after-editing-v1-asks-at-the-next-open: edit-in-place.r.restart-approval-after-a-closed-tab.
- proof.ben-edits-v2-and-v3-in-word-one-line-each: edit-in-place.r.a-word-edit-line-per-version.
States table: screen.request-form added (4 rows); screen.request-page cells name the new rows.

## Rewritten to draft (5)
- proof.an-edited-v1-leaves-as-it-stands: the signing send is now of v1, the edited older version (8B); the envelope reads 'eighteen months'; v1 and v2 locked after.
- proof.a-word-session-on-v1-refuses-sending-v3: the send after the session closes is now of v1, not v3, and is taken though v1 is not the newest.
- proof.a-delete-erases-every-versions-doc, proof.a-delete-removes-each-versions-word-file, proof.deleting-the-nda-takes-its-threads-and-keeps-the-email: setup now says the row runs only once the erase call is proven (o.06); until then the delete is refused (9B).

## Not turned into an exact result
- The words of the add's failure message and of the who-may refusal are not in the book; rows check that a message names the file, says it could not be added and gives a reason ("no text" for the empty file), and that a refusal carries a reason.
- The add path "doc made, then the version write fails or loses a race" cannot be caused on the test tenant without breaking a platform call; only the empty-file path is tested. The doc-removal step is not tested until o.06.
- proof.a-delete-takes-the-runs (request-doc-playbook feature, agreed) deletes an NDA added through the app; once this feature ships that delete is refused until o.06. Not edited here (another feature's row); its writer should gate it the same way.
