---
slice: slice.legal-repository-document-delete
kind: today-check
checker: check-today-subagent-checker
made_at: 2026-11-14T22:30:00Z
status: done
skill_version: git:3c1df3f5 files:a85c1012
---

# Today check: Legal users can delete a Repository document, with Undo

Sample from `check.py --sample`: t.02, t.03, t.04, t.05, t.07, t.08 (6 of 9 claims).

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.02 | yes | yes | yes | RepositoryListScreen.tsx line 757: `{ label: 'Delete', icon: 'trash', danger: true, disabled: true, why: NEXT, run: () => {} }`, inside the row menu's `items` array; `NEXT` is `const NEXT = 'Not available yet.'` (line 88). No dialog code exists anywhere in the file |
| t.03 | yes | yes | yes | the automation's `n_plan` groovy (hold branch) sets `properties.deleteHeldAt`/`properties.deleteHoldId` and returns `message: str(d.name) + ' deleted.'`; `n_mark`'s title is "Off every list while it goes". Re-confirmed no caller of `LEGAL_REPOSITORY_DELETE` exists in app/src (grepped again) |
| t.04 | yes | yes | yes | `n_ddel` title "The document, with its custom fields", `n_idel` title "The import it came from", `n_fdel` title "Its stored file", all under the `n_egoQ` "no" branch (erase path) of the same automation; all three fire in sequence per the edge list (`n_idel`→`n_igone`→`n_ddel`→`n_stopE`) |
| t.05 | yes | yes | yes | `n_sched`'s `start_time` is `{{ n_plan.outputs.result.at }}`, and `n_plan`'s hold branch sets `at: now + (secs + 2) * 1000L`, independent of any client connection; `n_cancel2` (now branch) cancels that schedule before `n_eraseNow` runs. Re-read the book's `legal-repository-document.delete.r.when-the-delete-is-made`: `status: unknown`, confirming the unknown-settled kind is the right call, not a plain `agree: yes` |
| t.07 | yes | yes | yes | grepped `app/src/clavia/repository/` for "deleted." and "Undo" (case-insensitive): no match outside this automation's own return value; no toast component for a delete message exists |
| t.08 | yes | yes | yes | grepped `app/src/clavia/repository/` for "Delete \"" and "dangerous": no confirm dialog component found; the only "Delete" control is the disabled menu item re-checked for t.02 |

No row disagrees with today.md; nothing sent back to the reader.
