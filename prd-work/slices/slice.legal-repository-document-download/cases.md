---
id: cases.legal-repository-document-download
kind: cases
slice: slice.legal-repository-document-download
change: chg.2026-11-14.repository-download-one
status: draft
skill_version: git:3c1df3f5 files:a85c1012
---

# Cases: slice.legal-repository-document-download

## 1. What changes
LB-741; the gap scan's one confirmed row for this slice, plus the rules and screen text that row's own page carries

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| legal-repository-document.download | legal-repository-document | domain | chg names legal-repository-document.download | yes |

## 3. Ripple rows
None: no touched action has a link to answer.

## 4. Part-way rows
None: no touched action is on a thing that people part way through reach.

## 5. Step kind rows
None: no touched action edits a list of kinds that has an outside effect.

## 6. History rows
None: no history rule names a touched action, and no trigger listens to what it writes.

## 7. Other rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-repository-document.download.k.deleted-link | other | legal-repository-document.delete.r.a-gone-document-refuses-what-an-open-page-sends | none | block | the book already settles both hard parts, so this is a code-and-doc gap, not a new question. legal-repository-document.delete.r.a-gone-document-refuses-what-an-open-page-sends defines "gone" as "deleted for good or erased" only, and legal-repository-document.delete.r.when-the-delete-is-made says the document stays stored and shown to other Legal users until the Undo message's time is up; a document only inside another user's Undo hold is not gone by that definition, so a download reaching it must succeed, not refuse. The guard's deleteHeldAt check fires too early and is a code bug against that decided rule. Once a document is truly gone, the download refuses with "This document was deleted.", and the list row that sent it shows in place as deleted, with a way back to the list: conv.deleted-link.r.a-deleted-link-reads-as-deleted already covers every screen that shows a link to a gone thing, list rows included, not only a page a person has open, so it closes the missing worked example the same way the details page's own example does: never taken off the list with no trace, never blank | none | two-way | see legal-repository-document.delete.r.a-gone-document-refuses-what-an-open-page-sends; see legal-repository-document.delete.r.when-the-delete-is-made; see conv.deleted-link.r.a-deleted-link-reads-as-deleted; be:entities/WORKFLOW_DEFINITION/6af6f0e72b51f02afcc90e53_7.json "if (!d.id \|\| num(d.deleteHeldAt) != null) return [ok: false, deleted: true, error: 'This document was deleted.'" |

## 8. Questions
None: no questions yet.
