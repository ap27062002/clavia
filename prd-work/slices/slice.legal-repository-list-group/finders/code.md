---
finder: code
slice: slice.legal-repository-list-group
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | the No counterparty group reads its rows with group set to its value, which is blank, and List takes a blank group as no group at all, so that group may list every document instead of those with no counterparty | the browser keys this group as ~none and names it No counterparty, but sends its blank value unchanged; whether List tells a blank group from no group is on orbit and not exported here | fe:data/repository.ts "one group's value, to read that group's rows" · fe:data/repository.ts "group: state.group ? (page.group ?? '') : ''," · fe:clavia/repository/RepositoryListScreen.tsx "<GroupRows g={g} state={state} today={today}" |
