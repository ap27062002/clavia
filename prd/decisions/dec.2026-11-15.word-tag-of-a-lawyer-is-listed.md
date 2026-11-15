---
id: dec.2026-11-15.word-tag-of-a-lawyer-is-listed
kind: decision
title: A Word tag of a lawyer off the deal team asks legal to add them, like anyone else's
status: agreed
---

# A Word tag of a lawyer off the deal team asks legal to add them, like anyone else's

## 1. Question
`q.legal-comment-word-tag-other-lawyers-count` on legal-comment.sync-comment: should a Word tag of a lawyer who is
not on the request's deal team still ask legal admins and the assignee to add them to the deal team?

## 2. Choice

```decision
id: dec.2026-11-15.word-tag-of-a-lawyer-is-listed
question: Should a Word tag of a lawyer who is not on the deal team still ask legal admins and the assignee to add them?
options: [no, a lawyer is never listed, since legal reads everything; yes, list them like anyone else, so the deal team shows who is working on it]
chosen: yes, list them like anyone else, so the deal team shows who is working on it
reason: pm:answers.md "deal team can have a lawyer apart from assignee"
door: one-way
decided_by: Vinay Khatri
date: 2026-11-15
answers: [q.legal-comment-word-tag-other-lawyers-count]
changes: [legal-comment.sync-comment.r.a-word-tag-off-the-deal-team-asks-legal-to-add-them]
keeps_today: who is asked (legal admins and the assignee), the prompt's words, Add to deal team and Dismiss; the requester, the assignee and stakeholders are never listed
may_change_if: the PM, Apoorva Ankit, answers otherwise
```

## 3. Why
Vinay Khatri, the intake owner (part-4-requests in `product-book.json`), decided this on 2026-11-15 in chat. His
words are in `prd-work/pm/request-2026-11-15-word-tag-lawyers.md` and the row for this question in
`prd-work/pm/answers.md`: the deal team can hold a lawyer apart from the assignee, so a lawyer tagged in Word who is
not on it is offered to legal like anyone else. Word Comments' `LIST_TAGS_OF_LEGAL` switch goes to true and its
legal-role lookup steps go (be:docs/automations/lb-document-word-comments.md); that backend change is not yet deployed.

For people part way through, see the rule: nothing stored is rewritten, and the prompt follows the next read of a file.

The standing authority for an answer of this kind is
[dec.2026-10-27.pm-is-the-reference](dec.2026-10-27.pm-is-the-reference.md).
