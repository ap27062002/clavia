---
id: proof-review.repository-add-lb925.round-2
kind: proof-review
slice: feat.repository-add
reviewed_by: proof-reviewer-lb925-round-2
round: 2
status: done
---

# Proof review: feat.repository-add (LB-925, the Request field), round 2

Scope: the 2 draft rows the slice prd-work/slices/slice.lb-925-repository-clavia-request names
(legal-repository-document.r.a-clavia-document-shows-its-request, r.the-read-says-what-the-request-is,
r.an-older-clavia-document-has-no-request). Certificate and download rules are another ticket's.
r.no-access-to-the-request-shows-a-message has no row on purpose (F-2026-11-19-925101); I agree, for the
reason round 1 gave: legal-request.r.who-may-read-a-request lets every lawyer and legal admin read every
request, and only Legal roles see the Repository, so no person the book allows reaches "no access".

## 1. Counts
| measure | count |
|---|---|
| proofs read | 2 |
| proofs with a wrong build tried | 2 |
| rules and journey steps checked against their row | 4 |
| findings, blocking | 0 |
| findings, not blocking | 3 |

(4 rules checked: the 3 in scope, plus r.no-access-to-the-request-shows-a-message for the judgement that it gets no row.)

### Round 1 findings, re-checked
| round 1 finding | now |
|---|---|
| pr1.01 (blocking): the older document's envelope id sat in no request, so a read-time lookup by envelope id still drew — | fixed: the setup writes legal_request RQ <tag> whose envelopes hold E and gives Kestrel MSA <tag> envelope id E, reads both back, and the expected says the read returns no request number "though the request RQ <tag> holds its envelope E", the stored request stays empty, and fail if names RQ <tag>'s number and "its request is filled in on a read" |
| pr1.02 (not blocking): the states table's empty row did not name the Request — row | fixed: `screen.repository-details | empty` now names proof.repository-details-an-older-clavia-document-reads-a-dash-for-request |
| pr1.03 (not blocking): "may open" and "still exists" are always yes in the row | still open, and still cannot be written: it waits on F-2026-11-19-925101, and a deleted request deletes the document (legal-request.delete.r.also-deletes-the-repository-copy). Carried as pr2.03 |

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.repository-details-clavia-document-shows-its-request-as-a-link | (a) add stores no request and the page finds it by envelope id at read time; (b) the Request line drawn only for the owner, or "may open" worked out from the document's own Viewers list, so a Viewer who is not on the request is refused; (c) the link built from the request's id or the Intake list, or opened in the same tab; (d) Request drawn below Source or in place of Signed date; (e) a second call fetches the request's number or access after the document read; (f) the request filled in lazily on the first open, not by add when it lands; (g) the read hardcodes "may open: yes"; (h) a Legal user who sees the document only through General access Everyone is refused or shown no Request line | the document is made the way a user makes it: Priya files a real request, Meera assigns it to Ana, Ana uploads and sends it for signature, the test signer signs, and the run waits for the real Clavia landing, so legal-repository-document.add is what stores the request; <RQ> is read off the request header at run time; Ravi, a Legal Junior added as a Viewer, is neither owner, assignee nor admin, and Meera is a Legal Admin, so the rule's "anyone who can open the document" is walked with owner, admin and Viewer; walked: Source Clavia + request stored, so Request reads <RQ> directly above Source as a link opening a new tab, and the read carries number, exists and may-open | (a) no: `stored:` needs the request's id on the document, and row 2 refuses the envelope lookup; (b) no: Ravi must see <RQ> and his press must open a tab; (c) no: exactly 1 new tab whose header reads <RQ>, first tab still on the document; (d) no: the order is spelled out and fail if names it; (e) no: the `run:` part watches the calls; (f) yes, the stored check runs after the opens (pr2.01, not blocking: row 2 already fails a lazy fill by envelope); (g) yes, carried (pr2.03, not blocking); (h) yes, nobody reaches the document through Everyone (pr2.02, not blocking) | pass |
| proof.repository-details-an-older-clavia-document-reads-a-dash-for-request | (a) an empty request hides the Request line, as on Upload; (b) the Request line also drawn on non-Clavia documents; (c) — drawn as a link, or the press shows "You don't have access to" or opens a tab; (d) when the stored request is empty, the read finds the request whose envelopes hold the document's envelope id and draws its number (read-time backfill); (e) the same lookup run on open and written back to the document (lazy backfill); (f) — drawn as "Request deleted" or a blank | Kestrel MSA <tag> is written straight to the store as old data: Source Clavia, envelope id E, signed PDF, owner Ana, created 14 Nov 2026, empty request; RQ <tag> is written with envelopes holding E, so the request it came from exists and can be found by envelope; both are read back before the run; Alpen NDA <tag> is uploaded by Ana so it has Source Upload; walked: Source Clavia, landed 14 Nov, before 2026-11-19, no stored request, no backfill (legal-repository-document.f.request), so Request must read — with no link, and Alpen NDA shows no Request line | (a) no: the line must show directly above Source; (b) no: Alpen NDA must show no Request line, ending Last updated then Source; (c) no: fail if names a link, a tab and the message; (d) no: the api part needs no request number and fail if names RQ <tag>'s number; (e) no: the stored request must still be empty after the reads; (f) no: fail if names blank and Request deleted | pass |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pr2.01 | proof.repository-details-clavia-document-shows-its-request-as-a-link | weak-expected | the `stored:` part is read after Ana, Meera and Ravi open the document, so a build that leaves add's write out and fills the request on the first open still passes this row; legal-repository-document.f.request says "set once by legal-repository-document.add when the document lands". Row 2 already fails the plain lazy fill (it would fill Kestrel MSA too), so only a fill gated on the landing date gets through | add a run-time read of Birch Labs DPA <tag>'s stored request as soon as it shows on screen.repository-list, before anyone opens it: it already holds the id of <RQ> | no |
| pr2.02 | proof.repository-details-clavia-document-shows-its-request-as-a-link | missing-person | the row walks owner, Legal Admin and Viewer; nobody reaches the document through General access Everyone, the 4th way in under legal-repository-document.r.access-by-source-and-share. A build that keys the Request line or "may open" on the owner, the Viewers list or the admin role still passes | optional: Ana sets General access to Everyone, and a 4th Legal user, neither owner, Viewer nor admin, opens the document; expected: Request reads <RQ> and the press opens it in a new tab | no |
| pr2.03 | proof.repository-details-clavia-document-shows-its-request-as-a-link | weak-expected | carried from pr1.03: r.the-read-says-what-the-request-is returns "whether that person may open it" and "whether the request still exists"; every caller may open it and the request always exists, so a build that hardcodes both to yes passes. No person the book allows reaches "no" (F-2026-11-19-925101), and a deleted request deletes the document | none now; when the PM answers F-2026-11-19-925101 with a person who may open the document but not the request, add a row that expects "may open: no" in the read and the no-access message | no |
