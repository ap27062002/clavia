---
finder: code
slice: slice.repository-list-group-indent
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | the indent must line up with the header's name, which starts after a 2px pad, a 14px chevron and an 8px gap | a different padding on the row or the header would put the icon off the chevron's line; both are pb-tr rows so they share the outer padding | fe:clavia/repository/repository.css ".pb-row.is-in-grp .pb-td-name { padding-left: 24px; }" |
| code.2 | the ungrouped list and the In process rows use the same row cells | only rows drawn under a group header get the indent; the flag defaults off | fe:clavia/repository/RepositoryListScreen.tsx "inGroup = false," |
