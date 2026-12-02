---
id: dec.2026-12-02.repository-is-import-only-and-the-vault-is-later
kind: decision
title: Documents come in from the Repository; nothing is saved to it, and the Vault is later
status: agreed
---

# Documents come in from the Repository; nothing is saved to it, and the Vault is later

## 1. Question
The new design offers Save to Vault and Review a Vault. Can a review table save to the Repository, and is the Vault in this version?

## 2. Choice

```decision
id: dec.2026-12-02.repository-is-import-only-and-the-vault-is-later
question: The new design offers Save to Vault and Review a Vault. Can a review table save to the Repository, and is the Vault in this version?
options: [import from the Repository only; no save to it; Save to Vault and Review a Vault hidden until the Vault exists | import from and save to the Repository now | build the Vault now]
chosen: import from the Repository only; no save to it; Save to Vault and Review a Vault hidden until the Vault exists
reason: Hitansh Chandra, for the PM team, in chat, 2026-12-02, deciding item by item how the book meets the new design: pm:request-2026-12-02-review-tables-new-design.md "so currently we can only import from repository but cannot save it to repository." and pm:request-2026-12-02-review-tables-new-design.md "Save to Vault and anything else about the Vault is later work, hidden until the Vault exists." and pm:request-2026-12-02-review-tables-new-design.md "**Review a Vault is hidden** until the Vault exists.".
door: one-way
decided_by: Hitansh Chandra
date: 2026-12-02
answers: []
replaces: [dec.2026-11-30.vault-reads-as-the-repository]
changes: [feat.review-table-start.scope.review-a-vault, feat.review-table-templates.scope.save-as-template, feat.review-table-lifecycle.scope.save-to-vault, screen.review-tables-list.new-review-table, screen.review-table.save, word.vault]
may_change_if: the Vault exists
```

## 3. Why
The Repository holds signed documents only. The Vault (all documents) is a separate store and later work: importing from and saving to it come then. This replaces the 30 Nov reading that the design's Vault is the Repository (dec.2026-11-30.vault-reads-as-the-repository). The request says it wins over the 30 Nov request and over the design where they disagree (chg.2026-12-02.review-tables-new-design).
