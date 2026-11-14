---
slice: slice.legal-document-view-only-docx-preview
kind: decision-review
round: 2
reviewer: fresh-decision-reviewer-s3
judged: 00a4a2036ef0aefc185ffeb4a5d2fceafb50c1e6b51901caa24e716c5294e7f7
---

# Decision review, round 2: slice.legal-document-view-only-docx-preview

| measure | count |
|---|---|
| outcomes checked | 7 |
| reference quotes opened | 6 |
| two-way doors re-tested | 0 |
| pre-mortems written | 7 |

Scope: 7 outcomes (5 answered questions carried by one decision page, 2 open questions). One decision page (dec.2026-11-13.the-request-document-is-view-only, one-way, decided_by Apoorva Ankit) and 7 questions in questions.md (5 answered, 2 open). blind_doors.py wrote 0 blind copies: the slice has no two-way decision.

## Blind door tests
| outcome | stored data | people part way | deletes data | sends to real people | money | law or privacy | permissions |
|---|---|---|---|---|---|---|---|
| (none: no two-way decision in this slice; the one decision is one-way and named by a person) | n/a | n/a | n/a | n/a | n/a | n/a | n/a |

## Findings
| id | outcome | kind | evidence | blocking | status |
|---|---|---|---|---|---|

Round 1 had no findings, so none carry over. Round 2 checks (after the decision's chosen option and one answers.md row were corrected, and questions.md rewritten):
- Chosen option and reason: "yes" / "comments list" / "yes" / "yes" / "yes" match the five answers.md rows (Atlas LB-537, 2026-11-13). Row 3 (ask-and-playbook) now says only "acceptable for now: ... stop working", and the chosen text says "accepted for now" without adding "whole document". The rule legal-document.edit-in-place.r.no-selection-or-highlight-on-the-word-view says only what the PM accepted. The four pm:answers.md quotes in the reason each appear in answers.md.
- Door: one-way, decided_by Apoorva Ankit; no two-way decision, so no blind copies.
- Open questions q.legal-comment-view-only-anchored-comments and q.legal-document-view-only-tracked-changes-for-everyone stay open, answer none, default wait.

| id | outcome | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| rv2.01 | q.legal-document-view-only-ask-and-playbook-on-the-file | unclear | questions.md still words the question's option and recommendation as "accept the loss ... and Ask and Playbook answer about the whole document"; the PM was asked only whether losing the two is acceptable for now (answers.md row). The answer line and the decision do not claim the extra clause, so only the question's wording is wider than what was asked | no | open |

## Pre-mortems
Each line: it is 3 months later and the outcome failed; the likely reason; guarded?
- q.legal-document-view-only-docx-preview (answered): legal works only in Word and words typed in the live doc are missed. Guarded: yes (the "shows the file as uploaded" line, Show with latest edits, editor behind DOCUMENT_EDITING).
- q.legal-document-view-only-word-comments (answered): a reviewer misses a Word comment that is not drawn. Guarded: yes (threads read in the comments list, the PM's own answer).
- q.legal-document-view-only-ask-and-playbook-on-the-file (answered): Ask and Playbook answer about the whole document and legal expects the clause jump. Guarded: yes (accepted loss for now, PM yes; no claim about whole-document answers).
- q.legal-document-view-only-accept-reject-in-word (answered): changes wait because nobody opens Word. Guarded: yes (marks stay drawn on every open).
- q.legal-document-view-only-chat-panel (answered): people stop using chat edits because accepting needs Word. Guarded: yes (marks named "Clavia", Open in Word).
- q.legal-comment-view-only-anchored-comments (open): reviewers write vague comments with no quote. Guarded: yes (default wait, nothing decided; stored quote shows in the pane).
- q.legal-document-view-only-tracked-changes-for-everyone (open): a requester reads legal's draft marks and quotes them. Guarded: yes (default wait, law and privacy yes kept, PM to confirm).
