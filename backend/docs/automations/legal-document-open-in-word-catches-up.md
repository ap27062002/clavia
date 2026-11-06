---
nebula: 3
slug: "legal-document-open-in-word-catches-up"
name: "Open in Word catches up with the page, and tracked changes are Word's own both ways"
summary: "LB-514: a re-open makes the Word file again from the page when the page has words Word lacks (after reading Word's unread text), every mark goes to Word as a real tracked change, and an accept, a reject or a new tracked change in Word comes back to the page."
entities: [{"kind":"automation","name":"Legal Document | SharePoint"},{"kind":"automation","name":"Legal Document | Export"},{"kind":"automation","name":"Legal Document | Add"},{"kind":"object","name":"legal_document"}]
planIds: []
updatedAt: "2026-11-06T16:00:00.000Z"
---
LB-514 (Apoorva Ankit, 6 Nov): "The changes made into the doc should reflect when it is opened inside word, when tracked
changes are on then as tracked changes otherwise as untracked changes." On the ticket she confirmed the four answers
Harshal Kotti proposed:

1. Edits made in the app while someone has the document open in Word reach Word at the next open, after everyone closes
   it. The band says "Changes made here reach Word after everyone closes it."
2. Every tracked change, a person's or Clavia's, shows in Word as a tracked change with its author and time. Edits made
   with tracking off show as plain text.
3. An accept or reject done in Word settles the change in the app too. An open tracked change in Word stays a tracked
   change in the app, with its Word author.
4. If Word has edits the app has not read yet, they are read first, then the file is rebuilt, so nothing typed in Word is lost.

## What was wrong (orbit, 6 Nov, before this change)

Reproduced on a throwaway document on RQ-1391:

- A second Open in Word reused the file made at the first one (`editorFile.liveRev` 1, the live doc at 4): none of three
  page edits were in it.
- A Word copy made from the page drew the marks as coloured strike and underline with no author or date, so Word's
  Review › Accept / Reject could not see them.
- A tracked change made in Word was dropped: the merge (LB-507) read a Word paragraph in three ways (all words, changes
  accepted, changes rejected), and the rejected reading of a Word tracked change is the old paragraph, so it counted as
  unchanged. `liveRev` still moved, claiming the file was in step with page edits it did not have.
- An accept or a reject in Word could not have come back: the sync's `textHash` hashed only the visible words, which an
  accept leaves the same, and the merge took the accepted words for the same paragraph.

## How it works now

**Open in Word on a document whose file is already in SharePoint** (`Legal Document | SharePoint` op open):

1. A session is live (someone opened it and it has not closed on idle): the caller joins it as before, and the answer
   carries `behind` (the file does not have every word on the page yet).
2. Nobody is in Word and the document is not read only: SharePoint first runs its own op sync (`n_bsync`), which takes in
   any Word text not read yet, then reads the document, the live doc and Word's copy's tracked changes (`n_bdoc`,
   `n_bout`, `n_bdl` → `n_bstr` → `n_brev`) and decides (`n_bdec`).
3. The file is behind when the last merge kept page words Word does not have (`editorFile.behind`, from Add's
   `merge.inStep`), when the live doc moved since the file was in step (`liveRev`), or when a file made before LB-514
   shows the page's marks as plain words.
4. Behind: the file is made again from the page through the first open's own path (Word Comments write → Export) and
   uploaded over the same file, so its id and link stay. The answer is `action: "rebuilt"`. A fresh `editorFile` records
   `revisions: true`, `liveRev`, the page as the file was made (`wordBase`, for the next merge) and the clashes still open.
5. Not made again, opened as it is with `behind: true`:
   - the sync could not bring Word's text in (nothing typed in Word may be lost);
   - Word's copy has tracked changes the page does not have, so a copy made from the page would lose them
     (`editorFile.rebuildError` says how many and which). On orbit, 6 Nov: 8 documents, mostly uploads read before
     LB-506 (which accepted a counterparty's tracked changes), for example Dummy_MSA_Redlined with 44;
   - SharePoint did not take the new file (Word still has it open): `rebuildError` says so and the next open tries again.

**The Word file** (`Legal Document | Export` as Word): every `<ins>`/`<del>` mark is a `w:ins`/`w:del` with its author
(the mark's name, "Clavia" for Clavia's) and date. Words typed with tracking off have no mark and go in as plain text.

**Coming back from Word** (`Legal Document | Add`, `intoLiveDoc`, see `legal-document-word-merge.md`): a paragraph is
read with its marks, so an accept, a reject or a new tracked change in Word is a change. A file made with real
revisions is compared exactly; Clavia's marks no longer force a clash there, because Word showed them. Word's copy of a
mark the page made gets the page's own attributes back (who by id, Clavia's kind). The sync's `textHash` (`r2:` prefix)
counts revisions; a hash stored before is compared the old way, so the change does not look like a Word edit on its own.

## What the request page needs (not built)

- The band "Changes made here reach Word after everyone closes it." while a session is live and the file is behind: the
  Open in Word answer's `behind`, or `editorFile.behind`, or the live doc's revision later than `editorFile.liveRev`.
- `editorFile.rebuildError`, when set, is the reason the file was not brought up to date.

## Proof (orbit, 2026-11-06)

- Offline: 41 cases of the merge against a stand-in Doc API (the 27 of LB-507 plus 14: a Word tracked change on an old
  file, an unchanged revisions file, accept, reject of Clavia's, an accept of one of two marks keeping `data-by`, Clavia's
  kind kept beside Word's new change, in step and behind in five shapes, a refused write, an unreadable base with and
  without page moves). The 12 LB-514 cases fail on the merge deployed before.
- Live, a throwaway document on RQ-1391 (deleted after, with its SharePoint file), Word's side by editing the SharePoint
  file's `word/document.xml` and uploading it, the page's side by guarded Doc API ops:
  - Page edits (a person's tracked change, Clavia's insertion, plain edits), then Open in Word: `rebuilt`, same file id;
    3 `w:ins` and 2 `w:del` by Naman Kumar and Clavia, the plain edits plain.
  - In Word, accept Naman's change, reject Clavia's, add a tracked insertion as Apoorva Ankit: after the idle sync the page
    has the accepted words with no mark, no Clavia insertion, Apoorva's insertion as a mark by her, and the two changes
    left open still marked by Naman (`data-by` 86073); `behind` false.
  - A page edit, then Open in Word: `rebuilt` with `wordBase` at the new revision; Apoorva's insertion is a `w:ins` by her.
  - A Word edit and a page edit at once: Word's words landed, the page's stayed, no clash, `behind` true.
  - The guard on real files: Dummy_MSA_Redlined (44 tracked changes, none on the page) is not made again; a file whose
    revisions all match the page is.
- The rebuild's starting point: the base SharePoint stores at a rebuild, merged with Word's reading of the unchanged file,
  writes nothing (16 of 16 paragraphs the same).

## Limits

- A Word window open while the page is typed in gets the page's words only at the next open after everyone closes it,
  as the PM chose. SharePoint refuses an upload over a file Word has open, which is the protection.
- A rebuilt file is made from the page, so the upload's page layout, headers, footers and fonts do not carry over (the
  page keeps alignment, indents, tables and marks). A first open after any page edit was already made this way.
- If the python writer fails, Export falls back to the HTML converter, whose marks are drawn; the file is still marked
  `revisions: true`.
- The Doc API keeps only named versions whole (`GET /api/doc/<id>?atRev=` is 404 for any other revision), so the merge's
  starting point is stored with the file (`wordBase`); a file made before this change with no stored base merges only
  while the page has not moved since it was in step.
