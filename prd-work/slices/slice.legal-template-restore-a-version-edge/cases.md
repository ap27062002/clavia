---
id: cases.legal-template-restore-a-version-edge
kind: cases
slice: slice.legal-template-restore-a-version-edge
change: chg.2026-11-30.legal-template-restore-a-version-edge
status: draft
---

# Cases: slice.legal-template-restore-a-version-edge

## 1. What changes
Restore this version writes an older version's wording and fields into the draft, built in the front end on an in-memory backend. No book row changes; each case below is answered by a book rule.

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| legal-template.restore-a-version | legal-template | update | this slice builds it | yes |

## 3. Ripple rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-template.restore-a-version~legal-template-suggestion.f.text-changed-since | ripple | legal-template-suggestion | mark changed since | keep | a waiting suggestion on a changed paragraph is marked | none | two-way | see legal-template.restore-a-version.r.a-restore-lands-whole-or-not-at-all |

## 4. Part-way rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-template.restore-a-version~legal-template.f.editor-file | part-way | legal-template.f.editor-file | sync into the open file | keep | the restore is not stopped; the Word file takes the restored wording | none | two-way | see legal-template.restore-a-version.r.others-at-work-on-the-draft |

## 5. Step kind rows
None: the action has no steps of kinds.

## 6. History rows
None: the line is written by the main slice.

## 7. Other rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-template.restore-a-version.k.archived | other | legal-template.s.archived | Back to latest only; refused | block | the draft is read only | none | two-way | see legal-template.restore-a-version.r.not-on-an-archived-template |
| legal-template.restore-a-version.k.half-done | other | none | whole or nothing | block | every write put back | none | two-way | see legal-template.restore-a-version.r.a-restore-lands-whole-or-not-at-all |

## 8. Questions
None: no questions open for this slice.
