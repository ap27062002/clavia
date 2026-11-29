---
id: cases.legal-template-take-a-new-version-from-a-file-edge
kind: cases
slice: slice.legal-template-take-a-new-version-from-a-file-edge
change: chg.2026-11-30.legal-template-take-a-new-version-from-a-file-edge
status: draft
---
Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

# Cases: slice.legal-template-take-a-new-version-from-a-file-edge

## 1. What changes
No book rows change. The slice builds legal-template.take-a-new-version-from-a-file (edge rules): a new version from a file asks before it replaces changes not yet live, on templates-fe against the in-memory api.

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| legal-template.take-a-new-version-from-a-file | legal_template | update | the slice builds its rules | yes |

## 3. Ripple rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-template.take-a-new-version-from-a-file~legal-template-version.l.template | ripple | legal-template-version.l.template | keep | keep | the kept template gains one version made by Clavia; its version in use stays | none | two-way | see legal-template-version.r.each-clavia-change-saves-a-version |

## 4. Part-way rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-template.take-a-new-version-from-a-file~legal-template.s.open-in-word | part-way | legal-template.s.open-in-word | keep | keep | the version goes in at once and syncs into the open Word file | none | two-way | see legal-template.take-a-new-version-from-a-file.r.while-the-kept-template-is-open-in-word |

## 5. Step kind rows
None: no step kinds are edited by this slice.

## 6. History rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-template.take-a-new-version-from-a-file~legal-template.history.clavia-saved-a-version | history | legal-template.history | Clavia saved a version | copy | the new version writes a Clavia-saved-a-version row | none | two-way | see legal-template-version.r.each-clavia-change-saves-a-version |

## 7. Other rows
The case grid, each answered by a book rule:

| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-template.take-a-new-version-from-a-file.grid.1 | other | happy path | see the rule | keep | answered by the book rule; built on templates-fe | none | two-way | see legal-template.take-a-new-version-from-a-file.r.a-draft-with-unpublished-changes |
| legal-template.take-a-new-version-from-a-file.grid.2 | other | not allowed | see the rule | keep | answered by the book rule; built on templates-fe | none | two-way | see legal-template.take-a-new-version-from-a-file.r.the-permission-check |
| legal-template.take-a-new-version-from-a-file.grid.3 | other | not found / linked thing gone | see the rule | keep | answered by the book rule; built on templates-fe | none | two-way | see legal-template.take-a-new-version-from-a-file.r.a-kept-template-gone-before-it-is-saved |
| legal-template.take-a-new-version-from-a-file.grid.4 | other | bad input | see the rule | keep | answered by the book rule; built on templates-fe | none | two-way | n/a: the action starts only from a file that matched a kept template |
| legal-template.take-a-new-version-from-a-file.grid.5 | other | empty input | see the rule | keep | answered by the book rule; built on templates-fe | none | two-way | n/a: it never starts with no file (legal-template.take-a-new-version-from-a-file.k.empty-input) |
| legal-template.take-a-new-version-from-a-file.grid.6 | other | two at once | see the rule | keep | answered by the book rule; built on templates-fe | none | two-way | see legal-template.take-a-new-version-from-a-file.r.a-draft-with-unpublished-changes |
| legal-template.take-a-new-version-from-a-file.grid.7 | other | half-done step | see the rule | keep | answered by the book rule; built on templates-fe | none | two-way | see legal-template.take-a-new-version-from-a-file.r.stop-here-makes-nothing-for-that-template |
| legal-template.take-a-new-version-from-a-file.grid.8 | other | part way (Word open) | see the rule | keep | answered by the book rule; built on templates-fe | none | two-way | see legal-template.take-a-new-version-from-a-file~legal-template.s.open-in-word |
| legal-template.take-a-new-version-from-a-file.grid.9 | other | screen states | see the rule | keep | answered by the book rule; built on templates-fe | none | two-way | see legal-template.take-a-new-version-from-a-file.r.while-the-kept-template-is-open-in-word |

## 8. Questions
None: no questions yet. Every grid row has a decided book rule; where the build differs it is in today.md section 6.
