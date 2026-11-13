# LB-561 build E: the Word side of every version (backend)

Builder E, 2026-11-11. Area: the six Word automations below, through UnifyApps Headless on orbit UAT. Every change is a
saved draft. **Nothing is deployed.** Nothing was deleted. Test runs used RQ-2027 test data only.

## What was saved

| automation | id | read live | saved draft | deployed (unchanged) |
|---|---|---|---|---|
| Legal Document \| SharePoint | 6ae5fdc8bd879d1920878b09 | v31 | **v40** | v22 |
| Legal Document \| Sync Now | 6af2b44dbee3263b44ea6eed | v7 | **v10** | v7 |
| Legal Document \| Editor Sync | 6ae81b0ba34aee0d4eefa93d | v8 | **v11** | v4 |
| Legal Document \| Word Add-in | 6af2f21a5fccb60184f194bb | v4 | **v6** | v4 |
| Legal Document \| Word Clash | 6aed7e12a3092015b2a682ee | v0 | **v2** | v1 |
| Legal Document \| Word Comments | 6ae5dd923687116aedc93336 | v27 | **v28** | v22 |

The versions in between were earlier saves of the same work. Each one is replaced by the version in bold.

## The shapes, as the coordinator set them (shared with builders B and C)

- `versions[n-1].artifactId`: version n's own editable doc, written by Add (builder C). `lbDoc` reads this handle. A version
  without one uses the row's `artifactId` only when it is the newest. Otherwise it has no doc of its own (stored before
  every version was editable).
- `editorFile.versions["<n>"]`: version n's Word session, with the same keys `editorFile` holds today: provider, folder,
  fileName, serverRelativeUrl, uniqueId, links, version, openedBy, openedAt, reclaimedAt, syncedAt, spModified, textHash,
  liveRev, wordBase, wordMarks, clashes, behind, pushedAt, syncFails/syncError, addinAt. The two new keys are `pausedAt`
  and `pausedWhy`.
- A session opened before LB-561 stays where it is, at the **top** of `editorFile`, as the session of `editorFile.version`.
  Every reader treats it as that version's session (`lbSess` / `lbAll`). It is not moved. Builder B's band and the
  Signing refusal must read both places.
- The lease (`syncLease`, `syncToken`, `syncDoneAt`) stays at the top of `editorFile`, one per document. This keeps one
  sync per document at a time, as before.
- Each version's working file is `<title> v<n>.docx` in the request's one folder.
- SharePoint `op open` takes `version`, the stored number. `op reconnect` takes `documentId` only.

## Tasks done

| task | done in | how it was proved |
|---|---|---|
| task:sharepoint-opens-each-version-as-its-own-file | SharePoint v40 | runs below: v1 and v2 each get their own file and session; a re-open reuses the file; a version stored before is refused with `no-doc`; a missing version is refused |
| task:sharepoint-syncs-each-versions-file-into-it | SharePoint v40, Sync Now v10 | a sync of v1 closes only v1's session and makes no version; a rebuild of v1 keeps v2's session. Add gets `version` and `session` |
| task:sharepoint-carries-each-versions-threads | SharePoint v40 | the matcher reads every thread, 500 at a time until a page is short. Push and pull use only that version's threads (`onVersion`). Moving threads in and out of a real file **needs Word** |
| task:sharepoint-reconnect-catches-up-each-version | SharePoint v40 | (a) pause marking is built. A real expired sign-in **needs SharePoint**. (b) `op reconnect` picks the paused sessions, catches each one up through Sync Now and then push, and is legal only. A good read ends the pause. Runs below |
| task:editor-sync-closes-every-versions-session | Editor Sync v11 | one entry per document and version, sorted by oldest sync, 50 per run; Sync Now is called with `version`; a failure stamps that session's own `syncTriedAt`. **Not run**: see "Not run" |
| task:sync-now-syncs-the-version-of-the-file | Sync Now v10 | the plan picks `editorFile.versions.1` for `version: 1` and still takes the per-document lease (run below) |
| task:word-add-in-finds-the-version-of-its-file | Word Add-in v6 | `find` on the v1 file gives v1 and v1's doc, on the v2 file gives v2, on a file from before LB-561 gives v1 and the row doc, and on an unknown file gives "not a document of yours". `changes` reads the version's own doc and its own Word base |
| task:word-clash-settles-on-the-versions-session | Word Clash v2 | a v1 clash and a v2 clash settled one after the other. Each version's words went into its own doc, and each clash left only its own session |
| task:word-comments-reads-each-version-as-it-stands | Word Comments v28 | a version with its own doc is read from that doc as it is now (`docPath` is v1's doc, `edited` is true). Both thread reads are paged |
| 5A, one Word line per person, per version, per 10 minutes, naming the version | Add (builder C) | The sync automations pass `version` and `session` to Add together with `intoLiveDoc` (SharePoint pull and Sync Now `addin`). They write no Word line of their own. C's Add v35 writes the line and keeps the merge base under `editorFile.versions.<n>`, as the coordinator said |
| A Word clash names its version | Word Clash v2 | settled on the version's session (`version`, or else the session whose clash list holds the paragraph), and written into that version's doc |
| A delete removes each version's Word file | SharePoint v40 `op remove` | **Built and unreachable.** `ERASE_PROVEN = false` refuses every call before any delete step: "Word files are not removed yet: a delete is refused while any copy of the document cannot be fully erased." Only named `.docx` files are listed, so a blank name can never point at the folder. **Never run** (no deletes). Change (C) calls it once o.06 is proven and the gate is opened |

## Which SharePoint connection the sync uses

Neither the request's nor the person's. Every SharePoint step in Legal Document | SharePoint (v31 live and v40 draft)
names one fixed connection, `connectionId: "6a5dd9741001c143f099d23d"`. That covers open, download, upload, create
folder, file details, and the new remove. The other five automations reach SharePoint only through it.
`legal_request`, `legal_document` and `legal_intake_settings` have no connection field. So one expired sign-in pauses
every session of every document at once, and "Reconnect" means re-authorising that one workspace connection. Builder B's
popup for connecting a new connection would create another connection that the sync never uses. The band's Reconnect
should re-authorise `6a5dd9741001c143f099d23d`, then call `op reconnect` once for each document. This question is for
write-proofs / PM. The book's "the request's SharePoint connection" does not match the code.

## Test runs (workflow_test, RQ-2027, draft versions)

Test data that I made:
- two docs through Doc API POST `/api/doc` (e_6af48694a6554636e766d0a6 for v1, e_6af48698a6554636e766d0f4 for v2), runs
  6af48694dd35571f7192cf93 and 6af48697ff143136092e66e2
- test document **e_6af486b6b3157039e423229f** "LB-561 E Word test (Claude, delete me)" on RQ-2027, with v1 and v2 each
  holding its own `artifactId` (as Add will write them)
- two working files in the RQ-2027 test folder, "… v1.docx" and "… v2.docx"
- editorFile edits by hand on that test doc only (pausedAt on v2, test clashes)

All of these can be removed by a person. I removed nothing.

| what | run id | result |
|---|---|---|
| SP open v1 (new session at versions.1) | 6af4873b64c31201994c94b4 | uploaded, file "… v1.docx", `editorFile = {versions: {1: …}}` |
| SP open v2 (second version, own file) | 6af4874fff143136092e8bfd | uploaded, "… v2.docx"; versions.1 untouched |
| SP re-open v1 (reuse, stamps on versions.1 only) | 6af4875da84f3112defb0ad9 | opened; updates `properties.editorFile.versions.1.openedBy/openedAt` |
| SP open v1 of QA-NDA-v1 (stored before, no own doc) | 6af48767dd35571f7192eca1, 6af4896429300a4a5761a1e2 | refused, code `no-doc` |
| SP open v7 (no such version) | 6af48769ff143136092e8e78 | refused |
| SP sync v1, untouched and idle | 6af487a629300a4a576169b1 | "session closed": v1 reclaimedAt set, v2 unchanged, still 2 versions, artifactId unchanged |
| SP reconnect with v2 paused | 6af487e464c31201994cab7c | picks `[{n: 2, paused: true}]`, "caught up 1 of 1 version: v2" |
| SP sync v2 after the pause | 6af487e7ff143136092ea023 | pausedAt 0 / pausedWhy '' on v2 only |
| SP reconnect with nothing paused or open | 6af488ce64c31201994cc516 | "nothing to catch up" |
| SP legacy doc (top session) open and sync, no version | 6af488da64c31201994cc6aa, 6af488e064c31201994cc755 | works as before on the top session; no versions map made |
| SP v40: v1 closed, its doc edited, re-open (rebuild) | 6af489d3ff143136092edd36, 6af489d829300a4a5761ac43 | rebuilt v1 at liveRev 5; **v2's session unchanged** (this was the fix in v40, see "Found while testing") |
| Sync Now v8 baseline / v10 with version 1 | 6af485b864c31201994c651e, 6af48967a84f3112defb7190 | lease filter resolves the same as v7; plan gives `n: 1, path: editorFile.versions.1` |
| Word Add-in find v1 / v2 / pre-LB-561 file / unknown | 6af4896a5add295706d3cc3e (v6), 6af4880cdd35571f7192fc22, 6af4880e29300a4a57617566, 6af48810e94b312364f3ca96 | v1 with v1's doc; v2 with v2's doc; legacy v1 with the row doc; refused |
| v1's doc typed into, then add-in `changes` v1 / v2 | 6af488245add295706d39d05, 6af48826a84f3112defb2e69, 6af48828a84f3112defb2f2d | v1: one edit "eighteen months" for v1's file; v2: in step, no edits |
| Word Clash v1 (no version given) keep word, v2 keep word | 6af489846f52fd4ca4fa88d2, 6af48988a84f3112defb750d | v1 doc Term "thirty months", v2 doc Term "four years"; each clash left only its own session |
| Word Clash on a paragraph with no clash | 6af4884be94b312364f3d048 | refused, "no change from Word waiting" |
| Word Comments list (paged read) on Mutual NDA | 6af488585add295706d3a451 | 4 threads read, which is 4 of the 4 stored |
| Word Comments write v1 / v2 | 6af4886364c31201994cb546, 6af4886764c31201994cb5c3 | v1: pick reads v1's own doc (`docPath /api/doc/e_6af48694…/outline`, edited) and asks Export for v1 |

## Not run, or not proved, and why

- **Needs Word or SharePoint:** these proofs need a person typing in Word or a real expired sign-in. The tests above prove
  where the data goes, not those live parts:
  - proof.v1-opens-as-its-own-word-file (words typed in Word)
  - proof.v2s-word-file-comes-back-after-v3-came
  - proof.v1s-word-file-carries-v1s-threads
  - proof.a-word-comment-on-v1-is-a-v1-thread-at-the-next-sync
  - proof.reconnecting-v1s-word-file-catches-up-in-order
  - proof.ben-edits-v2-and-v3-in-word-one-line-each
  - proof.two-versions-typed-at-once-meet-no-clash
- **Callees run their deployed copy in a test run.** SharePoint's draft calls Sync Now, Word Comments, Export and Add as
  deployed. So the content of a version's new Word file, and the pull into the version's doc, are not proved until these
  are deployed together with Add (C) and Export:
  - In run 6af4886364c31201994cb546, Word Comments v28 asks Export for v1, and the deployed Export answers 404. The copy
    falls back to v1's uploaded file, so v1's Word file does not yet hold v1's typing.
  - **Export (task:export-reads-each-version-as-it-stands, not mine) must read `versions[n].artifactId`** for a version
    with its own doc. Otherwise Open in Word and Download of an edited older version stay wrong.
- **Editor Sync v11 was not run.** Every run ends by calling Word Comments `op sweep`, which deletes Download copies
  (`e_asset`) older than a day. The brief forbids deletes. The two Groovy nodes it changes use the same helpers that the
  SharePoint runs exercised.
- **Pause marking (a)** fires only on HTTP 401, a 403 that is not a lock, or token, consent or AADSTS wording. It is not
  proved without a real expired sign-in.
- **"In the order each happened" (b) is not fully met.** The catch-up brings Word's side in first (text and comments),
  then writes Clavia's comment changes into the file. Nothing stores when each change on either side happened, so
  changes from the two sides are not interleaved in time. Someone needs to decide whether this order is enough, or
  whether a change log is wanted.
- **More than 500 threads** were not tested: no test document has 500 threads. The paging loop is the same pattern as
  Editor Sync's paged read.

## Found while testing (fixed in the drafts)

- The v39 rebuild of a version's file wrote `properties.editorFile` whole when the open reused a session. That dropped
  every other version's session (run 6af4894cff143136092ed0ac on the test doc). Fixed in v40: the reuse path also
  carries `hasEditor`, `hasVersions` and `keep`. When that is unknown, it writes only `editorFile.versions.<n>`. Proved
  by 6af489d829300a4a5761ac43.
- Epoch times read as int overflowed (`pausedAt`). Times now use `lbL` (long).

## Regression check (backend)

- **Who calls these automations:** the request page (SharePoint open/sync/push through Sync Now), Signing (SharePoint
  sync), Legal Intake \| Change Comment (SharePoint push), Editor Sync (Sync Now), the Word add-in (Word Add-in), Word
  Clash (the page's clash card), and Word Comments' callers (SharePoint, Sync Now, Word Add-in, Download). Each new input
  (`version`) is optional. Without it, each automation acts on the session opened last, which is the top session for
  every document opened before LB-561. So today's callers keep working (legacy runs 6af488da…, 6af488e0…, and find on a
  pre-LB-561 file).
- **Readers outside my area** that must read `editorFile.versions` once these are deployed:
  - Legal Intake \| Signing v16 refuses on the one top session (task:signing-refuses-while-any-version-is-in-word).
  - The page band (builder B).
  - Add (builder C), which reads `editorFile.wordBase`/`liveRev`/`clashes`; it gets the session path in `session`.
  - Legal Document \| Change (C), whose delete should call SharePoint `op remove` once the gate opens.
  - The Word add-in client must pass `version` from `find` to `apply`, `changes` and `comments`. The client is not in my
    area. Without it, the default session is used.
- **The save check now refuses** the existing filters on `properties.editorFile.*` (INVALID_FILTER_COLUMN).
  `legal_document` lists `editorFile` and `inSharePoint` under `unmirroredFields`, so the field exists in only one half
  of the object's schema. The store still filters on them (Sync Now baseline run). Sync Now's lease filters and the
  add-in's find therefore pass the field names as values from a code step. The filters are unchanged at run time: run
  6af485b864c31201994c651e shows `properties.editorFile.syncLease` in the filter and the lease taken. The object should
  be fixed so that both halves hold `editorFile` and `inSharePoint`. That is an object task, not mine, and I did not do
  it.
- **Word Comments' result `threads`** was typed `integer`, but `op list` has always answered an array. The save check
  now refuses this, so the key carries a description and no type. Callers read it in code, so nothing changes for them.
- **Two-braces tests:** `startsWith('{{')` is written as `startsWith('{' + '{')` in five nodes, because the save check
  read the two braces as a broken pill. The test is the same.
- **Node names:** a node the compiler gave a new id shows the connector's default name, such as "Execute Groovy code".
  The TS code keeps a comment above each one.
- **Best practice scores** of the saved drafts:

  | automation | draft | score |
  |---|---|---|
  | SharePoint | v38 | 50 |
  | Sync Now | v9 | 76 |
  | Editor Sync | v10 | 88 |
  | Word Add-in | v5 | 93 |
  | Word Clash | v1 | 96 |
  | Word Comments | v28 | 63 |

  The failing checks are patterns the automations had before:
  - "secret key" on the `syncToken` and `token` fields
  - self-call cycles, such as SharePoint calling itself for `push` and now `reconnect`
  - Thread.sleep in the lease wait
  - unprojected fetches

  I made no fix round on the 2,000-line SharePoint, to keep its behaviour unchanged. The scores before my changes were
  not read.
- No frontend files were changed, so there is no tsc, vitest or oxlint run for this PR.

## Not said by the book (for write-proofs / PM)

- The book says Reconnect re-authorises "the request's" connection. The code has one workspace connection (above).
- A Word file opened for a version that is a comparison: today's Open in Word allows it, and nothing here changed that.
  The book does not say whether a comparison version gets a working Word file.
