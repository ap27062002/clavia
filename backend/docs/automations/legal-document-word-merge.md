---
nebula: 3
slug: "legal-document-word-merge"
name: "Word and the page together: Word's text merged by paragraph"
summary: "LB-507 part 2: while Word has a request document open, Word's text is merged into the live doc paragraph by paragraph (Legal Document | Add), the page's own edits stay, and a paragraph both sides changed waits as a clash (Legal Document | Word Clash). Presence (Legal Document | Presence) says who is editing which paragraph."
entities: [{"kind":"automation","name":"Legal Document | Add"},{"kind":"automation","name":"Legal Document | SharePoint"},{"kind":"automation","name":"Legal Document | Editor Sync"},{"kind":"automation","name":"Legal Document | Word Clash"},{"kind":"automation","name":"Legal Document | Presence"},{"kind":"object","name":"legal_document"}]
planIds: []
updatedAt: "2026-11-06T16:00:00.000Z"
---
LB-507 (Apoorva Ankit, 5 Nov): after Open in Word the editor disappeared (part 1, the app, #391), and Word and the app
should stay in step "just like native Word" (part 2). Asked on the ticket, she chose (6 Nov) the short-delay merge with
paragraph clashes, plus names on the paragraph each person is editing; live typing with cursors is not planned.

## How Word's text comes back

1. Open in Word (`Legal Document | SharePoint` op open) makes the file and records `editorFile.liveRev`, the live doc
   revision the file was made from.
2. Editor Sync calls op sync. Word's text is taken in once the file has been quiet for 30 seconds (or on every change with
   the `mergeEveryChange` setting), and straight away when a closed session's file gets new text.
3. `Legal Document | Add` (`intoLiveDoc`) converts the file as for an upload (LB-506 `n_dxMd`) and merges it.

## The merge (Add `n_op`)

- **Base:** Word's text as last taken in, one entry per paragraph `{i: block id, w: hashes of its words, b, t}`, kept on
  `editorFile.wordBase` with the revision it belongs to. Since LB-514 SharePoint stores it when it makes the file. A file
  made before has none: its base is the live doc at `liveRev` (`GET /api/doc/<artifactId>?atRev=`), which the Doc API
  answers only for a named version's revision, else the page as it is when it has not moved since `liveRev`. A base whose revision is not `editorFile.liveRev` is never used, and a
  new file writes a fresh `editorFile`, so it starts over.
- **Words, not how they are written:** a paragraph is compared by its words: markup, escapes, list and heading marks,
  typographic quotes and spaces do not count. Tracked changes do count (LB-514): an inserted or deleted run is read with
  which it is, so Word's own tracked change, an accept and a reject are changes. A file made before LB-514 drew the marks
  as plain words, so on such a file (no `editorFile.revisions`) the page's paragraph still matches in any of three
  readings (all the words, changes accepted, changes rejected).
- **Lining up:** Word's markdown is split as the Doc API splits it (`MarkdownBlocks.split`); the longest run of unchanged
  paragraphs lines up first, and the rest of each gap pairs by likeness of words.

| Word | The page | Result |
|---|---|---|
| unchanged | anything | nothing written |
| changed | unchanged | Word's words on that paragraph (same id) |
| changed | changed the same way | nothing written |
| changed | changed otherwise, or (a file made before LB-514) holds Clavia's tracked changes | the page's words stay; a clash `{blockId, word, by, at}` |
| new paragraph | | inserted after its neighbour |
| took a paragraph out | unchanged | taken out |
| took a paragraph out | changed | the page's words stay; a clash with `word: ""` |
| changed a paragraph the page took out | | Word's words come back where it stood |

- Word's copy of a mark the page made comes back with a name and a time only; the page's own attributes (`data-by`,
  Clavia's `data-kind`) go back on it (LB-514).
- After the merge, `merge.inStep` says whether the Word file now holds every paragraph of the page; SharePoint keeps it as
  `editorFile.behind`, and the next Open in Word makes the file again from the page (`legal-document-open-in-word-catches-up.md`).
- Each write is its own guarded op (`ifRev`, `ifHash`). An op the Doc API refuses (someone typed in that paragraph a moment
  ago) keeps the paragraph's old base entry, so the next sync finds Word's change again and retries it.
- No version and no snapshot is made; the Activity line and `lastEdited` are Add's as before (LB-331, LB-493).

## Clashes

`editorFile.clashes = [{blockId, word, by, at}]`. A newer clash on the same paragraph replaces the older one; a clash
ends when its paragraph is gone or the page and Word agree on it. The page settles one with `Legal Document | Word Clash`
(`legal-document-word-clash.md`).

## What the request page needs (not built yet)

- While a document is open (visible tab only), every ~5 seconds: `GET /api/doc/<artifactId>?sinceRev=<rev>` answers
  `{revision, changed[], removed[]}`; read the changed paragraphs (`POST /api/doc/<artifactId>/read {mode:'blocks', ids}`)
  and update them in place, except the one being typed in. On `full: true`, reload but keep the caret.
- Take `wordMark` out of the editor's key (`RequestPage.tsx`), so a Word sync no longer redraws the editor. Then
  `sharepoint.mergeEveryChange` can be turned on.
- On a paragraph in `editorFile.clashes`: "Changed in Word by <by>" with Use Word's / Keep this, calling Word Clash.
- In the same loop: `Legal Document | Presence` op here with the paragraph the cursor is in, op leave when the editor
  closes, and names on the paragraphs it answers (`legal-document-presence.md`).

## Proof (orbit, 2026-11-06)

Offline: 27 cases of `n_op` and `n_wnext` against a stand-in Doc API (unchanged, Word edit, page edit, both, same change,
inserts in order and at the start, deletes, a paragraph the page took out, Clavia's marks, formatting-only, rounds with
the stored base, a refused write retried, likeness pairing, a table and a loose list, 400 paragraphs in 0.6 s).

Live, a throwaway "Mutual NDA" on RQ-1391 (deleted after), the Word side by editing the SharePoint file's
`word/document.xml` and uploading it over the file, the page side by guarded Doc API ops:
- Word changed the Term clause and added a paragraph while the page changed Governing Law: the next timer sync after
  the idle wrote Word's clause on the same block id and inserted the paragraph after it; the page's words stayed;
  `wordBase` at revision 3 with `liveRev` 3; the session closed.
- Both changed the Term clause: the page's words stayed and a clash held Word's words, by Naman; Word's deletion of a
  paragraph the page left alone was applied; the closed session answered `reopened`.
- Word Clash keep word put Word's words on the paragraph and emptied the clashes; on a later round the stored base was
  used, Word's change to another clause landed, a new clash was settled with keep page.
- One version throughout, no snapshot, `lastEdited` Naman; a comment added in Clavia still reached the Word file.

## Limits

- Orbit's scheduler starts Editor Sync about every 2 minutes whatever its interval (`legal-document-editor-sync.md`), so
  Word's text lands 30 seconds to about 2 and a half minutes after Word goes quiet.
- Text from the page does not reach a Word window that is already open (SharePoint locks the file); it reaches Word at
  the next Open in Word once nobody is in Word (LB-514).
