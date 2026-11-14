---
finder: code
slice: slice.repository-list-filters
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | a ticked value no document has now (from a shared address, or after its last document went) still shows in its chip with 0, though the rule says a chip offers only values in use | the code keeps it so it can be unticked (d.01); without it a value ticked in an old address could filter the list to nothing with no tick box to take it off | fe:clavia/repository/RepositoryListScreen.tsx "a ticked value no document has now stays" · legal-repository-document.r.a-chip-offers-only-values-in-use |
