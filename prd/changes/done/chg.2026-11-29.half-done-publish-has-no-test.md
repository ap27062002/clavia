---
id: chg.2026-11-29.half-done-publish-has-no-test
kind: change
title: The rule for a half-done publish waits on how a test can make it happen
status: done
---

# The rule for a half-done publish waits on how a test can make it happen

## 1. Why
write-proofs (feature mode, feat.templates-library, 29 Nov) could not turn
legal-template-version.publish.r.the-version-and-the-status-land-together into a result a test can see: the book names
no way to make the status write fail after the version write on the test tenant. The skill sends such a rule here: it
is set to `unknown` and gets its question. What the publish does is not changed: the rule's sentence, its decision
(dec.2026-11-29.a-half-done-publish-is-undone, Vinay Khatri) and its sources stay. Only the way to prove it is open.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| q.legal-template-version-how-a-half-done-publish-is-forced | added | part-3-templates/legal-template-version/publish.md | engineering question: how a test makes the status write fail after the version write |
| legal-template-version.publish.r.the-version-and-the-status-land-together | changed | part-3-templates/legal-template-version/publish.md | status decided to unknown, and it names the new question; sentence, decision and sources unchanged |

## 3. New and changed rows in full

```change
id: chg.2026-11-29.half-done-publish-has-no-test
why: write-proofs could not write a proof row for the half-done publish, since the book names no way to make it happen on the test tenant
decisions: []
added: [q.legal-template-version-how-a-half-done-publish-is-forced]
changed: [legal-template-version.publish.r.the-version-and-the-status-land-together]
removed: []
```
