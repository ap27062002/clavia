---
slice: slice.legal-repository-import-another-sign-in-sees-no-card
bug: bug.another-sign-in-false-cancel
finder: finder-b
angle: by step kind
kind_of_miss: a page reads a server answer from one sign-in's view only, with no rule for a browser now signed in as someone else
---

In my words: a tab keeps reading the server on a timer, or keeps state in the browser, and the book writes only what the first person sees. When the same browser is signed in as someone else part way through, the server answers from the new person's view. That answer can be empty, or say "not found" or "not allowed", and the page takes it to mean "cancelled", "deleted" or "gone".

Walked: every rule that reads again on a timer or poll, every "deleted / gone / in another tab" rule, every rule that gives an empty or zero answer a meaning, and every rule that keeps state per tab or in the browser.

| place | why it may be the same miss |
|---|---|
| legal-repository-import.r.cancel-adds-nothing | the bug's own home: the card's cancel-elsewhere reading is the only meaning the page gives a status with none of the uploader's files; the new rule covers another sign-in only for this card |
| legal-repository-import.r.the-upload-notice | the notice shows "when a batch ends while its uploader is on any page or tab". It says nothing about a tab whose browser is now signed in as someone else. Ravi could get Priya's "Upload process completed · Check status", or a status link to a card he may not see |
| legal-repository-import.r.hiding-the-card | the hidden state lasts "until the batch ends" or a reload. There is no rule for the tab's state once another person signs in before the batch ends: does Ravi's reload show Priya's card again? |
| legal-repository-import.r.the-card-shows-on-the-list-only | "the card shows again, as it now stands, when they come back to the list", read for the uploader only, with no case for coming back to the list under another sign-in |
| legal-repository-import.r.the-finished-card | the finished card "stays until the uploader closes it". There is no rule for a finished card left in a tab now signed in as someone else, whose status read shows none of the files |
| legal-repository-import.r.where-a-not-added-line-is-held | not-added lines and retryable files are kept in the page's memory "until the card is closed or the page is left". A sign-in change in another tab does neither, so Ravi's session could press Priya's Retry |
| legal-repository-import.r.progress-is-one-card-per-batch | the card reads its progress (time left, step, bar) on a timer from a status that answers per sign-in. There is no rule for a progress read that now answers as another person |
| legal-repository-import.r.upload-details-closes-only-by-close-or-retry | Upload details stays open until Close or Retry. Nothing says what it shows when its next read answers as another sign-in |
| legal-repository-document.download-group.r.nothing-ready-says-so | it reads an empty answer as "each one was deleted or erased since the list was drawn" and shows "Nothing to download yet." Under another sign-in, an empty answer can mean "not allowed" instead |
| legal-repository-document.delete.r.a-gone-document-refuses-what-an-open-page-sends | an open page's save, download or second press that comes back "not there" is read as deleted ("This document was deleted"). A not-found answer for a new sign-in would read the same |
| legal-repository-field.edit.r.a-save-on-a-document-that-is-gone | a save that finds no document is read as "the document is gone". There is no case for a tab now signed in as someone who may not see it |
| legal-document.download.r.a-refusal-is-shown-as-it-comes | its example legal-document.download.x.a-deleted-document-shows-the-reason has "deleted in another tab after this page loaded". The same tab under another sign-in has no rule |
| legal-document.edit-in-place.r.others-saved-words-reach-the-page | the page takes in others' paragraphs about every 5 seconds while the tab is in view. There is no rule for those reads once the browser is signed in as someone else, whose unsaved typing is the first person's |
| legal-document.edit-in-place.r.the-page-asks-for-a-sync-while-word-is-open | it asks for a sync every 2 seconds and reads the paragraphs that moved. That is one sign-in's view only, with no case for a sign-in change part way through |
| legal-document.edit-in-place.t.names | "who is where is read every 5 seconds". The names and cursor shown for "the reader" assume one sign-in per tab |
| legal-document.open-in-editor.r.the-page-re-reads-while-word-has-the-file | it reads the request's documents and comments again on focus and once a minute. If the new sign-in may not see the request, that answer has no meaning written |
| legal-document.r.a-signed-document-shows-a-card-not-a-preview | "Filing in the Repository…" is read again every few seconds. There is no rule for an empty or refused filing status when the browser is now someone else |
| legal-document.reconnect-editor.r.a-pause-shows-a-popup-with-instructions | the popup shows "a legal admin" or "anyone else" different steps, and Check again runs a catch-up. The role is read once, with no rule if the sign-in changes while the popup is open |
| legal-comment.sync-comment.r.with-the-clavia-pane-open-comment-changes-reach-word-in-seconds | it compares Word's comments with Clavia's threads every 2 seconds. The thread list the server answers depends on who is signed in, and a missing thread could be read as a delete and carried to Word |
| legal-comment.sync-comment.r.dismissing-a-word-tag-prompt-keeps-the-mention | the Dismiss is kept "for this reader (by user id), in this browser", a value in the browser keyed by person. Nothing says how it behaves for the next sign-in |
| obj-lb-playbook.r.the-comments-panel-says-a-read-failed | the panel reads again every 30 seconds and treats any answer that is not success as failed. A refusal for a new sign-in that may not comment gets no wording of its own |
| obj-lb-playbook.r.the-comments-panel-shows-the-version-on-view | the 30-second read of threads for the version on view assumes the same reader. There is no case for a reader whose access changed because the sign-in changed |
| obj-lb-playbook.r.send-to-clavia-sends-the-thread-into-the-open-chat | "whether this navigation's brief has gone already" is kept in this tab's sessionStorage, which a sign-in change keeps. The next person could find it marked as sent, or have it sent as them |
| obj-lb-playbook-clause.r.another-writer-shows-once-nothing-is-unsaved | the sheet reads the clauses again when the store says they changed. Typing left from the first sign-in is saved "field by field" under whoever is signed in now |
| obj-lb-playbook.lb-playbook-archive-delete.r.a-save-after-a-real-delete-is-refused | "the owner's second tab" saves after a delete and the refusal is read as deleted. A refusal because the second tab is now someone else would read the same |
| obj-lb-playbook.lb-playbook-archive-delete.r.a-confirmed-delete-goes-out-at-once | the delete "goes through the browser's queue, so a sign out waits for its answer". Only sign-out is covered, not a sign-in as someone else in another tab while the delete is queued |
| skill.edit-skill.r.a-skill-that-is-gone | its example skill.edit-skill.x.deleted-in-another-tab reads a missing skill as deleted. A not-found answer for another sign-in (skills are per author) would show the same "gone" words |
| skill.delete-skill.r.a-skill-already-gone | "That skill is gone. It may have been deleted." gives one meaning to an empty answer, which could also come from a browser now signed in as someone who is not the author |
| canvas.r.the-frame-never-checks-what-it-points-at | the frame is kept per tab and the panel asks for the record when it draws. It names "a record that is not there" and "a record this person may not see" but not a person who changed part way through |
| canvas.set-width.r.each-tab-keeps-its-own-width | width is kept per tab, in browser state. There is no rule for whose setting it is once another person signs in |
| canvas.set-expanded.r.each-press-flips-what-is-on-screen | another tab "keeps its own" expanded state. The same per-tab browser state has no rule for a sign-in change |
| chat-thread.r.the-lists-are-read-again | the rail and History lists are read again on focus and on writes. There is no rule for focus coming back to a tab whose browser is now signed in as someone else, whose open conversation is the first person's |
| legal-request.legal-intake-update-draft.r.the-draft-is-pushed-beside-the-chat | the open card "reads the row again" on each accepted call. A draft card left open in a tab now signed in as someone else has no rule |
| legal-request.r.every-wait-shows-the-working-card | "a failure the card is not on screen for (the pane shut, another tab) is the toast". The wait's answer is read for one sign-in only |
| q.obj-lb-request-another-writer-changes-it-while-open | the open question covers another writer, not the same tab under another sign-in. A request page's next re-read may answer not found, which reads as deleted |
| screen.rail.sign-out | "What the app keeps in the browser stays" (dec.2026-11-14.sign-out-keeps-every-browser-value). Every value kept per tab or browser then meets the next sign-in, and no rule says which values are per person |
