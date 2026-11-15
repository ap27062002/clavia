---
id: cases.legal-repository-document-share
kind: cases
slice: slice.legal-repository-document-share
change: chg.2026-11-15.repository-share
status: draft
---

# Cases: slice.legal-repository-document-share

## 1. What changes
Share a Repository document from its row, and a Viewer reads only. The book rows are in the book already (PR #663); this slice builds the screens over the backend that is live on QA.

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| legal-repository-document.share | legal-repository-document | update | the Share dialog calls it | yes |
| legal-repository-document.delete | legal-repository-document | delete | the row menu offers Delete only to an Editor | yes |

## 3. Ripple rows
| id | link | answer | reason | source |
|---|---|---|---|---|
| legal-repository-document.share~legal-repository-document.l.shared-with | legal-repository-document.l.shared-with | keep | the book row: Share adds or removes one id in the Viewers list; the browser sends it, the automation writes it | fe:clavia/repository/RepositoryShareDialog.tsx "void write({ op: 'invite', userIds: ids }, resetCompose)" |

## 4. Part-way rows
None: no touched action is on a thing that people part way through reach; a Repository document has no run, wait or queue.

## 5. Step kind rows
None: no touched action edits a list of kinds that has an outside effect.

## 6. History rows
None: legal-repository-document.history.none; the change writes no history row.

## 7. Other rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-repository-document.share.k.call-fails | other | legal-repository-document.share | legal-repository-document.share.x.a-write-fails | keep | a refused or failed write puts the dialog back and shows the reason, as Playbook Share does | none | two-way | fe:clavia/repository/RepositoryShareDialog.tsx "setRead({ state: 'ready', data: was })" |
| legal-repository-document.share.k.who-may | other | legal-repository-document.share | legal-repository-document.share.r.only-the-owner-and-legal-admin-share | keep | Share shows only on canShare; the server refuses anyone else | none | one-way, decided | fe:clavia/repository/repositoryRowMenu.ts "...(r.canShare ? [{ label: 'Share'" |

## 8. Questions
None new: dec.2026-11-15.repository-share-works-like-playbook-share decided every rule this slice builds. The open points left go to Atlas LB-864 as a comment (see questions.md).
