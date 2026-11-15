---
id: chg.2026-11-16.lb-889-apply-leaves-their-changes
kind: change
title: Apply never accepts another author's tracked changes, so Undo puts the clause back exactly (LB-889)
status: done
---

# Apply never accepts another author's tracked changes, so Undo puts the clause back exactly (LB-889)

## 1. Why
LB-889, from QA testing (Apoorva Ankit, 16 Nov): on a compared document, every difference from the
other side reads in as a tracked change by the compare's author. Apply accepted the other side's
tracked changes its picked wording kept (the old STEP 8b, "agreed" changes turned black), then
Undo rejected only the applying person's own change. Word cannot take an accept back, so after
Undo the other side's marks were gone, and in Word on the web the end of the clause went with
them (his video: "but may retain one copy if required by law" lost, 271 words down to 262). The
book never said whether Apply may accept another author's tracked changes — a book miss. Sujal
Aggarwal asked Apoorva Ankit on the ticket; he chose option A: Apply never accepts them; they
stay marked, and Undo puts the document back exactly. The build is slice.lb-889-apply-leaves-their-changes-as-they-are (code already merged: it removed the accept step, `plan/agreed.ts` and `word/acceptAgreed.ts`, and added `word/ownRedlines.ts`).

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-document.apply-suggestion.r.apply-leaves-their-changes-as-they-are | added | part-4-requests/legal-document/apply-suggestion.md | Apply never accepts another author's tracked change in the clause, so Undo can put it back exactly; why: pm:answers.md "Apply never accepts the other side's changes: they stay marked, and Undo puts the document back exactly" |
| legal-document.apply-suggestion.x.a-compared-clauses-tracked-change-survives-an-apply | added | part-4-requests/legal-document/apply-suggestion.md | the rule's example; why: request |
| q.legal-document-apply-accepts-the-other-sides-changes | added | part-4-requests/legal-document/apply-suggestion.md | the question, answered from the ticket; why: request |

## 3. New and changed rows in full

```change
id: chg.2026-11-16.lb-889-apply-leaves-their-changes
why: LB-889, Apply never accepts another author's tracked changes in the clause, so Undo can put it back exactly
decisions: [dec.2026-11-16.apply-leaves-their-changes-as-they-are]
added: [legal-document.apply-suggestion.r.apply-leaves-their-changes-as-they-are, legal-document.apply-suggestion.x.a-compared-clauses-tracked-change-survives-an-apply, q.legal-document-apply-accepts-the-other-sides-changes]
changed: []
removed: []
```

### part-4-requests/legal-document/apply-suggestion.md, 2. Rules

#### legal-document.apply-suggestion.r.apply-leaves-their-changes-as-they-are · Apply never accepts another author's tracked changes in the clause

**When** the person applying picks a position on a card and the clause carries a tracked change by another author (a compared document's own difference, or anyone else's live edit), **the system shall** leave that tracked change exactly as it is — never accept it and never reject it — before and while it writes the picked wording, so Undo can take the apply back out and put the clause back exactly as it stood before the apply (legal-document.undo-suggestion.r.undo-takes-the-apply-back).
