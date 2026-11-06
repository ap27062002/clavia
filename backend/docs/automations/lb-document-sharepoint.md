---
nebula: 3
slug: "lb-document-sharepoint"
name: "Legal Document | SharePoint"
summary: "Callable automation behind Open in Word: one SharePoint file per document, made on the first open with every thread and reused after (op open, legal only), and the sync that brings Word's changes and comments back (op sync). The app's Open in Word calls op open."
entities: [{"kind":"automation","name":"Legal Document | SharePoint"}]
planIds: []
updatedAt: "2026-11-06T16:00:00.000Z"
---
Automation id `6ae5fdc8bd879d1920878b09`, saved version 25, deployed as version 16 on orbit UAT (2026-11-06, LB-514). Linked to the Legal Brain solution (`e_6ad809ea14919005cd488483`) by `entity read` on 2026-11-01 (link state COMPLETED), read back with `solution locate --link` on 2026-11-05 (`in-this-solution`). Export: `backend/entities/WORKFLOW_DEFINITION/6ae5fdc8bd879d1920878b09_25.json` (draft v25, the deployed one).

The app reaches it through the data source `LEGAL_SHAREPOINT` (`e_6ae70a8b417713780e482fce`, `app/src/data/callables.ts`). Data sources belong to the app's global page and cannot be linked to the solution.

## What the app uses: op open (Open in Word)

| Direction | Field | Type | Notes |
|---|---|---|---|
| in | `op` | string | `open` |
| in | `documentId` | string | the `legal_document` row id |
| out | `ok`, `url`, `desktopUrl`, `readOnly: false`, `action`, `behind` | | `action: "uploaded"` on the first open (the file is made from the current version with every thread), `"rebuilt"` when a re-open made it again from the page (LB-514), `"opened"` otherwise; `behind: true` when the file does not have every word on the page yet; `url` opens Word for the web |
| out | `ok`, `url`, `desktopUrl: ""`, `readOnly: true` | | out for signature or signed: a view link |
| out | `ok: false`, `code: "not-legal"`, `error: "Only legal can open a document in Word."` | | someone who is not legal; when no role could be read at all the error adds "If you are in legal, your role could not be read: try again." |
| out | `ok: false`, `code: "no-sharepoint"`, `error: "SharePoint is not set up…"` | | the app saves the Word copy instead |
| out | `ok: false`, `error: "SharePoint is not set up for this workspace (…)"` | | no `settings.sharepoint`: the app falls back to Download |
| out | `ok: false`, `error` | | no such document, no version yet, or the file could not be made or put in SharePoint |

Read only (`lockedOf`): the document is `locked`, or its current version has a `signedCopy` or is a PDF. The app draws the "Open in Word (read only)" label from the same test (`opensReadOnly` in `app/src/data/intakeRecords.ts`).

Legal: a signed-in app user whose Legal Brain app role is Legal (`6ae6e7c2bb03e47586493e1f`) or Admin (`66f6619ee1b7374cd11869e1`, `69d62dc61f85b1915f7de6fd`). The node "Who is asking: their roles" (`standard_entities_fetch_users_roles`, on error CONTINUE) reads the caller's roles, and only the role ids count (a role's name does not). Reading users needs USER VIEW, so the Legal role was granted USER VIEW on 2026-11-01 (Harshal Kotti's choice); Default Role was not. For anyone else the read fails, the run carries on with no roles, and that counts as not legal. The member record is no longer read. The app shows Open in Word from the same role ids (`isLegalUser` in `app/src/data/members.ts`).

History: v4 read roles through the same node without the grant and failed for every app user ("User does not have any of the required permissions: [VIEW]", about 6 runs over about 2 minutes). v5 read `USER.roleIds`, which automations do not have, so it answered "Only legal" to everyone. v6 is the fix. v7 (review): ids only, no role names; refusals carry `code`.

The file lives in `<library>/<RQ-number> <request title>/<document>.docx`. The document records it in `legal_document.editorFile` (`folder`, `fileName`, `webUrl`, `viewUrl`, `desktopUrl`, `version`, `openedBy`, `openedAt`, `syncedAt`, `reclaimedAt`, `gone`; since LB-493 also `liveRev`, `syncFails`, `syncError`). While it is there and not `gone`, and `openedAt` is later than `reclaimedAt` (or the session was never closed), the request page shows "Editing in Word since … by …" and re-reads the documents and comments on focus and once a minute.

## op sync (not called by the app)

Editor Sync calls it every minute. When a live session's file changed in SharePoint, its Word comments are read back at that sync (new comments become threads, replies and resolves carry over); its new text, if any, waits until nobody has touched the file for `idleMinutes` (default 10) and then goes onto the newest version's live doc (no version is made since LB-493), which also closes the session. Clavia's comment changes are written into the file when Word has not changed it since the last read. Nothing is taken back while the document is out for signature or signed.

## Draft v25 (2026-11-06, deployed as v16; drafts v23 and v24 were tested, not deployed alone): LB-514, a re-open catches up

The feature, the guard and the proof: `legal-document-open-in-word-catches-up.md`.

- **Op open with the file already up, nobody in Word, not read only** (`n_opick` `check`): new `n_bkIf` → `n_bsync`
  (this automation's op sync, so Word's unread text is taken in first) → `n_bdoc` (the document again) → `n_bout` (the
  live doc) → `n_bdl` → `n_bstr` → `n_brev` (python: Word's copy's tracked changes) → `n_bdec`. `n_dc3e6` now asks
  `n_bdec.have`: behind and safe to make again goes down the first open's own path (`n_wk5xo` … `n_up` → `n_orec`), which
  uploads over the same file. Not made again when the sync failed, the live doc could not be read, or Word's copy has
  tracked changes the page does not have (`editorFile.rebuildError`). A live session is joined as before.
- `n_opick`'s stamps are field by field (`editorFile.openedBy`, `openedAt`), so the sync just before keeps what it wrote;
  on the have path it also gives the file's folder and name and the current version for a rebuild.
- `n_orec`: every file made records `revisions: true`, `behind: false` and `wordBase` (the page it was made from, read
  as Add reads a paragraph; `n_wk5xo` now reads the whole live doc, not its outline). A rebuild keeps the open clashes and
  `rebuiltAt`; when SharePoint does not take the new file it opens the old one with `behind: true` and the reason.
- `n_move` writes `editorFile.behind` from Add's `merge.inStep` after Word's text is taken in.
- `n_jsnke` and `n_mtxl3` hash Word's text with its revisions (`textHash` `r2:…`, and `hash1` the old reading);
  `n_pdec` compares a hash stored before LB-514 with `hash1`, so no file looks changed because of the new hash.
- `n_stopUp` answers `n_orec`'s `action` and `behind`; `n_stopHave` answers `behind`; the result schema has `behind`.

## Draft v22 (2026-11-06, deployed as v14): LB-507, Word and the page together

- **Idle in seconds** (`n_e37o5`): `idleSeconds` in the call or in `legal_intake_settings.sharepoint`, else an
  `idleMinutes` setting, else 30 seconds (the PM's 5 Nov answer; was 10 minutes).
- **`mergeEveryChange`** (setting, off): with it, a live session's changed file is taken in on every sync, not only once
  idle. Off until the request page updates paragraphs in place; today each take-in redraws an open editor.
- **A merge while Word is in use keeps the session open** (`n_move`): Add answered `merge.merged`, the session is live and
  not idle, so no `reclaimedAt`; the answer is `merged from Word`. The base and clashes are Add's to store.
- **The comment writer returns base64** (`n_xwrite`), and a new `n_xfile` (`utility_by_unifyapps_upload_base_64_content`)
  stores it for `n_ugsb7`. The platform's code blocklist (`e_black_listed_command`, added 5 Nov 13:05 UTC) refuses
  `open(` and `import os` in a python step, so v19 could not be deployed again; the unused `import os` is gone too.
- **The timer skips the roles fetch** (`n_rolIf`): `n_9oa6v` fails for the Editor Sync's user -1 (and `n_spick` lets the
  timer through without roles), which ended every timer run `COMPLETED_WITH_FAILURE`. Orbit, 6 Nov: 64 of 64 timer runs
  before the deploy, 0 of 12 after.
- Tested on orbit: a comment added in Clavia still reaches the Word file (`word/comments.xml`); the merge rounds in
  `legal-document-word-merge.md` ran through this version.

## Draft v19 (2026-11-05, deployed as v13): LB-493 review fixes

Two reviews of v18 found a way to lose words, a session that could never close, and an ungated mode. Fixed forward, with Add v17 (`legal-document-add.md`).

- **`editorFile.liveRev`**: the live doc revision the Word file is in step with. A new step `n_wk5xo` reads the Doc API outline on the open's upload path before the file is made, and `n_orec` stores its revision; a re-open that reuses the file leaves it. After each Word write, `n_move` stores the revision Add answers. Add uses it to keep what was typed on the page since then as a snapshot before Word's text goes on (see Add v17).
- **An upload newer than the file**: Add answers `code: "newer-version"` and writes nothing. `n_move` closes the session (`reclaimedAt`), moves `spModified`, `textHash` and `syncedAt` so it does not retry, sets `editorFile.syncError` to the reason ("v<n> was added after this Word file was made from v<m>, so Word's edits were not brought in. They are still in the SharePoint file."), and the sync answers `{ok:false, action:"failed", error}`. The next Open in Word reuses the old file and is refused again until the file is remade (`f.2026-11-05-a-word-file-older-than-the-newest-version`).
- **No text**: an empty or unconvertible Word file (Add `code: "no-text"`) closes the session without writing (`reclaimedAt`, `spModified`, `textHash`, `syncedAt`) and answers `{ok:true, action:"closed, no text"}`. Before, the session stayed live and was retried every minute, so the page stayed read only and Signing refused.
- **Repeated failures**: a failed or refused write (`write-failed`) still moves only field-level `editorFile.syncTriedAt` and leaves the session open, and now also counts `editorFile.syncFails`; from the 5th failure in a row `editorFile.syncError` is "Word's edits could not be brought in after 5 tries: <reason>". The request page shows it on the "Editing in Word" band. A successful write or a close sets them back to 0 and "".
- `n_move` decides failure on Add's `ok` alone (v18 also failed on `versionN < 1`), and every write it makes is field-level, so a concurrent open is never overwritten. The idle close and the no-new-text close also clear the failure fields when they close a live session.
- Unchanged: the idle length (10 minutes), comments, push, gone, failed reads, locked and signed documents, who may sync.
- Tested on orbit (2026-11-05, throwaway requests "QA LB-493 fix m1/m2", deleted after with the QA cleanup automation):
  - Word text: answered `edited in Word`; `liveRev` 5, `syncFails` 0, versions 1. A second file change answered `reopened`, `liveRev` 6. Four Word writes in about 7 minutes left one "in Word" Activity line.
  - Failures: forced with a live doc id that answers 404; five syncs answered `failed` with `syncFails` 1 to 5, and at 5 `syncError` was set, `spModified` and `reclaimedAt` unmoved; with the real id back, the next sync wrote the text and cleared both.
  - Page typing after a close, then a Word change: `reopened`; v1 got `edits` (revision 7) with the earlier snapshots in `editsEarlier`; `liveRev` 8.
  - An upload newer than the file: `failed` with the newer-version reason; `syncError` and `reclaimedAt` set, currentVersion 2, the live doc not written.
  - An empty .docx: `closed, no text`, no `lastEdited`, 1 version.
  - Regressions: the untouched idle close (`session closed`), a Word comment only (`comments from Word`), the open's upload path (run `6aec39ba056184234490897d`, `liveRev` 1).
  - Add was deployed about 10 minutes before this automation (its draft runs call the deployed Add). In that gap v18 ran against the new Add: any `ok:false` was a retry stamping `syncTriedAt`, and a write stored no `liveRev`, so the next sync takes a snapshot; no harm.
- Best practice 56 (76 of 85 checks); every failing check is on a step this change did not add, or would change behaviour.

## Draft v18 (2026-11-05, deployed as v12): LB-493, a Word session makes no version

The PM ruled on 2026-11-05 (legal-document.reclaim-as-version.r.a-session-close-makes-no-version) that a session close makes no version: the session's edits land on the newest version's live doc, exactly as words typed on the page do, and a version comes from an upload alone. Until v17, Word's text reached Clavia only through the version "Edited in Word", so the version could not simply be dropped: the text is now written into the live doc instead.

- **Word's text goes onto the live doc**: `n_newv` ("Word's text onto the live doc (no version)"; the run log still shows its old title) calls `Legal Document | Add` with `intoLiveDoc: true` (and `fromEditor`, `editedAt`, no `name`). Add converts the .docx to text as for an upload and writes it with the same guarded `replace` (`ifRev` the live doc's revision just read), but saves no version: `versions` and `currentVersion` stay as they are. It sets `lastEdited` to the person who opened the file, and adds one Activity line "edited <title> in Word" (`ev: event`) — see `legal-document-add.md` v15.
- **Both paths**: an idle live session with changed text (answer `edited in Word`, was `new version from Word`; the session closes, `reclaimedAt`) and a closed, unlocked session whose file got new text (answer `reopened`, `openedAt` re-stamped) go through the same branch.
- **Comments**: when Add answered ok, a new step `n_pp2e4` reads the file's Word comments (`Word Comments` op `read`, `live: true`, the downloaded file, the current version; on error continue), as the comments path does. Before, Add read them from the new version's stored file; with no new version that read would have used the old version's file.
- **`n_move`** ("The file holds the new version") keeps `editorFile.version` at the current version and moves `textHash`, `spModified`, `syncedAt`, and `reclaimedAt` (live) or `openedAt` (reopen).
- **A refused or failed write**: when Add answers `ok: false` (the Doc API refused the guarded replace, e.g. `guard_mismatch` for a stale revision, or the write failed), nothing of the document changes but `editorFile.syncTriedAt` (new step `n_jktc8`), and the sync answers `{ok:false, action:"failed", error}` (`n_stopNewE`, was `action: "pull"`). `textHash` and `spModified` stay, so the next sync reads the file again and retries; the session stays open. The page is still locked while a Word session is open (finding `f.2026-11-05-page-still-read-only-while-in-word`), so a clash should be rare; the page/Word merge is not built.
- New steps: `n_f4ra6` (did Add answer ok?), `n_pp2e4`, `n_jktc8`. `n_wgj6n` now declares its `action` and `textChanged` inputs (v17 already passed them; the compiler refused to save without the declaration); no behaviour change.
- **Unchanged**: the idle length (still `idleMinutes`, default 10, in whole minutes; the PM's 30 seconds is the separate finding `f.2026-11-05-idle-is-still-10-minutes`), `reclaimedAt` stamping, the untouched close (`session closed`), comments, push, gone, failed reads, locked and signed documents, who may sync.
- Every close replaces the live doc's blocks, as the version path did before, so block ids change.
- Tested on orbit (2026-11-05, throwaway request RQ-1971 "QA LB-493 word live doc"; the file's text changed by uploading an edited copy into SharePoint):
  - (a) idle pull with changed text, draft run `6aec2d76cdb10a12527cb17c`: `{ok:true, action:"edited in Word"}`; the live doc (outline run `6aec2d8c03b6cd105e61fbd3`) went to revision 3 and ends with the sentence typed in the file; versions length 1, currentVersion 1; `lastEdited` = the opener, `n: 3`; `reclaimedAt` set; `textHash` moved; Activity row "edited Mutual NDA in Word", `ev: event`.
  - (b) untouched session, draft run `6aec2da903b6cd105e620671`: `{ok:true, action:"session closed"}`, Add not called.
  - (c) closed session whose file got new text, on the deployed v18, run `6aec2e4a05618423448dbb39`: `reopened`, `openedAt` later than `reclaimedAt`, currentVersion unchanged, the live doc (outline run `6aec2e5905618423448dbcc8`) holds the new sentence. (The first draft try of (c), run `6aec2d9aa3092015b261c529`, was raced by the deployed v17 timer, which made one "Edited in Word" version on the throwaway document before v18 was deployed.)
  - (d) a Word comment only: became Clavia thread `e_6aec2df700c509147da0d9a8` through the comments path, which v18 leaves unchanged.
  - (e) a failed write, draft run `6aec2e1b1c0b6c07bf36da76`: `{ok:false, action:"failed"}`; only `editorFile.syncTriedAt` changed (`textHash`, `spModified`, `reclaimedAt`, `currentVersion`, `lastEdited` unchanged, no Activity row); the next sync brought the text in. The failure was forced with a write that fails (HTTP 404), not a real stale revision: the gap between Add's outline read and its write is too small to race. The Doc API's answer to a stale guarded replace (run `6aec2d4305618423448d98cc`: `results: [{refused: "guard_mismatch"}]`) is what Add's `n_ocwmc` turns into `ok: false`.
- Best practice 57 (76 of 85 checks). Exceptions: CHECK_22 nested conditions and CHECK_38 whole-object params (`n_move` and older Groovy steps), kept as they are; the rest are on steps this change did not touch.

## Draft v17 (2026-11-04, deployed as v11): LB-331, a Word edit names who made it

- **The version from Word knows where it came from**: `n_newv`, the call to `Legal Document | Add` that saves "Edited in Word", also passes `fromEditor: true` and `editedAt: {{ n_e37o5.outputs.result.modified }}` (SharePoint's last-modified time of the file). Add then credits the version to the person who opened the file in Clavia, lists the session's openers as its `editors`, names that person on the Activity line and sets the document's `lastEdited` (see `legal-document-add.md`). Before, Editor Sync and every call it makes run as the system user (`-1`), and Add took the version's author from the run, so a Word version was credited to the system and `lastEdited` was never set.
- Tested on orbit (2026-11-04, a throwaway document on RQ-1391, deleted after with its Activity lines and its SharePoint file): opened in Word as Naman (86073), a sentence typed in Word for the web, saved at 14:51:59 UTC. The timer's run (Editor Sync `6aeb491cc4a4c168f97d75b1`, user -1) made v2 "Edited in Word" at 15:02:56 through Add (also user -1). v2's file holds the typed sentence; `by` and `editors` are Naman; `lastEdited` is `{86073, Naman, at: 14:51:59 UTC, n: 1}`; the Activity line names Naman; the session closed.

## Draft v16 (2026-11-04, deployed as v10): LB-433 part 1, Clavia's comment changes catch up with the file

- **A closed session still gets Clavia's comment changes**: `n_e37o5` answers `push` for a closed session (not locked) when Word has not changed the file and Clavia has a comment change the file has not had. Before, a closed session answered `none`, so a resolve in Clavia after the idle close waited for the next comment change.
- **A second Open in Word writes the comments in**: new step `n_opush` ("Bring the file's comments up to date") calls this automation with `op: push` after an open that reuses the file (`have: true`), so the file holds Clavia's current threads.
- While the file is open in Word for the web, SharePoint refuses the upload (423, locked for shared use); only the Word add-in can reach an open Word window.

## Draft v15 (2026-11-03, deployed as v9): LB-422, Word comments within a minute or two

- **Comments do not wait for the idle window**: `n_e37o5` answers a new action `comments` (was `wait`) for a live, unlocked session whose file changed but has not been idle for `idleMinutes`. `n_icw06` sends `pull` and `comments` down the same download, hash and read path. `n_b6u5l` makes a version only on `pull` (the file idle), so on `comments` a text change goes to the comment read instead. `n_wgj6n`, on `comments`, writes `syncedAt`, and `spModified` only when the text did not change: a text change stays unseen, so the idle sync still makes the version. `reclaimedAt` is not touched, so the session stays open. Locked documents, closed sessions, `pull`, push and gone are as in v14.
- With Editor Sync now every minute (its v6), a comment made in Word reaches Clavia in about 1 to 2 minutes, where it took 10 to 15 (LB-422: a Word comment of 13:48:24 UTC was stored at 14:01:45). A comment-only change in Word also stops holding Clavia's own pushes back for 10 minutes.
- Tested on orbit (2026-11-03, a throwaway request deleted after): a Word comment uploaded into the live file at 16:27:03 UTC was a Clavia thread at 16:28:32 (90 s), by the timer alone; no version, `reclaimedAt` unchanged. A text edit with a comment: the comment arrived in 100 s, no version, `spModified` kept, no thread doubled on the next round; after 10 idle minutes the text became "Edited in Word" as before.

## Draft v14 (2026-11-02, not deployed)

- **No comment read without the file**: on the pull path's "no text change" branch, the call to Word Comments `read` (`n_f26hl`, `live: true`) now sits under a new condition `n_cpdmq` ("The file was downloaded and read?", `n_pdec.read == true`). When the download (`n_wn18b`) or its read failed, Word Comments is not called at all; the sync answers `{ok:false, action:"failed"}` and writes only `editorFile.syncTriedAt`. Before, the call went out with an empty file, Word Comments fell back to the version's stored .docx, and every thread an earlier Word read saw was marked removed ("deleted a comment … in Word").
- **A closed session can go quiet**: a closed session whose file changed in SharePoint without new text (a comment in Word, or Clavia's own push) used to keep `spModified` later than `reclaimedAt` for ever, so Editor Sync never counted it quiet. Now the closed-session comment read (`n_wgj6n`) moves `reclaimedAt` up to the file's modified time it read, and a later sync that finds no change (`n_e37o5` stamp) moves it up to `spModified` when that is later. Both only while the row is still closed (`openedAt` not later than `reclaimedAt`) and never past now, so the session stays closed and an open in between is never undone. `spModified` is only ever written after a read found no new text, or after Clavia's own push wrote the file.
- **Who may sync**: `n_spick`'s label is now "Who may sync: the editor timer or legal, else refused". The node's stored `title` is still "Its SharePoint file": the automation DSL sets only the label (`subTitle`), so the title can be changed only in the builder.
- Tested: rows q1 (closed session, comment pushed, next sync `none`; `reclaimedAt` moved from the close time 1793601548393 to 1793601555000, the pushed file's modified time) and Word Comments w7. The failed-download path cannot be caused from a test row (the file-details call must succeed and the download fail): proved by code read.

## Draft v13 (2026-11-02, not deployed)

- **A failed SharePoint read is not "gone"**: `n_e37o5` marks a file gone only when SharePoint answers HTTP 404 with "... does not exist." (code `-2130575338`). Any other failure of the file-details call (throttle, outage, expired connection, a 404 with no such text, e.g. a wrong site's "404 FILE NOT FOUND") is action `failed`: one narrow write of `editorFile.syncTriedAt` and the answer `{ok:false, action:"failed", error:"Could not read <file> in SharePoint (<reason>); nothing was changed. The next sync tries again."}`. No gone, no `reclaimedAt`, no `inSharePoint` change, no version. Signing refuses a send on it. Push keeps answering `none`.
- **A failed download on the pull path** answers the same `failed` (only `syncTriedAt`) instead of `ok:true`.
- **Open**: an upload whose text hash cannot be read back is refused, nothing written (before, an empty `textHash` made the next idle sync take the unchanged file back as a version). The open path derives no "gone" from a call. `n_up` replaces a file already at the path, which is why a false gone mark used to overwrite unpulled Word edits.
- **Re-open by the same person** updates that person's `openedBy[].at` (and name), so the band and Signing's refusal name them again after an idle close.
- Tested: run `6ae82b659ec43c6ee2c303c8` (real 404 -> gone), run `6ae82b539594aa458c9ed3d3` (non-404 failure -> `ok:false`, only `syncTriedAt` changed). A throttle, outage or expired token cannot be caused here: proved by code read.

## Draft v12 (2026-11-02, not deployed)

- **One live test** everywhere (also in Signing, Editor Sync and the app's `liveEditorFile`): `uniqueId` set, not `gone`, and `reclaimedAt` empty or `openedAt` later than it. Every open re-stamps `openedAt`, a second person's included.
- **Idle close**: an idle live session is closed (`reclaimedAt`, and `syncedAt`) whether or not its text changed; a changed text is first saved as "Edited in Word".
- **Closed session, not gone, not locked**: if the file changed since the last sync and its text differs from what was last pulled, the version is saved and `openedAt` is re-stamped (answer `reopened`), so the session is live until its next idle close. A comment-only change runs the comment read and stamps only `spModified`/`syncedAt`.
- **Rotation**: every sync that reads the file and changes nothing stamps only `properties.editorFile.syncedAt` (a narrow write that cannot overwrite a concurrent open), so Editor Sync's least-recently-synced order moves on.
- **Who may sync**: node `n_spick` ("May this caller sync"; the run log still shows its old name "Its SharePoint file") lets the timer or app role Legal/Admin through; `n_0xqw6` refuses the rest. In v7 `n_spick` was the file picker, which is now `n_39u4f`.

## How it was proved (2026-11-01, local app against orbit UAT)

- A signed-in app user with neither role: the app draws no Open in Word, and a direct `op: "open"` call answers `ok: false`, "Only legal can open a document in Word."
- Legal was not signed in. The app's legal paths were run with that user shown as a lawyer in the browser only and the automation's answers stubbed: the tab is pointed at `url`; "SharePoint is not set up" saves the Word copy; another error is shown as it comes; a locked document reads "Open in Word (read only)"; a live `editorFile` shows "Editing in Word since … by …".
- A real open by legal against SharePoint is not yet tested.
