---
slice: slice.lb-1192-saving-an-unchanged-name-writes-nothing
bug: bug.chat-rename-an-unchanged-name-never-said
finder: finder-save-lb1192
angle: by step kind
kind_of_miss: "a rule about saving a typed value says what the save writes, and never says what a save of the value the record already holds does"
---

| place | why it may be the same miss |
|---|---|
| legal-document.update.r.a-title-rename-writes-one-field | the step kind is "save a typed value onto a stored field": the rule says the write and its activity line, and never says what saving the title the document already has does |
| legal-review-instruction.save.r.saves-and-offers-to-rerun-the-columns-it-affects | the step kind is "save a value, then act on the columns it affects": the rule says the save and the re-run card, and never says what saving a rule the table already holds does |
| legal-review-column.edit.r.cancel-save-re-run-prompt-type | the step kind is "save an edit of a stored set of values": the rule names the footer's words and the saved line, and never says what saving the values the column already holds does |
| obj-lb-playbook.set-link-name.r.the-link-name-is-set-once | the step kind is "save a name once, then never again": the rule says a later publish keeps the stored one and the server answers the same name as done, and never says what saving the name the playbook already has writes |
| legal-template.update.r.an-editors-rename-goes-into-the-draft | the step kind is "save a typed value as an Editor, as the owner does": it points at the owner's rename rule, so it inherits whatever that rule leaves unsaid about the value already stored |
| legal-template.set-detail.r.an-editors-change-goes-into-the-draft | the step kind is "save a pick as an Editor, as the owner does": it points at the set-detail rule, so the value already set is unsaid here too |
