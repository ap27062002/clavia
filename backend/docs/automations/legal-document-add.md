---
nebula: 3
slug: "legal-document-add"
name: "Legal Document | Add"
summary: "Callable automation that adds a document to a request (a template's first draft, or a Word file) or a new version to a document, writes its text into the document's editable doc, records the version with who made it, and adds one Activity line."
entities: [{"kind":"automation","name":"Legal Document | Add"},{"kind":"object","name":"legal_document"},{"kind":"object","name":"legal_activity"},{"kind":"object","name":"legal_request"}]
planIds: []
updatedAt: "2026-11-05T21:00:00.000Z"
---
Automation id `6add049cf14ba609d4f92000`, saved version 14, deployed as version 12 on orbit UAT (2026-11-05, LB-480). Linked to the Legal Brain solution (`e_6ad809ea14919005cd488483`, link state COMPLETED, read back 2026-11-04). Export: `backend/entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_14.json` (draft v14, the deployed one).

Callers: the app's upload (a new document or a new version), Clavia's agent tools, and `Legal Document | SharePoint` when a Word edit comes back as "Edited in Word".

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
| in | `caseId` | string | filled in by the platform for the agent |
| out | `ok`, `error`, `documentId`, `artifactId`, `title`, `versionN` | | |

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
