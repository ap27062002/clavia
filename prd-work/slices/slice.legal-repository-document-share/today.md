---
slice: slice.legal-repository-document-share
kind: today
from: request
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb-864
made_at: 2026-11-15T15:00:00Z
status: draft
slice_kind: feature
book_change: chg.2026-11-15.repository-share
---

# Today: Share a Repository document, and Viewers read only

Read on branch lb-864-repository-share. On main a row's menu was View details, Download, a divider and Delete for everyone, there was no Share, and the details page let every Legal user change every field. The backend (Legal Repository | List and Get carrying access, canEdit and canShare, and the new Legal Repository | Share, 6af9b6f1a8d78841dab06c2b) is live on QA, not on UAT, and Share has no data source on the app yet.

## 1. The ask
> UI asks 2 and 3 of Atlas LB-864 (Pranshu Lakhotia, 15 Nov 2026): "Row menu: View details, Share, Download, Delete. Share only when canShare, Delete only when canEdit. The details page is read-only when canEdit is false." and "Share dialog: a copy of Playbook Share without its Publish band."

| gap id | kind | book id | code does |
|---|---|---|---|

Seeds given to find_touched.py: legal-repository-document.share, legal-repository-document.r.viewer-and-editor.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-repository-document | part-6-vault/legal-repository-document/00-about.md | not touched | reached through the thing; Share changes no state, link, history or keep rule of it | n/a: not changed by this slice |
| legal-repository-document.c.has-no-end-date | part-6-vault/legal-repository-document/00-about.md | not touched | reached through the thing; Share changes no state, link, history or keep rule of it | n/a: not changed by this slice |
| legal-repository-document.c.is-duplicate | part-6-vault/legal-repository-document/00-about.md | not touched | reached through the thing; Share changes no state, link, history or keep rule of it | n/a: not changed by this slice |
| legal-repository-document.c.is-expired | part-6-vault/legal-repository-document/00-about.md | not touched | reached through the thing; Share changes no state, link, history or keep rule of it | n/a: not changed by this slice |
| legal-repository-document.c.may-use | part-6-vault/legal-repository-document/00-about.md | changes | chg.2026-11-15.repository-share names it; this slice builds it | t.02 |
| legal-repository-document.c.past-retention | part-6-vault/legal-repository-document/00-about.md | not touched | reached through the thing; Share changes no state, link, history or keep rule of it | n/a: not changed by this slice |
| legal-repository-document.c.past-seven-years | part-6-vault/legal-repository-document/00-about.md | not touched | reached through the thing; Share changes no state, link, history or keep rule of it | n/a: not changed by this slice |
| legal-repository-document.delete | part-6-vault/legal-repository-document/delete.md | not touched | reached through the thing; Share changes no state, link, history or keep rule of it | n/a: not changed by this slice |
| legal-repository-document.delete~legal-repository-import.l.document | part-6-vault/legal-repository-document/delete.md | not touched | reached through the thing; Share changes no state, link, history or keep rule of it | n/a: not changed by this slice |
| legal-repository-document.erase-after-retention | part-6-vault/legal-repository-document/erase-after-retention.md | not touched | reached through the thing; Share changes no state, link, history or keep rule of it | n/a: not changed by this slice |
| legal-repository-document.erase-after-retention~legal-repository-import.l.document | part-6-vault/legal-repository-document/erase-after-retention.md | not touched | reached through the thing; Share changes no state, link, history or keep rule of it | n/a: not changed by this slice |
| legal-repository-document.history.none | part-6-vault/legal-repository-document/00-about.md | not touched | reached through the thing; Share changes no state, link, history or keep rule of it | n/a: not changed by this slice |
| legal-repository-document.keep.seven-years-after-expiry | part-6-vault/legal-repository-document/00-about.md | not touched | reached through the thing; Share changes no state, link, history or keep rule of it | n/a: not changed by this slice |
| legal-repository-document.l.envelope | part-6-vault/legal-repository-document/00-about.md | not touched | reached through the thing; Share changes no state, link, history or keep rule of it | n/a: not changed by this slice |
| legal-repository-document.l.owner | part-6-vault/legal-repository-document/00-about.md | changes | chg.2026-11-15.repository-share names it; this slice builds it | t.05 |
| legal-repository-document.l.shared-with | part-6-vault/legal-repository-document/00-about.md | changes | chg.2026-11-15.repository-share names it; this slice builds it | t.05, t.07 |
| legal-repository-document.r.viewer-and-editor | part-6-vault/legal-repository-document/00-about.md | changes | chg.2026-11-15.repository-share names it; this slice builds it | t.02, t.03 |
| legal-repository-document.s.active | part-6-vault/legal-repository-document/00-about.md | not touched | reached through the thing; Share changes no state, link, history or keep rule of it | n/a: not changed by this slice |
| legal-repository-document.s.expired | part-6-vault/legal-repository-document/00-about.md | not touched | reached through the thing; Share changes no state, link, history or keep rule of it | n/a: not changed by this slice |
| legal-repository-document.s.past-retention | part-6-vault/legal-repository-document/00-about.md | not touched | reached through the thing; Share changes no state, link, history or keep rule of it | n/a: not changed by this slice |
| legal-repository-document.s.terminated | part-6-vault/legal-repository-document/00-about.md | not touched | reached through the thing; Share changes no state, link, history or keep rule of it | n/a: not changed by this slice |
| legal-repository-document.share | part-6-vault/legal-repository-document/share.md | changes | chg.2026-11-15.repository-share names it; this slice builds it | t.04, t.11 |
| legal-repository-document.share.k.call-fails | part-6-vault/legal-repository-document/share.md | reads | a control or case of Share; the dialog follows it | t.10 |
| legal-repository-document.share.k.changed-while-open | part-6-vault/legal-repository-document/share.md | reads | a case of Share the server answers | n/a: the server checks it, in the Share automation |
| legal-repository-document.share.k.copy | part-6-vault/legal-repository-document/share.md | reads | a case of Share the server answers | n/a: the server checks it, in the Share automation |
| legal-repository-document.share.k.deleted-link | part-6-vault/legal-repository-document/share.md | reads | a case of Share the server answers | n/a: the server checks it, in the Share automation |
| legal-repository-document.share.k.empty-input | part-6-vault/legal-repository-document/share.md | reads | a control or case of Share; the dialog follows it | t.06 |
| legal-repository-document.share.k.outside | part-6-vault/legal-repository-document/share.md | reads | a case of Share the server answers | n/a: the server checks it, in the Share automation |
| legal-repository-document.share.k.part-done | part-6-vault/legal-repository-document/share.md | reads | a case of Share the server answers | n/a: the server checks it, in the Share automation |
| legal-repository-document.share.k.read-cap | part-6-vault/legal-repository-document/share.md | reads | a case of Share the server answers | n/a: the server checks it, in the Share automation |
| legal-repository-document.share.k.same-time | part-6-vault/legal-repository-document/share.md | reads | a case of Share the server answers | n/a: the server checks it, in the Share automation |
| legal-repository-document.share.k.server-check | part-6-vault/legal-repository-document/share.md | reads | a case of Share the server answers | n/a: the server checks it, in the Share automation |
| legal-repository-document.share.k.time | part-6-vault/legal-repository-document/share.md | reads | a case of Share the server answers | n/a: the server checks it, in the Share automation |
| legal-repository-document.share.k.who-may | part-6-vault/legal-repository-document/share.md | reads | a control or case of Share; the dialog follows it | t.01 |
| legal-repository-document.share.r.copy-link | part-6-vault/legal-repository-document/share.md | changes | chg.2026-11-15.repository-share names it; this slice builds it | t.09 |
| legal-repository-document.share.r.general-access | part-6-vault/legal-repository-document/share.md | changes | chg.2026-11-15.repository-share names it; this slice builds it | t.08 |
| legal-repository-document.share.r.invite-adds-viewers | part-6-vault/legal-repository-document/share.md | changes | chg.2026-11-15.repository-share names it; this slice builds it | t.06 |
| legal-repository-document.share.r.only-the-owner-and-legal-admin-share | part-6-vault/legal-repository-document/share.md | changes | chg.2026-11-15.repository-share names it; this slice builds it | t.01 |
| legal-repository-document.share.r.remove-access-takes-a-viewer-off | part-6-vault/legal-repository-document/share.md | changes | chg.2026-11-15.repository-share names it; this slice builds it | t.07, t.10 |
| legal-repository-document.share.r.the-dialog-lists-who-has-access | part-6-vault/legal-repository-document/share.md | changes | chg.2026-11-15.repository-share names it; this slice builds it | t.04, t.05 |
| legal-repository-document.share.t.copy-link | part-6-vault/legal-repository-document/share.md | reads | a control or case of Share; the dialog follows it | t.09 |
| legal-repository-document.share.t.invite | part-6-vault/legal-repository-document/share.md | reads | a control or case of Share; the dialog follows it | t.06 |
| legal-repository-document.share.t.remove | part-6-vault/legal-repository-document/share.md | reads | a control or case of Share; the dialog follows it | t.07 |
| legal-repository-document.share.t.title | part-6-vault/legal-repository-document/share.md | reads | a control or case of Share; the dialog follows it | t.04 |
| legal-repository-document.share~legal-repository-document.l.shared-with | part-6-vault/legal-repository-document/share.md | reads | a case of Share the server answers | n/a: the server checks it, in the Share automation |
| legal-repository-import.check | part-6-vault/legal-repository-import/check.md | not touched | reached through the thing; Share changes no state, link, history or keep rule of it | n/a: not changed by this slice |
| legal-repository-import.check~legal-repository-import.l.document | part-6-vault/legal-repository-import/check.md | not touched | reached through the thing; Share changes no state, link, history or keep rule of it | n/a: not changed by this slice |
| legal-repository-import.l.document | part-6-vault/legal-repository-import/00-about.md | not touched | reached through the thing; Share changes no state, link, history or keep rule of it | n/a: not changed by this slice |
| screen.repository-share-dialog.general-access | screens/part-6-vault.md | reads | a control or case of Share; the dialog follows it | t.08 |
| screen.repository-share-dialog.invite | screens/part-6-vault.md | reads | a control or case of Share; the dialog follows it | t.06 |
| screen.repository-share-dialog.remove-access | screens/part-6-vault.md | reads | a control or case of Share; the dialog follows it | t.07 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:data/repository.ts | n/a | n/a | yes | added by reader: the Repository data layer: List/Get/Update/Share answers, counterparties, access |
| fe:clavia/repository/RepositoryListScreen.tsx | n/a | n/a | yes | added by reader: the list: the Counterparty cell and the row menu |
| fe:clavia/repository/RepositoryDocumentPage.tsx | n/a | n/a | yes | added by reader: the details page: Document Fields, read-only for a Viewer |
| fe:clavia/repository/RepositoryCounterparties.tsx | n/a | n/a | yes | added by reader: the Counterparty boxes |
| fe:clavia/repository/repositoryRowMenu.ts | n/a | n/a | yes | added by reader: a row's ⋯ menu by access |
| fe:clavia/repository/RepositoryShareDialog.tsx | n/a | n/a | yes | added by reader: the Share dialog |
| fe:clavia/playbooks/playbookRowDialogs.tsx | n/a | n/a | yes | added by reader: Playbook Share, which the Repository dialog copies |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | A row offers Share only when its List row says canShare (the owner or a Legal Admin). | legal-repository-document.share.r.only-the-owner-and-legal-admin-share | fe:clavia/repository/repositoryRowMenu.ts "...(r.canShare ? [{ label: 'Share'" | yes |
| t.02 | A row offers Delete, after a divider, only when its List row says canEdit; a Viewer gets View details and Download. | legal-repository-document.r.viewer-and-editor | fe:clavia/repository/repositoryRowMenu.ts "...(r.canEdit ? [{ rule: true } as const" | yes |
| t.03 | The details page shows every Document Field and custom field as plain words when Get's document says canEdit is false. | legal-repository-document.r.viewer-and-editor | fe:clavia/repository/RepositoryDocumentPage.tsx "const ro = !d.canEdit" | yes |
| t.04 | The dialog asks Share op read once on open, shows Loading… until it answers and Couldn’t load who has access if it fails. | legal-repository-document.share.r.the-dialog-lists-who-has-access | fe:clavia/repository/RepositoryShareDialog.tsx "void run({ documentId, op: 'read' })" | yes |
| t.05 | People with access (n) counts the Owner and each Viewer, the Owner first, names from useUserNames. | legal-repository-document.share.r.the-dialog-lists-who-has-access | fe:clavia/repository/RepositoryShareDialog.tsx "export const peopleCount = (a: Pick<RepositoryShareAnswer" | yes |
| t.06 | Invite sends op invite with the people picked, never the owner or a Viewer already there; the level reads Viewer with no choice; the server message shows. | legal-repository-document.share.r.invite-adds-viewers | fe:clavia/repository/RepositoryShareDialog.tsx "void write({ op: 'invite', userIds: ids }, resetCompose)" | yes |
| t.07 | Remove access under a Viewer's button sends op remove for that person; the owner's row has no button. | legal-repository-document.share.r.remove-access-takes-a-viewer-off | fe:clavia/repository/RepositoryShareDialog.tsx "viewerBtn(() => void write({ op: 'remove', userId: p.key }))" | yes |
| t.08 | General access offers Restricted or Everyone at <workspace> and sends op access at once. | legal-repository-document.share.r.general-access | fe:clavia/repository/RepositoryShareDialog.tsx "if (k !== access) void write({ op: 'access'" | yes |
| t.09 | Copy Link puts the document's own address, /repository/<id>, on the clipboard and writes nothing. | legal-repository-document.share.r.copy-link | fe:clavia/repository/RepositoryShareDialog.tsx "const link = appUrl(repositoryDocumentPath(documentId))" | yes |
| t.10 | A refused or failed write puts the list back as it was and says the server words, else Something went wrong. | legal-repository-document.share.r.remove-access-takes-a-viewer-off | fe:clavia/repository/RepositoryShareDialog.tsx "setRead({ state: 'ready', data: was })" | yes |
| t.11 | The Share dialog is the same parts as Playbook Share (Invite people, People with access, General access, Copy Link) with no Publish band. | legal-repository-document.share | fe:clavia/playbooks/playbookRowDialogs.tsx "<span className=\"sh-name\">Not published yet</span>" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | grep of app/src and backend/entities for sharedWith, counterparties and counterpartyNames kept inside JSON | 0 |
| used-by | grep of app/src for RepositoryRow, counterparty and the Update op, every screen that reads them | 0 |
| history | legal-repository-document.history.none: no history row; grep of app/src for an activity write from the Repository | 0 |
| timer | the inventory automations: no timer reads the Viewers list or the counterparty names from the browser | 0 |
| shared-code | clavia/chat/ShareChat.tsx and clavia/shared/Menus.tsx, shared with Playbook Share and custom text fields | 0 |
| copy | grep of app/src for a copy or duplicate of a Repository document made from the browser | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|

## 7. Already true?
Answer: no
- On main nothing of Share existed; this branch builds the menu by access (t.01, t.02), the read-only page (t.03) and the dialog (t.04 to t.11).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | The Share automation has no data source on the app global page, so the binding is null and the dialog says Share is not connected yet; a data source must be made and moved to QA | no | t.04 |
| o.02 | Invite people lists every workspace user from the platform lookup, as Playbook Share does; the book says Legal users only. The server adds only Legal users and says who it did not add | no | t.06 |
