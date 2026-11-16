---
slice: slice.g6-an-added-clause-takes-its-number
kind: bugs
skill_version: git:c887d863 files:882d9a07
---

# Bugs: slice.g6-an-added-clause-takes-its-number

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.added-clause-with-no-heading | dev-loop | A missing clause added after a section with no numbered clause of its own got "N.1" with no heading, read as part of that section, instead of the next section's number with a heading (legal-document.apply-suggestion.r.an-inserted-clause-takes-a-number); and a deeper number typed inside a section but outside the old section-end test's reach (the MSA's "8.1" inside "5") ended the section early, so the next add duplicated the section's own first clause number | request | code | book is right: legal-document.apply-suggestion.r.an-inserted-clause-takes-a-number; missed by dev-loop [build, LB-632's own addMissingClause.test.ts]: the LB-632 ticket's own build test wrote "a section with no numbered clause yet gets its first one" / prefix "3.1 " as the expected result for exactly this case, against the book's own rule text ("the next number... in that clause's style"), and no proof row in prd/proofs.md runs the rule against a typed-number document, so nothing but a person using real Word caught the gap | n/a | todo.813544 |
