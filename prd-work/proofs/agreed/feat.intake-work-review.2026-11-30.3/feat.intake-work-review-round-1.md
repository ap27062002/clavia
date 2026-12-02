---
id: proof-review.feat.intake-work.round-1
kind: proof-review
slice: feat.intake-work
reviewed_by: proof-reviewer-lb1178
round: 1
status: done
---

# Proof review: feat.intake-work, round 1

Scope: slice.lb-1178-document-delete-and-run-races, rules legal-document.delete.r.a-delete-erases-every-versions-editable-doc
and legal-document.delete.r.goes-ahead-while-a-copy-cannot-be-erased (sentences as changed 2026-11-30, with
dec.2026-11-30.a-delete-erases-each-versions-doc-record). No earlier round file exists outside `agreed/`, so this is round 1.

## 1. Counts
| measure | count |
|---|---|
| proofs read | 2 |
| proofs with a wrong build tried | 2 |
| rules and journey steps checked against their row | 2 |
| findings, blocking | 2 |
| findings, not blocking | 1 |

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.a-delete-erases-every-versions-doc | the delete empties each doc (or hides its handle from reads only, the rejected "list of deleted handles" way) instead of erasing its record, so a read comes back with an empty doc, or a write of the handle is still taken | three versions each with their own editable doc (added after every version is editable), Ana typed into v1 and v3 so the docs have saved words, H1 to H3 are read and seen there before the delete; the run's steps are read, so "each erase before the row goes" is forced | yes: the expected says only that a read "finds nothing" (an empty doc can read as nothing) and never writes to a handle, while the rule says a read or a write of the handle answers 404 for everyone (finding pr1.01) | fix |
| proof.a-delete-is-refused-while-a-copy-cannot-be-erased | the delete stops before the row goes when a copy's erase fails (the difference F-2026-11-30-927783 names), or refuses with "cannot be deleted yet" | the setup says the row runs "while the platform cannot delete a doc (405)", but since 2026-11-30 the delete erases each version's doc record instead, so with these values every erase succeeds and no copy "cannot be erased"; the Acme MSA has no doc at all, which is "nothing to erase", not a failed erase | yes: no erase fails in this setup, so a build that stops the delete on a failed erase never meets that case and passes every part (finding pr1.02) | fix |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pr1.01 | proof.a-delete-erases-every-versions-doc | weak-expected | the rule says once the record is gone "a read or a write of that handle answers 404 for everyone"; the row reads only, in vague words ("finds nothing"), as one unnamed reader, so a build that empties the docs or blocks reads only passes | replace the read part with `stored: 0 e_artifact_doc records for H1, H2 or H3`, and add `api: a Doc API read of each of H1, H2 and H3, as Ana and as Ben, answers 404; a Doc API write of 'test' to H3 as Ana answers 404 and makes no doc`; fail if: "a read answers an empty doc rather than 404, or a write is taken or brings a doc back" (oracle gains api) | yes |
| pr1.02 | proof.a-delete-is-refused-while-a-copy-cannot-be-erased | seeded-wrong | the setup no longer reaches the rule's condition ("the platform cannot erase one of its versions' editable copies"): the 405 it names is bypassed by the record delete built today, so every copy is erased and the "goes ahead" branch is never run; the expected also never checks that the copy that cannot be erased is left with its saved history in the platform | make one version's copy fail to erase in the setup, in a way the book names (for example v2's doc record is one the delete run may not remove), and drop the stale 405 sentence; expect the delete still goes through, v2's copy is still readable inside the platform with its saved words, H1 and H3 answer 404, and no app screen or call opens v2's copy. If the book names no way an erase can fail, the row cannot be run: write that as a book question on the rule rather than keep the row | yes |
| pr1.03 | proof.a-delete-is-refused-while-a-copy-cannot-be-erased | wrong-answer | the expected asks that RQ-1750's folder no longer holds W1, which is legal-document.delete.r.each-versions-word-file-on-delete (not built, not in proves); the goes-ahead rule's own text says each version's Word file still stays in the folder, so a build right for the proved rules fails here | add legal-document.delete.r.each-versions-word-file-on-delete to proves, or move the W1 part to that rule's own row; also rename the id away from "refused" when the row is next rewritten | no |
