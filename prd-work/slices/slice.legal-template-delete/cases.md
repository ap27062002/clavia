---
id: cases.legal-template-delete
kind: cases
slice: slice.legal-template-delete
change: chg.2026-11-30.legal-template-delete
status: draft
---

# Cases: slice.legal-template-delete

## 1. What changes
The owner or a Legal Admin can delete a template, with Undo. The rules are in `part-3-templates/legal-template/delete.md`; the front end is built in memory and the backend is owed.

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| legal-template.delete | legal-template | delete | the action this slice builds | yes |

## 3. Ripple rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-template.delete~legal-template-version.l.template | end-of-life | versions | cascade | cascade | versions go with it for good | none | two-way | see legal-template.delete.r.what-a-delete-takes |
| legal-template.delete~legal-template-comment.l.template | end-of-life | comment threads | cascade | cascade | threads go with it | none | two-way | see legal-template.delete.r.what-a-delete-takes |
| legal-template.delete~legal-template-suggestion.l.template | end-of-life | suggestions | cascade | cascade | suggestions go with it | none | two-way | see legal-template.delete.r.what-a-delete-takes |
| legal-template.delete~legal-template.l.conversation | end-of-life | the template's conversation | keep | keep | kept in History for the people who had it | none | two-way | see legal-template.delete.r.what-a-delete-takes |
| legal-template.delete~intake.offered-templates | end-of-life | Intake and Use Template | clear | clear | offered nowhere; a picked form says no longer available | none | two-way | see legal-template.delete.r.a-deleted-template-is-offered-nowhere |
| legal-template.delete~drafted-documents | end-of-life | documents drafted from it | keep | keep | not changed | none | two-way | see legal-template.delete.r.drafted-documents-are-not-changed |

## 4. Part-way rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-template.delete~open-word-session | part-way | a Word session open at the delete | clear | clear | the Word file and its session end with the final delete | none | two-way | see legal-template.delete.r.what-a-delete-takes |

## 5. Step kind rows
None: the action is one call with no steps of its own kinds.

## 6. History rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-template.delete~legal-template.history | history | Activity | goes with the template | clear | a delete writes no line; the template's Activity is erased with it | none | two-way | see legal-template.delete.r.what-a-delete-takes |

## 7. Other rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-template.delete.k.not-allowed | other | who may | refuse | block | an Editor, a Commenter or a Junior who does not own it gets no Delete and the server refuses | none | two-way | see legal-template.delete.r.who-may |

## 8. Questions
None: every row is answered by a decided book rule; open PM notes are in questions.md.
