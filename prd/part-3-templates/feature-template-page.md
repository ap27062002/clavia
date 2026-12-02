---
id: feat.template-page
kind: feature
title: Read and change one template
part: part-3-templates
depth: full
status: draft
actors: [actor.legal-admin, actor.lawyer, actor.requester, actor.clavia]
load: [target.template-page-load]
cost: [cost.template-page-open]
---

# Read and change one template

## 1. Job
When I open one of the company's templates, I want to read its wording as its Word file lays it out, with its fields, details, activity and versions beside it, and change what I may in place, so the paper legal relies on says exactly what it should.

## 2. In and out
| id | in or out | what | reason | source |
|---|---|---|---|---|
| feat.template-page.scope.open-and-close | in | the page opens from a row, Enter on a row or ⋯ → Open, full page over the list, and has its own address. ‹, × and Escape go back to the list as it was; Escape first closes an open menu, editor, picker or dialog, or unselects a field. A link to a deleted template, or to a draft the person may not see, says so | a link to a template must open it, and a link that cannot must say why | pm:request-2026-11-26-templates.md "It has its own address, so a link opens it directly." · pm:request-2026-11-26-templates.md "The list comes back as it was (view, filters, search, grouping, sort)." |
| feat.template-page.scope.layout | in | the side panel on the left with three tabs, Fields, Details and Activity, with no counts, as the design shows (dec.2026-12-02.template-side-tabs-show-no-counts; the request's "Fields (N)" and "Activity (N)" are replaced), which can be widened, narrowed and hidden; the wording in the middle, page by page; the Comments pane on the right when opened. Only one side is open at a time. Suggested changes show in the wording itself, as Word shows tracked changes, not in the right side: the request's overview puts "comments and suggested changes on the right", and its sections 9.2 and 9.9 put only Comments there and the suggestions in the wording, which the book follows | the wording is what people read, and the side facts must not crowd it | pm:request-2026-12-02-templates-no-track-changes-in-clavia-and-plain-tabs.md "Follow the design" · pm:request-2026-11-26-templates.md "Only one side is open at a time: opening Comments folds the side panel; closing it brings the panel back." · pm:request-2026-11-26-templates.md "comments and suggested changes on the right." · pm:request-2026-11-26-templates.md "**Right:** the Comments pane when opened." · pm:request-2026-11-26-templates.md "Shown **the way Word shows tracked changes**, as in Intake:" |
| feat.template-page.scope.header | in | left to right: ‹ Back to Templates, Name ▾ (Rename, Versions ▸, Archive or Restore, Delete), Edit with Chat, then Share, Comments with its count of open threads, Open in Word, Publish or Published, and × Close, each only for who may | every job on one template starts from its header | pm:request-2026-11-26-templates.md "(with the number of open threads)" |
| feat.template-page.scope.wording | in | the wording shown as its Word file lays it out. In Clavia mode it is a native .docx editor of Clavia's own with Word's main features, and the owner, Legal Admins and Editors type straight into it, every change going into the draft; it has no Track changes button or toggle, for anyone, so nothing typed there waits as a suggestion (legal-template.update.r.no-track-changes-in-the-clavia-editor); anything can also be asked of Clavia in the chat (legal-template.r.in-clavia-mode-a-docx-editor-with-words-main-features). In Word mode the content in Clavia (wording, fields, placeholders, suggestions) is read only for everyone, the owner included, and is changed in Word or by asking Clavia in the chat (legal-template.r.in-word-mode-the-content-is-read-only-in-clavia). Commenters and everyone else read only. Typing saves a moment after it stops, with no Save button, and every save moves Last updated | the people who own the paper change it where they read it | pm:request-2026-12-02-templates-no-track-changes-in-clavia-and-plain-tabs.md "Showing button is not the correct way, please update that in PRD, remove the button from there" · pm:request-2026-11-26-templates.md "Typing saves a moment after it stops; there is no Save button. Every save moves Last updated." · pm:request-2026-11-26-templates.md "and everyone else read only." · pm:request-2026-11-26-templates.md "Editors edit the draft directly in both places, like the owner and Legal Admins" · pm:request-2026-11-26-templates.md "If Clavia - then there would be native docx editor which would have all major functionalities from word, and everything can be don through the artefact or the chat via agent." · pm:request-2026-11-26-templates.md "in Word mode the template's content in Clavia (wording, fields, placeholders, suggestions) is read only" · pm:request-2026-11-26-templates.md "content changes are made in Word or by asking Clavia in the chat." |
| feat.template-page.scope.placeholders | in | a name typed in brackets becomes a placeholder and its field is made; `[`, `{`, `{{` or `«` opens the field list at the cursor, ending with Create “<words>”; clicking a placeholder opens its box with its name and Delete Placeholder; the hint above the wording, which a person can hide for good; a selected field lights every place it is used, k of N | blanks are what make a template reusable, and people add them while they write | pm:request-2026-11-26-templates.md "Typing a name in brackets turns it into a placeholder as the closing bracket is typed" · pm:request-2026-11-26-templates.md "with × (hides it for good, for that person)." |
| feat.template-page.scope.fields | in | the Fields tab: one row per field in the order they first appear, with how many places use it; Rename inline, which renames every placeholder, and Delete, which turns each placeholder back into plain words, with Undo, for the owner, Legal Admins and Editors alike; in Word mode neither is offered, and a field is made by a name typed in brackets in Word or by asking Clavia in the chat | the list of blanks is the template's form, and someone has to keep it tidy | pm:request-2026-11-26-templates.md "One row per field, in the order they first appear" · pm:request-2026-11-26-templates.md "Editors edit the draft directly in both places, like the owner and Legal Admins" · pm:request-2026-11-26-templates.md "a name typed in brackets in Word makes a field when it syncs; in Clavia a field comes through the chat (Clavia), not the template's own controls." |
| feat.template-page.scope.placeholder-style | in | the five placeholder styles, chosen under the Fields list: square brackets (the default), parentheses, curly braces, double braces and merge fields. The choice restyles every placeholder, in Word files and in documents drafted from it | companies draft in different house styles, and one template must not mix them | pm:request-2026-11-26-templates.md "the choice restyles every placeholder in the template, in Word files and in documents drafted from it." |
| feat.template-page.scope.details | in | the Details tab: Type, Jurisdiction and Language, which the owner, Legal Admins and Editors change, in Word mode too; Owner, read only; Status, the allowed changes; Version, Created and Last updated. Each change saves at once and writes an Activity line | the details decide which deals a template fits | pm:request-2026-11-26-templates.md "Each change saves at once and writes an Activity line." · pm:request-2026-11-26-templates.md "Editors edit the draft directly in both places, like the owner and Legal Admins" · pm:request-2026-11-26-templates.md "Publish, Versions (view and restore), Share, Archive, Restore, Delete, Clone, Download, comments and the Details tab still work" |
| feat.template-page.scope.activity | in | the Activity tab: one line per event, newest first, with face, who (You for the reader), what and when, version numbers as small tags; the events of the request's section 9.7 | it is the template's record, and an Editor's only news of their suggestions | pm:request-2026-11-26-templates.md "One line per event, newest first: face, who (" |
| feat.template-page.scope.versions | in | Name ▾ → Versions ▸ lists every version, published or saved by Clavia, newest first, with no Draft row (the draft is the page's own state, reached by Back to latest), a Clavia one marked as made by Clavia, and it is shown only while the template holds a version, so a template that holds no version yet (a clone) shows no entry. An older version shows read only, with a band, Back to latest and, for the owner and Legal Admins, Restore this version, which writes it into the draft and publishes nothing | every published version is kept, so a bad change can be undone without losing the record | pm:request-2026-12-02-templates-versions-list.md "hidden, as the design draws it and as the code does today" · pm:request-2026-11-26-templates.md "Fields, Details and Activity are read only while an older version is on show." · pm:request-2026-11-26-templates.md "it publishes nothing." |
| feat.template-page.scope.rename | in | Name ▾ → Rename edits the name in the header (Enter keeps, Escape puts it back), as typing in the title does, for the owner, Legal Admins and Editors alike. In Word mode typing in the title is not offered, and whether Name ▾ → Rename still works is q.legal-template-word-mode-rename (recommended: it does). The name check for published templates is made at Publish | a name is how people find a template | pm:request-2026-11-26-templates.md "The name check for published templates is made at Publish (2.7)." · pm:request-2026-11-26-templates.md "Direct edits, no suggestions" |
| feat.template-page.scope.beside-the-chat | in | a template is an artifact handled as a playbook is: it opens beside its conversation, with its versions, Publish, Edit with Chat, Share and comments, and its card in a chat reply opens it beside that chat | Clavia's work on a template is read where it was asked for | pm:request-2026-11-26-templates.md "A template is its own **artifact type**, handled exactly as a playbook is" |
| feat.template-page.scope.compare-versions | out | comparing two versions of a template | the request leaves it out of this version | pm:request-2026-11-26-templates.md "There is no compare between versions." |
| feat.template-page.scope.field-types | out | a type, a required flag or a default value on a field | the request keeps fields to a name and an example | pm:request-2026-11-26-templates.md "There is no field type, required flag or default." |
| feat.template-page.scope.fallback-clauses | out | alternative or fallback clauses inside a template | later: section 15 of the request, planned for later | pm:request-2026-11-26-templates.md "Alternative or fallback clauses inside a template." |
| feat.template-page.scope.hidden-details-rows | out | the prototype's hidden Details rows (Practice area, Used with, Approver, Review by) | not in the request; the person agreed at the plan check that none is written | pm:request-2026-11-26-templates.md "and the prototype's Keep All, Analyzing upload path, playbook wording option and hidden Details rows" |

## 3. How a user does it
| id | step | screen control | action |
|---|---|---|---|
| feat.template-page.step.open | open a template from the list | screen.templates-list.row-open | n/a: it opens screen.template-page and writes nothing |
| feat.template-page.step.type | type in the wording | screen.template-page.wording | legal-template.update |
| feat.template-page.step.rename | rename it from Name ▾ | screen.template-page.rename | legal-template.update |
| feat.template-page.step.add-field | create a field from the field list | screen.template-page.field-list-create | legal-template-field.add |
| feat.template-page.step.delete-placeholder | delete one placeholder from its box | screen.template-page.placeholder-delete | legal-template-field.delete-placeholder |
| feat.template-page.step.rename-field | rename a field in the Fields tab | screen.template-page.field-rename | legal-template-field.rename |
| feat.template-page.step.delete-field | delete a field from its ⋯ | screen.template-page.field-menu-delete | legal-template-field.delete |
| feat.template-page.step.style | pick a placeholder style | screen.template-page.placeholder-style-option | legal-template.set-placeholder-style |
| feat.template-page.step.detail | change the Type in Details | screen.template-page.detail-type-option | legal-template.set-detail |
| feat.template-page.step.activity | read the Activity tab | screen.template-page.tab-activity | n/a: it shows the lines and writes nothing |
| feat.template-page.step.old-version | open an older version | screen.template-page.version-item | n/a: it shows that version read only and writes nothing |
| feat.template-page.step.restore-version | restore that version into the draft | screen.template-page.version-band-restore | legal-template.restore-a-version |
| feat.template-page.step.beside-the-chat | open a template card in a chat reply | screen.bot-turn.artifact-card | canvas.open-template |
| feat.template-page.step.back | go back to the list | screen.template-page.back | n/a: it shows the list as it was and writes nothing |

## 4. Work with no screen
| id | what | actor | action |
|---|---|---|---|
| feat.template-page.work.opens-beside-the-chat | a template Clavia has just made opens beside the chat it was made in | actor.clavia | canvas.open-template |

## 5. Targets
| target | why it matters here |
|---|---|
| target.template-page-load | The template page carries its expected use with no open refused or queued for load: 50 people at once; 2000 opens a day; the cost of one is cost.template-page-open (dec.2026-11-29.template-page-load-and-cost) |

## 6. Slices
None: part-3-templates has no slices page yet.

## 7. Questions about scope
Depth: full (q.templates-full-run).

```question
id: q.feat-template-page-load-and-cost
blocks: [feat.template-page]
ask: How many people have a template page open at once, how many times a day is one opened, and what may one open cost? The page reads the wording, the fields, the details, the activity lines and the version list, and saves typing a moment after it stops. The request gives no number.
options: [50 people at once, 2000 opens a day, an open under 0.1 cent; 300 people at once, 20000 opens a day, an open under 0.5 cent]
recommended: 50 people at once, 2000 opens a day, an open under 0.1 cent
default_if_no_answer: 50 people at once, 2000 opens a day, an open under 0.1 cent
door: two-way
level: main
who: [engineering]
status: answered
answer: the recommended option, Vinay Khatri on 2026-11-29 - pm:answers.md "50 people at once, 2000 opens a day, an open under 0.1 cent". Carried by dec.2026-11-29.template-page-load-and-cost
```
