---
id: dec.2026-11-06.a-comment-tag-off-the-deal-team-asks-to-add-them
kind: decision
title: A document comment that tags someone off the deal team asks legal to add them first, as a note does
status: agreed
---

# A document comment that tags someone off the deal team asks legal to add them first, as a note does

## 1. Question
Only legal, the person who asked and the deal team can open a request, so a person tagged in a document
comment while off the deal team got "Request not found" and could not answer. A note on the request
already asks legal to add such a person first (her 2026-11-01 answer). Harshal Baban Kotti asked
Apoorva Ankit on LB-523 whether a document comment should work the same way.

## 2. Choice

```decision
id: dec.2026-11-06.a-comment-tag-off-the-deal-team-asks-to-add-them
question: When a doc comment tags someone outside the deal team, should legal be asked to add them to the deal team first, as with notes?
options: [yes, as a note: legal is asked to add them to the deal team first, the tag lands once they are on it, and a Non-Legal writer cannot tag someone off the deal team (recommended); a tag in a document comment lets that person open the request and see that one comment, without joining the deal team; leave it as it is, and legal adds them to the deal team by hand]
chosen: yes, as a note: legal is asked to add them to the deal team first, the tag lands once they are on it, and a Non-Legal writer cannot tag someone off the deal team
reason: pm:answers.md "When a doc comment tags someone outside the deal team, should legal be asked to add them to the deal team first, as with notes? >> yes"
door: one-way
decided_by: person: Apoorva Ankit (Atlas LB-523 reply, comment e_6aeddc86fca19c09b49a43e4, to e_6aedd916fca19c09b49a31a7), 2026-11-06
date: 2026-11-06
answers: [q.legal-comment-a-doc-comment-tag-outside-the-deal-team]
row_answer: block
changes: [legal-comment.r.a-tag-outside-the-deal-team-asks-legal-to-add-them]
may_change_if: the PM wants a tag to open one comment to someone without putting them on the deal team
```

## 3. Why

**One rule for both places.** The note box's step (legal-activity.legal-intake-add-note.r.a-mention-outside-the-deal-team-is-refused-or-adds-them)
is reused as it is: the same people count as on the deal team (the person who asked, the assignee and
the stakeholders), the same words, the same add. Since assigning a Non-Legal person tags them
(dec.2026-11-06.a-non-legal-assignee-is-tagged), handing a thread to someone off the deal team is asked
about the same way. The check is the app's: `Legal Intake | Change Comment` stores whatever it is sent.
