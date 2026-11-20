---
id: chg.2026-11-20.create-request-write-order-to-unknown
kind: change
title: The create run's write-order rule waits on a question, because it says the opposite of the decided rule that a failed run leaves nothing
status: done
---

# The create run's write-order rule waits on a question, because it says the opposite of the decided rule that a failed run leaves nothing

## 1. Why
write-proofs, for slice.legal-request-side-and-level-access (feat.intake-submit), could write no proof row for legal-intake-settings.legal-intake-create-request.r.writes-the-request-before-its-thread-and-its-documents (status today: the request is written first, so a run that stops leaves a request with no thread and no documents). The decided rule legal-intake-settings.legal-intake-create-request.r.a-failed-run-leaves-nothing-behind says the request is written last and a failure leaves nothing, pm:answers.md "the request is written last, after the documents and the thread entry". No build can pass both. Finding F-2026-11-20-228060. As write-proofs says for a rule no result can be written for, the rule is set to unknown and a question is added; the recommended answer retires it. The decided rule keeps its row, proof.legal-intake-a-submit-that-breaks-leaves-nothing-and-says-so.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-intake-settings.legal-intake-create-request.r.writes-the-request-before-its-thread-and-its-documents | changed | part-9-settings/legal-intake-settings/legal-intake-create-request.md | status today to unknown, waiting on the new question; why: F-2026-11-20-228060 |
| q.legal-intake-settings-create-request-write-order-against-nothing-left | added | part-9-settings/legal-intake-settings/legal-intake-create-request.md | asks the PM to retire the write-order rule, since the decided rule says the request is written last |

## 3. New and changed rows in full

```change
id: chg.2026-11-20.create-request-write-order-to-unknown
why: the write-order rule contradicts the decided rule that a failed run leaves nothing, so it waits on a question
decisions: []
added: [q.legal-intake-settings-create-request-write-order-against-nothing-left]
changed: [legal-intake-settings.legal-intake-create-request.r.writes-the-request-before-its-thread-and-its-documents]
removed: []
```
