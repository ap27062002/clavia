---
finder: code
slice: slice.request-page-doc-menu-one-void
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | the removed item was the only void that did not go on to a new version; Void and Edit voids, then opens the file chooser, so a person who only wants to stop the signing must cancel the chooser and is left on "Voided. Choose the new version" | the envelope is voided either way, but the words now read as an edit; written as finding F-2026-11-16-6d23d8 for the PM, not changed here | fe:clavia/intake/RequestPage.tsx "toast.success('Voided. Choose the new version'" |
| code.2 | the two voids had different who-may checks: Void signature request used mayManageSigning, Void and Edit uses canWorkRequest; dropping one could have narrowed who may void | canWorkRequest is the assignee or a legal admin, the same circle, so nobody loses the void; checked in members.ts | fe:data/members.ts "return isLegalAdmin(me)" · fe:clavia/intake/RequestPage.tsx "...(d.signing === 'out' && canWorkRequest(signedIn, r.assignee_user_id)" |
| code.3 | the two voids had different show conditions: Void and Edit needs `d.signing === 'out'` and a live envelope carrying the document, the removed item needed the newest envelope carrying it to be live; a row whose signing flag lags its envelope may show no void at all now | the same live envelope feeds both today, so on UAT's out-for-signature requests Void and Edit shows (RQ-2097); a lagging flag would be a separate bug | fe:clavia/intake/RequestPage.tsx "const e = liveEnvelopes(r.envelopes).find((x) => x.docs?.some((y) => y.documentId === d.id))" |
| code.4 | VoidDialog is shared; removing the item's state must not remove the dialog Void and Edit opens | only the `voiding` state and its render went; Void and Edit's `voidEdit` render still mounts VoidDialog | fe:clavia/intake/SigningDialogs.tsx "document's Void and Edit, which goes on to the new version once it is voided." |
