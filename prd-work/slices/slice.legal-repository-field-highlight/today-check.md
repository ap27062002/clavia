---
slice: slice.legal-repository-field-highlight
kind: today-check
checker: today-checker-LB-754
made_at: 2026-11-14T00:00:00Z
status: done
---

# Today check: Clicking a custom field shows where its value was read in the file

Sample: t.01, t.02 (both backend claims; t.03 is an absence check already verified by reading the whole placeholder page).

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.01 | yes | yes | yes | `highlight: closeTo(x.value, x.read)` sits inside the `fields` map-building line of the Get automation's `n_plan`, one boolean per field |
| t.02 | yes | yes | yes | `closeTo`'s full body read and transcribed verbatim; it is a 3-way OR (equal / containment / bounded edit distance), not a flat percent-similarity score |
