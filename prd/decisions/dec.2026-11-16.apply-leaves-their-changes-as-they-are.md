---
id: dec.2026-11-16.apply-leaves-their-changes-as-they-are
kind: decision
title: Apply never accepts another author's tracked changes; they stay marked, so Undo puts the clause back exactly
status: agreed
---

# Apply never accepts another author's tracked changes; they stay marked, so Undo puts the clause back exactly

## 1. Question
On LB-889, Apoorva Ankit found from QA testing that on a compared document (every difference from
the other side read in as a tracked change by the compare's author), Apply accepted the other
side's tracked changes its picked wording kept, turning them black. Word cannot take an accept
back, so pressing Undo afterwards rejected only Ana's own change: the other side's marks were
gone, and in Word on the web the end of the clause went with them (his video: "but may retain one
copy if required by law" lost, 271 words down to 262). Sujal Aggarwal asked her on the ticket
whether Apply should keep accepting the other side's changes (and have Undo report which of them
it could not bring back), or never accept them at all.

## 2. Choice

```decision
id: dec.2026-11-16.apply-leaves-their-changes-as-they-are
question: Should Apply accept the other side's tracked changes its picked wording keeps, or leave every one of them marked?
options: [Apply never accepts the other side's changes; they stay marked, and Undo puts the document back exactly (recommended); Apply keeps accepting them, and Undo says which of their changes it could not bring back]
chosen: Apply never accepts the other side's changes; they stay marked, and Undo puts the document back exactly
reason: pm:answers.md "Apply never accepts the other side's changes: they stay marked, and Undo puts the document back exactly"
door: one-way
decided_by: Apoorva Ankit
date: 2026-11-16
answers: [q.legal-document-apply-accepts-the-other-sides-changes]
changes: [legal-document.apply-suggestion.r.apply-leaves-their-changes-as-they-are]
may_change_if: the PM wants Undo to report which of the other side's changes it could not bring back, in place of Apply never touching them
```

## 3. Why
Apoorva Ankit replied "A" on Atlas LB-889, 16 Nov 2026, to the two options Sujal Aggarwal put to
her in a comment. Option A is the one this decision takes: Apply never accepts anyone else's
tracked change, so there is nothing for Undo to fail to take back, and the clause returns exactly
as it stood before the apply.
