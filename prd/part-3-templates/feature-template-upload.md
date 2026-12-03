---
id: feat.template-upload
kind: feature
title: Upload templates
part: part-3-templates
depth: full
status: draft
actors: [actor.legal-admin, actor.lawyer, actor.clavia, actor.ocr]
load: [target.template-upload-load]
cost: [cost.template-upload-file]
---

# Upload templates

## 1. Job
When legal already has its templates as files, I want to bring them in as they are, with their blanks marked, and be told only what to look at, so the library holds our real paper without retyping it.

## 2. In and out
| id | in or out | what | reason | source |
|---|---|---|---|---|
| feat.template-upload.scope.dialog | in | New Template → Upload templates, or files dropped on the list, opens the Upload Templates dialog: a drop zone, Choose Files and Add From (Repository, SharePoint, OneDrive, Google Drive, iManage); PDF, DOC and DOCX only; Rename and Remove per file, where a rename names the template made from it only when it is filed under Other (any other is named by its type); an optional Context note; Upload N Files. Only Legal roles start it | the request's way to add existing paper, one file or many | pm:request-2026-11-26-templates.md "**Renaming a file here sets the name of the template made from it** (when it makes one on its own)." · pm:request-2026-11-26-templates.md "Cancel or × keeps nothing." |
| feat.template-upload.scope.reading | in | on Upload the dialog closes and a chat opens; its working steps read the note, each file and its type, the grouping, the blanks found, and a template the company keeps that matches | the person sees what Clavia read before anything is made | pm:request-2026-11-26-templates.md "On Upload, the dialog closes and a chat opens" |
| feat.template-upload.scope.grouping | in | the grouping card, shown before anything is built whenever there is more than one file or one file holds more than one agreement: what becomes which template, what is left out and why, Use it where a file may come back, and Build these. Files are grouped as Extract groups contracts: the same contract type, language, jurisdiction and side make one template, which the person may split, and where their wording differs Clavia asks which to keep (Hitansh Chandra, 2026-11-27) | nothing is built until the person agrees what will be | pm:request-2026-11-26-templates.md "Shown **before anything is built** whenever there is more than one file" · pm:request-2026-11-26-templates.md "files of the same contract type, language, jurisdiction and side are offered as one template on the grouping card (the person can split them there)" |
| feat.template-upload.scope.research-asks-how-to-go-on | in | when the note or the ask needs research ("make sure the data clauses meet GDPR"), Clavia researches what was asked and asks with one card how to go on: keep the file as uploaded with its suggestions listed, apply its suggestions, make the changes yourself from its list, or only replace placeholders; its suggestions are exhaustive, crisp and easy to understand (legal-template.upload-group-and-name.r.a-note-that-needs-research-asks-how-to-go-on). Otherwise Upload still asks nothing about the content | a note that asks for a check should change what is built only as the person chooses | pm:request-2026-11-26-templates.md "Clavia researches what was asked, then asks with a card how to go on" |
| feat.template-upload.scope.file-kinds | in | what happens with each kind of file, row by row of the request's B8.4 table: marked blanks kept, unmarked ones suggested, a filled-in or signed copy used with signatures removed, a PDF converted, a scan read with text recognition, tracked changes accepted, several agreements split, and what is left out; a file that doesn't read like a contract template, or doesn't match its name, is asked about with a card before the grouping card (Leave it out · Use it anyway), never left out or used silently (Hitansh Chandra, 2026-12-01, LB-1612); the type is the closest contract type, else Other | Upload keeps the file as it is and says only what it had to change | pm:request-2026-11-26-templates.md "The file is kept as it is: its wording, language, jurisdiction, numbering and schedules." · pm:request-2026-12-01-templates-ask-about-files-that-dont-fit.md "Confirm + change PRD" |
| feat.template-upload.scope.new-version | in | for a file that matches a template the company keeps (same type and a close name or wording), the question new template or new version, with the permission check: a new version goes into that template's draft, and an Editor's lands as suggested changes. Extract and Describe ask it too (dec.2026-12-01.describe-asks-new-or-version-like-upload) | a library must not fill with near copies of what it already keeps | pm:request-2026-11-26-templates.md "A new version** goes into <name>'s **draft**." |
| feat.template-upload.scope.blanks | in | the blanks card: the values as they read in the document, group A ticked, group B unticked, rename a placeholder, + Add a placeholder, Apply N Placeholders; after Apply it folds in place inside Clavia's message to "Applied N placeholders · M kept as written", whose chevron opens the applied list to read, and keeps that line when the chat is opened again (dec.2026-12-04.after-apply-the-blanks-card-folds-in-its-message); a ticked row is an ordinary field | the person decides which words are blanks | pm:request-2026-11-26-templates.md "Ticked → placeholder with the chosen name, an ordinary field in the template" |
| feat.template-upload.scope.context-note | in | the Context note: Clavia follows what it asks where it can, and the reply says what it applied and what it could not | the person's instruction must be followed or the gap said | pm:request-2026-11-26-templates.md "Clavia follows what the note asks where it can" |
| feat.template-upload.scope.reply | in | building, one step per template, and the reply: what was made, the note applied, one warning line per file, the files left out, and Things to look at from the check, each offered as a suggestion, with nothing changed. Upload asks nothing about the content, except on two cards (the card on a file that doesn't fit asks what a file is, not what it says: feat.template-upload.scope.file-kinds): the wording question when grouped files differ (feat.template-upload.scope.grouping) and the how-to-go-on card when the note or the ask needs research (feat.template-upload.scope.research-asks-how-to-go-on) | the research is used only to point at what to check | pm:request-2026-11-26-templates.md "Upload still asks nothing: the research is used only for **Things to look at**." |
| feat.template-upload.scope.analyzing-path | out | the prototype's Analyzing upload path and its toast | Upload goes into a chat in the request; the person agreed at the plan check that the prototype's path is not written | pm:request-2026-11-26-templates.md "and the prototype's Keep All, Analyzing upload path, playbook wording option and hidden Details rows" |
| feat.template-upload.scope.keep-all | out | a suggested mark on a field made from the blanks card, and a Keep All after it | the request makes a ticked row an ordinary field | pm:request-2026-11-26-templates.md "no Keep All afterwards" |

## 3. How a user does it
| id | step | screen control | action |
|---|---|---|---|
| feat.template-upload.step.open | pick Upload templates from New Template | screen.templates-list.new-upload | n/a: it opens screen.upload-templates-dialog and writes nothing |
| feat.template-upload.step.choose | choose files from the computer | screen.upload-templates-dialog.choose-files | n/a: the files join the dialog's list; nothing is sent yet |
| feat.template-upload.step.upload | upload them | screen.upload-templates-dialog.upload | legal-template.start-uploading |
| feat.template-upload.step.build | confirm the grouping | screen.template-grouping-card.build-these | n/a: the person's answer confirms the grouping, and the flow builds from it |
| feat.template-upload.step.apply | apply the placeholders | screen.template-blanks-card.apply | n/a: the person's answer, which the flow builds from |

## 4. Work with no screen
| id | what | actor | action |
|---|---|---|---|
| feat.template-upload.work.new-version | a file the person makes a new version of a kept template goes into that template's draft | actor.clavia | legal-template.take-a-new-version-from-a-file |
| feat.template-upload.work.scan | a scanned file is read with text recognition, as the Repository does | actor.ocr | legal-template.start-uploading |

## 5. Targets
| target | why it matters here |
|---|---|
| target.template-upload-load | Upload templates carries its expected use with no upload refused or queued for load: 5 uploads at once; 50 files a day; the cost of one is cost.template-upload-file (dec.2026-11-29.template-upload-load-and-cost) |

## 6. Slices
None: Upload is not sliced yet.

## 7. Questions about scope
Depth: full (Full run, q.templates-full-run).

```question
id: q.feat-template-upload-load-and-cost
blocks: [feat.template-upload]
ask: How many uploads run at once, how many files a day, and what may one file cost? Each file is read, maybe converted or read with text recognition, typed, grouped, marked for blanks, and checked against market samples and the law for Things to look at. The request gives no number.
options: [5 uploads at once, 50 files a day, a file under 30 cents; 20 uploads at once, 500 files a day, a file under 1 dollar]
recommended: 5 uploads at once, 50 files a day, a file under 30 cents
default_if_no_answer: 5 uploads at once, 50 files a day, a file under 30 cents
door: two-way
level: main
who: [engineering]
status: answered
answer: the recommended option, Vinay Khatri on 2026-11-29 - pm:answers.md "5 uploads at once, 50 files a day, a file under 30 cents". Carried by dec.2026-11-29.template-upload-load-and-cost
```
