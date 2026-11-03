---
nebula: 3
slug: "lb-document-word-comments"
name: "Legal Document | Word Comments"
summary: "Callable automation that reads a version's Word comments into Clavia threads (op read) and makes a Word copy of a version for the person asking, with only the threads they may read (op write). The app's Download calls op write."
entities: [{"kind":"automation","name":"Legal Document | Word Comments"}]
planIds: []
updatedAt: "2026-11-03T16:45:00.000Z"
---
Automation id `6ae5dd923687116aedc93336`, saved version 24, deployed as version 19 on orbit UAT (2026-11-03, LB-422). Linked to the Legal Brain solution (`e_6ad809ea14919005cd488483`); read back with find_entity_solutions on 2026-11-01. Export: `backend/entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_25.json` (draft v24, the deployed one).

## Draft v24 (2026-11-03, deployed as v19): LB-422, a Word comment's time and its author's email

- **A comment's time is its UTC time**: Word writes `w:date` in the author's local time with no zone, which the reader took for UTC, so a comment made at 19:18 in India showed as the next day. `_parse_comments` (in `n_parse` and `n_write`) now takes the time from `word/commentsExtensible.xml` (`w16cex:dateUtc`), found by the comment's `w16cid:durableId` in `word/commentsIds.xml`; `w:date` stays the fallback for a file without them. Checked on the LB-422 file: 13:48:24 UTC, where the reader had stored 19:18:24.
- **An author's email out of Word for the web's form**: `people.xml` gives `S::<email>::<object id>`; the reader stored that whole string as the email, so the author lookup could never match it. It now takes the email inside it.
- Still open: a Word author who is an app user is still stored External, because the author lookup (`n_g67ih`, `lookup_entities` USER on app-7d0745e1e831, continue on error) finds nobody inside these runs, though it answers when run on its own: the app's users carry no `contactDetails.email`, and the name match never gets its user. Every Word comment since 2026-11-02 is External, app users' included.

## Draft v20 (2026-11-02, not deployed)

- **A live read needs its file**: `op: "read"` with `live: true` and no `file` (no `file.source`) is refused by the version picker (`n_pick`): `{ok:false, error:"A live read needs the SharePoint file it reads; none was given, so nothing was read or changed."}`. Before, it fell back to the version's stored .docx, so every thread an earlier Word read saw was marked removed. Its only caller, Legal Document | SharePoint, no longer calls it without a file (draft v14); the app calls only `write`. Test row w7. Export: `backend/entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_20.json`.

## What the app uses: op write (Download)

| Direction | Field | Type | Notes |
|---|---|---|---|
| in | `op` | string | `write` |
| in | `documentId` | string | the `legal_document` row id |
| in | `version` | integer | from 1; default the latest |
| in | `withComments` | boolean | default true; false gives the version with no Clavia comments |
| out | `ok`, `url`, `threads`, `file` | | made: `url` is `/api/file/asset/download/<id>`, readable only by this person (`accessScope: USER`), a new one every call |
| out | `ok`, `skipped` | | nothing made: a signed copy, a PDF (`pdf: true`), or a version with no file and no text |
| out | `ok: false`, `error` | | no such document or version, or the file could not be made |

The file the link serves is named `__UNIFYAPPS_ASSET___<time>_<file name>`, so the app saves it under its own name.

## Who reads which thread

- Legal: a member (`OBJ_lb_member`, matched by `platform_user_id`, else email) whose role is `admin` or `lawyer`. Gets every thread on that version.
- The request's assignee or delegate gets every thread too, legal or not.
- Anyone else gets only the threads that mention them or that they wrote (legal-comment.r.a-comment-is-legals-own-unless-you-are-mentioned).
- Only threads on the version asked for, and never a deleted one. Team and groups are not read.
- Member status is not read: an invited member with a legal role counts as legal. This and the assignee point are open PM questions (q.legal-document-download-invited-legal, q.legal-document-download-assignee-reads-all).

## How it was proved (2026-11-01, local app against orbit UAT)

- A signed-in app user who is not a member, on RQ-1138's Lumen-Acme-Mutual-NDA-TEST v1 (one thread): a valid .docx, 0 comments.
- The same user on Need_To_Read v2 (a PDF): `skipped`, and the stored PDF was saved as it is.
- Legal and the person who asked are not yet tested.

## Who gets which threads in a download (LB-330, 2026-11-04)
Version 25 (deployed on orbit as v20) gives every thread on the version to someone holding an app Legal
role, and to anyone else only the threads that mention them or that they wrote. Until v24 the request's
assignee or delegate was treated like legal (`boolean limited = !(legal || handles)`), so a non-Legal
assignee downloaded every thread, internal ones included. Now `boolean limited = !legal`, per
dec.2026-11-01.teams-and-roles-decide-visibility (q.legal-document-download-assignee-reads-all answered no).

Proof (orbit, the deployed download step run on its own with three threads: an internal one mentioning
nobody, one mentioning the caller, one the caller wrote): a non-Legal assignee, a non-Legal delegate and a
non-Legal person with no link to the request each got the two that name them; a caller with a Legal role
got all three. Before the fix the non-Legal assignee got all three.
