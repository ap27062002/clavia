---
slice: slice.legal-document-every-version-editable
kind: notes
by: hard-part-judge
---

# Hard-part judge notes for the case decider (second pass)

I added 24 `other` rows to section 7 (answer `todo`) and one question to section 8
(q.legal-email-attachment-keeps-the-words-sent). Each row's reason names its hard part in hard-parts.md.
I changed none of your answers. These are the answers a hard part changes or touches.

## Answers to change

1. **legal-document.save-version~legal-document.l.request** and **legal-document.save-version~legal-activity.l.request**
   (hp.save-version-still-named-as-a-source). The reasons say "Save version still adds the next version from the newest".
   But Save as Version was removed on 2026-11-03 (dec.2026-11-03.save-as-version-is-removed), and the save-version page
   has `status: removed`. Versions come from an upload alone (legal-document.edit-in-place.r.typing-into-an-older-version-makes-no-version).
   Keep the answer `keep`, but reword the reason: the action is removed, nothing calls it, and the request is not written.
   This also settles your note 1: there is no per-version doc rule for Save version because it has no caller. The book text
   (feature scope.saving and dec.2026-11-10.every-version-stays-editable-when-saved) is sent out of slice for write-prd.
2. **legal-document.delete~legal-document.l.artifact** (hp.delete-stops-after-some-erases). The cascade answer stands.
   Its reason should also say that each version's working Word file goes in the same run
   (dec.2026-11-11.a-delete-removes-each-versions-word-file). That file has no link row (your note 3), so it is
   carried by the new row legal-document.delete.k.erase-stops-part-way. That row also carries the erase order (your note 4).
3. **legal-document.run-playbook~legal-document.l.contract** (hp.cards-and-runs-follow-their-version). The stored contract is
   one per reader, document and playbook. A run on v2 updates the contract a run on v1 wrote, as an upload-then-run does today.
   So "the last run of the version on show" (o.03 default) must come from the page's own memory, kept per version. Today it is kept
   per document (fe:clavia/intake/DocPlaybook.tsx "one review per document, kept while the page is open"). The answer `keep`
   stands. Add this to the reason, so the build does not read the default as a change to the stored key.
4. **legal-document.open-in-editor~kind.legal-document-editor.sharepoint** (hp.word-sessions-open-at-deploy). The answer stands.
   It now carries a proof: a session opened before the deploy, with a version uploaded after it, brings its words back into
   its own version. Today the sync refuses a file older than the newest (findings:findings.md "older than the newest version, so it is not brought in").
   So "nothing on the row must change for it" is true of the row, but not of the sync's guard. Say so.
5. **legal-document.add~legal-document.l.request** (hp.failed-doc-falls-back-to-cut-text). Today Add adds the version with
   text cut at 200,000 characters when the doc fails (be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_27.json
   "if (!docOk && txt) version.text = txt.take(200000)"). The o.02 default removes that fallback. The answer `keep` stands.

## Rows to answer, with what each hard part found

- Rows naming a one-way question that is already decided: legal-document.edit-in-place.k.word-edit-line-per-version,
  legal-document.delete.k.erase-stops-part-way and legal-document.delete.k.run-contracts. Answer them from those decisions.
- legal-document.download.k.what-left-is-recorded waits on the new one-way question. Its default is keep today.
- legal-document.download.k.signing-an-older-version: the PM answered that only the latest non-comparison version is sent
  (q.legal-request-signing-where-and-what-may-be-sent). So the download rule's "sends for signature an older version"
  can only mean the newest. I expect `keep`.
- legal-document.reclaim-as-version.k.envelope-before-refusal: the refusal is decided. Only its order is wrong, because real signers
  get the envelope first. If your answer's reason uses a door word ("send"), C09 makes it one-way. Then name
  q.legal-request-signing-where-and-what-may-be-sent, or the question that decided the session refusal.
- legal-document.reclaim-as-version.k.old-version-file-sync-fails: today a failed sync refuses the send. One broken older-version
  file now blocks signing for good. If you answer anything other than keeping today's refusal, it is a one-way door (the send reaches real people). Ask it.
- The other rows are build cases of rules already in the book. Answer each from its rule, and the proofs in hard-parts.md say what must be shown.

## Out of slice (for review-pack, not for you)
slice.legal-request-delete, slice.legal-document-comparison-editable (4 hard parts), slice.legal-intake-after-turn-version-docs,
slice.legal-document-delete-erases-uploaded-files, slice.legal-request-signing-in-the-document-menu,
slice.contract-copy-of-request-documents, slice.legal-email-what-changed-book-page,
slice.legal-document-upload-keeps-numbering-and-marks, slice.legal-comment-request-page-thread-limit,
slice.legal-document-every-version-editable-book-saving-scope.
