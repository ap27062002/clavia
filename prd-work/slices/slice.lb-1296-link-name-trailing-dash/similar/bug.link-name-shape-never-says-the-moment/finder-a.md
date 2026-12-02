---
slice: slice.lb-1296-link-name-trailing-dash
bug: bug.link-name-shape-never-says-the-moment
finder: finder-value-lb1296
angle: by normalised value
kind_of_miss: "a rule about a value the app reshapes says what the value becomes when it is set, and never says what the field shows while the value is still being typed"
---

| place | why it may be the same miss |
|---|---|
| obj-lb-playbook.rename.r.rename-writes-the-name | the playbook's name box is trimmed only on commit, so the box keeps trailing spaces while the name is typed; the rule says the written name has "spaces at the ends taken off" and never says what the box shows while typing |
| obj-lb-playbook-clause.rename-section.r.typing-renames-every-clause-in-it | the section name is trimmed while it is written onto the clauses, and the box keeps what was typed; the rule says the written name has no spaces at its ends and never says what the box shows |
| ai-agent-user-setting.save-profile-field.r.names-trimmed-instructions-as-typed | a full name is trimmed when it is saved, and the box shows the typing; the rule says what is stored and never says what the box shows |
