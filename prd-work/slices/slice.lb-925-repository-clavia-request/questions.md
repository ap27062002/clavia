---
slice: slice.lb-925-repository-clavia-request
kind: questions
made_by: make-decisions
date: 2026-11-19
skill_version: git:746d10f06 files:882d9a07
---

# Questions for the person: slice.lb-925-repository-clavia-request

One question, answered; no question of this slice is open.

Hitansh Chandra answered it on 2026-11-19 for the PM team (Atlas LB-925, comment
e_6afeeccb98a13c0e2a78f408; finding F-2026-11-19-925101, closed): only a Legal Admin reads every
request; another Legal person reads the requests shared with them, of whose business team they are
part, or assigned to them. In the book it is q.legal-repository-document-may-a-junior-read-every-request,
which main had asked the same day for LB-926 (finding F-2026-11-19-726404, closed) and which Apoorva
Ankit answered the same way on 2026-11-23. The two gaps in his words were asked back on LB-925 and he
answered "Yes for both" on 2026-11-25 (reply e_6b06a043a9c6f5154801acc7 to comment
e_6b0668db98a13c0e2ada638f): a Legal person reads a request they raised
(q.legal-request-does-a-legal-requester-read-their-own-request), and the business team is the
request's Deal Team (q.legal-request-is-the-business-team-the-deal-team); both carried by
dec.2026-11-25.a-legal-requester-and-the-deal-team-read-their-request. So the no-access message is
reached, and its proof row is proof.repository-details-no-access-to-the-request-shows-a-message
(agreed on main). What shares a request with a lawyer stays open in the book
(q.legal-request-what-sharing-a-request-with-a-lawyer-means), and blocks nothing in this slice.

The stored field `request` is a one-way door already decided by a person: Hitansh Chandra decided it
in dec.2026-11-19.a-clavia-document-links-its-request-and-keeps-its-certificate. It is not asked again.

Out of scope, a follow-up, not planned here: the request delete has no Repository step on QA
(Legal Intake | Delete Request; book rule legal-request.delete.r.also-deletes-the-repository-copy).
It is a separate gap, for slice.legal-request-delete-repository-copy.

| batch | question | blocks | recommended | default if no answer |
|---|---|---|---|---|
| 1 | q.legal-repository-document-who-may-not-open-its-request | legal-repository-document.add.k.request-not-openable | nobody today: keep the message as a guard no person reaches, with no proof row until Intake narrows who may read a request | wait (answered 2026-11-19: only a Legal Admin reads every request; requester and Deal Team "Yes for both", 2026-11-25) |

## q.legal-repository-document-who-may-not-open-its-request

```question
id: q.legal-repository-document-who-may-not-open-its-request
slice: slice.lb-925-repository-clavia-request
cases: [legal-repository-document.add.k.request-not-openable, hp.no-access-unreachable]
ask: Who, able to open a Repository document, may not open its Intake request? Today every Legal user who may open a Repository document may also read every request (finding F-2026-11-19-925101), so the "You don't have access to <request number>." message never shows.
options: [nobody today: keep the message as a guard no person reaches, with no proof row until Intake narrows who may read a request; a narrower Intake read decides it, and Get answers per reader; a Legal role removed from a person decides it]
recommended: nobody today: keep the message as a guard no person reaches, with no proof row until Intake narrows who may read a request
default_if_no_answer: wait
reference: silent: who may open a Repository document but not its request
searched: [can open, access to, may open, open the request]
read:
- pm:request-2026-11-19-repository-clavia-request-and-certificate.md
- pm:request-2026-11-15-repository-share.md
- pm:request-2026-11-12-repository.md
- pm:request-2026-11-16-repository-qa.md
- pm:request-2026-11-02-who-may-change-a-request.md
- pm:request-2026-11-15-legal-raises-its-own.md
reference_option: none
door: one-way
door_tests:
- stored data: no, nothing new is stored; Get already returns requestCanOpen
- people part way: no, a read has nobody part way through
- deletes data: no, nothing is removed
- sends to real people: no, the message shows on the page only
- money: no, nothing is charged
- law or privacy: no, a request's number is shown only to people who may open the document
- permissions: yes, the answer says who may read a request, which is a right
blocks: [legal-repository-document.add.k.request-not-openable, legal-repository-document.r.no-access-to-the-request-shows-a-message]
who: product
batch: 1
status: answered
answer: pm:answers.md "Every legal role cannot see every request, only a legal admin can see every request. Other legal roles only see the request that have been shared with them or they are part of business team or they are assignee" — Hitansh Chandra, answering for Nishtha, Atlas LB-925 reply, comment e_6afeeccb98a13c0e2a78f408, 2026-11-19. Option 2 in substance, not the recommended one: a narrower Intake read decides it. Decided by dec.2026-11-19.only-a-legal-admin-reads-every-request (book question q.legal-repository-document-may-a-junior-read-every-request); with the 2026-11-25 "Yes for both" (dec.2026-11-25.a-legal-requester-and-the-deal-team-read-their-request) carried by legal-request.r.who-may-read-a-request. A book error: that rule had let every lawyer read every request
```

### 1. Restate the case
The page shows "You don't have access to <request number>." when Get says the reader may not open
the request. No rule of the book makes that happen for a person who can open the document.

### 2. Who is hurt, and how many
When asked: nobody, because legal-request.r.who-may-read-a-request let every Legal user read every
request. Answered: every Legal Senior or Junior Viewer or Editor of a Clavia document who has no part on
its request at all (did not raise it, is not its assignee, is not on its Deal Team, and was not
shared it) (legal-request.r.who-may-read-a-request).

### 3. What the reference product does
The PM is the reference. The brief says Get returns "whether the reader can open it", but no PM page
says who that reader is. Silent: see the read list.

### 4. What our code does today
fe:clavia/repository/RepositoryDocumentPage.tsx "toast.error(`You don't have access to ${number}.`)"
shows the message on a press when Get's requestCanOpen is false (today.md t.03,
legal-repository-document.r.no-access-to-the-request-shows-a-message). Get v31 on QA answers it; nothing narrows it.

### 5. Options
1. Nobody today: keep the message as a guard, no proof row (recommended).
2. A narrower Intake read decides it, and Get answers per reader.
3. A Legal role removed from a person decides it.

### 6. Cost to people part way through
None: a read has nobody part way through.

### 7. Data shape and undo
No stored change in any option. Options 2 and 3 change who may read a request, a right.

### 8. Law and privacy
n/a: no law or duty names who may read an Intake request; options 2 and 3 only narrow who sees one, which is the PM's call.

### 9. Pick and why
Recommended option 1: it keeps today, and builds nothing no rule asks for. The PM decides.

### 10. Proof that it works
Given a Legal Viewer of "Birch Labs DPA", which came from RQ-1042
When the PM picks option 1
Then no proof row is written for the message, and RQ-1042 opens for that Viewer as a link
