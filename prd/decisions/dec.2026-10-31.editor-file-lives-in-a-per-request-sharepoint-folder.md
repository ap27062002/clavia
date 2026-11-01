---
id: dec.2026-10-31.editor-file-lives-in-a-per-request-sharepoint-folder
kind: decision
title: A document's editor file lives in a per-request SharePoint or Drive folder, and the comment sync hangs off it
status: agreed
---

# A document's editor file lives in a per-request SharePoint or Drive folder, and the comment sync hangs off it

## 1. Question
`legal_document.artifactId` already names where a document's wording lives today: the platform's
own editable-doc record. Opening a document in real Word or Google Docs, and syncing comments both
ways, needs a second, outside file — a `.docx` a person's own Microsoft or Google account can
open — and nothing in the store says where that file lives, who made it, or how a document's row
finds it again the second time somebody opens it. The PM asked for this to be solved now
(`pm:request-2026-10-31-sharepoint.md:12 "You will have to store the request in SharePoint, then the documents in SharePoint per request"` ·
`pm:request-2026-10-31-sharepoint.md:13 "you will be able to open in Word, or make workflows to fetch comments from Word or send them there"`),
which settles where the file lives and in what shape — the one-way door
[dec.2026-10-31.comment-word-sync-in-full](dec.2026-10-31.comment-word-sync-in-full.md) left open.

## 2. Choice

```decision
id: dec.2026-10-31.editor-file-lives-in-a-per-request-sharepoint-folder
question: Where does a document's editor file live, what does a request need to hold it, and what does a document need to find its own file inside it?
options: [one folder per request, on the workspace's SharePoint site or Google shared drive, holding every document's file for that request; the file for that folder named from the PM's own words today (recommended); one folder per document instead of per request, so two documents on the same request never share a folder; no folder of any kind — one file per document, dropped loose at the root of the connected drive]
chosen: one folder per request, on the workspace's SharePoint site or Google shared drive, holding every document's file for that request
reason: pm:request-2026-10-31-sharepoint.md:12 "the documents in SharePoint per request" names the request as the folder and the documents as what sits inside it, which is also what the 2026-10-30 Intake spec's section 9.9 had already sketched (prd-work/notes/spec-vs-book-2026-10-30.md:168) — a Clavia folder per request, one SharePoint site and one Google shared drive for the whole workspace
door: one-way
decided_by: Apoorva Ankit
date: 2026-10-31
answers: []
changes: [legal-request.f.editor-folder, legal-document.f.editor-file, legal-comment.f.origin, legal-comment.f.external-id]
may_change_if: a workspace connects both SharePoint and Google at once for the same request and a document's file has to move editors, in which case whether the old file is kept or replaced needs its own answer
```

## 3. Why

**The shape, in plain words.** A request lazily gets one folder — a SharePoint folder on the
workspace's own site, or a folder in the workspace's own Google shared drive, whichever editor is
connected — the first time anybody opens any of its documents in an editor. A document then gets
one file inside that folder, created the first time that document is opened and reused after.
Both are held as fields with no table of their own, the same way `legal-document.f.signing` holds
an envelope state and an id as one JSON value rather than a record of its own:

- `legal-request.f.editor-folder` (new, JSON): which provider (`sharepoint` or `google`), the
  site or drive id, the folder id inside it, and when it was created. One per request, created
  once and reused by every document on it.
- `legal-document.f.editor-file` (new, JSON): which provider, the file id inside the request's
  folder, who has it open right now (a list of platform users), when it was opened, when it was
  last synced, and whether the connector token is live or expired. One per document; a version's
  own row still holds what was saved, exactly as it does today — this field only holds the live
  editing session, and a version is still what `legal-document.f.versions` already is.
- `legal-comment.f.origin` (new, choice): `internal`, `in-word`, `in-google` or `external` — where
  the comment was written. A plain `legal_comment` row made in Clavia is `internal`; one that
  arrived through the sync is tagged with the editor it came from, or `external` when the person
  who wrote it has no Clavia account at all.
- `legal-comment.f.external-id` (new, id-shaped text): the native comment's own id inside the
  Word or Google file, so a reply or a resolve on either side finds the same thread on the other.
  Not a foreign key this book's store enforces — it names an id in an outside file, the same way
  `legal-document.f.artifact-id` already names one in the platform's own doc store.

**What this does not settle.** This answers where the file and the sync bookkeeping live, not how
the four actions behave rule by rule — that is
[legal-document/open-in-editor.md](../part-4-requests/legal-document/open-in-editor.md),
[legal-document/reclaim-as-version.md](../part-4-requests/legal-document/reclaim-as-version.md),
[legal-comment/sync-comment.md](../part-4-requests/legal-comment/sync-comment.md) and
[legal-document/reconnect-editor.md](../part-4-requests/legal-document/reconnect-editor.md), each
written alongside this decision and each still carrying its own open questions. Templates were
named in the same PM message
(`pm:request-2026-10-31-sharepoint.md:14 "templates need to be stored in SharePoint, and objects, and then used to open them in Word and draft"`)
and are deliberately **not** covered here: `part-3-templates` has no book pages at all yet, so
giving a template the same shape needs that part read and planned first, not guessed from the
documents side. `f.templates-need-the-same-editor-shape` in `prd-work/findings.md` keeps that from
being lost.

The standing authority for an answer of this kind is
[dec.2026-10-27.pm-is-the-reference](dec.2026-10-27.pm-is-the-reference.md).
