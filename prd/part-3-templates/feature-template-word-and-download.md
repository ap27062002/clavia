---
id: feat.template-word-and-download
kind: feature
title: Template download
part: part-3-templates
depth: full
status: draft
actors: [actor.legal-admin, actor.lawyer, actor.requester]
load: [target.template-word-and-download-load]
cost: [cost.template-word-open-or-download]
---

# Template download

## 1. Job
When I need a template as a file, I want to download it as a .docx, so the template in Clavia stays the one copy everyone drafts from.

This feature was Open in Word and Download until 2026-12-03. Templates have no Open in Word: a template is
edited only in Clavia (dec.2026-12-03.templates-have-no-open-in-word, pm:request-2026-12-03-templates-no-open-in-word-and-several-templates-per-chat.md "please include here that we need to remove the Open in Word capability completely").
The three Word rows below are out; Download stays. Open in Word on a request's documents in Intake is not changed.

## 2. In and out
| id | in or out | what | reason | source |
|---|---|---|---|---|
| feat.template-word-and-download.scope.open-in-word | out | (removed by dec.2026-12-03.templates-have-no-open-in-word) Open in Word works as in Intake: through the company's one SharePoint connection the template's Word file is made once and reused, in the one shared library folder, and while it is open the page in Clavia follows the changes. It is offered only in Word mode; with no SharePoint connected it never falls back to a download, and nudges the person to sign in to SharePoint (dec.2026-11-30.the-word-file-is-kept-in-clavia-and-editing-follows-the-toggle). It writes opened in Word in Activity | removed by dec.2026-12-03.templates-have-no-open-in-word: a template is edited only in Clavia, with no Open in Word for anyone | pm:request-2026-12-03-templates-no-open-in-word-and-several-templates-per-chat.md "please include here that we need to remove the Open in Word capability completely" |
| feat.template-word-and-download.scope.editing-and-reviewing | out | (removed by dec.2026-12-03.templates-have-no-open-in-word) in Word mode the owner, Legal Admins and Editors open it in Word as Word opens it, with no Editing or Reviewing mode set by Clavia, and change the draft directly; a change made with Track changes on, which anyone may turn on, comes back as its author's suggestion, and whatever Word lets anyone do (switch tracking, accept, reject) counts (dec.2026-11-27.word-is-trusted-as-it-is). Open in Word is hidden from Commenters, who see the template in Clavia only (dec.2026-11-27.a-commenter-sees-the-template-in-clavia-only). In Word mode the template's content in Clavia is read only for everyone, and Publish, Versions, Share, Archive, Restore, Delete, Clone, Download, comments and the Details tab still work there (legal-template.r.in-word-mode-the-content-is-read-only-in-clavia) | removed by dec.2026-12-03.templates-have-no-open-in-word: a template is edited only in Clavia, with no Open in Word for anyone | pm:request-2026-12-03-templates-no-open-in-word-and-several-templates-per-chat.md "please include here that we need to remove the Open in Word capability completely" |
| feat.template-word-and-download.scope.back-into-the-draft | out | (removed by dec.2026-12-03.templates-have-no-open-in-word) when the Word session closes, its changes come back into the template's draft and make no version; only Publish makes one (dec.2026-11-26.word-edits-go-into-the-draft) | removed by dec.2026-12-03.templates-have-no-open-in-word: a template is edited only in Clavia, with no Open in Word for anyone | pm:request-2026-12-03-templates-no-open-in-word-and-several-templates-per-chat.md "please include here that we need to remove the Open in Word capability completely" |
| feat.template-word-and-download.scope.download | in | Download from the row ⋯ and from the template page: a .docx with placeholders in the template's style. The owner, Legal Admins and Editors get the draft; everyone else the published version | a person may need the paper outside the app | pm:request-2026-11-26-templates.md "The owner, Legal Admins and Editors get the draft; everyone else the published version." |
| feat.template-word-and-download.scope.google-docs | out | opening a template in Google Docs | the request names only the company's one SharePoint connection for templates; Google Docs is gone for them (kind.legal-template-editor.google) | pm:request-2026-11-26-templates.md "through the company's one SharePoint connection, the template's Word file is made once and reused" |

## 3. How a user does it
| id | step | screen control | action |
|---|---|---|---|
| feat.template-word-and-download.step.open-in-word | (removed on 2026-12-03, dec.2026-12-03.templates-have-no-open-in-word) open the template in Word from its header | screen.template-page.open-in-word | legal-template.open-in-editor |
| feat.template-word-and-download.step.download | download it from the row ⋯ | screen.templates-list.row-download | legal-template.download |
| feat.template-word-and-download.step.download-from-the-page | download it from the template page's header | screen.template-page.download | legal-template.download |

## 4. Work with no screen
Both rows are removed since 2026-12-03: they served Open in Word, which templates no longer have (dec.2026-12-03.templates-have-no-open-in-word).
timer.editor-idle and actor.editor-connector still serve Intake.

| id | what | actor | action |
|---|---|---|---|
| feat.template-word-and-download.work.idle-close | (removed on 2026-12-03) a Word session with no change for the idle length closes, and its changes go into the draft | timer.editor-idle | legal-template.reclaim-into-the-draft |
| feat.template-word-and-download.work.file-changed | (removed on 2026-12-03) the editor connector says the Word file changed | actor.editor-connector | legal-template.reclaim-into-the-draft |

## 5. Targets
| target | why it matters here |
|---|---|
| target.template-word-and-download-load | Download carries its expected use with no download refused or queued for load: 100 downloads a day; the cost of one is cost.template-word-open-or-download (dec.2026-11-29.template-word-and-download-load-and-cost, for Download only since dec.2026-12-03.templates-have-no-open-in-word) |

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
