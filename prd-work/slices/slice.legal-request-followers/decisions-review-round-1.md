---
slice: slice.legal-request-followers
kind: decision-review
round: 1
reviewer: decision-reviewer-lb337
judged: 717bcf990fa5a03d486a6d233b51d6302bc505b0bd4385a0b2ca2737094a963b
---

# Decision review, round 1: slice.legal-request-followers

The slice makes no two-way decision (blind_doors.py wrote 0 copies). Its outcomes are two one-way questions in
questions.md and the book decision one of them cites, dec.2026-10-28.history-keeps-a-name-until-erasure (one-way,
decided_by Apoorva Ankit, now superseded). Both doors are right as one-way, and no agent walks a one-way door: the open question's default
(keep) is today's state and changes no stored value. Three findings remain, all on what the PM is told.

| measure | count |
|---|---|
| outcomes checked | 3 |
| reference quotes opened | 7 |
| two-way doors re-tested | 0 |
| pre-mortems written | 3 |

## Blind door tests
| outcome | stored data | people part way | deletes data | sends to real people | money | law or privacy | permissions |
|---|---|---|---|---|---|---|---|

None: this slice has no two-way decision, so blind-doors/ is empty.

## Findings
| id | outcome | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| rv1.01 | q.obj-lb-request-history-personal | wrong-quote | The answer, and chg.md `decisions:`, cite dec.2026-10-28.history-keeps-a-name-until-erasure and pm:answers.md:7 "keep every name until the keeping period ends". That page opens "Superseded on 2026-10-29 by dec.2026-10-29.kept-for-ever-and-only-free-text-masked"; its masking half was replaced again by dec.2026-10-29.nothing-is-masked-access-is-the-protection. The book now says legal-request.keep.for-ever (part-4-requests/legal-request/00-about.md:864) "Nothing is erased either". So the "then erase the names" half of the stated answer never runs. The answer, the pick and the chg.md decision list must name the decisions that stand now (kept for ever, nothing masked, nothing erased). | yes | open |
| rv1.02 | q.legal-request-old-followers-kept | part-way-missed | The ask says "After LB-337 nothing reads or writes that column", and step 6 says "Keep changes nothing for anyone". But `Legal Intake \| List Requests` v0 is live and linked (backend/.nebula/solution-map.md "6adca4087922217b4163b707 \| 0"), and it still reads the column: be:entities/WORKFLOW_DEFINITION/6adca4087922217b4163b707_0.json "case 'following':  filters << [property: 'properties_followers', filter: [operator: 'IN', value: [me]]]". The slice's own hp.list-requests-following-frozen says the same. Under keep, a person who followed before LB-90 still matches that server Following view on old requests, frozen and impossible to undo. The question must say so, and name the left-out option: keep the values but retire or repoint that view, so nothing reads them (out of slice: slice.legal-request-list-requests-following-view). | yes | open |
| rv1.03 | q.legal-request-old-followers-kept | missed-reference-page | `read:` lists only pm:answers.md. Step 8 presents "no route to erase one person short of deleting the request" as a new GDPR gap that keep opens. The book already settles it: legal-request.keep.for-ever (00-about.md:864) "no operation takes a person's name or an email address or a typed word out of a row that holds one, and none is to be built for now, so a request to be forgotten cannot be met today", from dec.2026-10-29.kept-for-ever-and-only-free-text-masked and dec.2026-10-29.nothing-is-masked-access-is-the-protection. Step 8 must quote it. It supports the recommended keep, and a move or clear would be the only erasure of a personal value the book allows besides the hard delete, which is a law point the PM should see. | yes | open |
| rv1.04 | q.legal-request-old-followers-kept | unclear | Step 10's proof does not say which Update Field version it runs on. hp.deployed-version-is-not-v12 says the tenant runs v17/v19, not v12. Its Given ("RQ-1052 was written before LB-90 with Priya's key") can only be set up today by a direct record write, because nothing writes followers any more. The proof should name the live version and how the Given row is seeded. | no | open |

## Pre-mortems
- It is 3 months later and q.legal-request-old-followers-kept failed. The likely reason: the PM kept the old values because they were told nothing reads them, and then a chat tool or a server caller of List Requests `view: following` showed a person, who left the deal before LB-90, as following old requests, with no way to remove them. Guarded? no (rv1.02).
- It is 3 months later and q.obj-lb-request-history-personal failed. The likely reason: a builder read "keep every name until the keeping period ends, then erase the names" from this slice and built or proved an erasure, or a keeping-period sweep, that the standing decisions (kept for ever, nothing erased) rule out. Or an auditor found the slice citing a superseded decision. Guarded? no (rv1.01).
- It is 3 months later and dec.2026-10-28.history-keeps-a-name-until-erasure failed. The likely reason: a slice took it as standing because its front matter still says `status: agreed` while its body says it was superseded on 2026-10-29. Guarded? partly. The page carries the supersession note, but this slice still cites it as the answer (rv1.01). The door (one-way, decided by the PM) is right.
