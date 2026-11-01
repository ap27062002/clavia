---
id: kind.legal-document-editor
kind: kinds
title: Legal document editor kinds
of: legal_document.editorFile.provider
closed: yes
status: draft
---

# Legal document editor kinds

## 1. What the list is
Not built yet (`ours: no-code-yet`). The closed list of which outside editor a document's live
editing session is open in, held inside `legal-document.f.editor-file` under its `provider` key.
Named by [dec.2026-10-31.editor-file-lives-in-a-per-request-sharepoint-folder](../decisions/dec.2026-10-31.editor-file-lives-in-a-per-request-sharepoint-folder.md),
which settled that a document's editor file lives in one of two places: the workspace's own
SharePoint site, or its own Google shared drive — never both for the same session.

## 2. Kinds
| id | value stored | label | status | calls actions | stores links | outside effect | listens to | source |
|---|---|---|---|---|---|---|---|---|
| kind.legal-document-editor.sharepoint | `sharepoint` | SharePoint Word | planned | n/a: opening a document in an editor, reclaiming the result as a version, and reconnecting all have no action page yet, owed under dec.2026-10-31.editor-file-lives-in-a-per-request-sharepoint-folder | n/a: it is a value on the record, and stores no id of its own | yes | n/a: it is not a trigger | pm:request-2026-10-31-sharepoint.md:13 "open in Word" |
| kind.legal-document-editor.google | `google` | Google Docs | planned | n/a: the same three, owed under dec.2026-10-31.editor-file-lives-in-a-per-request-sharepoint-folder | n/a: it is a value on the record, and stores no id of its own | yes | n/a: it is not a trigger | pm:answers.md:99 "full two-way, both editors" |

## 3. Open questions
None of its own: whether this feature is in scope at all is settled by
[dec.2026-10-31.comment-word-sync-in-full](../decisions/dec.2026-10-31.comment-word-sync-in-full.md), and
the four action pages this list feeds carry their own open questions.
