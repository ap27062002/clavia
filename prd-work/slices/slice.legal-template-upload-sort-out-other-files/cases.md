---
id: cases.legal-template-upload-sort-out-other-files
kind: cases
slice: slice.legal-template-upload-sort-out-other-files
change: chg.2026-11-30.legal-template-upload-sort-out-other-files
status: draft
---
Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

# Cases: slice.legal-template-upload-sort-out-other-files

## 1. What changes
No book rows change. The slice builds legal-template.upload-sort-out-other-files: upload leaves out, joins or keeps apart files that are not a template, on templates-fe against the in-memory api.

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| legal-template.upload-sort-out-other-files | legal_template | create | the slice builds its rules | yes |

## 3. Ripple rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-template.upload-build-and-reply~legal-template.l.owner | ripple | legal-template.l.owner | keep | keep | the uploader owns every template made | none | two-way | see legal-template.upload-build-and-reply.r.the-person-owns-each-template-and-no-one-else-is-added |
| legal-template.upload-build-and-reply~legal-template.l.conversation | ripple | legal-template.l.conversation | keep | keep | the Upload chat is the conversation of every template it made | none | two-way | see legal-template.upload-build-and-reply.r.makes-one-draft-per-template |

## 4. Part-way rows
None: a new template has no Word session, runs or members yet (upload-build-and-reply, section 5).

## 5. Step kind rows
None: no step kinds are edited by this slice.

## 6. History rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-template.upload-build-and-reply~legal-template.history.created | history | legal-template.history.created | created (uploaded <file>) | copy | the history row names how it was made and the file | none | two-way | fe:clavia/templates/api/chat.ts "logActivity(t.id, 'created', { detail: how" |

## 7. Other rows
The case grid, each answered by a book rule:

| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-template.upload-sort-out-other-files.grid.1 | other | happy path | see the rule | keep | answered by the book rule; built on templates-fe | none | two-way | see legal-template.upload-sort-out-other-files.r.file-not-a-contract |
| legal-template.upload-sort-out-other-files.grid.2 | other | not allowed | see the rule | keep | answered by the book rule; built on templates-fe | none | two-way | see legal-template.start-uploading.r.who-may |
| legal-template.upload-sort-out-other-files.grid.3 | other | not found / linked thing gone | see the rule | keep | answered by the book rule; built on templates-fe | none | two-way | see legal-template.take-a-new-version-from-a-file.r.a-kept-template-gone-before-it-is-saved |
| legal-template.upload-sort-out-other-files.grid.4 | other | bad input | see the rule | keep | answered by the book rule; built on templates-fe | none | two-way | see legal-template.start-uploading.r.only-pdf-doc-docx |
| legal-template.upload-sort-out-other-files.grid.5 | other | empty input | see the rule | keep | answered by the book rule; built on templates-fe | none | two-way | see legal-template.upload-build-and-reply.r.nothing-usable-makes-nothing |
| legal-template.upload-sort-out-other-files.grid.6 | other | two at once | see the rule | keep | answered by the book rule; built on templates-fe | none | two-way | see legal-template.upload-group-and-name.x.two-people-upload-the-same-msa |
| legal-template.upload-sort-out-other-files.grid.7 | other | half-done step | see the rule | keep | answered by the book rule; built on templates-fe | none | two-way | see legal-template.upload-build-and-reply.r.the-building-steps |
| legal-template.upload-sort-out-other-files.grid.8 | other | part way (Word open) | see the rule | keep | answered by the book rule; built on templates-fe | none | two-way | n/a: a new template has no Word session yet (upload-build-and-reply section 5) |
| legal-template.upload-sort-out-other-files.grid.9 | other | screen states | see the rule | keep | answered by the book rule; built on templates-fe | none | two-way | see legal-template.upload-sort-out-other-files.r.file-in-another-language |

## 8. Questions
None: no questions yet. Every grid row has a decided book rule; where the build differs it is in today.md section 6.
