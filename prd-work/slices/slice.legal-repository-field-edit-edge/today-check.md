---
slice: slice.legal-repository-field-edit-edge
kind: today-check
checker: today-checker-LB-746
made_at: 2026-11-14T00:00:00Z
status: done
---

# Today check: A custom field save on a deleted document is refused (and the other edge rules of field edit)

Sample: t.02, t.03 (2 of 4 claims).

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.02 | yes | yes | yes | the date-kind branch reassigns `nv` to the parsed day's canonical string before the equality check runs, so "same day" compares like-for-like even if the picker sends a differently-formatted but equal date |
| t.03 | yes | yes | yes | `str()` is the single trim point used for every `p.value` read in the file (`String val = str(p.value)`), confirmed by grep for `.trim()` — one occurrence, inside `str` |
