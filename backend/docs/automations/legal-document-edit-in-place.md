# Editing a request's document in place (LB-76)

The request page lets the legal side type into the newest version of a document and freeze it
as a version. Book: `legal-document.edit-in-place`, `legal-document.save-version`.

## What the app calls

| Call | Automation | Data source (app global page) | Inputs the app sets |
|---|---|---|---|
| Read the live doc, write a paragraph | `Legal Document \| Doc API` (`6adf4d01dc9159704c386e3d`) | Legal Document Doc API `e_6ae9ccb75d720460d977c732` | `method`, `path`, `body` |
| Save as Version | `Legal Document \| Save Version` (`6adf4d0a923f9d23880fb640`) | Legal Document Save Version `e_6ae9ccb700c509147d5de07a` | `documentId`, `name` |

Both data sources were made on 2026-11-03 with Code Builder's `create_code_app_data_sources`
on app `app-7d0745e1e831` (Clavia Legal App). Data sources cannot be linked to the solution;
they belong to the app's global page. Their bindings are `LEGAL_DOCUMENT_DOC_API` and
`LEGAL_DOCUMENT_SAVE_VERSION` in `app/src/data/callables.ts`.

**A data source answers only once a published version carries it.** The runtime reads the
published interface: before v65 every call answered HTTP 500 `forbidden datasource: not found`.
v65 (published 2026-11-03 from Code Builder main `2b91514`) carries both.

## The Doc API answers the editor reads

Measured on orbit UAT on 2026-11-03 against document `e_6ae9c275336f1b3fe2e3bc5e`
(artifact `e_6ae9c27500c509147d5cdb9b`):

- `GET /api/doc/<id>/outline` (run `6ae9cd171c0b6c07bfda7a07`): `{ revision, blocks: [{ id, type, level?, text, hash, tabId }] }`. Types seen: `paragraph`, `heading` (with `level`), `table`.
- `POST /api/doc/<id>/ops` with a guarded replace, current hash (run `6ae9cd0bbba33f5ffe0656ef`): `{ revision: 2, results: [{ ok: true, newIds, replaced }] }`. No new hash comes back, so the editor reads the outline again after each save.
- The same call with a stale hash (run `6ae9cd03a3092015b253b008`): HTTP 200, `{ results: [{ refused: "guard_mismatch", current: { id, text, hash } }] }`. This is the conflict the screen shows.
- `GET /api/doc/<id>` (run `6ae9ccfc03b6cd105e9169f4`): `{ revision, doc: { tabs: [{ blocks: [{ id, type: "markdown", content }] }] } }`. `content` is each block's markdown; the page draws it as rich text.
- An insert of two paragraphs at the end (run `6ae9faba15988a654a18a62b`) makes two blocks: `{ ok: true, newIds: [two ids] }`. A replace whose markdown holds several paragraphs splits the block the same way: that is how Enter is saved.
- A delete with only `ifRev` is refused `missing_guard` (run `6ae9fac203a43801108f9259`); with the block's `ifHash` it is written, and two ops in one call both apply (run `6ae9fad2cdb10a125284b94e`). That is how Backspace joining two paragraphs is saved.
- The guard that matters is `ifHash`: a replace with an old `ifRev` but the current hash is written (run `6ae9fd261c0b6c07bf494606`).

## What neither automation checks

Neither the Doc API nor Save Version reads the caller's app role. Only the screen limits
editing to the Legal or Admin role (finding `f.2026-11-03-doc-edits-gated-on-the-screen-only`).
