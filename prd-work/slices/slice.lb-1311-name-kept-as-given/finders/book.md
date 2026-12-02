---
finder: book
slice: slice.lb-1311-name-kept-as-given
status: done
---

# Hard parts found by reading: book

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| book.1 | The person's own words and the register facts live on the same field (`counterparty`), and the book has a rule for the facts but none for a name no lookup matched. | A rule that says "keep their words" has to say which of the two it speaks for, or the two halves of the field drift. | legal-intake-settings.legal-intake-create-request.r.a-name-the-person-gave-is-kept-as-given |
| book.2 | The Repository already settled the same question: a counterparty name is free text, kept as typed or as read, with no matching to earlier names. | Two places (the Repository and the chat's draft) answering one question differently is the failure this change is meant to end; the new rule must not contradict dec.2026-11-15.counterparty-is-free-text-on-each-document. | dec.2026-11-15.counterparty-is-free-text-on-each-document |
| book.3 | The action page's other rules read the ask's type, paper and ladder off the words, and a rule about one field must not disturb them. | A reader may take "keep their words" for every field; the rule has to be about the counterparty name alone. | legal-intake-settings.legal-intake-create-request.r.reads-the-type-and-the-path |
