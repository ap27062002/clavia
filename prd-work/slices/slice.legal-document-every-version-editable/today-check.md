---
slice: slice.legal-document-every-version-editable
kind: today-check
checker: today-checker-lb561
made_at: 2026-11-11T12:00:00Z
status: done
skill_version: git:none files:e3b0c442
---

# Today check: every version of a request document is editable, with all the actions of the newest

Sample from `check.py --sample`: t.04, t.08, t.10, t.15, t.17, t.18, t.21, t.26, t.27, t.35, t.37, t.41 (12 of 48 claims).

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.04 | yes | yes | yes | Add _27 is the only Add on disk; the quote is a comment in n_vrec, but the code under it sets vs[-1].edits from editsSnap, and the snapshot call n_tlcei (POST /versions) runs before n_op/n_apply replace the text; RequestPage.tsx:3216 draws the line and SnapshotView reads the snapshot with no write |
| t.08 | yes | yes | yes | round 2, reworded claim: typesHere (RequestPage.tsx:1446) needs editWhy === null, which an older version never gets (latest: at === latestI); branches at :3240-3320 are SnapshotView when snapEdits (v=<n>e), the editable editor when typesHere, a readOnly LiveDocEditor when readsLive (:1451, non-legal, at === latestI only), else the Word preview or stored text/redline; both quotes found |
| t.10 | yes | yes | yes | grep of app/src for editWhy/editBlockedBy: RequestPage draws editWhy only at at === latestI (:3228); DocPlaybook:56 and DocAsk:82 pass the reason to the host as locked, shown as cannotWriteWhy in useReviewSession:216 and AskScreen:225; RequestDocumentArtifact:74 passes latest: true and its at is versions.length - 1 |
| t.15 | yes | yes | yes | undo.ts:49 webUndo reads readWebDoc(doc.artifactId) and POSTs /api/doc/<artifactId>/ops; engine.ts:90 builds it from the same doc as Apply; no version argument anywhere |
| t.17 | yes | yes | yes | LiveDocEditor.tsx:1850-1926 Show changes, Accept all, Reject all, Reject all Clavia changes live in the editor's toolbar bound to the one artifactId; the editor is drawn only at the newest (typesHere or readsLive, both need the newest); Accept and Reject are off for readOnly |
| t.18 | yes | yes | yes | requestDocuments.ts:191-195 openWord: an older version shows the toast and returns wordFile(d, v), the Download body, before window.open or openInWord is reached |
| t.21 | yes | yes | yes | the SharePoint _26 quote is a comment, but the code holds: SharePoint n_newv calls Add with intoLiveDoc: true; Add n_build sets out.intoLive = live, and n_vrec (lines 63-94) returns an update that keeps versions' length and currentVersion (versionN: cur) |
| t.26 | yes | yes | yes | Signing _16 line 149 sets locked: true on the document; RequestPage draws only the rqp-old You are looking at line (or the with-edits line) above an older version and the editWhy band only at latestI. Not a band above a version, but seen: the document row's signing chip (DocRow, RequestPage.tsx:666) in the left details list still says Out for signature / Signed whatever version is on show |
| t.27 | yes | yes | yes | Add _27 n_build lines 132-141: locked and signed refuses with the quote; out (and expired too, which the claim leaves out) refuses with 'Signers sign exactly v<n>', the version from the envelope |
| t.35 | yes | yes | yes | Approval _0 is the highest; the op list ends with the quoted replace and the 'op must be ...' refusal; grep of every WORKFLOW_DEFINITION for '.ap =', remove('ap'), ap.state = finds hits only in Approval _0; Add _27 rewrites versions with vs intact, keeping ap; app/src writes no properties.versions |
| t.37 | yes | yes | yes | legal_comment_4 has version (integer); Word Comments _25 quote is a comment, but its code (node n_w4ypr) sets version only on a created thread; a merged thread gets only replies, status, word, mentions or removed (lines 112-150); grep of all workflows for set('version' or properties.version' finds none |
| t.41 | yes | yes | yes | n_ocwmc line 46 returns the existing id (or none) on err, dropping a just-made id; Add n_jd7q2 stops only on the intoLive (Word) path; an upload with ok false goes n_55oei no -> n_xat1l no -> n_ew0au no -> n_vrec, where line 115 keeps the text (capped at 200000 chars) on the version |
