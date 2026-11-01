---
id: chg.2026-11-01.download-carries-the-readers-comments
kind: change
title: Download gives a Word copy with the comments the person may read
status: done
---

# Download gives a Word copy with the comments the person may read

## 1. Why
The Clavia Word Comments hand-off (1 Nov 2026) moved Download from a browser-only stub onto
`Legal Document | Word Comments` (`op: "write"`): a Word copy made for the person who presses it,
carrying only the comment threads they may read. The book still said Download was browser only and
legal only. Who may download follows legal-document.r.everyone-on-the-request-sees-every-document;
which comments go in follows legal-comment.r.a-comment-is-legals-own-unless-you-are-mentioned. Two
things the server does beyond the comment rule are asked of the PM, not decided here: an invited or
removed member still counts as legal, and an assignee who is not legal reads every thread.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-document.download | added | part-4-requests/legal-document/download.md | the action, its six rules, examples and two questions |
| screen.request-page.download | changed | screens/part-4-requests.md | starts legal-document.download; open to everyone on the request |
| feat.intake-documents.step.download | changed | part-4-requests/feature-intake-documents.md | names the action |
| screen.request-page.open-in-word | changed | screens/part-4-requests.md | still a download, now of a Word copy; Open in Word itself is not in this change |

## 3. New and changed rows in full

```change
id: chg.2026-11-01.download-carries-the-readers-comments
why: Download now carries the comments the person may read
decisions: []
added: [legal-document.download]
changed: [screen.request-page.download, feat.intake-documents.step.download, screen.request-page.open-in-word]
removed: []
```

See the pages named above.
