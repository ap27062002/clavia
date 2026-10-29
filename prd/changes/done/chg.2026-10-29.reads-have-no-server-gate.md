---
id: chg.2026-10-29.reads-have-no-server-gate
kind: change
title: No read of a request asks who is reading, and the book stops saying the requester view's clause is a server boundary
status: open
---

# No read of a request asks who is reading, and the book stops saying the requester view's clause is a server boundary

## 1. Why

LB-109 was raised to gate the reads behind the Intake screens. It cannot be built yet, for two
reasons, and the book did not say either of them.

**Who may read a request is not decided.** The PM has said who may post (pm:answers.md:30) and that a
stakeholder reads only the requester's side (pm:answers.md:21), and
dec.2026-10-29.only-people-on-the-request-may-post says outright that who may read is not settled
there. A read gate is a permission, a one-way door, so the developers may not pick it.

**No test the app writes can be a boundary while the general data sources are open.** Every screen
reads `legal_request`, `legal_activity` and `legal_document` through one storage data source that
serves every object, and the browser names the object and writes the whole filter. Anybody signed in
can send that call by hand. So the requester view's clause from LB-85, which the book described as
keeping an internal note on the server, keeps it off the page and nowhere else. The same data
sources create, update and delete any object too, which reaches round LB-84's write gates. Closing it
means object permissions on the tenant's roles, a second one-way door.

So this note adds the rule the app must meet, as `unknown`, with both questions, and corrects the two
places that overclaimed. No code changed and no decided rule changed.

## 2. Rows

| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-request.r.a-read-asks-who-is-reading | added | part-4-requests/legal-request/00-about.md | a read decides at the server, from the signed-in person, whether they may read; `status: unknown`, waiting on the two questions below |
| legal-request.x.a-crafted-read-gets-nothing | added | part-4-requests/legal-request/00-about.md | a person outside legal sends the app's read call by hand with no filter and gets nothing |
| q.legal-request-who-may-read | added | part-4-requests/legal-request/00-about.md | one-way: who may read a request, its thread and its documents |
| q.legal-request-where-the-read-boundary-sits | added | part-4-requests/legal-request/00-about.md | one-way: object permissions on the legal objects plus gated read automations, or less |
| obj-lb-request-activity.lb-intake-post-activity.r.requester-view-reads-only-marked-rows | changed | part-4-requests/obj-lb-request-activity/lb-intake-post-activity.md | "never leave the server" becomes "never brought to the page", with a paragraph on why the clause is not a server test |
| actor.link-guesser | changed | part-0-front/actors.md | the `may` cell says a hand-made call still reads everything |

## 3. New and changed rows in full

```change
id: chg.2026-10-29.reads-have-no-server-gate
why: LB-109 set out to gate the Intake reads and found that who may read is undecided and that the app's object-agnostic data sources answer any signed-in caller, so no browser filter or automation gate is a boundary; the book had called the requester view's clause one
decisions: [dec.2026-10-29.only-people-on-the-request-may-post]
added: [legal-request.r.a-read-asks-who-is-reading, legal-request.x.a-crafted-read-gets-nothing, q.legal-request-who-may-read, q.legal-request-where-the-read-boundary-sits]
changed: [obj-lb-request-activity.lb-intake-post-activity.r.requester-view-reads-only-marked-rows, actor.link-guesser]
removed: []
```

The rule text and both questions are on part-4-requests/legal-request/00-about.md, and the two
changed rows on their own pages; this note does not copy them a second time.
