---
id: dec.2026-11-30.legal-on-create-is-the-legal-side-role
kind: decision
title: The gated submit reads the caller's app roles for a Legal access side role to decide who is legal, with no team id and no fallback
status: agreed
---

# The gated submit reads the caller's app roles for a Legal access side role to decide who is legal, with no team id and no fallback

## 1. Question
The PM decided that a request somebody on the legal team raises is theirs at once
(legal-intake-settings.legal-intake-create-request.r.a-request-legal-raises-is-theirs-at-once), and the book reads "on the legal team" as holding the
Legal access side role (dec.2026-11-19.side-and-level-roles-given-by-six-teams). The gated submit still
tested the caller's teams for `legalAccess.legalTeamId`, else a fixed team id, so a first-level lawyer
and a legal admin got no owner on their own request (Atlas LB-1154, LB-1155, LB-1248). How does the
gated submit decide who is legal?

## 2. Choice

```decision
id: dec.2026-11-30.legal-on-create-is-the-legal-side-role
slice: slice.lb-1157-gated-submit-and-route-fixes
question: How does the gated submit decide that the person raising a request is on the legal team?
options: [read the caller's app roles and count them as legal when one of them is in the settings row's legalAccess.legalSideRoleIds, as Route Request does, with no team id and no fixed fallback, and treat a failed roles read or an empty setting as not legal; keep the team test and add the side role ids beside it; keep the team test only]
chosen: read the caller's app roles and count them as legal when one of them is in the settings row's legalAccess.legalSideRoleIds, as Route Request does, with no team id and no fixed fallback, and treat a failed roles read or an empty setting as not legal
reason: engineering, Harshal Kotti, 2026-11-30, on Atlas LB-1154 and LB-1248. The behaviour was already the PM's (pm:answers.md "the person who raised it gets it if they are from legal team"); this is only how the run reads it, the same read Route Request already makes. It fails closed, so a read that cannot be made never gives somebody a request. Built and deployed on QA on 2026-11-30 (Create Request (gated) v74): test run 6b0c925da101da58109cfff6 (RQ-2749) routes a caller with no side role, and a probe with the real roles of a lawyer and a legal admin answers legal with the caller as owner.
door: two-way
decided_by: engineering (Harshal Kotti)
date: 2026-11-30
answers: []
changes: [legal-intake-settings.legal-intake-create-request.r.a-request-legal-raises-is-theirs-at-once]
door_tests:
- stored data: no, the run reads the caller's roles and the settings row; nothing new is stored and no field changes shape
- people part way: no, requests already made keep their owner; only new requests are read the new way
- deletes data: no, nothing is removed
- sends to real people: no, no message goes out
- money: no, nothing is charged
- law or privacy: no, nobody sees anything they could not see before
- permissions: no, no role, right or permission is given or taken; the roles read are the ones every other legal gate in the app already reads, and who holds a request legal raises was decided by the PM (pm:answers.md "the person who raised it gets it if they are from legal team")
may_change_if: the side roles stop being the way the app says who is legal
```

## 3. Why
Who is legal is a permissions door, and the PM already walked through it: a legal raiser holds their request
(pm:answers.md "a request raised by somebody on the legal team is assigned to that person as it is stored"),
and legal means the side role (dec.2026-11-19.side-and-level-roles-given-by-six-teams). What is left is which
read the run makes, which a code change can swap with no loss: two-way, as Harshal Kotti marked it.
