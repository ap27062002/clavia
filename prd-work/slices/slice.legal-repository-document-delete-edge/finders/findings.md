---
finder: findings
slice: slice.legal-repository-document-delete-edge
status: done
---
<!-- Hard parts found by reading prd-work/findings.md for the touched things and the things
     linked to them. -->

# Hard parts found by reading: findings

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| findings.1 | The Repository's one page component already leaked state across a document switch once: `RepositoryDocumentPage` serves every `/repository/:documentId`, and a route change with no click on the page (Back/Forward, or the switcher picked by keyboard) kept an open custom-field editor and its draft mounted, saving it onto the next document; a mouse click on the switcher happened to close it first. | This slice's "opens a document" trigger is exactly that kind of route change, and it is paired with tearing down the toast's Undo state (owned by whatever component is on screen, per code.1/code.2). The same class of bug that let an editor's draft survive a switch with no click can just as easily let the delete toast, or the module-level "send now" hook that must fire on it, survive (or fail to fire) across the same kind of keyboard-driven or programmatic navigation this slice did not test with an actual mouse click. | findings:findings.md "A custom-field editor left open survived a document switch and saved its draft onto the next document." · findings:findings.md "A mouse click on the switcher closed it first (`usePopover`'s outside `mousedown`)." |
| findings.2 | The Repository's own screen page defers both its keyboard behaviour and its message timing to Intake by citing Intake's rows, but a book-level finding records that Intake's own screens page has no row for either: "The Repository points at Intake for keyboard use and messages, and part-4 has no row for either." | This slice's "leaving the page sends it" and "gone for good once the message goes" rules both rest on knowing precisely how Intake's message with Undo behaves (so the Repository can "copy" it); with no row on Intake's own page to point at, the only source for that behaviour is a single code comment in an unrelated Intake component (see book.3), not a decided, numbered rule either part of the book commits to. | findings:findings.md "The Repository points at Intake for keyboard use and messages, and part-4 has no row for either" |
