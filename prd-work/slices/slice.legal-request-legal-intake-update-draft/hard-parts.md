---
id: hard-parts.slice.legal-request-legal-intake-update-draft
kind: hard-parts
slice: slice.legal-request-legal-intake-update-draft
change: chg.2026-11-05.a-draft-declares-its-fields
status: done
---

# Hard parts: slice.legal-request-legal-intake-update-draft

| id | found by | what | becomes | status |
|---|---|---|---|---|
| hp.stored-shape | book | adding fields to a record that holds rows is a one-way door | PM answer, dec.2026-11-05.a-draft-declares-no-deal-and-draft-files | done |
| hp.held-files | build | a third undeclared column, `heldFiles`, failed the same way | dec.2026-11-05.a-draft-declares-held-files (Vinay Khatri) | done |
| hp.existing-rows-fit | build | old rows must fit the new declaration or later edits fail | every row read and checked before the change: 98 + 9 fit | done |
| hp.agent-export | gap row | the Clavia agent had no export | PR #312 saved it with a page of its tools | done |

## Prompts
| prompt | answer |
|---|---|
| stored data | yes: three declared fields, no value moved |
| people part way | cases.md section 4 |
| permissions | does not apply |
| scale | does not apply |
