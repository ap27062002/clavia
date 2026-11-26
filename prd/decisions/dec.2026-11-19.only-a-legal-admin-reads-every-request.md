---
id: dec.2026-11-19.only-a-legal-admin-reads-every-request
kind: decision
title: Only a Legal Admin reads every request; another Legal person reads the ones shared with them, of whose business team they are part, or assigned to them
status: agreed
---

# Only a Legal Admin reads every request; another Legal person reads the ones shared with them, of whose business team they are part, or assigned to them

## 1. Question
Until 2026-11-23 legal-request.r.who-may-read-a-request let legal, a lawyer or a legal admin, read
every request. Finding F-2026-11-19-925101 (LB-925) asked who, able to open a Repository document, may
not open its Intake request, and q.legal-repository-document-may-a-junior-read-every-request asked the
same from the Repository's side. Does every Legal role read every request?

## 2. Choice

```decision
id: dec.2026-11-19.only-a-legal-admin-reads-every-request
question: Does every Legal role read every request, or only some of them?
options: [only a Legal Admin reads every request; another Legal person reads the requests shared with them, of whose business team they are part, or assigned to them | every Legal role reads every request, as the book said until 2026-11-23 | nobody able to open a Repository document is refused its request, and the no-access message stays a guard]
chosen: only a Legal Admin reads every request; another Legal person reads the requests shared with them, of whose business team they are part, or assigned to them
reason: Hitansh Chandra, answering for Nishtha on Atlas LB-925 (comment e_6afeeccb98a13c0e2a78f408), pm:answers.md "only a legal admin can see every request" and pm:answers.md "Other legal roles only see the request that have been shared with them or they are part of business team or they are assignee"
door: one-way
decided_by: Hitansh Chandra
date: 2026-11-19
answers: [q.legal-repository-document-may-a-junior-read-every-request]
changes: [legal-request.x.the-three-groups-who-may-read, legal-repository-document.x.ravi-cannot-open-rq-1042, legal-repository-document.r.no-access-to-the-request-shows-a-message]
may_change_if: the PM designs a way to share a request with a lawyer (q.legal-request-what-sharing-a-request-with-a-lawyer-means)
```

## 3. Why
Hitansh Chandra answered for Nishtha on Atlas LB-925 (comment e_6afeeccb98a13c0e2a78f408,
2026-11-19), in reply to the question on finding F-2026-11-19-925101. It is one-way: it says who
may read a request, which is a permission. The same day he gave the same answer on Atlas LB-906
(pm:request-2026-11-19-repository-no-access-to-the-request.md "only legal admins can see every request").

It was carried into the book after dec.2026-11-23.a-level-narrows-which-requests-a-person-reads, which
says the same for the Legal side in Apoorva Ankit's words (a person reads the requests they are on, a
Senior adds their reportees', an Admin reads every request). The two agree. This one adds "shared with
them", which nothing can do yet (q.legal-request-what-sharing-a-request-with-a-lawyer-means). Two gaps
in Hitansh's words were asked back on Atlas LB-925 and settled on 2026-11-25 by
dec.2026-11-25.a-legal-requester-and-the-deal-team-read-their-request, which the read rule now names.

In plain words:
- a Legal Admin reads every request, as before;
- another Legal person reads a request shared with them, whose Deal Team they are on, assigned to
  them, or that they raised;
- so a Legal Viewer of a Repository document may be refused the document's request, and
  legal-repository-document.r.no-access-to-the-request-shows-a-message is reached.

Hitansh's "only a legal admin" is read as said of the Legal roles, so the Non-Legal Admin keeps what
legal-request.r.roles-widen-who-may-read gives every Admin; finding F-2026-11-19-925102 keeps that
reading for the PM to confirm.
