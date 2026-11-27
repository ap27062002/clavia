---
id: proof-review.repository-add-lb925.round-1
kind: proof-review
slice: feat.repository-add
reviewed_by: proof-reviewer-lb925-fresh
round: 1
status: done
---

# Proof review: feat.repository-add (LB-925, the Request field), round 1

Scope: the 2 draft rows the slice prd-work/slices/slice.lb-925-repository-clavia-request names
(legal-repository-document.r.a-clavia-document-shows-its-request, r.the-read-says-what-the-request-is,
r.an-older-clavia-document-has-no-request). Certificate and download rules are another ticket's.

## 1. Counts
| measure | count |
|---|---|
| proofs read | 2 |
| proofs with a wrong build tried | 2 |
| rules and journey steps checked against their row | 4 |
| findings, blocking | 1 |
| findings, not blocking | 2 |

(4 rules checked: the 3 in scope, plus r.no-access-to-the-request-shows-a-message, checked for the judgement that it gets no row.)

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.repository-details-clavia-document-shows-its-request-as-a-link | (a) no request stored; the page looks the request up from the envelope id at read time; (b) Request shown only to the owner or the request's assignee; (c) link built from the request's id or a list address, or opened in the same tab; (d) the page fetches the request a second time to learn its number and access; (e) the read hardcodes "may open: yes" for every caller | the document is made the way a user makes it: Priya files a real request, Meera assigns it to Ana, Ana uploads and sends it for signature, the test signer signs, and the run waits for the real Clavia landing, so legal-repository-document.add is what stores the request; Ravi is a Legal Junior Viewer who is neither owner, assignee nor admin, and Meera is a Legal Admin not on the document, so the rule's "anyone who can open the document" is walked with 3 people of 3 different access paths; <RQ> is read off the request page at run time | (a) no: `stored:` requires the document's request to hold the request's id; (b) no: Meera and Ravi each must see <RQ>; (c) no: exactly 1 new tab whose header reads <RQ>, first tab still on the document; (d) no: the `run:` part records the calls between the click and the field; (e) yes, but no person the book allows can tell it apart (see pr1.03, not blocking) | pass |
| proof.repository-details-an-older-clavia-document-reads-a-dash-for-request | (a) an empty request hides the Request line, as for Upload; (b) "—" also drawn on non-Clavia documents; (c) "—" drawn as a link, or the press shows "You don't have access to"; (d) when the stored request is empty, the read falls back to finding the request whose `envelopes` holds the document's envelope id (a backfill at read time) | Kestrel MSA <tag> is written straight to the store with Source Clavia, an envelope id, a file, created 14 Nov 2026 and an empty request, read back before the run; Alpen NDA <tag> is uploaded by Ana so it has Source Upload; walked against the rule: Source Clavia + no stored request, landed before 2026-11-19, so Request must read "—" | (a) no: the line must show above Source; (b) no: Alpen NDA must show no Request line; (c) no: fail-if names both; (d) yes: the seeded envelope id belongs to no request on the tenant, so the fallback finds nothing and draws "—" (pr1.01) | fix |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pr1.01 | proof.repository-details-an-older-clavia-document-reads-a-dash-for-request | wrong-build-passes | the seeded Kestrel MSA <tag> holds "an envelope id" that no request holds, so a build that, when the stored request is empty, looks the request up by envelope id (a read-time backfill, against legal-repository-document.f.request "no backfill" and the rule's "—") still draws "—" and passes; in real data every older Clavia document's envelope id does sit in a request's `envelopes` (legal-request.f.envelopes), so that build would show a number there | setup: also write, straight to the store as old data, a legal_request <tag> (or reuse a request the run files) whose `envelopes` holds one entry with id E, and give Kestrel MSA <tag> envelopeId E, so the request it came from exists and can be found; run-time query reads both back; expected: Request still reads —, and the api read still returns no request number; fail if: Request reads that request's number | yes |
| pr1.02 | proof.repository-details-an-older-clavia-document-reads-a-dash-for-request | missing-state | the states table's `screen.repository-details` empty row says n/a and lists Counterparty and End date "—" as normal rows; the Request field's "—" is a new empty state of this screen and the table does not name the row that reaches it | add proof.repository-details-an-older-clavia-document-reads-a-dash-for-request to the empty row of screen.repository-details (or say in its n/a reason that Request's — is that row) | no |
| pr1.03 | proof.repository-details-clavia-document-shows-its-request-as-a-link | weak-expected | r.the-read-says-what-the-request-is says the read returns "whether that person may open it" and "whether the request still exists"; every caller the row seeds may open it and the request always exists, so a build that hardcodes both to yes passes. No person the book allows can reach "no" (F-2026-11-19-925101), and a deleted request deletes the document (legal-request.delete.r.also-deletes-the-repository-copy), so no row can be written today | none now; when the PM answers F-2026-11-19-925101 with a person who may open the document but not the request, add a row that seeds that person and expects "may open: no" in the read and the no-access message | no |

### The judgement on r.no-access-to-the-request-shows-a-message (no row)
I agree. Walked: only Legal roles see the Repository at all (legal-repository-document.r.only-legal-roles-use-the-repository);
a document shows only to Legal Admins, its owner, Legal Viewers, and every Legal user under Everyone
(r.access-by-source-and-share); and legal-request.r.who-may-read-a-request lets every lawyer and legal admin
read every request. So everyone who can open a Repository document may open its request, and the example
x.ravi-cannot-open-rq-1042 (Ravi, a Legal Viewer) contradicts the book. A row seeding that state would have to
break a decided access rule, which is seeded-wrong. Leaving it to the finding for the PM is right; the rule should
not be marked proven until the finding is answered.
