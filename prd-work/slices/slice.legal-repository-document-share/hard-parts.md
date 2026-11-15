---
id: hard-parts.slice.legal-repository-document-share
kind: hard-parts
slice: slice.legal-repository-document-share
change: chg.2026-11-15.repository-share
status: done
---

# Hard parts: slice.legal-repository-document-share

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | the book pages of the touched things and actions | (inline below) | 3 |
| code | app/src/data/repository.ts, app/src/clavia/repository, the backend builder of uacode PR #61393 | (inline below) | 3 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.server-decides-who-may | who may share, edit and delete is decided by the server per document | the browser cannot know who owns a document or who is a Legal Admin for it; it must follow access, canEdit and canShare from List and Get, and an older backend (UAT today) sends none of them | book.1, code.1 | legal-repository-document.r.viewer-and-editor · fe:data/repository.ts "canShare: r.canShare === true" | legal-repository-document.share.k.who-may; proof: a Viewer sees no Share and no Delete and a read-only details page | kept |
| hp.share-has-no-data-source | Legal Repository | Share has no data source on the app global page | the app calls an automation only through a data source; without one the dialog cannot read or write, so it says Share is not connected yet | code.2 | fe:data/repository.ts "export const REPOSITORY_SHARE: CallableBinding \| null = null" | out of slice: a data source made on orbit and moved to QA (Atlas LB-864 comment) | kept |
| hp.picker-lists-every-user | Invite people lists every workspace user, as Playbook Share does | the book offers Legal users only; the browser has no Legal-only people lookup, so the server is the guard: it adds only Legal users and says who it did not add | book.2, code.3 | legal-repository-document.share.r.invite-adds-viewers · fe:clavia/repository/RepositoryShareDialog.tsx "if (res.message) toast(res.message)" | out of slice: a Legal-only picker (Atlas LB-864 comment) | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| How the data is stored | does not apply: the browser writes nothing itself; every write is one call to a Repository automation, which stores it |
| Who may do it | the server answers access, canEdit and canShare; the screens only hide what the server would refuse (hp.server-decides-who-may) |
| Old data and the move to the new rule | an older List or Get (UAT today) carries no new fields; the screens fall back to the one counterparty and to editing on, Share off |
| Two things at the same time | does not apply beyond legal-repository-document.r.two-people-change-one-document, which Update already enforces with expectedLastUpdated |
| People part way through | does not apply: nobody waits inside a Repository document |
