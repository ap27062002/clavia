# Word comment sync

Book: `prd/part-4-requests/legal-comment/sync-comment.md` (legal-comment.sync-comment),
`prd/part-4-requests/legal-document/reclaim-as-version.md` (legal-document.reclaim-as-version),
`prd/part-4-requests/legal-document/open-in-editor.md`. Decision:
`dec.2026-10-31.comment-word-sync-in-full`. Ticket: LB-226.

A document on a request can be opened in Word on SharePoint. Comments go both ways between the
Word file and Clavia's `legal_comment` threads. Four automations on orbit
(`https://orbit.uat.unifyapps.com`) do it, and a test-only helper sets up test data. All are linked to the Legal Brain solution:

| automation | id | draft saved by LB-226 | what it does in the sync |
|---|---|---|---|
| Legal Document \| SharePoint | `6ae5fdc8bd879d1920878b09` | v3 (deployed 1 Nov 2026; was v1) | `open` uploads the document to `Clavia/<RQ> <title>/` and saves `legal_document.editorFile`; `sync` pulls (an outside edit, reclaimed as "Edited in Word" after the idle time) or pushes Clavia comments into the file; **new `push`** writes Clavia comments into the live file and nothing else |
| Legal Document \| Word Comments | `6ae5dd923687116aedc93336` | v17 (deployed 1 Nov 2026; was v14) | `write` makes a .docx with the Clavia threads; `read` turns a .docx's comments into threads. **New input `live`**: only a read of the live file carries Word-side deletes and reopens into Clavia |
| Legal Intake \| Change Comment | `6add009cf14ba609d4f88640` | v11 (deployed 1 Nov 2026; was v5) | every comment write; **now calls SharePoint `push`** after a write when the document has a live editor file. v11: legal is the Legal or Admin app role (read with onError CONTINUE), not the member list |
| Legal Intake \| Signing | `6addd56ffabd1f57db884308` | v5 (live v3) | unchanged: v5 is the same as v3. The v4 refusal was taken out (see Known limits) |
| Legal Intake \| QA test records (test only) | `6ae34f098ca2527ac107ac01` | v5 (live v3) | new op `dropEditorFile`: deletes the SharePoint file of a document on a `QA ` request, so SharePoint `sync` (the real writer) marks `editorFile.gone`. It never writes the document row |

## The rules, and where they run

- **Who is External** (r.no-clavia-account-is-tagged-external): Word Comments `read` matches a Word
  author to an `OBJ_lb_member` by the email the .docx carries (`word/people.xml`) only, when exactly
  one member has it. A match is stored as that member, `{userId, name, email}`. No email, no match,
  or more than one match is stored as `{name, email, external: true}`. A name never matches: name
  matching is a permissions and privacy door the PM has not decided
  (`f.word-author-matched-by-name-undecided`, LB-227).
- **Clavia to Word** (r.a-clavia-comment-becomes-a-native-one, r.reply-resolve-and-delete-sync-both-ways):
  Change Comment calls SharePoint `{op: "push", documentId}` after add, reply, resolve, reopen,
  status, edit, editReply, deleteReply and delete. It calls only when `editorFile.uniqueId` is set
  and `editorFile.gone` is neither `true` nor `"true"`. Push writes every thread on the version. Resolved threads are
  marked done, reopened ones are not. A thread removed in Clavia is deleted from the file. **A
  failed push never fails the comment.** The comment stays saved, and the next push or sync sends
  every row changed after `editorFile.pushedAt`. (This is not a claim of
  r.token-expiry-pauses-sync-and-queues-changes, which needs a pause and a queue that are not built.)
  `pushedAt` is now the newest comment change the push read, not the time of the stamp.
- **Word to Clavia** (r.reply-resolve-and-delete-sync-both-ways): SharePoint's pull reads the live
  file with `live: true`.
  - A thread missing from the file is marked `removed`, with an activity line "deleted a comment
    on vN in Word", only on positive evidence: the thread has its own `word.key` (an earlier Word
    read brought it in) and no thread in this file has that key. A thread made in Clavia has no
    `word.key`, so a live read never deletes it, even when the matcher misses it because its words
    and quote were edited in Word (test row w4). The price: a Clavia-made thread deleted in Word
    stays in Clavia (`f.word-delete-of-a-clavia-made-thread-does-not-reach-clavia`, LB-227).
  - A thread resolved in Clavia but not done in Word is reopened (`open`), when the Clavia change
    is at or before `pushedAt`.
  - A read of an uploaded file (Document Add) never removes or reopens anything.
- **Signing while open** (r.sending-for-signature-is-refused-while-a-session-is-open): **not
  built.** Signing stays at its deployed v3 behaviour. The v4 refusal read "reclaimed at or after
  the last open" as closed, which can lock a document out of signing forever (a reclaim is stamped
  only when the text changed) and misses a re-open. What closes a session goes back to the PM
  (`f.editor-session-close-is-undefined`, LB-227).

## With the Clavia pane open in Word (LB-433)

While the Word add-in's pane is open, comment changes no longer wait for the file: the pane reads
Word's comments every 2 s and sends them with Word's file when they changed, and otherwise asks
`Legal Document | Word Add-in` (`6af2f21a5fccb60184f194bb` v4, op `comments`) for the resolves,
reopens, replies, adds and deletes Word lacks and makes them with Office.js. A resolve made in
Clavia therefore reaches an open Word in seconds instead of after everyone closes it. The pane is
closed: the timing below stands. Details, data sources and limits are on
[word-addin.md](word-addin.md#live-sync-with-the-request-page-lb-535-lb-433). Book rule:
`legal-comment.sync-comment.r.with-the-clavia-pane-open-comment-changes-reach-word-in-seconds`.

## Known limits

- **`sync` and `read` have no permission check.** The book's `who_may` is `actor.editor-connector`
  only, but people's sessions are the real callers. This is held as
  `f.editor-sync-who-may-has-no-platform-caller` in `prd-work/findings.md`.
- **Push waits while Word is changing the file.** Push answers `none` when Word changed the file
  since the last read. The comment then reaches Word only after the next pull, which follows the
  idle timing. Deferred to PM (`f.push-waits-while-word-changed`, LB-227).
- **A reclaim does not clear the session.** The book says reclaiming clears the session off
  `editorFile`, but SharePoint only stamps `reclaimedAt`, and only when the text changed; it keeps
  `uniqueId` and `openedBy`. This is why the Signing refusal is held.
- **Canvas titles lost.** The DSL edit renamed the changed condition and code nodes, and their
  titles became defaults ("Condition", "Execute Groovy code"). The old titles are kept as
  subtitles or comments.

## Tests

Rows in `tests/automations/<id>.json` for all four. Signing's refusal row g1 was removed (run_tests.py has no pending marker); it comes back when the PM says what closes a session. Change Comment row c7 uses QA test records `dropEditorFile` and SharePoint `sync` to make a gone file (`run_tests.py --mode draft`). Two kinds of
case are proved by reading the code only, because no writer can make the .docx they need:

- a Word author who is a member;
- a reopen done in Word.

Each SharePoint `open` (except in c7, which deletes its file and leaves an empty folder) leaves `Mutual NDA.docx` in a `Clavia/RQ-<n> QA ...` folder on the test
site. Each Word Comments `write` leaves an `e_asset` row. Both are declared leaks.

## Deploy order

Word Comments v17, then SharePoint v3, then Change Comment v8 (Change Comment calls SharePoint's
deployed copy, and live SharePoint v1 treats an unknown `push` as a full sync). Signing needs no
deploy (v5 equals live v3). The QA helper v5 is only needed for `--mode deployed` runs of row c7.

Done on orbit.uat on 1 Nov 2026 (IST): Word Comments v17 at 16:49:18, SharePoint v3 at 16:49:27,
Change Comment v8 at 16:49:39, each read back at the expected version. Signing and the QA helper
were not deployed.

## Data sources

The app calls Change Comment through `LEGAL_CHANGE_COMMENT` (`e_6ae4c76e417713780ee16d58`,
`app/src/data/callables.ts`). SharePoint, Word Comments and Signing have no app data source yet,
so the "Open in Word" buttons still download a file.
