---
finder: book
slice: slice.repository-upload-progress-close
status: done
---

# Hard parts found by reading: book

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| book.1 | the same Close in the card's corner hides the card while any file is checked and drops the failed files for good once the batch is done, and nothing on the card says which; a Close pressed as the last file finishes drops failures the person never saw | the meaning flips at a moment the person cannot see, and the drop cannot be undone (no Retry after it) | screen.repository-upload-progress.close · legal-repository-import.r.progress-is-one-card-per-batch |
| book.2 | "so no failure is missed" rests on the closed card coming back, but the card and its lines are held only in the page's memory until the page is left; a person who closes the card, then reloads or leaves, never sees the failures and cannot retry them | Close is the act that makes the card invisible while it still has failures to show, and the book holds nothing on the server to bring them back | legal-repository-import.r.progress-is-one-card-per-batch · legal-repository-import.r.where-a-not-added-line-is-held |
| book.3 | Close's row says it only hides the card while files are checked "a retried one included", but Retry and Retry all close the card for good, so there is no card to Close while a retried file is checked | the control's text names a state the card is never in; a build or a proof written from it tests nothing | screen.repository-upload-progress.close · legal-repository-import.retry.r.retry-is-a-new-attempt-from-the-start |
| book.4 | Close on a finished card "drops the failed files", but the book says each not-added import was erased on the server at once and started-by is cleared at Not added; what Close drops on the server, and how it finds the uploader's lines, is not said | the code needs a server call (ack) found by the uploader's id; the book's keep rule leaves nothing for it to find | legal-repository-import.r.a-file-not-added-keeps-nothing · legal-repository-import.f.started-by · legal-repository-import.keep.until-checked-then-with-its-document |
| book.5 | the card's key rule says where focus goes after Retry, Retry all or Skip, and its Tab order never reaches Close; where focus goes when Close takes or hides the card is not written (d.02) | Close is the one control that can hide a card that comes back later, so focus has to leave and later return to a card that reappears | legal-repository-import.retry.r.focus-after-a-retry |
