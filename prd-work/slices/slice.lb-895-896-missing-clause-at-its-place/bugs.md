---
slice: slice.lb-895-896-missing-clause-at-its-place
kind: bugs
skill_version: git:c887d863 files:882d9a07
---

# Bugs: slice.lb-895-896-missing-clause-at-its-place

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.missing-clause-found-by-words-not-place | dev-loop | LB-896: the insert that puts a missing clause's wording in found "the card's place" only by matching the words of the paragraph before it; when those words sat in two paragraphs, it refused with "This wording appears in more than one place, so nothing was changed." LB-895: opening a missing clause's card called Go to with the clause's title, since a missing clause has no `clauseText`; Word's fuzzy word search then marked whatever paragraph most matched that title, not the place the card named | request | code | book is right: legal-document.apply-suggestion.r.where-a-missing-clause-goes; missed by write-proofs [card]: its proof rows for that rule and for legal-document.apply-suggestion.r.how-a-missing-clause-is-inserted used a document where the paragraph before the added clause was unique, and no proof row checked what Go to marks when a missing clause's card is opened, so neither the ambiguous-words case (LB-896) nor the Go-to case (LB-895) was ever exercised | n/a | todo.528171 |
