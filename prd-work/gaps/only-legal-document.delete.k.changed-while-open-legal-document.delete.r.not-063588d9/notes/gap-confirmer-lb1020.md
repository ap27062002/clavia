# gap-confirmer-lb1020

## Rows
- missing-action:legal-document.delete: dropped. The delete lives under inventory action legal-document.change (Legal Document | Change v26, op delete; n_cmtGone, n_docGone), started from screen.request-page.do-delete-doc. The full list's drop still holds.
- seed:f-2026-11-21-a-deleted: confirmed as rule-differs on legal-document.delete.k.changed-while-open, slice.legal-document-delete, feat.intake-work.scope.tabs, normal.

## What the code does after a delete (origin/main)
- doDeleteDoc (fe:clavia/intake/RequestPage.tsx) awaits changeDocument, which throws on !result.ok, then calls refresh(legal_document, legal_activity, legal_comment, legal_request).
- refresh = useRefresh: queryClient.invalidateQueries on reads of those objects. The gated read Legal Intake | List Documents (6ae7293d2d67f044dba6168a, v24) is registered for legal_document through readsFrom on mount, so it IS re-read. The book's literal "reloads its document list" is met.
- Nothing removes the deleted id from what the tab shows. The tab draws docList(docs), and docs come only from that read's rows. So the document goes only if the re-read leaves it out:
  - v24 reads the store with properties_requestId EQUAL and properties_removed NOT_EQUAL true (not the analytics store). v26 hard-deletes the row by id, so a fully consistent read leaves it out. QA's R-20 says the row came back, which points to the store answering the read before the delete is seen (read-after-delete lag). The code cannot prove that; a live check (network panel: does the List Documents answer after the delete still hold the id?) would.
  - A failed re-read keeps the old rows, deleted one included, under an error line: docsView returns kind list with a reason when rows?.length.
- Fix direction for the devs (not decided here): drop the deleted id from the shown rows once the delete answers ok, and/or re-read until the id is gone.

## Book work
- legal-document.delete.k.changed-while-open says "n/a" and states a mechanism (reload) as the guarantee. The mechanism is built; the outcome is not guaranteed. The row could say the outcome: once the delete answers ok, the document is gone from the tab even if a re-read still returns it or fails.
- The same miss likely sits on every "the page reloads its list after <action>" case row on hard deletes (legal-request.delete navigates away first, so it is safe; comments, emails, repository documents worth a look).

## Ids I could not place
- none
