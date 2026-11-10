---
finder: code
slice: slice.legal-request-followers
status: done
---
<!-- TEMPLATE for finders/code.md. One finder agent writes it, alone.
     id: code.<n>, counting from 1. evidence: a quote in the shape alias:path "quote",
     or a book id. Use alias "findings" for the findings file and an alias from `reference.aliases` for the reference docs.
     Write only what is true of THIS change. A word from the prompt list alone is not a hard part. -->

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | The saved Update Field v12 is not the version that runs: the tenant's Update Field reached v17 and v19 on 2026-11-04 (a cancel with an envelope out asks, then voids with `confirmed: true`), and v12 has no `confirmed` handling at all. Publishing or restoring from this PR's v12 export, or proving the followers refusal against v12, would drop the signing cancel and test the wrong code. | The PR renames v11 to v12 as the highest export and the book quotes v12 lines, while the app wrapper already sends `confirmed`; the followers refusal must be proved on the live version (v17 or later, which the signing doc says also dropped followers), not on v12. | be:docs/automations/legal-intake-signing.md "v17 also dropped `followers`" · be:docs/automations/legal-intake-signing.md "the repo keeps the v11 export" · fe:data/intakeActions.ts "confirmed: input.confirmed" |
| code.2 | `Legal Intake \| List Requests` v0 still has a `following` view that filters on `properties_followers`. With Update Field refusing the field and Create Request and Update Draft writing `[]`, that view is frozen: a request gets in only through a list written before LB-90, never by being on the deal team, so any caller sees a Following list that differs from the app's. | This change takes away the last write path of the column that view reads; the reader stays live and linked to the solution, and nothing in the change points it at `dealTeam` or retires it. | be:entities/WORKFLOW_DEFINITION/6adca4087922217b4163b707_0.json "case 'following':  filters << [property: 'properties_followers'" · fe:data/intakeRecords.ts "property: 'properties.dealTeam.userId'" |
| code.3 | Follower lists already stored on old requests (platform user keys, personal data) can now never be changed or cleared by any action: Update Field refuses the field and no other run writes it. A person who asks to be removed, or a privacy erase, has no path to those values. | The change keeps the column (t.07) and closes its only writer, so the old values become write-once data with no owner; only a data move or a delete step can reach them, and that is a one-way door. | be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_12.json "default: errors << 'field ' + field + ' cannot be changed here'" · fe:data/intakeRecords.ts "followers?: string[]" |

Checked and not a row: no caller in app/src or backend/entities sends `followers` to Update Field (the wrapper takes `field: LegalField`, which is `LegalUpdateFieldName`); the v12 stale check on followers sits after the plan step's ok branch, so it never runs and is harmless.
