---
id: dec.2026-11-12.repository-replaces-vault
kind: decision
title: The Repository replaces the Vault
status: agreed
---

# The Repository replaces the Vault

## 1. Question
The request asks for a Repository of signed documents, and today's app already has a Vault: a list of vaults and their files, held as seed data in the browser, with no server call and nothing stored. Does the Repository sit beside the Vault, or take its place?

## 2. Choice

```decision
id: dec.2026-11-12.repository-replaces-vault
question: Does the Repository replace today's Vault, or sit beside it?
options: [the Repository replaces the Vault, takes its menu place and its book part; the Repository sits beside the Vault as a second menu item]
chosen: the Repository replaces the Vault, takes its menu place and its book part
reason: Hitansh Chandra answered in chat on 2026-11-12, pm:request-2026-11-12-repository.md "Replace Vault with Repository", and said who confirms what the request states: pm:request-2026-11-12-repository.md "Me, for the PM team". The Vault stores nothing, so nothing is lost.
door: two-way
decided_by: Hitansh Chandra
date: 2026-11-12
answers: []
changes: [screen.repository-list]
may_change_if: the team wants a place for unsigned working files beside the Repository
```

## 3. Why
Hitansh Chandra decided this for the PM team in chat on 2026-11-12, in the request's own answer sections (pm:request-2026-11-12-repository.md). The book part keeps its fixed folder, `part-6-vault`; its menu item and its Atlas Area are now Repository. The Vault's code is removed under the findings row f.vault-is-replaced-by-the-repository, and part-1's two Vault Ask Clavia controls go with it, which part-1's owner writes in its own change once the code is gone. Two-way: the Vault holds only seed data in the browser.
