---
finder: code
slice: slice.lb-1151-a-gone-playbook-keeps-its-way-back
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | the gone and failed-read pages are drawn by PlaybookArtifactLive before any playbook exists, so the header's close (doClose, built inside PlaybookArtifact from the editor's props) is out of reach there | the fix must share the close, not copy it: a second copy of "close, then go to /playbooks or Home" would drift from the header's, and the book says Back to Playbooks does exactly what Close does | fe:clavia/artifact/viewers/PlaybookArtifact.tsx "if (open.fromList) navigate('/playbooks')" |
| code.2 | the link page (open.page) draws no Close and its lead is Back or Home, not Back to Playbooks; beside a chat there is no lead at all, only Close | the gone page must pick its buttons by the same leadButton and the same "not the link page" test as the header, or the link page would grow a Close the book does not give it | fe:clavia/artifact/viewers/leadButton.ts "{ label: 'Back to Playbooks', icon: 'back' }" |
| code.3 | the frame never checks the record, so the canvas stays open on a handle with no row; closing must clear the frame and leave the address, or the route that opened it draws the same gone page again | the close clears the store first and then navigates; a navigate alone would rely on the route-change close, and a close alone would leave /playbooks/<key> in the address | fe:clavia/artifact/artifactStore.ts "open: { artifact, vi: null, route, fromList, published, page }" |
| code.4 | a failed read (a dropped network, not a missing row) goes down the same path as a gone playbook | the header is drawn for both, so the person can leave either; neither page gets the name menu, Full screen or Edit with chat, since there is no playbook to act on | fe:clavia/artifact/viewers/PlaybookArtifact.tsx "This playbook could not be loaded. Check your connection" |
| code.5 | the book's rule canvas.close.r.a-canvas-opened-from-a-list-closes-back-to-the-list cites the header's own close line, which the shared close replaces | the open page keeps its "const doClose = () => {" line, now calling closeTo, so the quote holds | fe:clavia/artifact/viewers/PlaybookArtifact.tsx "onClick={doClose}>" |
