---
id: chg.2026-11-24.a-person-reads-the-requests-they-are-on
kind: change
title: A person reads only the requests they are on; an Admin reads all; the legal side no longer widens the read
slice: slice.legal-request-rules
status: open
skill_version: git:746d10f0 files:882d9a07
---

# A person reads only the requests they are on; an Admin reads all; the legal side no longer widens the read

## 1. Why
On 2026-11-23 the PM took the blanket legal read away (dec.2026-11-23.a-level-narrows-which-requests-a-person-reads, role test rows R-01 and R-30, Atlas LB-1023). scan-gaps found every gated read still letting the whole legal side read every request. The five gated reads now follow the book (274b9388); two more reads, the Senior's reportee half, one stale example and one stale note do not.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-request.r.who-may-read-a-request | changed | part-4-requests/legal-request/00-about.md | target text kept; the code must follow it: the five gated reads do since 274b9388 (t.02, t.05, t.06, t.08, t.09); Get Request (not gated) and Request Summary still let the legal side in on every request and must follow too (o.02); why: rule-differs:legal-request.r.who-may-read-a-request, d.02, d.03 |
| legal-request.r.roles-widen-who-may-read | changed | part-4-requests/legal-request/00-about.md | target text kept; the code must follow it: the Admin half is built (t.01, t.04), the Senior's reportee half waits on a reporting line (o.01, f.2026-11-23-no-reporting-line-for-a-seniors-reportees); the note's "The level layer has no code" is stale and write-back rewrites it from the built gates; why: rule-differs:legal-request.r.roles-widen-who-may-read, d.01, d.05, t.15 |
| legal-request.x.the-three-groups-who-may-read | changed | part-4-requests/legal-request/00-about.md | the example follows the decided rule: Ana, a lawyer with no part on RQ-1052, does not read it and is not told it exists; Roger and Grace read it; why: d.04 |

## 3. New and changed rows in full

```change
id: chg.2026-11-24.a-person-reads-the-requests-they-are-on
why: a person reads only the requests they are on, an Admin reads all, and the legal side no longer widens the read (dec.2026-11-23.a-level-narrows-which-requests-a-person-reads)
decisions: [dec.2026-11-23.a-level-narrows-which-requests-a-person-reads, dec.2026-10-29.kept-for-ever-and-only-free-text-masked]
added: []
changed: [legal-request.r.who-may-read-a-request, legal-request.r.roles-widen-who-may-read, legal-request.x.the-three-groups-who-may-read]
removed: []
```

### part-4-requests/legal-request/00-about.md, 9. Always-true rules

#### legal-request.r.who-may-read-a-request · Everybody reads the requests they are on, legal included; a level adds more on top; everyone else reads nothing
**The system shall** let a person read a request when they are on it — the person who asked, the person it is assigned to, or somebody on its deal team or stakeholders — and with it its whole thread and every document on it, at the row level: whether a request shows up for them at all. A person on the legal side **shall** read a request on the same test and no other, so being a lawyer is not by itself a reason to see a request. **The system shall** let nobody else read it, and **shall** tell them nothing, not even whether it exists; what a level role adds on top of this is legal-request.r.roles-widen-who-may-read. What sub-parts of a readable request each of those readers sees further in — an internal note, a comment, a document marked for the requester's side — is the separate, already-settled split this rule does not reopen.

#### legal-request.r.roles-widen-who-may-read · A level says how far past the requests you are on you read: an Admin reads every request, a Senior adds their reportees', a Junior adds none
**The system shall** give each person, on either side, the requests their level adds on top of [legal-request.r.who-may-read-a-request](00-about.md): an Admin shall see every request and all the things inside each; a Senior shall see the requests they are on and their reportees' requests, and all the things inside those; a Junior shall see only the requests they are on, and the level adds them nothing; and each of the three levels may raise a request. A Legal Senior and a Legal Junior read no further than this, so neither reads a request they are not on. What a request shows once it is open is the person's side: Legal gets the legal view, Non-Legal gets the requester view and may read and reply on the activity — per the matrix on dec.2026-11-01.teams-and-roles-decide-visibility, which this rule does not restate.

```example
id: legal-request.x.the-three-groups-who-may-read
rules: [legal-request.r.who-may-read-a-request]
case: who-may
states: []
given:
  - RQ-1052 was asked by Roger, is on Grace's own deal team, and is assigned to nobody yet
  - Ana is a Legal Junior with no part on RQ-1052 at all
  - Priya, in sales, has no part on RQ-1052 and never asked for it
when: each of the four opens the request
then:
  - Roger and Grace read it, because each is the requester or on the deal team
  - Ana reads nothing and is not told whether RQ-1052 exists, because being a lawyer is not by itself a reason to see a request
  - Priya reads nothing, and is not told whether RQ-1052 exists
  - once RQ-1052 is assigned to Ana she reads it, its thread and its documents, in the legal view
proof: none
```
