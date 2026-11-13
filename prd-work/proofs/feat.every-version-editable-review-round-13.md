---
id: proof-review.every-version-editable.round-13
kind: proof-review
slice: feat.every-version-editable
reviewed_by: proof-reviewer-lb-561-round-13
round: 13
status: done
---

# Proof review: feat.every-version-editable, round 13

Scope: the 4 draft rows written after Sujal Aggarwal's three answers of 2026-11-11
(dec.2026-11-11.the-submit-run-adds-the-askers-papers, dec.2026-11-11.the-next-open-ask-is-a-mark-on-the-version,
dec.2026-11-11.a-request-delete-is-refused-until-every-copy-can-be-erased). Judged against the rule sentences in the
book now (legal-document/add.md, legal-document/edit-in-place.md, legal-request/delete.md, legal-email/00-about.md,
legal-intake-settings/legal-intake-create-request.md). The other 42 rows of the feature are agreed and were not re-read.

## 1. Counts
| measure | count |
|---|---|
| proofs read | 4 |
| proofs with a wrong build tried | 4 |
| rules and journey steps checked against their row | 16 |
| findings, blocking | 3 |
| findings, not blocking | 1 |

## 2. Every proof
| proof | wrong build tried | does it still pass? | verdict |
|---|---|---|---|
| proof.only-legal-and-priya-while-submitting-add | (a) the dialog still calls Add once per paper after the request is made, and Add lets the asker in: no, "no Legal Document \| Add run as Priya exists" and Priya's later call catch it; (b) Add trusts the person named in the call: no, the forged call with Ana's name catches it; (c) a "submitting until" field: no, F0 catches it; (d) the submit run writes the request and the papers one by one, and on a failed paper deletes the rows it wrote but not the editable doc or stored file it already made for an earlier paper of the same submit | yes for (d): the failing second submit carries only Empty Paper.docx, so no paper succeeds before the failure and nothing earlier in that run is left to undo; the Q0 counts stay equal | fix |
| proof.a-request-delete-is-refused-while-a-copy-cannot-be-erased | (a) only the page refuses, the server deletes: no, the straight Delete Request call as Mia catches it; (b) the run deletes the thread or comments, then refuses: no, A0, C1 and the run-steps check catch it; (c) the run refuses only when the Acme MSA (no copy) is checked first: no, the refusal must still come; (d) refuse every request with documents: no, the sibling row deletes RQ-1760 | no | pass |
| proof.a-request-without-copies-goes-with-its-thread-and-keeps-its-email | (a) refuse every request with documents while o.06 is open: no, RQ-1760 must go; (b) delete leaves comments that name only the document: no, CA and its reply must read back not found; (c) delete takes the email with the request: no, E must be unchanged; (d) the contract check runs after the documents are deleted: no, R61, B61, CB and T61 must be unchanged; (e) an empty thread lets a thread-skipping build pass: no, the row stops unless T60 holds a row | no | pass |
| proof.a-closed-tab-after-editing-v1-asks-at-the-next-open | (a) the mark kept in browser storage: no, B2 catches it; (b) a send before Restart approval: no, N0/M0 catch it; (c) one mark slot per version that the latest editor overwrites, or a new mark per close with no de-duplication: only Ana ever types into a version that has an approval waiting, once per cycle; (d) Legal Document \| Approval (on Restart, and on Priya's approval of v3) writes the version list back with every mark cleared, not only its own version's | yes for (c) and (d) | fix |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| r13.01 | proof.only-legal-and-priya-while-submitting-add | wrong-build-passes | legal-document.add.r.who-may-add says "a paper that fails in that run fails the whole submission, which is undone", as legal-intake-settings.legal-intake-create-request.r.a-failed-run-leaves-nothing-behind says ("undo everything it has written"). The failing second submit has one paper only, Empty Paper.docx, so nothing in that run succeeds before the failure. A build that adds papers one by one and, on a failed paper, deletes the request and the legal_document rows but leaves the editable doc (or stored copy) it already made for an earlier paper passes: Q0 still matches. That left-over editable doc is the lasting copy of a client's words the decision's law-or-privacy line is about | in the second submit Priya also ticks the Mutual NDA template (or picks a good .docx before Empty Paper.docx), so at least one paper is made before the failing one; expected: the editable-doc and stored-file counts still equal Q0 plus only Ana's upload, and no doc or file names that paper from the failed submit | yes |
| r13.02 | proof.only-legal-and-priya-while-submitting-add | wrong-answer | the setup says each file sent as Priya is "first stored the way the page's upload stores a file", and Q0 is taken "before the second submit"; the expected says no stored file names Empty Paper.docx. If the page stores the file when Priya picks it, a right build that undoes only what the run wrote fails the row, since the run did not write that file | say whether Q0 is read before or after Priya picks Empty Paper.docx, and whether the file the page stored at pick time counts; or drop "file" from "no row, file or doc names Empty Paper.docx" and keep the Q0 count | no |
| r13.03 | proof.a-closed-tab-after-editing-v1-asks-at-the-next-open | wrong-build-passes | the rule says the mark is kept "one per person per version". Only Ana ever types into a version with an approval waiting, and she closes the tab once per cycle. A build with one "edited by" slot per version that the latest closer overwrites (so a second editor wipes Ana's ask), or one that adds a new mark on every close, passes | Ben also types into v1 while W1 waits and closes his tab before Ana opens in B2; and Ana edits v1 and closes the tab twice before her first open; expected: v1's entry holds exactly 2 marks, one naming Ana and one naming Ben; Ana's Keep it clears only hers; Ben is asked at his next open; fail if: a mark is lost to another person's close or two marks name the same person | yes |
| r13.04 | proof.a-closed-tab-after-editing-v1-asks-at-the-next-open | wrong-build-passes | the rule says "every writer of the version list shall keep the mark it does not change". Only Ben's v2 save is tested with a mark standing on another version. When Legal Document \| Approval runs (Restart approval on v1, Priya's approval of v3) no other version holds a mark, so an Approval run that writes the version list back with all marks cleared passes | have v3 marked (Ana edits v3 and closes the tab) before she presses Restart approval on v1, or leave a mark on v1 standing when Priya approves v3; expected: that other version's mark is still there after the Approval run; fail if: an Approval run on one version clears another version's mark | yes |
