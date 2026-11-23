---
slice: slice.legal-repository-document-certificate
kind: decision-review
round: 2
reviewer: decision-reviewer (fresh, round 2; wrote no decision and no question of this slice)
status: done
judged: 2a6665fa9904df0caa34a97c182ee1ceeff04c168002d6ab62034de29307848c
skill_version: git:746d10f06 files:882d9a07
---

# Decision review, round 2: slice.legal-repository-document-certificate

| measure | count |
|---|---|
| outcomes checked | 6 |
| reference quotes opened | 14 |
| two-way doors re-tested | 0 |
| pre-mortems written | 6 |

Outcomes: 4 open one-way questions, 1 question answered from the PM's brief
(q.legal-repository-document-certificate-cut-off), and its decision page
dec.2026-11-19.a-certificate-is-stored-only-when-a-document-lands (one-way, decided_by Hitansh Chandra).
There is no two-way decision, so no blind copy and no door to re-test. Opened again, word for word:
the whole 19 Nov brief (sections B, C, D and its 3 question cards), pm:request-2026-11-12-repository.md
("Where - ask dev team ...", "Is a deleted document gone for good once the Undo message disappears?"),
pm:answers.md (q.legal-request-signing-signer-details-retention "signer details — names, emails, the IPs
in the certificate — are kept as long as the request and its contract are kept";
q.legal-document-where-the-certificate-sits-on-the-signed-card "repository record"), the book's
legal-repository-document 00-about.md rows f.file, f.request, f.certificate, and the 5 code quotes
(each found once, word for word, in the named export).

**Does the brief settle both halves of the cut-off, or did the maker decide a one-way door itself?**
Both halves are settled by the PM's words for the certificate itself, section C.1:
"Clavia documents only, stored when the document lands." and "No backfill." (no date, no "this change").
Half 1 (documents that landed between 19 Nov and the release): they landed with no store, and filling
them later is a backfill, which C.1 rules out with no date attached. Half 2 (a document that lands after
the release beside a sibling without one): "stored when the document lands" stores it; option 3 would
refuse a store at landing. Neither half needs a choice the PM did not make, so the person-backed page is
fair. Two faults remain in how the page carries it (rv2.01, rv2.02).

## Blind door tests
| outcome | stored data | people part way | deletes data | sends to real people | money | law or privacy | permissions |
|---|---|---|---|---|---|---|---|

## Findings
| id | outcome | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| rv1.01 | q.legal-repository-document-certificate-cut-off | quote-does-not-say-it | Re-checked. Step 3 now says the brief settles it, the question is `status: answered`, and dec.2026-11-19.a-certificate-is-stored-only-when-a-document-lands carries it as a person's decision (Hitansh Chandra, step: pm answer). chg.md's new f.certificate text drops the date: "empty ... for a Clavia document that landed before the release (the certificate is stored only when a document lands; no backfill ...)". The PM's own words for the certificate, pm:request-2026-11-19-repository-clavia-request-and-certificate.md "Clavia documents only, stored when the document lands." and "No backfill.", settle both halves (see above). Fixed. The quote the page leans on for "no backfill" is the wrong one (rv2.02), and its row word is wrong (rv2.01). | yes | fixed |
| rv1.02 | q.legal-repository-document-certificate-copy-link | missing-option | Re-checked. The ask now says "The signed copy is already personal (it carries the signers' names and signatures)", the options add "never on an open link, for the certificate and the signed copy alike", and the signed copy's link has its own gap in prd-work/findings/part-6-vault.md F-2026-11-19-926102 "No person decided that a personal file may sit on an open link". Fixed. | yes | fixed |
| rv1.03 | q.legal-repository-document-certificate-one-copy-per-document | weak-proof | Re-checked. Step 10's Then now reads "D1 and D2 pointed at two different stored files (one copy per document) or at the same one (one shared file), as the answer says; D1's certificate file no longer downloads under one copy per document". A build that shares one file under "one copy per document" now fails. Step 6 also tells the PM that what a Legal user sees is the same under both. Fixed. | yes | fixed |
| rv1.04 | q.legal-repository-document-delete-erases-the-certificate | unclear | Re-checked. Step 9 now cites pm:answers.md "as long as the request and its contract are kept" and "repository record" as support, and says neither settles it. Fixed. | no | fixed |
| rv1.05 | q.legal-repository-document-delete-erases-the-certificate | unclear | Re-checked. `blocks` now names legal-repository-document.f.certificate and legal-repository-document.keep.seven-years-after-expiry, and step 9 says both are rewritten to match the answer. Fixed. | no | fixed |
| rv1.06 | q.legal-repository-document-where-files-are-stored | unclear | Re-checked. Step 9 now says "one file per document" means one signed file per document and defers the certificate's copies to the product question. But the option itself, the text an engineering card shows, still reads "the platform's file storage, one file per document, erased with it". An engineer answering from the card alone still answers the certificate shape too. Fix: write "one signed file per document" in the option and in `recommended`. | no | open |
| rv2.01 | dec.2026-11-19.a-certificate-is-stored-only-when-a-document-lands | adds-what-no-one-chose | `row_answer: old-for-started`. decide-cases/agents/case-decider.md: "`old-for-started` keeps what they started with. `new-for-all` gives everyone the new version." The chosen option and the page's own door test say the opposite for the people part way: "a document still in its check at the release, or refused and brought in again after it, takes its certificate", and cases.md legal-repository-document.add.k.landed-around-the-release says "including one whose import was still in Check at the release and one Not added and refetched after it". So the row's answer word reads old-for-started (an import started before the release keeps the old, no certificate) while its text gives it the new. Documents already landed are not part way: they are done, and "no backfill" covers them. A builder or proof writer who reads the answer word skips the certificate for imports in Check at the release. Fix: `row_answer: new-for-all`, then run name_decisions.py so the cases.md row and the chg.md `decided:` cell follow. | yes | open |
| rv2.02 | dec.2026-11-19.a-certificate-is-stored-only-when-a-document-lands | quote-does-not-say-it | The page's `reason`, section 3 of the page and step 3 and `answer` of the question rest on pm:request-2026-11-19-repository-clavia-request-and-certificate.md "Not filled for documents that landed before this change: no backfill." In the brief this line is section B.1, the sub-bullet of "**New field:** `legal-repository-document.f.request`": it is about the Request field, not the certificate. The certificate's own words are section C.1: "Clavia documents only, stored when the document lands." and "No backfill." The conclusion holds on C.1 alone, and more cleanly, since C.1 names no "this change" to date. But as written the page quotes a rule about another field as the PM's word on the certificate, and brings in the "before this change" wording that made the cut-off look dated. Fix: in the decision's `reason` and section 3, and in the question's `answer` and step 3, quote pm:request-2026-11-19-repository-clavia-request-and-certificate.md "No backfill." (section C.1) in place of the section B line; the B line may stay only as "the Request field is dated the same way". | yes | open |
| rv2.03 | q.legal-repository-document-certificate-cut-off | unclear | A brother of rv1.01, outside this slice's rows. The book's legal-repository-document.f.request note still says "Empty for every other source, and for a Clavia document that landed before 2026-11-19: there is no backfill", a date the PM never gave. The brief dates it by when storing starts: pm:request-2026-11-19-repository-clavia-request-and-certificate.md "While a Clavia document landed before its request was stored". A document landing between 19 Nov and the release shows "—" by that rule, but the field note says it should hold a request. f.request is not in this slice's chg.md, and prd-work/findings/part-6-vault.md has no line for it. Fix: a findings line in prd-work/findings/part-6-vault.md, or add f.request's note to the slice that builds the Request field. | no | open |

## Pre-mortems
- It is 3 months later and q.legal-repository-document-delete-erases-the-certificate failed. The likely reason: the PM answered "yes", but the retention timer, running with no signed-in person, could not remove the certificate file, so erased documents' certificates still download. Guarded? Yes: step 10 runs the timer with no signed-in person and checks the stored link downloads nothing. The request-delete path is sent to slice.legal-request-delete (hp.request-delete-leaves-the-repository-certificate).
- It is 3 months later and q.legal-repository-document-where-files-are-stored failed. The likely reason: engineering answered from the card's option "one file per document", and product's later "one shared file" answer for the certificate was read as overruled. Guarded? Partly: step 9 says the two must agree, but the option text does not (rv1.06, non-blocking).
- It is 3 months later and q.legal-repository-document-certificate-one-copy-per-document failed. The likely reason: the builder pointed both copies at one stored handle to save space, so D1's delete took D2's certificate. Guarded? Yes: step 10 now checks the two handles against the answer and D2's download after D1's delete.
- It is 3 months later and q.legal-repository-document-certificate-copy-link failed. The likely reason: the PM picked "never on an open link, for both", but the platform's import step has no way to copy a DocuSign file without a public URL, so the work stalled and the signed copy kept its link. Guarded? Partly: the default is wait, the signed copy has its own finding (F-2026-11-19-926102), and step 10 fetches the store with no session; nothing checks before the card that the recommended option can be built. Not a finding: a builder's "cannot" comes back to the person as a new question.
- It is 3 months later and q.legal-repository-document-certificate-cut-off failed. The likely reason: imports in Check at the release landed with no certificate, because the row word old-for-started told the builder to keep the old behaviour for them. Guarded? No (rv2.01).
- It is 3 months later and dec.2026-11-19.a-certificate-is-stored-only-when-a-document-lands failed. The likely reason: a PM reading the page saw the Request field's "before this change" quoted as the certificate rule and asked which date "this change" meant, reopening a question the brief's C.1 already closed. Guarded? No (rv2.02).

## Open findings
| finding | what | why left open |
| --- | --- | --- |
| rv2.01 | `row_answer: old-for-started`. decide-cases/agents/case-decider.md: "`old-for-started` keeps what they started with. `new-for-all` gives everyone the new version." The chosen option and the page's own door test say the opposite for the people part way: "a document still in its check at the release, or refused and brought in again after it, takes its certificate", and cases.md legal-repository-document.add.k.landed-around-the-release says "including one whose import was still in Check at the release and one Not added and refetched after it". So the row's answer word reads old-for-started (an import started before the release keeps the old, no certificate) while its text gives it the new. Documents already landed are not part way: they are done, and "no backfill" covers them. A builder or proof writer who reads the answer word skips the certificate for imports in Check at the release. Fix: `row_answer: new-for-all`, then run name_decisions.py so the cases.md row and the chg.md `decided:` cell follow. | found in round 2, the last round, so no reviewer could check a fix; the fix is small (row_answer new-for-all; quote the brief's C.1 'No backfill.' not the B.1 line) and keeps the pick, but changes the judged outcomes |
| rv2.02 | The page's `reason`, section 3 of the page and step 3 and `answer` of the question rest on pm:request-2026-11-19-repository-clavia-request-and-certificate.md "Not filled for documents that landed before this change: no backfill." In the brief this line is section B.1, the sub-bullet of "**New field:** `legal-repository-document.f.request`": it is about the Request field, not the certificate. The certificate's own words are section C.1: "Clavia documents only, stored when the document lands." and "No backfill." The conclusion holds on C.1 alone, and more cleanly, since C.1 names no "this change" to date. But as written the page quotes a rule about another field as the PM's word on the certificate, and brings in the "before this change" wording that made the cut-off look dated. Fix: in the decision's `reason` and section 3, and in the question's `answer` and step 3, quote pm:request-2026-11-19-repository-clavia-request-and-certificate.md "No backfill." (section C.1) in place of the section B line; the B line may stay only as "the Request field is dated the same way". | found in round 2, the last round, so no reviewer could check a fix; the fix is small (row_answer new-for-all; quote the brief's C.1 'No backfill.' not the B.1 line) and keeps the pick, but changes the judged outcomes |
