# Hard parts: slice.lb-1204-a-version-on-a-deleted-document-is-refused

1. **A gone row looks like no document asked for.** The row read gives an empty `doc`, the same as a call with
   only a requestId. The check keys on the `documentId` the caller sent, not on the row, so only a call that named
   a document is refused as deleted.
2. **Order.** The check sits before the intoLiveDoc and which-request refusals and after the .docx and who-may
   checks, so the .docx rule ("a .pdf sent for a deleted document is refused as a .pdf") still holds.
3. **Standard flag on QA.** Add was packaged as standard on QA; it was cleared with the helper before the save
   and must be checked again before any later deploy, as imports flag it again.
4. **Testing as legal.** Test runs run as a non-legal user and are refused by the who-may check, so the refusal and
   the happy path were checked in the browser as the legal test user.
