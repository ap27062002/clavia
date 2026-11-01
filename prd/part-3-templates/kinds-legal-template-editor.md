---
id: kind.legal-template-editor
kind: kinds
title: Legal template editor kinds
of: legal_template.editorFile.provider
closed: yes
status: draft
---

# Legal template editor kinds

## 1. What the list is
Not built yet (`ours: no-code-yet`). The `provider` key inside `legal-template.f.editor-file`
names whichever of the two connected editors is holding that template's live session right now.
[dec.2026-10-31.template-editor-file-lives-in-the-shared-library-folder](../decisions/dec.2026-10-31.template-editor-file-lives-in-the-shared-library-folder.md)
put the file in one shared folder for the whole template library, on whichever of the
workspace's own SharePoint site or Google shared drive is connected — the same pair of editors
`legal-document.f.editor-file` already names, reused rather than invented afresh.

## 2. Kinds
| id | value stored | label | status | calls actions | stores links | outside effect | listens to | source |
|---|---|---|---|---|---|---|---|---|
| kind.legal-template-editor.sharepoint | `sharepoint` | SharePoint Word | planned | n/a: opening a template in an editor and reclaiming the result as a version have no action page built yet, owed under dec.2026-10-31.template-editor-file-lives-in-the-shared-library-folder | n/a: it is a value on the record, and stores no id of its own | yes | n/a: it is not a trigger | pm:request-2026-10-31-sharepoint.md:14 "templates need to be stored in SharePoint, and objects, and then used to open them in Word and draft" |
| kind.legal-template-editor.google | `google` | Google Docs | planned | n/a: the same two, owed under dec.2026-10-31.template-editor-file-lives-in-the-shared-library-folder | n/a: it is a value on the record, and stores no id of its own | yes | n/a: it is not a trigger | pm:answers.md:145 "real version history, like documents" |

## 3. Open questions
None of its own: whatever is still open sits on the two action pages that read this value, not
on the list itself.
