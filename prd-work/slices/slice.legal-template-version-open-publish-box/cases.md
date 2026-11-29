---
id: cases.legal-template-version-open-publish-box
kind: cases
slice: slice.legal-template-version-open-publish-box
change: chg.2026-11-30.legal-template-version-open-publish-box
status: draft
---

# Cases: slice.legal-template-version-open-publish-box

## 1. What changes
The Publish button reads the template's state and opens a box that says what publishing will do, built in the front end on an in-memory backend. No book row changes; each case below is answered by a book rule.

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| legal-template-version.open-publish-box | legal-template-version | read | this slice builds it | yes |

## 3. Ripple rows
None: this action deletes nothing and moves no link.

## 4. Part-way rows
None: nobody is part way through this action.

## 5. Step kind rows
None: the action has no steps of kinds.

## 6. History rows
None: opening the box writes nothing.

## 7. Other rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-template-version.open-publish-box.k.happy | other | screen | button state, box words | keep | drawn from the page's reads | none | two-way | see legal-template-version.open-publish-box.r.the-box-says-what-publishing-does |
| legal-template-version.open-publish-box.k.not-allowed | other | actor | only owner and Legal Admins see it | block | no button for others | none | two-way | see legal-template-version.publish.r.who-may |
| legal-template-version.open-publish-box.k.not-found | other | none | n/a | keep | n/a: the page holds the template it shows | none | two-way | see legal-template-version.open-publish-box.r.the-box-says-what-publishing-does |
| legal-template-version.open-publish-box.k.screen | other | screen | Publish / Published, hover words, warning | keep | three states and the waiting line | none | two-way | see legal-template-version.open-publish-box.r.the-button-follows-the-state |
| legal-template-version.open-publish-box.k.suggestions-waiting | other | legal-template-suggestion | warn, allow | keep | the count of waiting suggestions | none | two-way | see legal-template-version.open-publish-box.r.publish-with-suggestions-waiting-warns |

## 8. Questions
None: no questions open for this slice.
