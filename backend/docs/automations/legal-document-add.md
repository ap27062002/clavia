---
nebula: 3
slug: "legal-document-add"
name: "Legal Document | Add"
summary: "Callable automation that adds a document to a request (a template's first draft, or a Word file) or a new version to a document, writes its text into the document's editable doc, records the version with who made it, and adds one Activity line."
entities: [{"kind":"automation","name":"Legal Document | Add"},{"kind":"object","name":"legal_document"},{"kind":"object","name":"legal_activity"},{"kind":"object","name":"legal_request"}]
planIds: []
updatedAt: "2026-11-06T16:00:00.000Z"
---
Automation id `6add049cf14ba609d4f92000`, saved version 25, deployed as version 21 on orbit UAT (2026-11-06, LB-514: Word's tracked changes come back, an accept or a reject in Word settles). Linked to the Legal Brain solution (`e_6ad809ea14919005cd488483`, link state COMPLETED, read back with `solution locate --link` on 2026-11-05). Export: `backend/entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_25.json` (draft v25, the deployed one).

Callers: the app's upload (a new document or a new version), Clavia's agent tools, and `Legal Document | SharePoint` when a Word session's text comes back (`intoLiveDoc`: onto the live doc, no version, since LB-493).

## What it does

1. Refuses a file that is not a Word .docx (LB-192): "Only Word .docx files can be added. <name> was not added."
2. Reads the settings, the document (for a new version) or the template, and the request.
3. Builds the text and the version (`n_build`). Refuses a deleted document, a document that is signed ("<title> is signed. Add a new document instead.") or out for signature or expired ("Signers sign exactly v<n>. To change it, void the signature request first."), a call with no request, and a call with neither `templateKey` nor `file`.
4. Writes the text into the document's editable doc and names that doc version.
5. Records the version (`n_vrec`): `{n, name, whose, by, at}`, plus the file, their tracked changes, the doc version and revision. `by` is Clavia for `whose: clavia`, else the run's user (`RUN.userId`, `USER.name`). Updates `versions` and `currentVersion`, or creates the document. Adds one `legal_activity` row `ev: version`, "added v<n> of <title>: <name>", `who` = `by`.
6. For a template's first draft on an NDA request whose kind is still empty, sets the request's `ndaKind` from the template and takes "Mutual or one-way" off its `missing` (LB-474, below).
7. For a .docx, reads its Word comments into threads (`Legal Document | Word Comments`).

## Contract

| Direction | Field | Type | Notes |
|---|---|---|---|
| in | `requestId` | string | for a new document |
| in | `documentId` | string | for a new version of this document |
| in | `templateKey` | string | `mutual-nda`, `one-way-nda`, `msa-short`, `dpa`, `order-form`, `non-renewal` |
| in | `file` | object | their paper or our revision: `{name, source, sourceType, fileType, mimeType, size}` |
| in | `whose` | string | `ours`, `theirs` or `clavia` |
| in | `name` | string | the version's name; default First draft, `<Their>`'s draft or markup, Our revision |
| in | `fromEditor` | boolean | set only by `Legal Document \| SharePoint` for a version taken back from Word (LB-331) |
| in | `editedAt` | string | with `fromEditor`: when the file was last saved in Word (ISO) |
| in | `intoLiveDoc` | boolean | set only by `Legal Document \| SharePoint` (LB-493): the file's text goes onto the newest version's live doc and no version is made |
| in | `caseId` | string | filled in by the platform for the agent |
| out | `ok`, `error`, `documentId`, `artifactId`, `title`, `versionN` | | |
| out | `code` | string | LB-493: `""`, or why a call was refused: `not-allowed`, `newer-version`, `no-text`, `write-failed`, `no-document` |
| out | `revision` | integer | LB-493, live mode: the live doc's revision after the write |

## Draft v25 (2026-11-06, deployed as v21; draft v24 was deployed as v20): LB-514, marks count in the merge

`n_op` (the merge) and `n_wnext`; see `legal-document-word-merge.md` and `legal-document-open-in-word-catches-up.md`.

- Word's paragraph is read with its marks (`exact`: an inserted or deleted run keeps its words and which it is). Before,
  a Word tracked change on a paragraph nobody else touched was dropped: its rejected reading was the old paragraph.
- A file made with real revisions (`editorFile.revisions`) is compared exactly, so an accept or a reject in Word is a
  change, and Clavia's marks no longer force a clash; a file made before keeps the three readings and the guard.
- `restore`: Word's copy of a mark the page made gets the page's attributes back (`data-by`, Clavia's `data-kind`),
  matched by kind of mark, words and name.
- `merge.inStep` and `merge.behind` (the paragraphs where the page kept words Word lacks); `n_wnext` sets `inStep`
  false when the Doc API refused a write. SharePoint stores it as `editorFile.behind`.
- The base: when the revision the file was made from cannot be read (the Doc API keeps only named versions) and the
  page has not moved since, the page is the base (draft v25).

## Draft v23 (2026-11-06, deployed as v19): LB-507, Word's text merged by paragraph

Since #391 the request page can be typed into while Word has the document open, so `intoLiveDoc` no longer replaces the
whole live doc. When the file's starting revision is known (`editorFile.liveRev`, written when Open in Word made the
file), Word's text is merged paragraph by paragraph (`legal-document-word-merge.md`). A session opened before LB-493 has
no `liveRev` and is replaced as before, with the LB-459 snapshot.

- New `n_wIf` (live and `liveRev` present) runs `n_wcur` (`GET /api/doc/<artifactId>`, the live doc now) and `n_wbase`
  (`GET /api/doc/<artifactId>?atRev=<liveRev>`, the live doc as the file was made) before `n_op`.
- `n_op` merges: Word's markdown is split as the Doc API splits it (`MarkdownBlocks.split`), lined up with Word's text as
  last taken in, and each paragraph is written as its own guarded op (`replace` / `delete` with `ifRev` + `ifHash`,
  `insert` after its neighbour). A paragraph only Word changed takes Word's words; one only the page changed keeps the
  page's; one both changed keeps the page's and becomes a clash. Nothing changed writes nothing (a `/read`, no op).
- `n_wnext` (new) turns the write's results into the next base: a refused op keeps the paragraph's old entry, so the next
  sync retries it; a new paragraph takes the id the Doc API gave it. `n_wsIf` / `n_wsave` (new) store it on the
  document: `editorFile.wordBase {liveRev, items}` and `editorFile.clashes`. The sync's `n_move` records the same
  revision as `liveRev`, so a base is only used while the two agree.
- `n_l07jz`: no LB-459 snapshot when merging (the page's words stay on the live doc).
- `n_ocwmc`: a merge's refused op is not a failed write (it is retried); a merge that could not read the live doc is.
- The result carries `merge {merged, items, clashes, counts}` (START result schema and `n_stop`).
- Tests: 27 offline cases of the merge and base steps, and live on orbit (see `legal-document-word-merge.md`).

## Draft v17 (2026-11-05, deployed as v14): LB-493 review fixes

(v16 was the logic save, v17 one best-practice round.)

- **What was typed on the page is kept before Word's text goes on** (legal-document.edit-in-place.r.typed-text-stays-on-its-version). A new step `n_ep6ou` reads the live doc's revision in live mode. When it differs from the document's `editorFile.liveRev` (the revision the Word file is in step with), or there is no `liveRev` (a session opened before this fix), `n_l07jz` asks for the LB-459 snapshot (`n_qmuwl`, `n_tlcei`, POST `/versions`), and `n_vrec` keeps it on the newest version as `edits {docVersion, revision, by, at}`. `by` is the last in-place editor, else the opener; `at` is `lastEdited.at`, else now. A second snapshot on the same version moves the older `edits` into a new list, `editsEarlier`, instead of overwriting it. `versions` length and `currentVersion` still do not change. A failed snapshot records nothing and does not stop the write, as LB-459. The two texts are not merged (`f.2026-11-05-word-text-replaces-the-live-doc-wholesale`).
- **Not an older file's text**: `n_build` answers `code: "newer-version"` and writes nothing when the document's `currentVersion` is newer than `editorFile.version` (an upload since the Word file was made).
- **No text**: an empty or unconvertible file answers `code: "no-text"`; the sync then closes the session without writing.
- **Who may** (live mode, and `fromEditor`): a new step `n_tf7ur` reads the caller's roles (on error continue), only when `intoLiveDoc` or `fromEditor` is set. `n_build` allows the editor timer (no signed-in person: no user, or the system user -1) or an app user whose Legal Brain role is Legal or Admin, the test `Legal Document | SharePoint` makes; anyone else gets `code: "not-allowed"`, "Only the editor sync or legal can bring a Word file's text in." The document must have a live `editorFile` (a `uniqueId`, not gone), else "<title> is not open in Word." `n_keys` drops `templateKey` in live mode. `n_vrec` ignores `fromEditor` from anyone else, so a browser call cannot set `lastEdited` or `editors`.
- **One Activity line per burst**: a new step `n_5pn4s` reads the request's `legal_activity` rows with `ev` "event" from the last 10 minutes, and `n_vrec` writes "edited <title> in Word" only when this person has no such line on this document in that time (the rule Record Edit keeps for "in place", legal-document.edit-in-place.r.each-save-records-its-editor; `f.2026-11-05-the-word-activity-line-is-not-in-the-book`). With no opener and the timer as caller, no Activity line and no `lastEdited` are written, never a blank person.
- `n_chg` (what they changed in Word, tracked changes) is skipped in live mode. **Word's tracked changes are taken into the text as accepted, with no record of who changed what**: the same as the version path did, but now on the live doc. Whether they should be kept is a PM question, not decided here.
- Add answers `code` and, in live mode, `revision` (the live doc's revision after the write), which the sync stores as `editorFile.liveRev`.
- Tested on orbit (2026-11-05): Word text with no page typing, run `6aec39cf03a4380110fda2f1` (no snapshot, `liveRev` 1 matched; revision 2; versionN 1; one Activity line); after page typing, run `6aec39ff03a4380110fda5ba` (snapshot `edits {docVersion:3, revision:3}` on v1 reads back the typed line; Word's text at revision 4); never opened, run `6aec3a3b495c9b5be35ec42f` (`not-allowed`, "Mutual NDA is not open in Word."); a template's first draft, run `6aec391b03b6cd105e65349a`; an ordinary v2 upload. A caller who is not legal is proved by code read only (every test run is a legal user). Test rows a1 (never opened), a2 (newer version), a3 (`templateKey` ignored in live mode) in `tests/automations/6add049cf14ba609d4f92000.json` pass in draft.
- Best practice 78 (76 of 85 checks). Exceptions: CHECK_78 and CHECK_86 on `n_5pn4s` (the same fetch as Record Edit; an index on `legal_activity` is outside this change), CHECK_66 on `n_build`, CHECK_22 nested conditions, CHECK_38 whole-object params; the rest are on steps this change did not touch.

## Draft v15 (2026-11-05, deployed as v13): LB-493, a Word session's text goes onto the live doc

- The PM ruled on 2026-11-05 that a Word session makes no version (legal-document.reclaim-as-version.r.a-session-close-makes-no-version). Word's text still has to reach Clavia, so `Legal Document | SharePoint` now calls this automation with `intoLiveDoc: true` instead of asking for a version "Edited in Word".
- **Why here and not in the sync**: this automation already turns a .docx into text (`n_md`, `n_md2`, `n_mdPick`, `n_mdtxt`) and writes it into the live doc with the Doc API's guarded `replace` (`n_outline`, `n_op`, `n_apply`), and knows who opened the file (`fromEditor`). A mode here reuses all of it; doing it in the sync would copy eight steps into an automation that already has 90.
- With `intoLiveDoc`:
  - `n_build` refuses a call with no document ("intoLiveDoc needs the documentId of a document") and a file that gave no text ("Word’s file gave no text to put on the live doc"), and answers `intoLive`.
  - `n_l07jz` takes no LB-459 snapshot: no upload replaces the text; the Doc API keeps its own revisions.
  - After the write (`n_ocwmc`), `n_55oei` ("Word's text into the live doc?") sends the run to `n_jd7q2`: a refused or failed write (any `refused` result, such as `guard_mismatch` for a stale `ifRev`) stops at `n_58g3a` with `{ok:false, error, versionN: 0}` and writes nothing. A written text goes to `n_vrec`, never to `n_name` (no doc version is named).
  - `n_vrec` writes no version: `versions` and `currentVersion` stay as they are. It sets `lastEdited = {userId, name, at: editedAt, n: the live doc's revision after the write}` for the person who opened the file (the same openers rule as `fromEditor`, v10), `artifactId` when a doc was just made, and one Activity line `{ev: "event", what: "edited <title> in Word", ref: {docId, v: the current version}}` — `ev` is `event` because `legal_activity.ev` has no edit value, as `Legal Document | Record Edit` writes "edited <title> in place". It answers the current version as `versionN`.
  - `n_l2y47` skips the Word comments read (`n_wcR`), which reads a new version's stored file; the sync reads the live file's comments itself.
- Without `intoLiveDoc` nothing changes: the old ok check before `n_name` is now `n_xat1l` on the other branch.
- Tested on orbit (2026-11-05): live mode, run `6aec2cbd03a4380110c99675` (path `n_55oei` → `n_jd7q2` → `n_vrec`, no `n_name`, no `n_wcR`, `lastEdited.n` 2, versionN 1); no document, run `6aec2ced03a4380110c99a84` (refused, nothing written); a write that fails, run `6aec2d5703a4380110c9a3df` (stopped at `n_58g3a`, `n_vrec`, `n_vupd` and `n_y24zh` never ran); an ordinary new version, run `6aec2cfd495c9b5be346b909` (v2 "Our revision" through `n_name`, `n_vupd`, `n_wcR` as before); a template's first draft, run `6aec2c4acdb10a12527c956f` (v1 "First draft" as before). End to end through the sync: `lb-document-sharepoint.md` v18.
- Best practice 79 (76 of 85 checks). Exceptions: CHECK_2 on `n_vrec` (no secret; hiding its input and output would remove the run evidence), CHECK_66 on `n_build`, CHECK_22 nested conditions, CHECK_38 whole-object params; the rest are on steps this change did not touch.

## Draft v14 (2026-11-05, deployed as v12): LB-480, a comparison takes new versions

- `n_build` no longer refuses a comparison ("a comparison is read-only: it takes no new version"): the PM ruled on 2026-11-04 that a comparison takes new versions like any document (legal-document.add.r.a-comparison-takes-new-versions). A comparison saved before LB-480 has no editable doc, so its first new version makes one (`needDoc`), like any document that has none.
- Tested on orbit with `Legal Document | Compare` (see `legal-document-compare.md`, v8): a new version uploaded onto a comparison document was recorded as its v2 on the comparison's own doc.

## Draft v13 (2026-11-04, deployed as v11): LB-474, an NDA template answers the NDA's kind

- The New request form makes the request first (`Legal Intake | Create Request`, with no kind and no templates) and then calls this automation once per ticked template. So a form NDA was stored with `ndaKind` empty and "Mutual or one-way" on its `missing`, and the AI summary kept asking for it although the Mutual NDA template was picked (RQ-1951).
- Three steps after the document is saved (`n_vid`):
  - `n_ndak` ("The NDA's kind from its template") reads the request and the template this call drafted. When the request is an NDA, not removed, with no `ndaKind`, and the template is an NDA template, it answers `{any, requestId, kind, updates}`. The kind is the table Update Draft and Create Request use to pick a template from a kind, read back: `mutual-nda` is `mutual`, `one-way-nda` is `one_way_ours` (the first kind it serves, as a bare "one-way" is in the chat).
  - `n_ndaIf` goes on only when `any`.
  - `n_ndaW` writes `properties.ndaKind` and, when it was listed, `properties.missing` without "Mutual or one-way" on the `legal_request` (continue on error: a failed write never fails the document).
- No Activity line: the kind is read off the template, not set by a person.
- The book's question `q.legal-request-a-template-answers-the-nda-kind` (open, for the PM) asks whether a template answers the kind and which way the one-way template runs; this is its recommended option.
- Tested on orbit: 10 cases of `n_ndak` through `/api/test-workflow/execute/node` (both templates; nothing for a kind already set, a non-NDA type, a non-NDA template, an upload, a deleted request, a key the template row does not match, or no request). Live: Create Request then this automation as the form calls them made RQ-1964 (`mutual`) and RQ-1965 (`one_way_ours`), "Mutual or one-way" gone from `missing`; then the app's own form (Intake, New Request, Fill in a form, Mutual NDA) made RQ-1966: `ndaKind` mutual, and `Legal Intake | Request Summary` says "Needed: From you: Who signs for them and What it's for." (RQ-1951, from before the fix, still says "Mutual or one-way and …").

## Draft v12 (2026-11-04, deployed as v10 by Vinay): LB-459, typed words kept before an upload replaces them

- Deployed note: "before a new upload replaces the text, words typed in place since the newest version are named as a Doc API snapshot and kept on that version as edits {docVersion, revision, by, at}; a failed snapshot does not block the upload."
- New steps `n_l07jz`, `n_qmuwl` and `n_tlcei` (the Doc API call that names the snapshot), and `n_vrec` keeps the snapshot on the newest version as `edits`, or adds a note to the new version when it could not be kept. This change was deployed on orbit and was not in the repo's v10 export; this export carries it.

## Draft v10 (2026-11-04, deployed as v9): LB-331, a Word edit names who made it

- A version from Word is saved by the editor timer, which runs as the system user (`-1`), so the run's user cannot say who edited. With `fromEditor`, `n_vrec` takes the people from the document's own `editorFile.openedBy` (only Open in Word writes it; a caller never names anyone):
  - the session's openers are those whose `at` is later than `editorFile.reclaimedAt` (the last close); when there are none (text typed into a closed session), every opener counts;
  - `by` is the latest of them, and the version gets `editors`, all of them in the order they opened it;
  - the Activity line's `who` is the same person;
  - one more `SET`: `properties.lastEdited = {userId, name, at: editedAt (else now), n: the version's revision}`, the shape `Legal Document | Record Edit` writes.
- With no opener at all, or without `fromEditor`, nothing changes: 6 such cases gave the same output as v9 (an upload by a person, an agent's draft, a new document, no editable doc, a run as the system, no openers). 9 more cases covered two openers, a close in between, a closed-session edit, unsorted and blank entries, and a missing save time.
- Tested end to end on orbit with a real Word for the web edit: see `lb-document-sharepoint.md`, draft v17.

## Draft v9 (deployed as v8 on orbit by Pranshu): LB-286, no new version while out for signature

- `n_build` refuses a new version of a document that is signed or out for signature (S-29, S-32, S-44, S-45). This change was deployed on orbit and was not in the repo's v8 export; this export carries it.
