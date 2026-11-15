---
finder: code
slice: slice.repository-list-group-rows-3
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | the line between two rows is clavia.css's shared .pb-row + .pb-row rule, used by every list in the app | the group's own lines must outrank it only inside the Repository's groups, never change it for Playbooks or Intake | fe:clavia/repository/repository.css ".pb-row.is-in-grp + .pb-row.is-in-grp::before { left: 58px; }" |
| code.2 | the held groups shown while a new read is out (LB-850) draw their own header copy | both header copies must use the same chevron, picture and classes, or the look jumps while a read is out | fe:clavia/repository/RepositoryListScreen.tsx "<GroupKindIc by={held.group} />" |
| code.3 | the first group header sits right under the column heads' own line | its top line must be dropped there, or two lines stack into one thick line | fe:clavia/repository/repository.css ".pb-tbody > .rp-grp:first-child::before { display: none; }" |
