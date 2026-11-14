---
id: dec.2026-11-13.witness-initials-and-optional-signer-blocks-are-ignored
kind: decision
title: An empty witness, initials or optional-signer block does not keep a signed file out
status: agreed
---

# An empty witness, initials or optional-signer block does not keep a signed file out

## 1. Question
Every party that must sign has signed, but the file also carries an empty witness line, initials
box or optional signer's block. Is it added, Atlas LB-771?

## 2. Choice

```decision
id: dec.2026-11-13.witness-initials-and-optional-signer-blocks-are-ignored
question: Is a file with an empty witness, initials or optional-signer block added once every required party has signed?
options: [added: only the parties that must sign count; witness, initials and optional blocks are ignored; added when only a witness line or initials box is empty; refused when an optional signer's block is empty; refused: any empty block keeps the file out]
chosen: added: only the parties that must sign count; witness, initials and optional blocks are ignored
reason: Hitansh Chandra answered A on Atlas LB-771, by comment on 2026-11-13.
door: two-way
decided_by: Hitansh Chandra
date: 2026-11-13
answers: [q.legal-repository-import-witness-and-optional-blocks]
changes: [legal-repository-import.c.signed-by-all]
may_change_if: n/a
```

## 3. Why
legal-repository-import.c.signed-by-all tests whether every party that needs to sign has signed;
it did not say what a block that is nobody's required signature does to that test. Hitansh Chandra
picked the option that reads the rule literally for required signers only: a witness line, an
initials box, or an optional signer's block that stays empty does not fail the check, so a file
is still added once every party that must sign has signed it.
