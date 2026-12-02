# Cases: slice.lb-1204-a-version-on-a-deleted-document-is-refused

| case | answer |
|---|---|
| happy path, a new document | unchanged: a requestId and a file make a document (RQ-2803, 2026-12-01, two uploads on v55) |
| happy path, a new version | unchanged: a live documentId gets the next version (RQ-2803's document went to v2 on v55) |
| linked thing gone: the row is deleted | refused, "that document was deleted", code document_deleted; no version, no document, no line (RQ-2803, 2026-12-01) |
| linked thing gone: the row is marked removed | refused the same way (the old check, kept in the same line) |
| bad input: a file that is not a .docx | the .docx refusal still comes first |
| not allowed | the who-may refusal still comes first (test runs as a non-legal user get it) |
| empty input: no request and no document | unchanged: "which request? …" |
| a Word sync (intoLiveDoc) on a gone document | refused as deleted, before "intoLiveDoc needs the documentId of a document" |
| ownDoc on a gone document | unchanged: that op answers in its own step before this one |
| two people at the same time | a delete that lands after this check is the lost-race case the run already handles (lost-race) |
| a step fails half way | nothing is written before this check |
| part way: callers already holding a documentId | they get the new words instead of the which-request sentence; the answer's shape is the same |
| history | no row: a refused call writes nothing |
| screen | the Upload v<n> dialog shows the reason in its red step with Try again and Close (PM rule an-upload-shows-the-working-card, unchanged) |
