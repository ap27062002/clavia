---
finder: code
slice: slice.repository-list-no-counterparty
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | the No counterparty value is '' and the address reader dropped empty values | cp= with no value is kept for the Counterparty chip only; every other chip still drops an empty value | fe:data/repository.ts "tick, kept so a reload or a shared link keeps it" |
| code.2 | UAT runs an older List that may still send "-" as a group or a chip value | a value with no letter or digit is named No counterparty in the app, but its own value is sent back as is, so each List version reads what it sent | fe:clavia/repository/repositoryView.ts "a Counterparty group with no letter or digit" |
| code.3 | a ticked value no document has now stays in the menu with its name | nameOf names '' No counterparty before any answer lands, so the chip never reads "Counterparty: " | fe:clavia/repository/RepositoryListScreen.tsx "if (key === 'counterparty' && isNoCounterparty(v)) return NO_COUNTERPARTY" |
