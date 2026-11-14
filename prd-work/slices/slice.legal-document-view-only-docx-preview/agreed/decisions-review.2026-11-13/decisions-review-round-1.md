---
slice: slice.legal-document-view-only-docx-preview
kind: decision-review
round: 1
reviewer: decision-reviewer-r1
judged: ecb914ee6d1cf4b2b3028409b3e76651c4f468bb874aeb91428978519d11f093
---

# Decision review, round 1: slice.legal-document-view-only-docx-preview

| measure | count |
|---|---|
| outcomes checked | 6 |
| reference quotes opened | 8 |
| two-way doors re-tested | 0 |
| pre-mortems written | 6 |

## Blind door tests
| outcome | stored data | people part way | deletes data | sends to real people | money | law or privacy | permissions |
|---|---|---|---|---|---|---|---|
| none: the slice has no two-way decision page; the six questions are all one-way and were re-read for a wrongly cheap door, none found | n/a | n/a | n/a | n/a | n/a | n/a | n/a |

## Findings
| id | outcome | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| rv1.01 | q.legal-document-view-only-docx-preview | adds-what-no-one-chose | The option text and q.legal-comment-view-only-anchored-comments say "a file's own Word comments are not drawn", but that is its own open one-way question in the book (prd/part-4-requests/legal-document/edit-in-place.md "id: q.legal-document-view-only-word-comments", door one-way, privacy) and is not among the slice's six questions, so the PM answers it inside another question or never | yes | open |
| rv1.02 | q.legal-document-view-only-accept-reject-in-word | quote-does-not-say-it | reference "we will be keeping the tracking on right now always" says marks stay on; it says nothing about accepting or rejecting moving to Word (request-2026-11-11 section 2026-11-12 point 2 is the nearest, and it is the reviewer's reading, not the PM's words) | yes | open |
| rv1.03 | q.legal-comment-view-only-anchored-comments | quote-does-not-say-it | reference "scrap the edit part if it is taking the word experience away" is conditional and names no comment; the question's section 3 itself says "They do not name comments" | yes | open |
| rv1.04 | q.legal-document-view-only-ask-and-playbook-on-the-file | pick-lands-nowhere | blocks lists only legal-document.edit-in-place.r.the-newest-version-is-typed-into-in-place; no Ask or Playbook rule holds the accepted loss or the "answer about the whole document" promise (same for tracked-changes-for-everyone: no rule on who sees whose changes) | yes | open |
| rv1.05 | q.legal-document-view-only-tracked-changes-for-everyone | weak-proof | step 10 tests only Roger on an older version; it does not cover a requester on the live doc, where main showed only Clavia's changes, which is the larger new exposure | yes | open |

## Pre-mortems
- q.legal-document-view-only-docx-preview: 3 months later legal works in Word only and typed words are missed. The line and Show with latest edits guard it. yes. The switch off/on proof fails if not built.
- q.legal-document-view-only-accept-reject-in-word: changes wait for weeks because legal forgets Word. Marks stay drawn on every open. yes, partly; no reminder or count, accepted as stated.
- q.legal-document-view-only-chat-panel: people stop using chat edits because accepting needs Word. Marks named Clavia. yes. Missing option: keep the editor in the panel only is listed. Part way: a chat with edits proposed mid-accept is covered.
- q.legal-comment-view-only-anchored-comments: reviewers comment with no quote. Stored quote shows in the pane. yes, but the Word-comments question (rv1.01) is unasked.
- q.legal-document-view-only-tracked-changes-for-everyone: a requester quotes wording legal meant to reject. Guard rests on legal rejecting in Word first; the GDPR Art. 5(1)(c) door is named and law is handled. Weak proof (rv1.05).
- q.legal-document-view-only-ask-and-playbook-on-the-file: legal stops using Playbook. Clause text stays in the tab. yes, but pick lands in no rule (rv1.04).
