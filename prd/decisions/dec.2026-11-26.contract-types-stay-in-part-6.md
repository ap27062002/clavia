---
id: dec.2026-11-26.contract-types-stay-in-part-6
kind: decision
title: The contract-type list stays on the Repository's page until Settings manages it
status: agreed
---

# The contract-type list stays on the Repository's page until Settings manages it

## 1. Question
The request says contract types are defined in Settings. Today the list is part-6's kinds-legal-repository-type.md, which the Repository document holds. Where does the list live?

## 2. Choice

```decision
id: dec.2026-11-26.contract-types-stay-in-part-6
question: The request says contract types are defined in Settings. Today the list is part-6's kinds-legal-repository-type.md, which the Repository document holds. Where does the list live?
options: [keep it in part-6 with its ids unchanged; Templates takes the types from it; it moves to part-9 when Settings manages types, a later row | move it now to part-9 as its own kinds page, renaming the eight kinds with old_ids]
chosen: keep it in part-6 with its ids unchanged; Templates takes the types from it; it moves to part-9 when Settings manages types, a later row
reason: Hitansh Chandra answered at the plan check in chat on 2026-11-27, pm:request-2026-11-26-templates.md "Till the time we build settings, please take them from repository. But keep note for future please."
door: two-way
decided_by: Hitansh Chandra
date: 2026-11-27
answers: [q.legal-template-where-the-contract-types-live]
changes: [feat.templates-library.scope.contract-types-in-settings, kind.legal-repository-type, legal-template.r.the-type-is-one-of-the-contract-types]
may_change_if: Settings manages contract types (feat.templates-library.scope.contract-types-in-settings), when the list moves to part-9-settings
```

## 3. Why
The note for the future the person asked for is the later row feat.templates-library.scope.contract-types-in-settings. The eight kinds keep their ids, so the Repository's rows and a template's type read the same values.
