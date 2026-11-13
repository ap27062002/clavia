# S4 write-proofs notes: proof-writer-lb561-s4 (LB-561)

Written from the book and chg.md section 3 only. No code, build plan or brief read.

## Rows
- 14 new draft rows for the 20 slice rules that had none (proofs.md, after proof.a-delete-removes-each-versions-word-file).
- legal-document.reclaim-as-version.r.sending-for-signature-is-refused-while-a-session-is-open added to the proves of
  proof.a-word-session-on-v1-refuses-sending-v3 (its setup already holds a live session while the send is called).
- All 23 earlier draft rows and the 14 new ones name a feat.every-version-editable.scope.<x> id, so
  `feature_proofs.py check/agree --feature feat.every-version-editable` reaches them (37 rows).
- Fixed for S3's sentences: proof.an-edited-v1-leaves-as-it-stands (signature now sends v2, the newest, edited);
  proof.accept-all-on-v1-leaves-v3s-marks (Clavia's change now made through New Chat, which proposes into the newest).
- ev3.01 to ev3.05: already in the rows (the signing call names only the document and version; five people's notices
  and mails counted; untouched approved v3; redline version count before the open; second save on v2). Re-checked.
- States table: screen.home-screen added; request-page and request-doc-playbook cells name the new rows.

## No row (waits on an open question, or removed)
legal-document.add.r.a-versions-editable-doc-cannot-be-made, legal-document.open-in-editor.r.the-band-names-the-version,
legal-document.open-in-editor.r.the-page-re-reads-while-word-has-the-file (unknown);
legal-document.save-version.r.save-as-version-freezes-the-live-doc (removed).
Rows avoid what open questions hold: no count of run records per version (q.legal-document-run-playbook-one-contract-per-version),
no Word-edit Activity line counts (q.legal-document-word-edit-line-per-version), no band words for a non-newest version,
no closed-tab case (q.legal-document-restart-approval-on-tab-close), only a lawyer adds (q.legal-document-add-who-may).

## Skill problems (for the line session to file; this writer may not run skills_todo.py here)
- feature_proofs.py finds rules by the action's home feature; no action is homed in feat.every-version-editable, so
  P20 reads 0 with no row at all (already product-book #242). The slice list from prove's slice_proofs was used instead.
