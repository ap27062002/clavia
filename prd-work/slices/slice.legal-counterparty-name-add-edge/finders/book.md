---
finder: book
slice: slice.legal-counterparty-name-add-edge
status: done
---

# Hard parts found by reading: book

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| book.1 | `legal-counterparty-name.add`'s own page says the action is not built ("Nothing of this is built yet.") while this slice's check-today found the code already live for both targeted rules | the page's prose has not been updated to say the drafts-join-on-submit and spaces-trim rules are already true in code; a reader of the page would wrongly think no code exists for them | prd/part-6-vault/legal-counterparty-name/add.md "Nothing of this is built yet." |

0 other rows: both targeted rules (`legal-counterparty-name.add.r.a-drafts-name-joins-on-submit`, `legal-counterparty-name.add.r.spaces-around-a-name`) are `status: decided` with their questions answered (q.legal-counterparty-name-add-from-a-draft, q.legal-counterparty-name-add-spaces); their examples (x.a-draft-never-sent, x.trailing-space) name no case this change does not already cover. `legal-counterparty-name.history.none` (the one required grid row) is also decided and untouched by this change. The sibling edge rules on the same action page (`r.two-near-names-at-once`, `r.a-failed-add-leaves-the-record-saved`) are decided too, with their own questions answered, but neither is named in chg.md's `changed` list and neither code path this change reads touches them.