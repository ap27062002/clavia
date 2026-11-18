---
finder: code
slice: slice.lb-871-repository-status-dropdown
status: done
---

# Hard parts found by reading: code

Rows code.1 to code.4 were found for the first scope (no hand-set status, Active or Expired greyed
out). The PM answered the hand-set question on Atlas LB-871 on 17 Nov 2026, so code.1 to code.3 are
superseded by code.5 to code.7; code.4 still holds.

| id | hard part | why it is hard for this change | evidence | status |
|---|---|---|---|---|
| code.1 | On a terminated document, which of Active or Expired clears the date must be the status its dates work out to once the date is gone. | The screen guessed it with `workedOutStatus`. | be:entities/WORKFLOW_DEFINITION/6af6f0d8f3a78544d06d12fe_8.json "e != null && e.isBefore(today) && str(d.renewal) != 'auto'" | superseded by code.5: the page no longer works the status out; Active or Expired on a terminated document sends `status`, and the server ends the termination |
| code.2 | Every other Active or Expired choice had no op to send. | The hand-set storage was open with the PM. | fe:data/repository.ts "export type RepositoryUpdateOp" | superseded: the `status` op exists in the contract (prd-work/notes/lb-871-backend-prompt.md §4); no choice is disabled |
| code.3 | `ChoiceMenu` is shared with the intake field dropdowns. A new disabled state must not change those menus. | Two callers. | fe:clavia/intake/common.tsx "<ChoiceMenu" | superseded: the disabled state is not needed any more and `ChoiceMenu` is back as on main |
| code.4 | The read-only Status (a person who cannot edit) must still show "Terminated · <date>" and no dropdown, now that the Undo link is gone. | The read-only branch is a separate line from the editable one. | fe:clavia/repository/RepositoryDocumentPage.tsx "label={d.status === 'terminated' ? `Terminated · ${formatDay(d.terminatedOn)}` : d.statusLabel}" | answered in code: the read-only branch shows no control; it shows the hand-set note too |
| code.5 | A hand-set status wins over the dates, but the server keeps a pick only when it differs from the dates (an Active picked before the End date stores nothing and expires after it). A screen that works the status out, or that guesses whether a pick was kept, would show the wrong one. | The rule is the server's (`statusOf`, and the `status` op's "store only when it differs"). | fe:clavia/repository/RepositoryDocumentPage.tsx "The page never works the status out itself" | answered in code: the page draws `status` and `statusLabel` as given, and shows the "set by hand" note only while `statusSet` is not empty; picking the dates' own status is the way back, with no separate choice (DOM test "picking Expired (what the dates say) is the way back") |
| code.6 | An End date save can be held for the hand-set status, the erase, or both; each kind is agreed with its own flag. | Missing one flag means the server saves nothing and asks again. | fe:data/repository.ts "export function confirmForOf" | answered in code: the dialog title follows `confirmFor`; Save resends `confirmStatus` and/or `confirm` for each kind; DOM tests cover all three |
| code.7 | Until the backend is deployed, a needsConfirm answer has no `confirmFor`. | The old erase dialog must still show. | fe:data/repository.ts "none named (a server older than LB-871) means the erase warning" | answered in code: no `confirmFor` reads as ['erase']; a DOM test parses an old answer and gets the erase dialog |
