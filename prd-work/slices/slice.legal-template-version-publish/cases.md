---
id: cases.legal-template-version-publish
kind: cases
slice: slice.legal-template-version-publish
change: chg.2026-11-30.legal-template-version-publish
status: draft
---

# Cases: slice.legal-template-version-publish

## 1. What changes
Publish vN puts the latest version in use, making a new number only for changes no version has, built in the front end on an in-memory backend. No book row changes; each case below is answered by a book rule.

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| legal-template-version.publish | legal-template-version | create | this slice builds it | yes |

## 3. Ripple rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-template-version.publish~legal-template-version.l.template | ripple | legal-template-version.l.template | a version row on the template | keep | the new or Clavia-saved version is put in use; older versions are kept | none | one-way | see legal-template-version.publish.r.publish-makes-the-next-version-and-puts-it-in-use |

## 4. Part-way rows
None: nobody is part way through this action.

## 5. Step kind rows
None: the action has no steps of kinds.

## 6. History rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-template-version.publish~kinds-legal-template-activity.published | history | Activity | published vN | copy | one line with the version number | none | two-way | see legal-template-version.publish.r.publish-makes-the-next-version-and-puts-it-in-use |

## 7. Other rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-template-version.publish.k.not-allowed | other | actor | owner and Legal Admins only | block | server refuses others | none | two-way | see legal-template-version.publish.r.who-may |
| legal-template-version.publish.k.suggestions-waiting | other | legal-template-suggestion | stay out and waiting | keep | only accepted wording is published | none | two-way | see legal-template-version.publish.r.only-accepted-wording-is-published |
| legal-template-version.publish.k.screen | other | screen | vN is published. | keep | the box closes with the toast | none | two-way | see legal-template-version.publish.r.publish-makes-the-next-version-and-puts-it-in-use |

## 8. Questions
None: no questions open for this slice.
