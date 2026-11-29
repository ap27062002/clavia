---
id: cases.legal-template-version-open-publish-box-edge
kind: cases
slice: slice.legal-template-version-open-publish-box-edge
change: chg.2026-11-30.legal-template-version-open-publish-box-edge
status: draft
---

# Cases: slice.legal-template-version-open-publish-box-edge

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
| legal-template-version.open-publish-box.k.restored-draft | other | legal-template.s.draft | reads Publish, offers Publish vN | keep | a Draft is in use nowhere | none | two-way | see legal-template-version.open-publish-box.r.a-restored-draft-is-published-with-publish |
| legal-template-version.open-publish-box.k.restored-words | other | screen | first-time words | keep | the restored Draft uses the never-published words | none | two-way | see legal-template-version.open-publish-box.r.the-words-for-a-restored-draft |
| legal-template-version.open-publish-box.k.one-waiting | other | screen | singular warning | keep | "1 suggested change is still waiting." | none | two-way | see legal-template-version.open-publish-box.r.one-suggestion-waiting-words |
| legal-template-version.open-publish-box.k.archived | other | legal-template.s.archived | no button | block | an archived template is not published | none | two-way | see legal-template-version.publish.r.an-archived-template-is-not-published |

## 8. Questions
- q.tpl-version-row-restored-draft: Details' Version row reads vN for a Draft brought back from the archive; the book's legal-template.r.the-version-detail does not name this case. (two-way; see questions.md)
