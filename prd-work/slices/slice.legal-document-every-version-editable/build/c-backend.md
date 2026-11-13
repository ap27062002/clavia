# LB-561 build C: backend (Add, Doc API, Change, Delete Request, plus the submit run)

Builder C, branch `feat/lb-561-c-add`. Host orbit.uat.unifyapps.com. Every change below is a **saved draft
version only. Nothing is deployed.** Every test is a `workflow_test` run on test data: request RQ-2027
(`e_6aef571b50d33919878c6f0b`, "Doc test (Claude, delete me)"), documents made on it by these runs, and one new
test request, RQ-2088 (`e_6af487c8b3157039e42353d3`, "LB-561 C submit test (Claude, delete me)"), made by the
submit test. No erase or delete call ran on the tenant. Some checks could not run as a non-legal person, or without
deleting something. Those checks ran as standalone code-node runs (`run_connector_operation`), with the same code
and real rows. They are marked "unit" below.

The names match builder B's (PR #487):

- `legal_document.versions[].artifactId` is each version's own editable doc.
- `editorFile.versions["<n>"]` is a version's own Word session. Add reads it when it is there, and writes Word's
  merge base (`wordBase`, `clashes`, `wordMarks`) under it. Add never writes `editorFile.versions` itself, so it
  never drops it.
- The Doc API takes the doc's `artifactId` in the path, as now. It does **not** take a `version` number.

## Legal Document | Add (`6add049cf14ba609d4f92000`): v30 to **v35**

Saved versions: v31 (the build), v32 (per-version Word session), v33 (Approval clear after a Word edit), v34 (trusts the
gated submit run), v35 (no "with edits" snapshot when Word's words go into a version's own doc). Deployed is still v26.

What changed:

| task | change |
|---|---|
| task:add-gives-each-new-version-its-own-doc | Every non-Word add makes a new doc from the version's words (`needDoc` for every version with text, not only a new document). The doc's handle goes on the version as `versions[n].artifactId`. The row's `artifactId` moves to the new doc. The version before keeps its own doc and words. Nothing is written into an existing doc on an upload any more. |
| task:add-keeps-the-last-stored-version-live-doc | When no version holds the row's `artifactId` yet, the newest version stored before (not a PDF, a kept comparison or a signed copy) gets the row's live doc as its handle, in the same write that moves the row to the new doc. Every other version stored before keeps no handle. |
| task:add-reads-the-list-again-and-takes-no-snapshot | The document is read again just before the write ("the document read again just before the write"). The new number is the newest `n` plus 1. The LB-459 "with edits" snapshot no longer runs for an upload. For a Word sync into a version's own doc it is skipped too (v35). After the write the row is read back. If this run's entry is not there (another write at the same moment dropped it), the run answers `lost-race`: "<file> was not added: another change to this document came at the same moment. Try again." It then writes no Version line. |
| task:add-adds-nothing-when-a-versions-doc-cannot-be-made (1A) | A .docx that gives no words is refused before any doc is made: "<file> could not be added: it has no text." (`no-text`). A doc call that fails is refused too: "<file> could not be added: its editable copy could not be made (<reason>). Nothing was added." (`no-doc`). The old fallback that kept the text on the version (`version.text = txt.take(200000)`) is removed. |
| task:add-removes-what-a-failed-add-made (2A) | **Blocked.** (a) Removing the stored file: no saved automation removes an uploaded stored file. The automations use only object-row deletes, a SharePoint file delete, an Outlook message delete and a comment delete. The catalogue does have `utility_by_unifyapps_delete_unifyapps_file`, but it is unproven and was not called. (b) Removing a made doc waits on erase (o.06). A failed add still tells the person it failed (`no-doc`, `lost-race`), and leaves its stored file, plus the made doc in the race case. |
| task:add-checks-who-may-add (3B and Sujal's ruling) | The caller's roles are now read on every call. A new check runs before any file is read or doc made. It lets through: a person with the Legal or Admin role, the editor timer (no user or `-1`, as today), and a call whose `RUN.parentWorkflowId` is the submit run. The submit run is Legal Intake \| Create Request (gated) `6ae307518ca2527ac1dab5bb` or Legal Intake \| Create Request (settings `automationIds.create`). This is the same trust Signing gives DocuSign. Everyone else is refused: "Only legal can add a document or a new version. Nothing was added." (`not-allowed`). No new stored field. |
| task:add-brings-words-from-word-into-their-version | `intoLiveDoc` takes a new `version` input, the version the file was made from. Without it, Add uses the session's `editorFile.version`. Word's words go into that version's own doc, even after newer versions came. The newest version with no handle still uses the row's doc. Only a version with no doc of its own, with a newer version on top, is refused, with today's reason (`newer-version`). The row's `artifactId` is never moved by a Word sync. After the words are written, Add calls Legal Document \| Approval `{documentId, op: 'clear', version, from: 'word'}`. **This needs Approval v1 (builder D) deployed.** The deployed Approval v0 does not know `clear`. The call is `onError: CONTINUE`. |
| task:add-writes-one-word-line-per-version (5A) | The "seen" test now keys on person, document and **version** (`ref.v`). The line reads "edited <title> v<n> in Word" with `ref.v` = the version written into. The server lookup still filters by request, `ev`, and the 10-minute cutoff. The document, person and version are matched in the code, so the 100-event page holds a whole request's Word lines in that burst, not only this version's. |

Also, to make the compiler accept the save (no change in behaviour):

- The `'{{'` string literals in six code nodes are now written `'{' + '{'`.
- The Python node's `live` input is typed boolean.
- The chat-card call (LB-513) is placed before the final answer. That is where the stored v30 graph already had it;
  `open_workflow` printed it after the return.

### Add test runs (`workflow_test`)

| run | what it proves | result |
|---|---|---|
| 6af485145add295706d34df3 (v32) | a new document from a template gets its own doc on v1 | v1 `artifactId` = row `artifactId` |
| 6af48517dd35571f7192b76c (v32) | v2 from a file gets its own doc; v1 keeps its doc | v1 e_…8059a, v2 e_…805ad, row on v2 |
| 6af4852464c31201994c5d83 (v32) | the last version stored before keeps the live doc (diff_v1 on RQ-2027) | v1 now holds e_6af417d1fe6f61465b27c353 (the old row doc); v2 own; row on v2 |
| 6af4854929300a4a576124e3 (v32) | typed into v3 (`lastEdited` after v3), then v4 added: no snapshot | no `edits` on any version |
| 6af4856429300a4a57612583, 6af485746f52fd4ca4f9f16e (v32) | 1A: a .docx that gives no words, as a new version and as a new document | `no-text`, nothing added, no row made. The file could not be downloaded at all, which gives no words: no empty .docx could be uploaded from here. |
| 6af485ec6f52fd4ca4fa0645 (v33) | Word's words come back into v2 after v3 and v4 came | v2's doc has Word's words (Doc API read 6af486b85add295706d366fa); v4's doc unchanged (6af486bae94b312364f39149); row stays on v4; Approval clear called |
| 6af485fba84f3112defad4ce, 6af4860064c31201994c6eca (v33) | one Word line per person per version per 10 minutes | one "edited Mutual NDA v2 in Word" (ref v 2) for two syncs, one "… v3 in Word" (ref v 3) |
| 6af4860d6f52fd4ca4fa0c6b (v33) | an old version with no doc of its own is refused (1Test, v1 of 3) | `newer-version`, today's words |
| 6af486d35add295706d36900 (v33) | a locked document refuses a new version | "Signers sign exactly v4…" |
| 6af4885aa84f3112defb3927 (v35) | Word into v3 takes no snapshot | no `edits` on any version |
| 6af4886864c31201994cb5d2, 6af4886aa84f3112defb3ee8 (v35) | final: v6 added with its own doc; 1A refusal | ok; `no-text` |
| unit (whomay) | 3B: asker direct, refused; asker with another automation as caller, refused; asker in the gated submit, let through; asker in Create Request, let through; legal, let through; timer, let through | as listed |
| unit (race) | entry kept, so not lost; entry dropped by a same-moment write, so `lost-race` with the message | as listed |

Not proven by a run: `RUN.parentWorkflowId` as seen by a child Add. A called automation runs its **deployed**
version, so the gated submit test called Add v26. The trust only shows once Add v35 is deployed.

Test documents made: on RQ-2027, `e_6af4849aa9e4d66ca4c7ff05`, `e_6af48515a9e4d66ca4c8059d` (v1 to v6) and v2 on
`e_6af417d3fe6f61465b27c36b` (diff_v1). On RQ-2088, its two papers and v2 on `e_6af487c9a9e4d66ca4c86ad2`. For the tests,
`lastEdited`, `editorFile` (a fake session `lb561-c-test-session`) and a lock (then set back to unlocked, signing
`voided`) were written on `e_6af48515a9e4d66ca4c8059d`.

## Legal Document | Doc API (`6adf4d01dc9159704c386e3d`): v5 to **v6**

Task: task:doc-api-refuses-a-write-into-any-versions-doc.

- The lock read now finds the document by the row's `artifactId` **or** any `versions[].artifactId`. The 423 lock
  ("Out for signature or signed, so every version is read only.") covers every version's doc. It also reads
  `removed`: a write into a deleted document's doc gets 404.
- A write of words (`ops`, `restore`) into a doc no request document names is refused: 404 "No request document has
  this doc, so it cannot be written." A `versions` naming call is not refused. Add and Compare name a doc they just
  made before its row exists, and naming changes no words.
- The 403 for a caller who is not legal and the rev and hash guards are unchanged. Reads stay open.
- Object change, needed for the lookup: `legal_document` v6 to v7 adds `versions.items.artifactId` (string, "Editable
  doc"). It is one optional sub-field, a dry run first, nothing else moved. Without it the storage filter on
  `properties_versions_artifactId` finds nothing, and the compiler refuses it.

| run | what it proves | result |
|---|---|---|
| 6af486b629300a4a576140e2, 6af486b85add295706d366fa, 6af486bae94b312364f39149 | each version's own doc reads on its own (v1, v2, v4) | three different texts |
| 6af486c364c31201994c7ea2 | legal writes into an older version's own doc (v2) | ok, revision 4 |
| 6af486f45add295706d36bde | rev and hash guard on a version's doc | `guard_mismatch` |
| 6af486c429300a4a5761418c | a write into a doc no document names | 404, refused before any call |
| 6af486d129300a4a57614258 | document locked (signing out): a write into v1's doc | 423 "…every version is read only." |
| 6af486d2e94b312364f39331 | a read of a locked document's version | ok |
| unit (L132) | 403 for a caller who is not legal, on a version's doc; a read is open | as listed |

## Legal Document | Change (`6add049ef14ba609d4f9200e`): v3 to **v4**

> **2026-11-14: this refusal is overruled** (dec.2026-11-14.a-delete-goes-ahead-and-the-copies-wait-for-a-platform-purge). The delete now goes ahead and leaves each version's copy in the platform. On QA it was changed to match: Change deployed v9 (saved v10); test run 6af75d4bebff035f1a4f96a9 deleted a three-version document, live run 6af75e11ebff035f1a500b35; the envelope-out refusal stays (6af75d32ebff035f1a4f7af8). Word files are not removed (no SharePoint `op: remove`; ERASE_PROVEN=false).

Task: task:change-refuses-a-delete-while-a-copy-cannot-be-erased (9B). In the delete op, after the legal and signing
checks and before any step that deletes: a document any of whose versions has `artifactId` is refused with "This
document cannot be deleted yet: one of its versions' copies cannot be fully erased." Nothing is deleted and no Activity
line is written. A document with no per-version copy is deleted as today. The compiler rewrote two untouched statements
in the same way as each other: the filter key `properties.mainDocumentId` became `properties_mainDocumentId`, and the
update fields of the rename branch became a field-by-field map.

| run | what it proves | result |
|---|---|---|
| 6af48819e94b312364f3cbc0 | delete of a document with per-version copies | refused, with the words; the row is still there |
| unit (L138) | the same document refused; a document from before (1Test) still goes to the delete as today (`isDelete: true`) | as listed. The real delete was not run (no deletes). |

Blocked: task:change-erases-every-versions-doc and task:change-removes-word-files-and-finishes-on-a-rerun (o.06). Not
built: task:change-takes-the-runs-of-every-version. It deletes `OBJ_lb_contract` and review clause rows, and it can only
be proven by a run that deletes. The brief allows no deletes. It is also a re-check if LB-550 lands first.

## Legal Intake | Delete Request (`6ae43df83687116aedfd403d`): v3 to **v4**

> **2026-11-14: this refusal is overruled** (dec.2026-11-14.a-delete-goes-ahead-and-the-copies-wait-for-a-platform-purge). The delete now goes ahead and leaves each version's copy in the platform. On QA it was changed to match: Delete Request deployed v5 (saved v9), proven on its test copy since only a legal admin may delete a request: the old code refused (6af75dd8158ead43a507e670), the new code deleted (6af75de9158ead43a507ebdc). It still refuses while a version is out for signature.

Sujal's ruling (and 9B): after the request's documents are read, and before the first delete, a request any of whose
documents has a version with `artifactId` is refused. The message is "This request cannot be deleted yet: the document
<title> has a version whose copy cannot be fully erased. Nothing was deleted.", with `deleted` all 0. A request without
such copies is deleted as today.

| run | what it proves | result |
|---|---|---|
| unit (L346) | RQ-2027-style documents with a per-version copy, refused, naming it; documents from before only, no refusal | as listed |
| 6af48827ff143136092ea765 | a real run on RQ-2088 (it has a per-version copy) | refused earlier by today's role check ("Only a legal admin can delete a request…"). This account is not a legal admin, so the new refusal could not be reached in a real run. Nothing was deleted. |

## Legal Intake | Create Request (gated) (`6ae307518ca2527ac1dab5bb`): v7 to **v8**

From the coordinator, for builder A's form (PR #490). The form calls the gated one. Legal Intake | Create Request
(`6adca356…`) cannot be edited as code: `open_workflow` says it is not round-trippable.

- A new input `papers`: `[{templateKey, whose: 'clavia', name} | {file, whose: 'theirs', name}]`.
- After the request is stored and routed, one batch call adds each paper through Legal Document \| Add, with this run
  as the caller, so Add lets the asker's paper through.
- The answer gains `papers`: `[{name, documentId} | {name, error}]` in the order sent.
- `files` and `templateIds` still pass to Create Request as before.

| run | what it proves | result |
|---|---|---|
| 6af487c629300a4a57616cf1 | a submit with a template and a file | RQ-2088 made; `papers` = Mutual NDA e_6af487c9a9e4d66ca4c86ad2, lb578-small-a.docx e_6af487c9b3157039e42354a8 |

## What the book did not say, or what others must do

1. Readers of an older version (Export, Clean Copy, Compare, the page): a version stored before has no handle. Its
   `docVersion` is a snapshot of the **old** live doc. After the first new add, that doc is the handle of the last
   version stored before (`versions[k].artifactId`), not the row's `artifactId`. New versions also keep `docVersion`
   of their own doc, from the naming call.
2. The submit trust (`parentWorkflowId`) and the Approval clear show only once Add v35 and Approval v1 are deployed.
3. The Word sync (builder E) should pass `version` to Add with `intoLiveDoc`. Add writes the merge base under
   `properties.editorFile.versions.<n>` when that session exists. That path uses the number as a map key.
4. When the doc is made but the versions write is lost, the made doc and the stored file stay (2A blocked, o.06).
