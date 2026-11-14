---
slice: slice.legal-document-view-only-docx-preview
kind: decision-review
round: 2
reviewer: decision-reviewer-r2
judged: 497e26e25973b167c55e3cf074fba9f62bbf12783b57799e40c16e693eed3b1d
---

# Decision review, round 2: slice.legal-document-view-only-docx-preview

| measure | count |
|---|---|
| outcomes checked | 7 |
| reference quotes opened | 9 |
| two-way doors re-tested | 0 |
| pre-mortems written | 7 |

## Blind door tests
| outcome | stored data | people part way | deletes data | sends to real people | money | law or privacy | permissions |
|---|---|---|---|---|---|---|---|
| none: the slice has no two-way decision page; the seven questions are all one-way and were re-read for a wrongly cheap door, none found | n/a | n/a | n/a | n/a | n/a | n/a | n/a |

## Findings
| id | outcome | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| rv1.01 | q.legal-document-view-only-docx-preview | adds-what-no-one-chose | Word comments are now their own question, q.legal-document-view-only-word-comments (batch 2), and the ask of the docx-preview question says it does not settle it | yes | fixed |
| rv1.02 | q.legal-document-view-only-accept-reject-in-word | quote-does-not-say-it | reference is now "silent: whether accepting and rejecting tracked changes moves from the app to Word"; no quote claimed | yes | fixed |
| rv1.03 | q.legal-comment-view-only-anchored-comments | quote-does-not-say-it | reference is now "silent: whether a comment may still start from words selected in the document when the view is read only" | yes | fixed |
| rv1.04 | q.legal-document-view-only-ask-and-playbook-on-the-file | pick-lands-nowhere | section 9 now says "Where it lands: ... gets a sentence ... the answer also becomes a new rule on legal-document/edit-in-place.md, written by write-prd" (same in tracked-changes-for-everyone) | yes | fixed |
| rv1.05 | q.legal-document-view-only-tracked-changes-for-everyone | weak-proof | section 10 now adds Roger on the live doc v3 with Ana's 2 and Clavia's 1 change, all 3 drawn, where main drew only Clavia's | yes | fixed |

## Pre-mortems
- q.legal-document-view-only-docx-preview: 3 months later legal works in Word only and typed words are missed. The line and Show with latest edits guard it. yes.
- q.legal-document-view-only-accept-reject-in-word: changes wait for weeks because legal forgets Word. Marks stay drawn on every open. yes, partly; no reminder or count, accepted as stated.
- q.legal-document-view-only-chat-panel: people stop using chat edits because accepting needs Word. Marks named Clavia. yes.
- q.legal-comment-view-only-anchored-comments: reviewers comment with no quote. Stored quote shows in the pane; Word comments now asked separately. yes.
- q.legal-document-view-only-tracked-changes-for-everyone: a requester quotes wording legal meant to reject. Guard is legal rejecting in Word first; GDPR Art. 5(1)(c) named; proof now covers the live doc. yes.
- q.legal-document-view-only-ask-and-playbook-on-the-file: legal stops using Playbook. Clause text stays in the tab; landing named. yes.
- q.legal-document-view-only-word-comments: a requester reads comments written for legal. Recommended off; the third option's per-person file is named. yes.
