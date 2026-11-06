---
nebula: 3
slug: "legal-document-compare"
name: "Legal Document | Compare"
summary: "Callable automation behind Compare in a document's version menu: a redline between any two versions, kept as a new document or as the next version of the one document both sides belong to, with its PDF. The app calls it through the data source \"Legal Document Compare\", behind COMPARE_IN_VERSION_MENU, which is off (LB-194)."
entities: [{"kind":"automation","name":"Legal Document | Compare"}]
planIds: []
updatedAt: "2026-11-06T12:00:00.000Z"
---
Automation id `6add049d4c0e205463f2d4de`, saved version 10, deployed as version 9 on orbit UAT (2026-11-06, LB-492). Changed by LB-194 (v0 → v7), LB-480 (v8) and LB-492 (v9, v10), see below. Export: `backend/entities/WORKFLOW_DEFINITION/6add049d4c0e205463f2d4de_10.json`.

**Data source.** "Legal Document Compare" (`e_6ae98fd4ae865d00f414d983`) on the Clavia Legal App's global page (`app-7d0745e1e831`), made on 2026-11-03 with Code Builder's `create_code_app_data_sources` (the application builder's `create_data_sources` refuses a code-builder app). Overridable inputs: `fromDocumentId`, `toDocumentId`, `fromVersion`, `toVersion`, `name`, `saveAs`. Its block is `LEGAL_DOCUMENT_COMPARE` in `app/src/data/callables.ts`, and `COMPARE_BINDING` (`app/src/data/compareBinding.ts`) points at it. Data sources belong to the app's global page and cannot be linked to the solution.


## Draft v10 (2026-11-06, deployed as v9): LB-492, the Word file carries tracked changes

legal-document.r.a-comparison-is-born-as-tracked-changes: Open in Word shows each difference as a change to accept or reject. Until v8 the file was `convert_html_to_docx` of the redline's HTML, so its differences were coloured strikethrough and underline that Word could not accept or reject.

- **The file** (`n_word`, python): writes the Word file from the redline blocks itself, each `<ins>` a `w:ins` and each `<del>` a `w:del` with `w:author` and `w:date`, under the comparison's title. It returns the file as base64 with the number of changes; `n_wup` (`utility_by_unifyapps_upload_base_64_content`) stores it and `n_wfile` gives the file, or why there is none. `n_af7nm` (the asset) and `n_cfcbh` (the version's `file`) take `n_wfile`'s file where they took `n_dm1rg`'s, which is gone. The python node writes no file to disk: orbit's code-node blacklist (`e_black_listed_command`, since 2026-11-05) refuses `open(`.
- **Who signs the changes** (`n_fnsgh`): new outputs `author` (the newer version's `by.name`, else "Clavia") and `at` (when that version was made).
- **Each version read with its own marks made** (`n_fnsgh`'s `plain`, v10): an open tracked change already on either side is made before comparing, a deletion's words dropped and an insertion's kept, so no `<ins>`/`<del>` tag is compared as words.
- Tested on orbit (2026-11-06, on a test request, deleted after): a comparison of two versions opened in LibreOffice with its 3 differences (2 insertions, 1 deletion) as tracked changes by the newer version's author, and in Word for the web as "Added …" and "Deleted …" with Accept and Reject on each.

## Draft v8 (2026-11-05, deployed as v7): LB-480, a comparison is a normal document

The PM ruled on 2026-11-04 that a comparison is edited like any document, compared again and takes new versions (legal-document.add.r.a-comparison-takes-new-versions).

- **Which texts** (`n_pick`): a version is compared when it has text (a named doc version on the document's doc), a comparison included; "v<n> is a comparison: compare the versions it was made from" is gone. A comparison saved before LB-480 has no text, and is refused with "v<n> is a comparison saved before comparisons could be edited: it has no text to compare".
- **The newer side's words** (`n_fnsgh`): a new output `newMarkdown`, the text of the version being compared to.
- **An editable doc for every new comparison**, six steps between the .docx asset and the record:
  - `n_cdoc` ("The comparison's own doc"): saved as a new document, make a doc; saved as a new version, use the document's own doc.
  - `n_cmkIf` / `n_cmake`: `POST /api/doc {markdown: newMarkdown, title}` through `Legal Document | Doc API`, only for a new document.
  - `n_caid` / `n_cnmIf` / `n_cname`: `POST /api/doc/<artifactId>/versions {by: person}`, naming the version, so it has `docVersion` and `revision`.
  - The doc calls continue on error: a refused or failed call saves the comparison without an editable doc, as before.
  - `n_cfcbh` gets `named` (the naming answer) and `artifactId`, so the new document records its doc and the version its `docVersion` and `revision`. The redline marks, the .docx and the summary stay on the version as before.
- Saved as a new version, no word of the document changes: its doc is only named.
- Tested on orbit (2026-11-05, on RQ-1391, deleted after): 14 step cases, and a live run. A new comparison document got its own doc holding exactly the newer version's words, with the redline and the .docx on v1; a comparison saved as v3 was named on the document's doc with its words unchanged; a comparison compared against a comparison; a new version uploaded onto a comparison; a paragraph written into the comparison's doc through the Doc API (revision 2 to 3); an old comparison refused with the new reason.

## Inputs and outputs

| Direction | Field | Type | Notes |
|---|---|---|---|
| in | `fromDocumentId` | string | required: the `legal_document` row of the original |
| in | `toDocumentId` | string | required: the `legal_document` row of the revised |
| in | `fromVersion`, `toVersion` | integer | the version's place in the stored `versions` list, from 1 (`vs[n - 1]`, checked against its size); the same as its stored `n` because versions are only appended. Absent means the latest |
| in | `name` | string | the new document's title, or the new version's name |
| in | `saveAs` | string | `document` (default) or `version` |
| out | `ok`, `documentId`, `title`, `versionN`, `summary` | | the document the redline was written to, and the version it is there |
| out | `ok: false`, `error` | | `old: …` / `new: …` (no such version, no versions yet), `v<n> is a comparison: …`, `v<n> is a file with no text …`, `a comparison is saved as a new version only within one document` |

## It needs `/api/doc`

"Which texts" refuses any version with no editable doc behind it (`docVersion` and the document's `artifactId`), and both texts are read through `Legal Document | Doc API` (`6adf4d01dc9159704c386e3d`) at `/api/doc/<artifactId>` or `…/snapshot?entityVersion=N`. Until 2026-11-02 orbit UAT answered every `/api/doc` call with the route-not-found 404 (LB-76), so no document there has an editable doc and every compare refuses.

On 2026-11-03 two signed-in test runs of Doc API answered as a served route would: `GET /api/doc` 405, and `GET /api/doc/probelb194doesnotexist` 404 `{"code":"NOT_FOUND"}` (runs `6ae969249be7ac5b07b4d902`, `6ae96925ba3ab813cf50b488`). Documents added before that still have no editable doc; only documents added after it can be compared.

## In the app

`useCompareDocuments` (`app/src/data/intakeActions.ts`) calls it; `compareInput` (`app/src/clavia/intake/compareRun.ts`) turns the dialog's two sides into the input. Compare in the version menu opens `CompareDialog` only when `COMPARE_IN_VERSION_MENU` (`app/src/clavia/intake/RequestPage.tsx`) is on. It is on since 2026-11-03: a real compare passed on orbit UAT (2Test v3 vs v4, 21 changes) and the book has Compare in (`feat.intake-documents.scope.compare` is `in`).

Turned on 2026-11-03 for the legal side only (the screen shows Compare to the Legal or Admin role, as it does editing). The automation itself still checks nobody's role, so anyone who can call the app's data source can make a redline: a server-side guard is still owed.

## It needs each version's text saved (Legal Document | Add, fixed 2026-11-03)

Compare reads the old side from `/api/doc/<artifactId>/snapshot?entityVersion=<docVersion>` and the new side from the live doc. Those differ only if every new version's text was written into the editable doc before `POST …/versions` froze it.

`Legal Document | Add` (`6add049cf14ba609d4f92000`) does that write with a `replace` op. Up to its version 7 the op had no guard, so the Doc API answered 200 with `results: [{refused: "missing_guard"}]`, and the run counted that as success: the new version was saved pointing at the old text, and Compare said "0 changes" (QA run `6ae993476cb8f92fb642be18`).

Version 8, deployed 2026-11-03 (export `backend/entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_14.json`):

- the op is `{op: "replace", target: {kind: "blocks", ids}, with: {kind: "markdown", content}, ifRev: <outline revision>}`, plus `ifHash: <the block's hash>` when the doc has one block;
- a `refused` result is an error ("the text could not be written: …"), so the version is kept without a stale `docVersion`.

Checked: test run `6ae994f1539ac41da1ab8533` wrote the text (revision 2) and froze it as `entityVersion` 3; Compare of v1 against that version (run `6ae9950503a4380110dafb95`) answered "1 change between v1 and v4". Not tested: a doc with several blocks (sent with `ifRev` alone). Versions uploaded before the fix keep the stale text until uploaded again.

## Fixes from the LB-194 QA rounds (2026-11-03, v0 → v7, deployed)

Tested by agents in the test lane and in the browser (requests RQ-1930, RQ-1931 on orbit UAT).

| Was | Now |
|---|---|
| Every compare with one title overwrote the stored PDF of the last (`keepExactFileName` + `<title>.pdf`) | the PDF is `<title> — vX vs vY <base36 time>.pdf` |
| A changed paragraph only counted `changes`; `insertions`/`deletions` stayed 0 | they count the paragraphs that gained / lost words |
| Old `[a,b]` vs new `[c,d]` read `a` removed, `b→c`, `d` added | a run of removed paragraphs is paired in order with the new ones beside it, each word by word |
| `<del>three</del><ins>five</ins> <del>(3)</del><ins>(5)</ins>` | the reference's grouping (`mxWordDiff`): `<del>three (3)</del> <ins>five (5)</ins>`; punctuation is its own word |
| Same version on both sides made a "0 changes" document; a removed document was compared and written to; version 0 meant "latest" | each refuses: "pick two different versions to compare", "<title> was removed", "no version 0 …" |
| Save as version across two documents was refused only after both texts were read | refused before any read |
| The name typed for a new document was dropped for "<title> — vX vs vY" | it is the new document's title |
| Tables, links, images, `<br>` and Word's hard breaks came through as markdown (`\| \| \|`, `[url](url)`, `\`) | read as their words: a table row as its filled cells, a link as its words (Word's doubled `[url](url)[here](url)` as "here"), an image left out, `<br>` a space |
| The redline was saved as a PDF: Open in Word failed (`Legal Document \| Word Comments` op write had "nothing to make"), Download had no link, a new version on it made the working version a PDF | v7 saves it as a Word file (`convert_html_to_docx`, `keepExactFileName`) and an asset (`create_unifyapps_asset_from_file`, `ALL_USERS`) whose `assetUrl` is the version's `file.url`: it opens in Word and downloads as .docx, as the reference keeps a comparison (`file: name + '.docx'`). Comparisons saved before v7 stay PDFs (Open in Word off for them in the app). A comparison document still takes no new version: `Legal Document \| Add` refuses one (legal-document.add.r.refuses-a-deleted-document-or-a-comparison), so the app does not offer it |

Not compared: images (the comparison is of text). A version uploaded before `Legal Document | Add` v8 keeps the text it was given then.
