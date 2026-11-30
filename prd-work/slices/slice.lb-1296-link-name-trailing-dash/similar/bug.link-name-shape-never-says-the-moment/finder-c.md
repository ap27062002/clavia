---
slice: slice.lb-1296-link-name-trailing-dash
bug: bug.link-name-shape-never-says-the-moment
finder: finder-code-lb1296
angle: by code
kind_of_miss: "a rule about a value the app reshapes says what the value becomes when it is set, and never says what the field shows while the value is still being typed"
---

| place | why it may be the same miss |
|---|---|
| obj-lb-playbook.rename.r.rename-writes-the-name | fe:clavia/playbooks/playbookRowDialogs.tsx "const typed = name.trim()" — the box holds the raw typing and only the committed value is trimmed, so a trailing space does show while typing and no rule says it |
| obj-lb-playbook-clause.rename-section.r.typing-renames-every-clause-in-it | fe:clavia/playbooks/playbookModel.ts "const next = typed.trim()" — the trimmed name goes onto the clauses while the box keeps the raw typing |
| legal-counterparty-name.add.r.spaces-around-a-name | fe:data/userProfile.ts "fullName: text(row?.fullName).trim()" — the stored name is trimmed at the save, and the box has no rule about what it shows while typed |
