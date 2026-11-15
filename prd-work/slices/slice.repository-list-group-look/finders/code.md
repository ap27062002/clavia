---
finder: code
slice: slice.repository-list-group-look
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | the header picture sits between the chevron and the name, and rows under a group are indented 24px so their document icon lines up after the chevron | the header picture must take the place the row icons line up with (2px pad, 14px chevron, 8px gap), so the indent stays right and the name moves one picture further in | fe:clavia/repository/repository.css ".pb-row.is-in-grp .pb-td-name { padding-left: 24px; }" |
| code.2 | the held groups (LB-850) draw their own header copy while a new read is out | both headers must get the picture, or the header flickers when a filter changes | fe:clavia/repository/RepositoryListScreen.tsx "<GroupKindIc by={held.group} />" |
| code.3 | the Group menu uses the shared filter menu's option class, whose is-on draws a filled check box | dropping the box must not change the other chips' menus; only the Repository's rp-gopt row is marked | fe:clavia/repository/repository.css ".rp-gopt.is-on { background: var(--tint); }" |
