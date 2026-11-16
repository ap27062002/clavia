---
slice: slice.added-heading-look-and-section-numbers
kind: bugs
---

# Bugs: slice.added-heading-look-and-section-numbers

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.section-number-and-heading-look-untested-against-real-word | dev-loop | Four places where the review list and an insert did not follow the book's own rules on real Word documents: (1) a clause title that already opens with its own number showed it twice ("6 6. No Warranty"); (2) an added section's heading took the body style of the paragraph it followed, not the heading look; (3) an added missing clause's card showed no section number; (4) a clause starting at the 4th or later bullet under a numbered clause showed no number, because the look-back of 3 counted bullets. The apply-suggestion rule (legal-document.apply-suggestion.r.an-inserted-clause-takes-a-number) is right too: it was followed for symptom 2, not for the other three | request | code | book is right: legal-document.run-playbook.r.a-clause-shows-its-section-number; missed by write-proofs [proofs, LB-644's own proof rows]: no row in prd/proofs.md drives a document whose clause title already carries its own number, a clause nested several bullets into a list, or an added missing clause's own card after insert, and no row for legal-document.apply-suggestion.r.an-inserted-clause-takes-a-number drives the written paragraph's own Word style (LB-632's own build test, dev-loop [build, addMissingClause.test.ts], asserted only on the returned AddPoint's fields, never on the document). Nothing but a person using real Word caught any of the four | n/a | todo.756477 |
