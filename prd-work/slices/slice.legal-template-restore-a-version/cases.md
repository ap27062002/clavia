---
id: cases.legal-template-restore-a-version
kind: cases
slice: slice.legal-template-restore-a-version
change: chg.2026-11-30.legal-template-restore-a-version
status: draft
---

# Cases: slice.legal-template-restore-a-version

## 1. What changes
Restore this version writes an older version's wording and fields into the draft, built in the front end on an in-memory backend. No book row changes; each case below is answered by a book rule.

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| legal-template.restore-a-version | legal-template | update | this slice builds it | yes |

## 3. Ripple rows
None: this action deletes nothing and moves no link.

## 4. Part-way rows
None: nobody is part way through this action.

## 5. Step kind rows
None: the action has no steps of kinds.

## 6. History rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-template.restore-a-version~kinds-legal-template-activity.version-restored | history | Activity | restored vN into the draft | copy | one line with the version number | none | two-way | see legal-template.restore-a-version.r.writes-the-version-into-the-draft |

## 7. Other rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-template.restore-a-version.k.not-allowed | other | actor | band shows Back to latest only | block | owner and Legal Admins only | none | two-way | see legal-template.restore-a-version.r.who-may |
| legal-template.restore-a-version.k.not-found | other | legal-template-version | book silent | block | "vN is not there any more."; nothing changes (dec.tpl-restore-version-gone) | none | two-way | fe:clavia/templates/api/publish.ts "is not there any more." |
| legal-template.restore-a-version.k.screen | other | screen | vN is restored into the draft. | keep | the draft shows again | none | two-way | see legal-template.restore-a-version.r.writes-the-version-into-the-draft |

## 8. Questions
None: no questions open for this slice.
