---
id: dec.2026-11-06.a-non-legal-assignee-is-tagged
kind: decision
title: Assigning a comment thread to a Non-Legal person also tags them
status: agreed
---

# Assigning a comment thread to a Non-Legal person also tags them

## 1. Question
On LB-523 Apoorva Ankit reported that a Non-Legal person who is tagged or assigned cannot respond to a
comment. A mention is the one grant of sight for a Non-Legal reader (her 2026-11-01 answers), so a
thread assigned to such a person without naming them never reached them. Harshal Baban Kotti asked her
on the ticket how an assignment should reach them.

## 2. Choice

```decision
id: dec.2026-11-06.a-non-legal-assignee-is-tagged
question: When legal assigns a thread to a Non-Legal person, should that also tag them, so they can see it and reply?
options: [assigning a thread to a Non-Legal person also @mentions them, so the mention stays the one grant of sight and they keep the thread after a resolve or a reassign (recommended); the assignee field itself grants sight and reply but not resolve or reopen; no, an assignment is a label, and legal must also @mention the person by hand]
chosen: assigning a thread to a Non-Legal person also @mentions them, so the mention stays the one grant of sight and they keep the thread after a resolve or a reassign
reason: pm:answers.md "When legal assigns a thread to a Non-Legal person, should that also tag them, so they can see it and reply? This is the recommended option.>> yes"
door: one-way
decided_by: person: Apoorva Ankit (Atlas LB-523 reply, comment e_6aeddc86fca19c09b49a43e4, to e_6aedd916fca19c09b49a31a7), 2026-11-06
date: 2026-11-06
answers: [q.legal-comment-a-non-legal-assignee-may-reply]
row_answer: keep
changes: [legal-comment.r.a-non-legal-assignee-may-read-and-reply]
may_change_if: the PM wants an assignment to stop reaching a person once the thread is handed to somebody else
```

## 3. Why

**The mention stays the one grant.** Tagging the assignee keeps the 2026-11-01 rule whole: a Non-Legal
reader sees what names them and nothing else, and the gated read needs no second test. Because the
mention is kept, the person keeps the thread after legal resolves it or hands it on. A legal assignee
is not tagged: legal reads every thread already. `Legal Intake | Change Comment` v18 (deployed v13,
PR #420) does it on Assign, on a reply that assigns, and on a new thread. Someone assigned while off
the deal team is asked about first, as a tag is: dec.2026-11-06.a-comment-tag-off-the-deal-team-asks-to-add-them.
