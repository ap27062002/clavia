---
id: dec.2026-11-30.a-run-contract-key-comes-from-reader-document-and-playbook
kind: decision
title: A run's contract key comes from the reader, the document and the playbook, and is written as create or update
status: agreed
---

# A run's contract key comes from the reader, the document and the playbook, and is written as create or update

## 1. Question
legal-document.run-playbook.r.where-a-run-is-kept says the analysis automation writes one OBJ_lb_contract per reader,
document and playbook. The QA case `qa.api.request-doc-playbook-ask.two-runs-at-once-keep-one-contract` found two
contracts with different keys after two runs at the same moment (Atlas LB-1180): the new key was `'WORD-' + executionId`,
so each run made its own. How is one contract kept?

## 2. Choice

```decision
id: dec.2026-11-30.a-run-contract-key-comes-from-reader-document-and-playbook
question: How does LB | review.analyse_document keep one contract per reader, document and playbook when two runs start at once?
options: [the new key is 'WORD-' plus the first 24 hex characters of sha256 of source, reader, document lookup hash and playbook key, written as a create-or-update; a run whose write loses the race writes again onto the row the other run made | keep the run's execution id as the key and clean up duplicates later]
chosen: the new key is 'WORD-' plus the first 24 hex characters of sha256 of source, reader, document lookup hash and playbook key, written as a create-or-update; a run whose write loses the race writes again onto the row the other run made
reason: engineering decided it on 2026-11-30 (Harshal Kotti, Atlas LB-1180): "Build the review contract key from the reader, the document and the list of rules. Write it as create or update." The rule already says one contract per reader, document and playbook; this decides only how the key is made, so no PM answer is needed
door: two-way
decided_by: engineering
date: 2026-11-30
answers: []
changes: [legal-document.run-playbook.r.where-a-run-is-kept, legal-document.run-playbook~legal-document.l.contract]
may_change_if: the PM wants a run kept per press rather than per reader, document and playbook
```

## 3. Why
**Not a one-way door.** The stored shape does not change (the key is still a `WORD-` string on the same object) and
the answer's shape is the same. Contracts made before this keep their old keys, and a later run finds them by its
lookup as before (run 6b0c923a91f33f70ab7e00cb reused an existing key).

**Built on QA on 2026-11-30.** LB | review.analyse_document (`6ae6c2536c50a7193c1c20dc`) v54, deployment 32. Two runs at
once, 6b0c91d891f33f70ab7de42d and 6b0c91d891f33f70ab7de42e, both answered WORD-4d2e25d082c6c005b1f88b8b, and exactly one
contract with 6 review clause rows was stored; the second ends COMPLETED_WITH_FAILURE after its retry (F-2026-11-30-473840).
Run 6b0c9251a101da58109cfe35, an unknown playbook, stopped before any contract write. v53, without the retry, lost a
race outright (6b0c918391f33f70ab7dd5f2), which is why the retry is there.
