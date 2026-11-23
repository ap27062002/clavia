---
id: chg.2026-11-24.legal-request-delete-assignee
kind: change
title: The assignee may delete the request assigned to them, on the server and on both Delete controls
slice: slice.legal-request-delete
status: open
skill_version: git:746d10f0 files:882d9a07
---

# The assignee may delete the request assigned to them, on the server and on both Delete controls

## 1. Why
Apoorva Ankit, on the PM team, widened who may delete a request on 2026-11-23
(dec.2026-11-23.the-assignee-may-delete-the-request-assigned-to-them, from row R-15 of the role test
sheet): a legal admin deletes any request, and the person a request is assigned to deletes that one,
whatever their level. The gap row seed:f-2026-11-23-delete-gate-dec-2026-11 says the code still let a
legal admin alone. The rule's sentence is already the target and stays as it is; the code follows it
(built in commit 274b9388, Atlas LB-1022), and the book's screen rows and sources that still describe
the old gate follow the code.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-request.delete.r.only-a-legal-admin-may-delete | changed | part-4-requests/legal-request/delete.md | target text kept; the code must follow it; its sources move from Delete Request version 2 and the old screen lines to v24 and the new screen lines; why: seed:f-2026-11-23-delete-gate-dec-2026-11, d.03 |
| screen.request-page.more-delete | changed | screens/part-4-requests.md | offered to a legal admin, or to the person the request is assigned to on that request alone; who sees it adds actor.lawyer as the assignee; why: d.01, t.06 |
| screen.intake-list.row-delete | changed | screens/part-4-requests.md | offered row by row: a legal admin on every row, anyone else on rows assigned to them; the source quotes the new line; why: d.02, t.07 |
| legal-request.delete.t.menu-item | changed | part-4-requests/legal-request/delete.md | shown to a legal admin or the request's assignee; the note that it is narrower than the rule goes; why: d.01, t.06 |
| legal-request.delete.t.row-item | changed | part-4-requests/legal-request/delete.md | shown to a legal admin, or on a row assigned to the viewer; the note that it is narrower than the rule goes; why: d.02, t.07 |

## 3. New and changed rows in full

```change
id: chg.2026-11-24.legal-request-delete-assignee
why: the PM let the assignee delete the request assigned to them on 2026-11-23, and the code and the book's screen rows still said a legal admin alone
decisions: [dec.2026-11-23.the-assignee-may-delete-the-request-assigned-to-them]
added: []
changed: [legal-request.delete.r.only-a-legal-admin-may-delete, screen.request-page.more-delete, screen.intake-list.row-delete, legal-request.delete.t.menu-item, legal-request.delete.t.row-item]
removed: []
```

### part-4-requests/legal-request/delete.md, 2. Rules

#### legal-request.delete.r.only-a-legal-admin-may-delete · A legal admin deletes any request, the assignee deletes the one assigned to them, and nobody else sees Delete
**If** the caller is neither a legal admin nor the person the request is assigned to, **the system shall** refuse the delete with "Only a legal admin, or the person this request is assigned to, can delete a request, so nothing was deleted." before it deletes anything, **and shall** show Delete, on the request menu and on a list row, to nobody but those two. The assignee's level does not matter: a Senior or a Junior holding the assignment sees Delete on that request and on no other.

Sources after the change (the sentence is unchanged):
- pm:answers.md "a legal admin may delete any request, and the person a request is assigned to may delete that one whatever their level; this withdraws the legal-admin-only answer of 2026-10-29"
- be:docs/access-rollout/ledger.json "v24: a legal admin or the assignee"
- fe:clavia/intake/RequestPage.tsx "r.assignee_user_id === followerId(people.me)"
- fe:clavia/intake/IntakeListScreen.tsx "(!!meId && row.assignee_user_id === meId)"

### screens/part-4-requests.md, Controls

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.intake-list.row-delete | Delete (the request page's own menu keeps Delete Request) | the last item of screen.intake-list.row-more, the row kebab, separated from the rest and drawn as a danger item so it is not a click away from Open. **This has code now and is no longer a target**: ae288f3 built it on 2026-10-30; since 2026-11-04 (LB-336) it was offered only to a legal admin, and since 2026-11-24 (LB-1022) it is offered row by row: to a legal admin on every row, and to anyone else only on a row assigned to them (legal-request.delete.r.only-a-legal-admin-may-delete). It never deletes on its own — picking it opens a confirming dialog titled "Delete {key}?" with the words of legal-request.delete.t.row-item (LB-577, the prototype's), and the dialog's Delete is what calls `Legal Intake \| Delete Request`; the message after it offers no Undo. What stands here is a permanent delete, not the `removed` flag: nothing in the app sets that flag on a request any more | legal-request.delete | actor.legal-admin; actor.lawyer on a row assigned to them | pm:request-2026-10-28.md "Follow (get updates on it), Mark as Completed, and Delete" · pm:request-2026-11-02-row-menu-delete.md "Delete request should only be delete text" · fe:clavia/intake/IntakeListScreen.tsx "(!!meId && row.assignee_user_id === meId)" · fe:clavia/intake/IntakeListScreen.tsx "await deleteRequest({ id: row.id })" |
| screen.request-page.more-delete | Delete Request | the last item of screen.request-page.more, the request menu, after a rule and drawn as a danger item. **This has code now and is no longer a target**: ae288f3 built it on 2026-10-30; since 2026-11-04 (LB-336) it was offered to a legal admin only, and since 2026-11-24 (LB-1022) it is offered to a legal admin and to the person the request is assigned to (legal-request.delete.r.only-a-legal-admin-may-delete). The item itself deletes nothing — it opens the confirming dialog, titled "Delete {key}?", in the prototype's words (LB-577): the request's title, that its documents and its history are deleted, and that the requester is not told, as legal-request.delete.t.menu-item has it; its Delete is what calls the automation and Cancel closes it. The message after it, "{key} is deleted.", offers no Undo. The dialog's state is held on the page rather than in the menu, because the menu unmounts on select. The permanent delete the PM kept on 2026-10-29 is what runs here; the `removed` flag is set by nothing in the app | legal-request.delete | actor.legal-admin; actor.lawyer on a request assigned to them | pm:request-2026-10-28.md "Copy Link, and Delete Request." · fe:clavia/intake/RequestPage.tsx "r.assignee_user_id === followerId(people.me)" · fe:clavia/intake/RequestPage.tsx "await deleteRequest({ id: target.id })" |

### part-4-requests/legal-request/delete.md, 7. Screen text that must match

| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-request.delete.t.menu-item | screen.request-page.more-delete | Delete Request | shown to a legal admin, and to the person the request is assigned to on that request alone (legal-request.delete.r.only-a-legal-admin-may-delete, since 2026-11-24). Under dec.2026-10-28.delete-is-a-hard-delete the item opens a dialog and never deletes. The dialog is titled "Delete {key}?" and says, in the prototype's words (LB-577, proto:src/modules-work.js "its documents and its history are deleted"): "“{title}”, its documents and its history are deleted. {requester's first name} is not told." Since Atlas LB-781 (2026-11-14), when the request has a document fetched into the Repository once signed, the dialog is meant to warn that its signed copy in the Repository is removed too and suggest downloading or exporting it first; that warning, and the cascade it warns of, are not built (Atlas LB-781), so this row does not match. `Legal Intake \| Delete Request` sends nothing to anybody, so the second sentence is true. Only its Delete calls `Legal Intake \| Delete Request`; the message "{key} is deleted." offers no Undo. | legal-request.delete.r.takes-the-thread, legal-request.delete.r.also-deletes-the-repository-copy, legal-request.delete.r.only-a-legal-admin-may-delete | no |
| legal-request.delete.t.row-item | screen.intake-list.row-delete | Delete | shown to a legal admin on every row, and to anyone else only on a row assigned to them (legal-request.delete.r.only-a-legal-admin-may-delete, since 2026-11-24). Under dec.2026-10-28.delete-is-a-hard-delete, the same dialog and the same words from a list row, where a delete is cheaper to reach than it is on the request page, with the Repository warning of Atlas LB-781 still to be built, so this row does not match; the message "{key} is deleted." offers no Undo | legal-request.delete.r.takes-the-thread, legal-request.delete.r.also-deletes-the-repository-copy, legal-request.delete.r.only-a-legal-admin-may-delete | no |

