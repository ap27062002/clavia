---
id: dec.2026-11-25.a-legal-requester-and-the-deal-team-read-their-request
kind: decision
title: A Legal person reads a request they raised, and a request's business team is its Deal Team
status: agreed
---

# A Legal person reads a request they raised, and a request's business team is its Deal Team

## 1. Question
Hitansh Chandra's answer of 2026-11-19 (dec.2026-11-19.only-a-legal-admin-reads-every-request) named
three ways in for a Legal person who is not an admin: shared, business team, assignee. It left two
things open. Is the person who raised a request among its readers? And which list on a request is the
"business team"?

## 2. Choice

```decision
id: dec.2026-11-25.a-legal-requester-and-the-deal-team-read-their-request
question: Does a Legal person who is not an admin read a request they raised, and is a request's business team its Deal Team?
options: [yes to both: a Legal person reads a request they raised, and the business team is the Deal Team | no to both: a Legal person reads only what is shared with them, assigned to them or on a business team the PM names]
chosen: yes to both: a Legal person reads a request they raised, and the business team is the Deal Team
reason: Hitansh Chandra on Atlas LB-925, reply e_6b06a043a9c6f5154801acc7 to comment e_6b0668db98a13c0e2ada638f, pm:answers.md "Yes for both"
door: one-way
decided_by: Hitansh Chandra
date: 2026-11-25
answers: [q.legal-request-does-a-legal-requester-read-their-own-request, q.legal-request-is-the-business-team-the-deal-team]
changes: [legal-request.r.who-may-read-a-request, legal-request.r.a-legal-person-who-raised-a-request, legal-request.r.what-a-requests-business-team-is]
may_change_if: the PM designs a way to share a request with a lawyer (q.legal-request-what-sharing-a-request-with-a-lawyer-means), or names a business team other than the Deal Team
```

## 3. Why
Hitansh Chandra answered both questions on Atlas LB-925 on 2026-11-25 with "Yes for both". The two
questions were "A Legal user who is not an admin raised a request themselves. Can they still see
it? Recommended: yes." and ""Business team": is that the request's Deal Team tab? Recommended:
yes." It is one-way: it says who may read a request, which is a permission.

In plain words:
- a Legal Admin reads every request;
- another Legal person reads a request shared with them, whose Deal Team they are on, assigned to
  them, or that they raised;
- so the Legal side reads on the same test as everybody else (requester, assignee, Deal Team),
  plus "shared with them", which nothing can do yet;
- a Legal Senior's reportees' requests stay as legal-request.r.roles-widen-who-may-read says
  (dec.2026-11-23.a-level-narrows-which-requests-a-person-reads); this answer does not touch them.
