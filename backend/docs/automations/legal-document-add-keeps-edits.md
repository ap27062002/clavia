---
nebula: 3
slug: "legal-document-add-keeps-edits"
name: "Legal Document | Add (keeps typed-in words, LB-459)"
summary: "Before a new upload replaces a document's text, words typed in place since the newest version are named as a Doc API snapshot and kept on that version as `edits`."
entities: [{"kind":"automation","name":"Legal Document | Add"},{"kind":"automation","name":"Legal Document | Doc API"},{"kind":"object","name":"legal_document"}]
planIds: []
updatedAt: "2026-11-04T16:56:00.000Z"
---
Automation `Legal Document | Add`, id `6add049cf14ba609d4f92000`, on orbit UAT. Saved version 12 is live (deployment 10, deployed 2026-11-04). It is linked to the "Legal Brain" solution (`e_6ad809ea14919005cd488483`). Export: `backend/entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_12.json`. Ticket: LB-459.

## Why (LB-459)

People can type into a document in place (`Legal Document | Record Edit` sets `properties.lastEdited`). Before this change, uploading a new version replaced every block of the live doc with the new text. Words typed since the newest version was made were lost: no version and no snapshot held them.

## What changed

Only the new-version path changed: a document that already has an editable doc (`artifactId`). The template path, the first-version path, comparisons and redlines are unchanged.

1. **New Groovy node, "keepEdits"** (`n_l07jz`, `onError: CONTINUE`). It runs after the "has a doc" check and before the outline read (`n_outline`). It reads the `legal_document` row already fetched (`n_doc`) and works out `snap = artifactId set AND versions not empty AND lastEdited.at > versions[-1].at`. `at` can be epoch ms or ISO. It also returns `edits = {n: versions[-1].n, by: {userId, name} from lastEdited, at: lastEdited.at}`.
2. **New condition (`n_qmuwl`) and Doc API call (`n_tlcei`).** Only when `snap` is true, it calls `Legal Document | Doc API` with `POST /api/doc/<artifactId>/versions {by:"person"}`. The call uses `onError: CONTINUE`, so a failure never stops the upload. The text is replaced only after this call (`n_outline` → `n_op` → `n_apply`).
3. **"The version" node (`n_vrec`)** builds the new version row. When the snapshot answered an `entityVersion`, it now also sets this on the previous (newest existing) version row:
   ```
   edits: { docVersion: <snapshot entityVersion>, revision: <snapshot revision>, by: {userId, name}, at: <lastEdited.at> }
   ```
   It does this only when that row's `n` matches the `n` that keepEdits saw. The row is saved in the same `properties.versions` SET as the new version row (`n_vupd`). It gets no new version number.
4. **Soft note on failure.** A snapshot that was tried but answered no `entityVersion` writes no `edits`. The new version's `note` gets `the words typed into vN could not be kept` added to it, and the upload goes on as before.
5. No edits since the newest version, or no `lastEdited`: the flow is the same as before, with no extra call.
6. The best-practice round changed one more thing in `n_vrec`: its inputs now take `callable4.body` (`n_name`) and `editsSnap.body` and no longer take the raw call outputs. What the node does is unchanged.

Read the kept words back with `GET /api/doc/<artifactId>/snapshot?entityVersion=<edits.docVersion>`.

## Tested (test lane, saved version 12)

The QA test document "hello-world" (`e_6aeaba59336f1b3fe211ef5b`, request RQ-1750 `e_6ae83a11f410ab7b2ff04496`, artifact `e_6aeaba59336f1b3fe211ef58`). Before the test it had v1 (`at` 1793768025356) and `lastEdited.at` 1793808481575 (rev 179). That edit was already later than v1, so no edit had to be made for the test.

| Case | Run | Result |
|---|---|---|
| Typed in place since v1, then a new upload | `6aeb632303a4380110b6a527` | COMPLETED, `versionN: 2`. The snapshot answered `entityVersion 3, revision 179`. The v1 row now has `edits: {docVersion: 3, revision: 179, by: {userId: "116646", name: "LB QA owner"}, at: 1793808481575}` |
| No edits since v2, then a new upload | `6aeb634ead938653b02b7725` | COMPLETED, `versionN: 3`. `n_tlcei` did not run, and v2 has no `edits` |
| Snapshot read-back | Doc API test run `6aeb634503a4380110b6a7c7` | `snapshot?entityVersion=3` returns revision 179 with the pre-upload text: "hello there", "line twxweo", "world widwexe abcxwedxwexewef ok". The outline before the upload (run `6aeb631c03a4380110b6a4bf`) read the same. The upload then wrote "**hello**" / "world" |

Not tested: the case where the snapshot call fails (it is the soft-note path).

## Best practice

Score 81 (76 of 85 checks) after 1 fix round. The first read was 79, on version 11. The checks still failing are on nodes this task did not change, except CHECK_2 on `n_vrec` (sensitive-field I/O visibility). The DSL cannot set that one.
