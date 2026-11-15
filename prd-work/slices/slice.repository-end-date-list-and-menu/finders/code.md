---
finder: code
slice: slice.repository-end-date-list-and-menu
status: done
---

# Hard parts found by reading: code

1. **Every List read, not only mode list.** A Counterparty edit can add a name to the dropdown
   (`names`) and change the switcher's line, so the save marks every read of the List callable out
   of date, not only `isListQuery`'s mode list. Reads not on screen are only marked; they read
   again when next shown.
2. **Refusals too.** A stale or deleted refusal also means the list may be behind, so any answer
   from the server marks it; a thrown call does not.
3. **Filter logic.** The List automation already counts from the stored End date with both range
   ends included; it is not changed (no backend change, no caller of it moves).
