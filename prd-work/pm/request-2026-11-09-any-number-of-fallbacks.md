---
who: Apoorva Ankit
date: 2026-11-09
kind: request
part: part-2-playbooks
source: said in chat, about the four-fallback ceiling on the playbook clause
---

# Request: a clause carries any number of fallbacks

The PM's words, as given:

up to four Fallbacks not, any no of fallbacks

## What she was shown before ruling

A digest of the playbooks part that described a clause as holding "a Starting Position, Not
acceptable, and up to four Fallbacks (the live object has fallback_4)". She said the words above
immediately after reading that sentence. She was also shown the consequence she was overruling: the
AI-import rule that folds a fifth-and-later fallback into Fallback 4
(obj-lb-playbook.lb-playbook-import-from-eb, LB-306; the rule was
obj-lb-playbook-clause.r.at-most-four-fallbacks).

## What this says, read plainly

A playbook clause carries ANY NUMBER of fallbacks, ordered (Fallback 1, 2, 3, …), with no product
ceiling. The four fixed fallback columns on the stored clause (`fallback_1` to `fallback_4`, each
with its drafting wording) are the store's limitation, not the product's. The ceiling comes out of
the book as a product rule, the same shape as the comparison ruling of 2026-11-04
(q.legal-document-comparisons-stay-editable: decision stands, code wrong, dev gap).

**The import consequence.** Nothing is folded: every fallback the agent's copy holds comes across
as its own fallback, in order. Import v7's fold of the fifth and later fallbacks into Fallback 4,
one per line, is now wrong and a gap for the developers to close.

## What she did not say

1. **How the store changes.** Whether the clause row grows a list field, more columns, or something
   else is the developers' call, not a product decision. The book says the product has no ceiling
   and names the choice of store as theirs.
2. **The sheet's Add Fallback control past the fourth.** The plain reading is that it must exist —
   without a way to add a fifth fallback the ruling is unreachable — but the control's design is
   the developers' and designers'.
