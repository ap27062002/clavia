---
slice: slice.lb-925-repository-clavia-request
kind: decision-review
round: 1
reviewer: decision-reviewer-r1
judged: d27afdb6d37ce7bf09a32e48391ffd452db8daf133725bc90c2f8366fd455536
skill_version: git:746d10f06 files:882d9a07
---

# Decision review, round 1: slice.lb-925-repository-clavia-request

| measure | count |
|---|---|
| outcomes checked | 1 |
| reference quotes opened | 6 |
| two-way doors re-tested | 0 |
| pre-mortems written | 1 |

## Blind door tests
| outcome | stored data | people part way | deletes data | sends to real people | money | law or privacy | permissions |
|---|---|---|---|---|---|---|---|

No two-way decision in this slice (blind-doors/ holds 0 copies), so no row.

## Findings
| id | outcome | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| rv1.01 | q.legal-repository-document-who-may-not-open-its-request | unclear | The ask rests on "every Legal user who may open a Repository document may also read every request". prd/part-4-requests/legal-request/00-about.md legal-request.r.who-may-read-a-request gives that to a lawyer or a legal admin, and the book counts a member as legal by role alone (admin or lawyer), so the premise holds. But prd/part-6-vault/legal-repository-document/00-about.md legal-repository-document.r.access-by-source-and-share says "seeing the document gives no access to its Intake request", and dec.2026-11-14.repository-access-follows-source-and-share-not-every-legal-role says Share gives access "without giving them the Intake request". Step 2 of the question gives no count of people. The page should say in one line that these two sentences are about the request's own row-level read, not a narrowing, so the PM is not misled. Not a wrong door, quote or option; the question stays open. | no | open |

Passes that found nothing:
- Quotes: pm:request-2026-11-19-repository-clavia-request-and-certificate.md has "the document keeps a link to its Intake request;", "as a separate file that can be downloaded.", "Filled only when Source is Clavia, set once when the document lands, never edited by hand." and "Not filled for documents that landed before this change: no backfill." Each says what dec.2026-11-19.a-clavia-document-links-its-request-and-keeps-its-certificate and chg.md section 3 use it for. The brief (line 59, 73) says Get returns "whether the reader can open it" and never says who; "silent: who may open a Repository document but not its request" is right. Grepping the other five listed pm pages for "can open", "access to", "may open" finds no rule about who may not open a request.
- Stored field `request`: chg.md cites the decision of 2026-11-19 (door one-way, decided_by Hitansh Chandra) under decisions:, as a kept row with target text. It is not re-decided, and questions.md says so. Correct.
- Door of the question: one-way is right (permissions: yes). The default is wait. The question must stay open; it is.
- Pick lands: the recommended pick (no proof row, guard kept) lands in cases.md row legal-repository-document.add.k.request-not-openable and chg.md section 1; nothing is invented.
- Options: one left out is "drop the guard and its message rule". It is a book change a PM may want, but it is not needed to answer the question. Part way: a read has nobody part way through; no finding.
- Law: n/a is right; no law names who reads an Intake request.
- Proof (step 10): a no-proof-row outcome. Right for a wait.

## Pre-mortems
It is 3 months later and q.legal-repository-document-who-may-not-open-its-request failed. The likely reason: Intake narrows who may read a request (a requester-side Legal role, a removed role) and the "You don't have access to <request number>." message turns reachable with no proof row and no test, so a refused reader sees a wrong state. Does the outcome guard against it? Yes: option 2 and 3 are named, the question blocks the message rule and its proof row until answered, and the page keeps the guard; the rule legal-repository-document.r.no-access-to-the-request-shows-a-message and example legal-repository-document.x.ravi-cannot-open-rq-1042 stay in the book.
