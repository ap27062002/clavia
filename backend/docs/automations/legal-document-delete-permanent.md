---
nebula: 3
slug: "legal-document-delete-permanent"
name: "A permanent, Legal-only document delete (Legal Document | Change) and a legal-admin-only request delete (Legal Intake | Delete Request)"
summary: "A document's delete takes its comment threads and the row with every version, for good, and only someone with a Legal role may run it; restore is refused. A request's delete is a legal admin's only. LB-329."
entities: [{"kind":"automation","name":"Legal Document | Change"},{"kind":"automation","name":"Legal Intake | Delete Request"}]
planIds: []
updatedAt: "2026-11-03T12:00:00.000Z"
---
## What it does
`Legal Document | Change` (6add049ef14ba609d4f9200e, version 2, deployed on orbit as v3) used to set
`removed` on the document, keep every version, hide its comment threads and offer `op: 'restore'`,
and it tested nobody. Since 2026-11-03 (LB-329, dec.2026-11-03.a-document-delete-is-permanent-and-legal-only):

| op | what runs |
|---|---|
| delete | refused without a Legal role ("Only legal can delete a document."); otherwise the comment threads are deleted, then the document row with every version on it, then the request's `mainDocumentId` is cleared when it named this document, then one activity line "deleted {title}" |
| restore | refused: "A deleted document cannot be brought back." (or "no such document" once the row is gone) |
| rename | unchanged |

`Legal Intake | Delete Request` (6ae43df83687116aedfd403d, version 2, deployed on orbit as v3) now refuses
anyone but a legal admin before it deletes anything ("Only a legal admin can delete a request, so nothing
was deleted."), the PM's answer to q.obj-lb-request-delete-who-may.

## The checks
- Legal (a document's delete): one of the app's Legal role ids, the same three List Activity and Get
  Request test (`6ae6e7c2bb03e47586493e1f` Legal, `66f6619ee1b7374cd11869e1` and `69d62dc61f85b1915f7de6fd` Admin),
  read with `standard_entities_fetch_users_roles` (app-7d0745e1e831, RUN.userId).
- Legal admin (a request's delete): on the Legal team (`6ae6e719bb03e47586493e1c`, from `USER.userGroups`)
  AND holding the Teams by Roles Admin role (`6ae6e7c19bb47a32e2e9219a`), as `Legal Intake | Update Field` v11.
- A failed roles read stops the run before anything is deleted.

## The order, and a run that stops part way
Threads first, then the row, then the request's main document, then the line. The platform has no
transaction; a run that stops part way leaves what it had not reached, and running the delete again
finishes it.

## Not done here
- The uploaded file of each version stays in cloud storage (`f.2026-11-03-delete-leaves-stored-files`).
- A document out for signature or signed is not blocked; the screen is to warn first. This departs from
  the PM's q.legal-request-signing-the-envelope-locks-the-documents (`f.2026-11-03-document-delete-against-the-envelope-lock`).
- The screens are behind (`f.2026-11-03-delete-screen-is-behind-the-server`): Delete runs on the first press,
  its Undo now fails, it is shown to people the server refuses, and the request screens still call the
  reversible hide.

## Proof (orbit, 2026-11-03)
- Document: a throwaway document with two versions and a comment thread on PRD-TEST, deleted through the
  deployed automation as a Legal user: the row and the thread read back as not found; restore and a second
  delete answered "no such document". The decision step alone, given a non-Legal caller: "Only legal can
  delete a document."
- Request: the deployed automation, called by a user who is not a legal admin on a soft-deleted test draft:
  refused, nothing deleted, the request still there. The gate alone: a legal admin allowed; the Legal team
  without the Admin role, the Admin role off the Legal team, and no team or role all refused.
