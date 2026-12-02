---
id: feat.template-word-and-download
kind: feature
title: Open in Word and Download
part: part-3-templates
depth: full
status: draft
actors: [actor.legal-admin, actor.lawyer, actor.requester, actor.editor-connector, timer.editor-idle]
load: [target.template-word-and-download-load]
cost: [cost.template-word-open-or-download]
---

# Open in Word and Download

## 1. Job
When I would rather work on a template in Word, or need it as a file, I want to open it in Word and have my changes come back into its draft, or download it as a .docx, so the template in Clavia stays the one copy everyone drafts from.

## 2. In and out
| id | in or out | what | reason | source |
|---|---|---|---|---|
| feat.template-word-and-download.scope.open-in-word | in | Open in Word works as in Intake: through the company's one SharePoint connection the template's Word file is made once and reused, in the one shared library folder, and while it is open the page in Clavia follows the changes. It is offered only in Word mode; with no SharePoint connected it never falls back to a download, and nudges the person to sign in to SharePoint (dec.2026-11-30.the-word-file-is-kept-in-clavia-and-editing-follows-the-toggle). It writes opened in Word in Activity | lawyers draft in Word, and the request wants Intake's way, not a second one | pm:request-2026-11-26-templates.md "Works **as in Intake**: through the company's one SharePoint connection" · pm:answers.md "Edit in Word: edited in Word; Open in Word always opens Word, and if SharePoint is not connected the person is nudged to sign in to SharePoint." |
| feat.template-word-and-download.scope.editing-and-reviewing | in | in Word mode the owner, Legal Admins and Editors open it in Word as Word opens it, with no Editing or Reviewing mode set by Clavia, and change the draft directly; a change made with Track changes on, which anyone may turn on, comes back as its author's suggestion, and whatever Word lets anyone do (switch tracking, accept, reject) counts (dec.2026-11-27.word-is-trusted-as-it-is). Open in Word is hidden from Commenters, who see the template in Clavia only (dec.2026-11-27.a-commenter-sees-the-template-in-clavia-only). In Word mode the template's content in Clavia is read only for everyone, and Publish, Versions, Share, Archive, Restore, Delete, Clone, Download, comments and the Details tab still work there (legal-template.r.in-word-mode-the-content-is-read-only-in-clavia) | Editors edit in both places like the owner, Word is trusted as it is, and one place holds the content at a time | pm:request-2026-11-26-templates.md "**Commenters** are not offered it." · pm:request-2026-11-26-templates.md "Lets change the permissions of Editor, they would be able to edit in word as well as Clavia." · pm:request-2026-11-26-templates.md "The commenter would only be able to see in Clavia, with open in word either not visible or staying disabled." · pm:request-2026-11-26-templates.md "Trust Word as it is" · pm:request-2026-11-26-templates.md "in Word mode the template's content in Clavia (wording, fields, placeholders, suggestions) is read only" · pm:request-2026-11-26-templates.md "Publish, Versions (view and restore), Share, Archive, Restore, Delete, Clone, Download, comments and the Details tab still work" |
| feat.template-word-and-download.scope.back-into-the-draft | in | when the Word session closes, its changes come back into the template's draft and make no version; only Publish makes one (dec.2026-11-26.word-edits-go-into-the-draft) | the person chose this at the plan check, as Intake has done since 5 Nov | pm:request-2026-11-26-templates.md "when the Word session closes, its changes come back into the **draft** (no version)." · pm:request-2026-11-26-templates.md "Into the draft; Publish makes versions (Recommended)" |
| feat.template-word-and-download.scope.download | in | Download from the row ⋯ (Open in Word no longer falls back to it, dec.2026-11-30.the-word-file-is-kept-in-clavia-and-editing-follows-the-toggle): a .docx with placeholders in the template's style. The owner, Legal Admins and Editors get the draft; everyone else the published version | a person may need the paper outside the app | pm:request-2026-11-26-templates.md "The owner, Legal Admins and Editors get the draft; everyone else the published version." |
| feat.template-word-and-download.scope.google-docs | out | opening a template in Google Docs | the request names only the company's one SharePoint connection for templates; Google Docs is gone for them (kind.legal-template-editor.google) | pm:request-2026-11-26-templates.md "through the company's one SharePoint connection, the template's Word file is made once and reused" |

## 3. How a user does it
| id | step | screen control | action |
|---|---|---|---|
| feat.template-word-and-download.step.open-in-word | open the template in Word from its header | screen.template-page.open-in-word | legal-template.open-in-editor |
| feat.template-word-and-download.step.download | download it from the row ⋯ | screen.templates-list.row-download | legal-template.download |

## 4. Work with no screen
| id | what | actor | action |
|---|---|---|---|
| feat.template-word-and-download.work.idle-close | a Word session with no change for the idle length closes, and its changes go into the draft | timer.editor-idle | legal-template.reclaim-into-the-draft |
| feat.template-word-and-download.work.file-changed | the editor connector says the Word file changed | actor.editor-connector | legal-template.reclaim-into-the-draft |

## 5. Targets
| target | why it matters here |
|---|---|
| target.template-word-and-download-load | Open in Word and Download carry their expected use with no open or download refused or queued for load: 10 Word sessions at once; 100 opens and downloads a day; the cost of one is cost.template-word-open-or-download (dec.2026-11-29.template-word-and-download-load-and-cost) |

## 6. Slices
None: Word and Download have no slice yet.

## 7. Questions about scope
Depth: full; dec.2026-11-26.templates-depth carries it.

```question
id: q.feat-template-word-and-download-load-and-cost
blocks: [feat.template-word-and-download]
ask: How many template Word sessions are open at once, how many opens and downloads a day, and what may one cost? An open makes or reuses a SharePoint file and is followed while it is open; a close reads the file back into the draft. The request gives no number.
options: [10 sessions at once, 100 opens and downloads a day, one under 0.5 cent; 50 sessions at once, 1000 a day, one under 2 cents]
recommended: 10 sessions at once, 100 opens and downloads a day, one under 0.5 cent
default_if_no_answer: 10 sessions at once, 100 opens and downloads a day, one under 0.5 cent
door: two-way
level: main
who: [engineering]
status: answered
answer: the recommended option, Vinay Khatri on 2026-11-29 - pm:answers.md "10 sessions at once, 100 opens and downloads a day, one under 0.5 cent". Carried by dec.2026-11-29.template-word-and-download-load-and-cost
```
