---
finder: code
slice: slice.repository-list-group-look-2
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | the type group's header keeps the three-sheet layers picture (LB-853), drawn by its own component | only the Group button's picture may change; the header picture must stay the layers | fe:clavia/repository/RepositoryListScreen.tsx "<GroupKindIc by={state.group} />" |
| code.2 | the fold button only exists while the table is grouped, and the Radix tooltip needs its provider | Tip must wrap the button inside the `group &&` branch, and the app root already has the TooltipProvider | fe:clavia/shared/Tip.tsx "<Tooltip delayDuration={240}>" |
