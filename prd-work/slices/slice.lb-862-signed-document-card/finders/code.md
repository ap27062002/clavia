---
finder: code
slice: slice.lb-862-signed-document-card
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | the signed-card check had to run after every hook VersionDocxView calls, not before it | an early return before `useVersionDocx`/`useState`/`useEffect` would skip calling them on the render where a document flips to signed without this view remounting (its `key` names the version, not the signing state), breaking React's hook order | fe:clavia/intake/VersionDocxView.tsx "if (showsSignedCard(doc, latest)) return <SignedDocumentCard" placed after every hook |
| code.2 | the design's card claims the signed copy is filed, where, and offers Open in Repository; nothing in the frontend (or the Repository import automation, per the book) can find that record today | building the design's exact "Signed and filed" text would assert a location nobody verified; LB-862's Q3 is open, so the card says only who signed and when, and Download PDF | prd/part-4-requests/legal-document/00-about.md "signed but not filed is a state that import does not have" |
| code.3 | Open in Word's existing `wordLabel` already reads "(read only)" for a locked version, by the same fallback `versionLocked` uses for a signed document's older drafts — but the design wants the button fully off, not just read-only | added `wordOffForSigned` beside `wordLabel` rather than changing `versionLocked`'s fallback, which other rules (the signing lock covering only the version sent) still depend on | fe:clavia/intake/versionDoc.ts "return typeof own === 'boolean' ? own : doc.locked === true \|\| doc.signing === 'out' \|\| doc.signing === 'signed'" |
| code.4 | the old-version line (`oldLine` in RequestPage.tsx) already says "Back to v{n}" for any older version; its exact JSX text is quoted by the book's screen page (K24) | kept the non-signed branch's JSX exactly as it was (`<>Back to v{latestI + 1}</>`), rather than folding it into a template literal, so the book's quoted source still matches | prd/screens/part-4-requests.md "screen.request-page.back-to-latest" |
| code.5 | VersionDocxView is shared by two call sites (RequestPage.tsx, RequestDocumentArtifact.tsx) with different `useDocumentFiles()` bindings (`download`/`wordBusy` vs `download`/`busy`) | both now pass `envelope`, `onDownload` and `downloadBusy` explicitly, so the card reads the same data and the same Download action in either pane | fe:clavia/artifact/viewers/RequestDocumentArtifact.tsx "onDownload={() => download(doc, ver)}" |
