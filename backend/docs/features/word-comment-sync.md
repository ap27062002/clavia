# Word comment sync

Book: `prd/part-4-requests/legal-comment/sync-comment.md` (legal-comment.sync-comment),
`prd/part-4-requests/legal-document/reclaim-as-version.md` (legal-document.reclaim-as-version),
`prd/part-4-requests/legal-document/open-in-editor.md`. Decision:
`dec.2026-10-31.comment-word-sync-in-full`. Ticket: LB-226.

A document on a request can be opened in Word on SharePoint. Comments go both ways between the
Word file and Clavia's `legal_comment` threads. Four automations on orbit
(`https://orbit.uat.unifyapps.com`) do it. All four are linked to the Legal Brain solution:

| automation | id | draft saved by LB-226 | what it does in the sync |
|---|---|---|---|
| Legal Document \| SharePoint | `6ae5fdc8bd879d1920878b09` | v2 (live v1) | `open` uploads the document to `Clavia/<RQ> <title>/` and saves `legal_document.editorFile`; `sync` pulls (an outside edit, reclaimed as "Edited in Word" after the idle time) or pushes Clavia comments into the file; **new `push`** writes Clavia comments into the live file and nothing else |
| Legal Document \| Word Comments | `6ae5dd923687116aedc93336` | v16 (live v14) | `write` makes a .docx with the Clavia threads; `read` turns a .docx's comments into threads. **New input `live`**: only a read of the live file carries Word-side deletes and reopens into Clavia |
| Legal Intake \| Change Comment | `6add009cf14ba609d4f88640` | v7 (live v5) | every comment write; **now calls SharePoint `push`** after a write when the document has a live editor file |
| Legal Intake \| Signing | `6addd56ffabd1f57db884308` | v4 (live v3) | **`send` is now refused** while a document is open for editing in Word |

## The rules, and where they run

- **Who is External** (r.no-clavia-account-is-tagged-external): Word Comments `read` matches a Word
  author to an `OBJ_lb_member`, first by the email the .docx carries (`word/people.xml`), then by
  an exact, case-insensitive full name that exactly one member has. A match is stored as that
  member, `{userId, name, email}`. No match, or more than one match, is stored as
  `{name, email, external: true}`. A first name or initials never match.
- **Clavia to Word** (r.a-clavia-comment-becomes-a-native-one, r.reply-resolve-and-delete-sync-both-ways):
  Change Comment calls SharePoint `{op: "push", documentId}` after add, reply, resolve, reopen,
  status, edit, editReply, deleteReply and delete. It calls only when `editorFile.uniqueId` is set
  and `editorFile.gone` is not true. Push writes every thread on the version. Resolved threads are
  marked done, reopened ones are not. A thread removed in Clavia is deleted from the file. **A
  failed push never fails the comment.** The comment stays saved, and the next push or sync sends
  every row changed after `editorFile.pushedAt` (r.token-expiry-pauses-sync-and-queues-changes).
  `pushedAt` is now the newest comment change the push read, not the time of the stamp.
- **Word to Clavia** (r.reply-resolve-and-delete-sync-both-ways): SharePoint's pull reads the live
  file with `live: true`.
  - A thread missing from the file is marked `removed`, with an activity line "deleted a comment
    on vN in Word". This only happens when the thread is known to the file: it came from Word
    (`word` key) or was made at or before `pushedAt`.
  - A thread resolved in Clavia but not done in Word is reopened (`open`), when the Clavia change
    is at or before `pushedAt`.
  - A read of an uploaded file (Document Add) never removes or reopens anything.
- **Signing while open** (r.sending-for-signature-is-refused-while-a-session-is-open): `send`
  refuses, and writes nothing, when a document has `editorFile.uniqueId`, is not `gone`, and has
  no `reclaimedAt` at or after its last open. The reason names the people who have it open: "<title>
  is open for editing in Word by <names>, so it cannot be sent for signature until that session
  is closed." Input errors and "already out for signature" win over it.

## Known limits

- **`sync` and `read` have no permission check.** The book's `who_may` is `actor.editor-connector`
  only, but people's sessions are the real callers. This is held as
  `f.editor-sync-who-may-has-no-platform-caller` in `prd-work/findings.md`.
- **Push waits while Word is changing the file.** Push answers `none` when Word changed the file
  since the last read. The comment then reaches Word only after the next pull, which follows the
  idle timing. Sync timing is out of scope for LB-226.
- **A reclaim does not clear the session.** The book says reclaiming clears the session off
  `editorFile`, but SharePoint only stamps `reclaimedAt`; it keeps `uniqueId` and `openedBy`.
  Signing therefore treats "reclaimed at or after the last open" as closed. Someone already in
  `openedBy` who opens the file again after a reclaim does not move the open time, so a send is
  allowed then.
- **Canvas titles lost.** The DSL edit renamed the changed condition and code nodes, and their
  titles became defaults ("Condition", "Execute Groovy code"). The old titles are kept as
  subtitles or comments.

## Tests

Rows in `tests/automations/<id>.json` for all four (`run_tests.py --mode draft`). Two kinds of
case are proved by reading the code only, because no writer can make the .docx they need:

- a Word author who is a member;
- a reopen done in Word.

Each SharePoint `open` leaves `Mutual NDA.docx` in a `Clavia/RQ-<n> QA ...` folder on the test
site. Each Word Comments `write` leaves an `e_asset` row. Both are declared leaks.

## Data sources

The app calls Change Comment through `LEGAL_CHANGE_COMMENT` (`e_6ae4c76e417713780ee16d58`,
`app/src/data/callables.ts`). SharePoint, Word Comments and Signing have no app data source yet,
so the "Open in Word" buttons still download a file.
