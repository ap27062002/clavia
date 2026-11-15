---
id: cases.legal-repository-document-delete
kind: cases
slice: slice.legal-repository-document-delete
change: chg.2026-11-14.repository-delete-main
status: draft
skill_version: git:3c1df3f5 files:a85c1012
---

# Cases: slice.legal-repository-document-delete

## 1. What changes
LB-739; the gap scan's confirmed rows for this slice, plus every other book row the delete action's own page touches

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| legal-repository-document.add | legal-repository-document | create | writes legal-repository-document.history.none | yes |
| legal-repository-document.set-counterparty | legal-repository-document | update | writes legal-repository-document.history.none | yes |
| legal-repository-document.set-type | legal-repository-document | update | writes legal-repository-document.history.none | yes |
| legal-repository-document.set-terminated | legal-repository-document | update | writes legal-repository-document.history.none | yes |
| legal-repository-document.set-end-date | legal-repository-document | update | writes legal-repository-document.history.none | yes |
| legal-repository-document.set-renewal | legal-repository-document | update | writes legal-repository-document.history.none | yes |
| legal-repository-document.delete | legal-repository-document | delete | writes legal-repository-document.history.none | yes |
| legal-repository-document.erase-after-retention | legal-repository-document | delete | writes legal-repository-document.history.none | yes |
| legal-repository-import.check | legal-repository-import | domain | chg names legal-repository-import.check | yes |

## 3. Ripple rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-repository-document.add~legal-repository-document.l.envelope | ripple | legal-repository-document.l.envelope | keep | keep | add does not change what delete does to the envelope link; the change does not touch this link; see legal-repository-document.l.envelope | none | two-way | see legal-repository-document.l.envelope |
| legal-repository-document.delete~legal-repository-import.l.document | ripple | legal-repository-import.l.document | cascade | cascade | this slice's own main rule; already decided by the person (dec.2026-11-12.a-deleted-document-is-gone-for-good), not reopened by this change; see legal-repository-document.delete.r.takes-its-fields-its-import-and-its-file | none | two-way | see legal-repository-document.delete.r.takes-its-fields-its-import-and-its-file |
| legal-repository-document.erase-after-retention~legal-repository-import.l.document | ripple | legal-repository-import.l.document | cascade | cascade | unchanged by this slice; erase-after-retention is built by a different, out-of-scope slice; see legal-repository-document.erase-after-retention.r.erases-what-is-past-retention | none | two-way | see legal-repository-document.erase-after-retention.r.erases-what-is-past-retention |
| legal-repository-import.check~legal-repository-import.l.document | ripple | legal-repository-import.l.document | keep | keep | unchanged by this slice; check is the import's own add-time action, out of this slice's scope; see legal-repository-import.check.r.a-pass-starts-the-add | none | two-way | see legal-repository-import.check.r.a-pass-starts-the-add |

## 4. Part-way rows
None: no touched action is on a thing that people part way through reach.

## 5. Step kind rows
None: no touched action edits a list of kinds that has an outside effect.

## 6. History rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-repository-document.add~legal-repository-document.history.none | history | legal-repository-document.history.none | copies nothing; personal none | keep | unchanged by this slice; add writes no history row today and this change does not add one; see legal-repository-document.history.none | none | two-way | see legal-repository-document.history.none |
| legal-repository-document.set-counterparty~legal-repository-document.history.none | history | legal-repository-document.history.none | copies nothing; personal none | keep | unchanged by this slice; out of scope; see legal-repository-document.history.none | none | two-way | see legal-repository-document.history.none |
| legal-repository-document.set-type~legal-repository-document.history.none | history | legal-repository-document.history.none | copies nothing; personal none | keep | unchanged by this slice; out of scope; see legal-repository-document.history.none | none | two-way | see legal-repository-document.history.none |
| legal-repository-document.set-terminated~legal-repository-document.history.none | history | legal-repository-document.history.none | copies nothing; personal none | keep | unchanged by this slice; out of scope; see legal-repository-document.history.none | none | two-way | see legal-repository-document.history.none |
| legal-repository-document.set-end-date~legal-repository-document.history.none | history | legal-repository-document.history.none | copies nothing; personal none | keep | unchanged by this slice; out of scope; see legal-repository-document.history.none | none | two-way | see legal-repository-document.history.none |
| legal-repository-document.set-renewal~legal-repository-document.history.none | history | legal-repository-document.history.none | copies nothing; personal none | keep | unchanged by this slice; out of scope; see legal-repository-document.history.none | none | two-way | see legal-repository-document.history.none |
| legal-repository-document.delete~legal-repository-document.history.none | history | legal-repository-document.history.none | copies nothing; personal none | keep | this slice's own action writes no history row, matching the book exactly (t.06 in today.md); already decided; see legal-repository-document.history.none | none | two-way | see legal-repository-document.history.none |
| legal-repository-document.erase-after-retention~legal-repository-document.history.none | history | legal-repository-document.history.none | copies nothing; personal none | keep | unchanged by this slice; erase-after-retention is out of scope; see legal-repository-document.history.none | none | two-way | see legal-repository-document.history.none |
| legal-repository-import.check~legal-repository-import.history.none | history | legal-repository-import.history.none | copies nothing; personal none | keep | unchanged by this slice; check is out of scope; see legal-repository-import.history.none | none | two-way | see legal-repository-import.history.none |

## 7. Other rows
None: no other rows yet. The hard-part judge adds them.

## 8. Questions
None: no questions yet.
