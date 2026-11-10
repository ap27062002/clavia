---
slice: slice.legal-request-followers
kind: decision-review
round: 2
reviewer: decision-reviewer-lb337-r2
judged: 8fc5251baf4ac80d096616aa78ea16d199c18394a39a8a56299d488a0b3ee117
skill_version: git:none files:e3b0c442
---

# Decision review, round 2: slice.legal-request-followers

The slice makes no two-way decision (blind-doors/ is empty) and no decision page names it. Its outcomes are the two
one-way questions in questions.md; round 1 also judged dec.2026-10-28.history-keeps-a-name-until-erasure, which the
slice no longer cites (chg.md `decisions: []`, cases.md history rows now name q.obj-lb-request-embedded-people-kept-for-ever).
All four round-1 findings are fixed. One new non-blocking point on what the PM is told about the clear and drop options.

| measure | count |
|---|---|
| outcomes checked | 3 |
| reference quotes opened | 8 |
| two-way doors re-tested | 0 |
| pre-mortems written | 3 |

## Blind door tests
| outcome | stored data | people part way | deletes data | sends to real people | money | law or privacy | permissions |
|---|---|---|---|---|---|---|---|

None: this slice has no two-way decision, so blind-doors/ is empty. Both questions are one-way and I agree: q.legal-request-old-followers-kept is yes on stored data, people part way, deletes data and law; q.obj-lb-request-embedded-people-kept-for-ever is yes on law or privacy.

## Findings
| id | outcome | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| rv1.01 | q.obj-lb-request-history-personal | wrong-quote | Re-checked: the history rows of cases.md:50-53 now name q.obj-lb-request-embedded-people-kept-for-ever and dec.2026-10-29.kept-for-ever-and-only-free-text-masked; chg.md:43 `decisions: []`; the superseded dec.2026-10-28.history-keeps-a-name-until-erasure is cited nowhere in the slice. The answer matches the book: obj-lb-request/00-about.md:434 "the keeping decision stands as it is, and the wider exposure is accepted knowingly", pm:answers.md:29 "The wider exposure is accepted and is to be recorded where a reader will meet it, not softened", and names dec.2026-10-29.nothing-is-masked-access-is-the-protection. | yes | fixed |
| rv1.02 | q.legal-request-old-followers-kept | part-way-missed | Re-checked: the ask now says "only Legal Intake \| List Requests v0, which nothing in the app calls, still filters its following view on it", and step 6 says a caller of that view "keeps seeing the old lists, never the deal team (hp.list-requests-following-frozen, out of slice)". Verified: the app calls only `List Requests (gated)` (fe:data/gatedReads.ts:30; be:entities/WORKFLOW_DEFINITION/6ae72a5f6c50a7193ca4b114_5.json has 0 `followers`), backend/.nebula/wiring.json has no edge into 6adca4087922217b4163b707, and app/src reads `followers` only as a type (fe:data/intakeRecords.ts:141). The retire-or-repoint option is carried by hp.list-requests-following-frozen to slice.legal-request-list-requests-following-view. | yes | fixed |
| rv1.03 | q.legal-request-old-followers-kept | missed-reference-page | Re-checked: step 8 now cites legal-request.keep.for-ever and dec.2026-10-29.kept-for-ever-and-only-free-text-masked, "no operation takes a person out of it", matching legal-request/00-about.md:864 "Nothing is erased either: no operation takes a person's name or an email address or a typed word out of a row that holds one". | yes | fixed |
| rv1.04 | q.legal-request-old-followers-kept | unclear | Re-checked: step 10 now seeds the Given "by a direct record write (nothing in the app writes the list any more)" and runs "the Update Field version live on the tenant", as hp.deployed-version-is-not-v12 asks. | no | fixed |
| rv2.01 | q.legal-request-old-followers-kept | unclear | Step 8 says keep "adds no new gap" under legal-request.keep.for-ever, but does not tell the PM the other side: the same row says "none is to be built for now" and "The one erasure that exists is a legal admin deleting the request outright". So the clear and drop options would be a second erasure of personal values that the standing keep rule rules out, and picking one would also mean reopening legal-request.keep.for-ever. The recommended keep is unaffected; the PM should see this when weighing clear or drop. | no | open |

## Pre-mortems
- It is 3 months later and q.legal-request-old-followers-kept failed. The likely reason: someone wired a chat tool or a server call to the old `Legal Intake | List Requests` v0 `view: following`, and it showed people who left before LB-90 as following old requests. Guarded? yes: the ask and step 6 now name that reader, and hp.list-requests-following-frozen sends retiring or repointing it to its own slice.
- It is 3 months later and q.obj-lb-request-embedded-people-kept-for-ever failed. The likely reason: a builder read "kept for ever" and also built a masking or erasure step from an older decision. Guarded? yes: the answer names dec.2026-10-29.nothing-is-masked-access-is-the-protection, step 9 says "builds no erasure", and the slice no longer cites the superseded decision.
- It is 3 months later and dec.2026-10-28.history-keeps-a-name-until-erasure failed. The likely reason: a slice took it as standing because its front matter still says `status: agreed`. Guarded? yes for this slice: it no longer cites it. The stale front matter is a book matter outside this slice.
