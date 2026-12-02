---
id: dec.2026-11-30.vault-reads-as-the-repository
kind: decision
title: Wherever the design says Vault, Review tables reads the Repository, and nothing is saved back to it
status: agreed
---

# Wherever the design says Vault, Review tables reads the Repository, and nothing is saved back to it

## 1. Question
The design says Vault (Add from Vault, Review a Vault, Save to Vault). What is a Vault in this version?

## 2. Choice

```decision
id: dec.2026-11-30.vault-reads-as-the-repository
question: The design says Vault (Add from Vault, Review a Vault, Save to Vault). What is a Vault in this version?
options: [the Repository stands in wherever the design says Vault: Add from Repository everywhere, and no Save to Repository; build the Vault (named folders) now]
chosen: the Repository stands in wherever the design says Vault: Add from Repository everywhere, and no Save to Repository
reason: Hitansh Chandra, round 7 in chat, 2026-11-30: pm:request-2026-11-30-review-tables.md "for now instead of import from Vault, we would just have import from Repository everywhere". Review a Vault and Save to Vault are Planned for later (pm:request-2026-11-30-review-tables.md "Until then the Repository stands in wherever the design says Vault").
door: two-way
decided_by: Hitansh Chandra
date: 2026-11-30
answers: []
changes: [legal-review-table.r.vault-reads-as-the-repository, feat.review-table-lifecycle.scope.save-to-vault, feat.review-table-start.scope.review-a-vault]
may_change_if: the Vault feature (named folders of documents) is built
```

## 3. Why
The two out rows wait on the Vault (later: section 31 of the request); until then every "Vault" of the design reads "Repository".
