---
nebula: 3
slug: "lb-document-sharepoint"
name: "Legal Document | SharePoint"
summary: "Callable automation behind Open in Word: one SharePoint file per document, made on the first open with every thread and reused after (op open, legal only), and the sync that brings Word's changes and comments back (op sync). The app's Open in Word calls op open."
entities: [{"kind":"automation","name":"Legal Document | SharePoint"}]
planIds: []
updatedAt: "2026-11-04T16:00:00.000Z"
---
Automation id `6ae5fdc8bd879d1920878b09`, saved version 17, deployed as version 11 on orbit UAT (2026-11-04, LB-331). Linked to the Legal Brain solution (`e_6ad809ea14919005cd488483`) by `entity read` on 2026-11-01 (link state COMPLETED). Export: `backend/entities/WORKFLOW_DEFINITION/6ae5fdc8bd879d1920878b09_17.json` (draft v17, the deployed one).

The app reaches it through the data source `LEGAL_SHAREPOINT` (`e_6ae70a8b417713780e482fce`, `app/src/data/callables.ts`). Data sources belong to the app's global page and cannot be linked to the solution.

## What the app uses: op open (Open in Word)

| Direction | Field | Type | Notes |
|---|---|---|---|
| in | `op` | string | `open` |
| in | `documentId` | string | the `legal_document` row id |
| out | `ok`, `url`, `desktopUrl`, `readOnly: false`, `action` | | `action: "uploaded"` on the first open (the file is made from the current version with every thread), `"opened"` after; `url` opens Word for the web |
| out | `ok`, `url`, `desktopUrl: ""`, `readOnly: true` | | out for signature or signed: a view link |
| out | `ok: false`, `code: "not-legal"`, `error: "Only legal can open a document in Word."` | | someone who is not legal; when no role could be read at all the error adds "If you are in legal, your role could not be read: try again." |
| out | `ok: false`, `code: "no-sharepoint"`, `error: "SharePoint is not set up…"` | | the app saves the Word copy instead |
| out | `ok: false`, `error: "SharePoint is not set up for this workspace (…)"` | | no `settings.sharepoint`: the app falls back to Download |
| out | `ok: false`, `error` | | no such document, no version yet, or the file could not be made or put in SharePoint |

Read only (`lockedOf`): the document is `locked`, or its current version has a `signedCopy` or is a PDF. The app draws the "Open in Word (read only)" label from the same test (`opensReadOnly` in `app/src/data/intakeRecords.ts`).

Legal: a signed-in app user whose Legal Brain app role is Legal (`6ae6e7c2bb03e47586493e1f`) or Admin (`66f6619ee1b7374cd11869e1`, `69d62dc61f85b1915f7de6fd`). The node "Who is asking: their roles" (`standard_entities_fetch_users_roles`, on error CONTINUE) reads the caller's roles, and only the role ids count (a role's name does not). Reading users needs USER VIEW, so the Legal role was granted USER VIEW on 2026-11-01 (Harshal Kotti's choice); Default Role was not. For anyone else the read fails, the run carries on with no roles, and that counts as not legal. The member record is no longer read. The app shows Open in Word from the same role ids (`isLegalUser` in `app/src/data/members.ts`).

History: v4 read roles through the same node without the grant and failed for every app user ("User does not have any of the required permissions: [VIEW]", about 6 runs over about 2 minutes). v5 read `USER.roleIds`, which automations do not have, so it answered "Only legal" to everyone. v6 is the fix. v7 (review): ids only, no role names; refusals carry `code`.

The file lives in `<library>/<RQ-number> <request title>/<document>.docx`. The document records it in `legal_document.editorFile` (`folder`, `fileName`, `webUrl`, `viewUrl`, `desktopUrl`, `version`, `openedBy`, `openedAt`, `syncedAt`, `reclaimedAt`, `gone`). While it is there and not `gone`, and `openedAt` is later than `reclaimedAt` (or the session was never closed), the request page shows "Editing in Word since … by …" and re-reads the documents and comments on focus and once a minute.

## op sync (not called by the app)

Editor Sync calls it every minute. When a live session's file changed in SharePoint, its Word comments are read back at that sync (new comments become threads, replies and resolves carry over); its new text, if any, waits until nobody has touched the file for `idleMinutes` (default 10) and then becomes a new version "Edited in Word", which also closes the session. Clavia's comment changes are written into the file when Word has not changed it since the last read. Nothing is taken back while the document is out for signature or signed.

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
