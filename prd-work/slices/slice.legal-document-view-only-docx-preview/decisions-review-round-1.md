---
slice: slice.legal-document-view-only-docx-preview
kind: decision-review
round: 1
reviewer: fresh-decision-reviewer-s3
judged: a116435cd18aa0d747c1b6b65ea10da5de7733dd7c80bbcb0c35e6308231186c
---

# Decision review, round 1: slice.legal-document-view-only-docx-preview

| measure | count |
|---|---|
| outcomes checked | 7 |
| reference quotes opened | 5 |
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

No findings. Checks done:
- Quotes: the four pm:answers.md quotes in the decision's reason each appear once in prd-work/pm/answers.md (rows for q.legal-document-view-only-docx-preview, -word-comments, -accept-reject-in-word, -chat-panel). The fifth answer (q.legal-document-view-only-ask-and-playbook-on-the-file, her "yes") has its own row in answers.md and is listed in `answers`, though the reason does not quote its words; the chosen text names "Ask and Playbook on the whole document", so nothing is added.
- PM words: "yes" / "comments list" / "yes" / "yes" / "yes" match the rows. "comments list" matches the question's recommended option (off, threads read in the comments pane), so the answered text "a file's own Word comments not drawn" does not add a clause.
- The five answered questions each carry status answered and the same answer line naming the decision; the 11 `changes` rule ids resolve in prd (new rules exist, e.g. accept-reject-change.md line 142).
- Open questions: q.legal-comment-view-only-anchored-comments and q.legal-document-view-only-tracked-changes-for-everyone are status open, answer none, default_if_no_answer wait; the decision names both as still open and does not decide them. The tracked-changes question keeps its law and privacy yes (author names shown to requesters).
- Door: decision is one-way, matching all five questions' door_tests (permissions yes, people part way yes).

## Pre-mortems
Each line: it is 3 months later and the outcome failed; the likely reason; guarded?
- q.legal-document-view-only-docx-preview (answered): legal works only in Word and words typed in the live doc are missed. Guarded: yes (the "shows the file as uploaded" line, Show with latest edits, editor behind DOCUMENT_EDITING).
- q.legal-document-view-only-word-comments (answered): a reviewer misses a Word comment that is not drawn. Guarded: yes (threads read in the comments list, the PM's own answer).
- q.legal-document-view-only-ask-and-playbook-on-the-file (answered): Ask and Playbook answer about the whole document and legal expects the clause jump. Guarded: yes (accepted loss, PM yes, whole-document answers).
- q.legal-document-view-only-accept-reject-in-word (answered): changes wait because nobody opens Word. Guarded: yes (marks stay drawn on every open).
- q.legal-document-view-only-chat-panel (answered): people stop using chat edits because accepting needs Word. Guarded: yes (marks named "Clavia", Open in Word).
- q.legal-comment-view-only-anchored-comments (open): reviewers write vague comments with no quote. Guarded: yes (default wait, nothing decided; stored quote shows in the pane).
- q.legal-document-view-only-tracked-changes-for-everyone (open): a requester reads legal's draft marks and quotes them. Guarded: yes (default wait, law and privacy yes kept, PM to confirm).
