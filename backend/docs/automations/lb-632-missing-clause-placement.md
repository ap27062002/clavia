---
nebula: 3
slug: "lb-632-missing-clause-placement"
name: "Missing-clause placement (LB-632)"
summary: "review.analyse_document names the section a missing playbook clause should follow (insertAfter) and whether it should be added at all (shouldAdd); stored as insert_after_number / insert_after_title / should_add on the review clause row."
entities: [{"kind":"automation","name":"LB | review.analyse_document"},{"kind":"object","name":"LB Contract Review Clause"}]
planIds: []
updatedAt: "2026-11-14T22:36:41.880Z"
---
# Missing-clause placement (LB-632)

Atlas LB-632. Book: `legal-document.run-playbook.r.a-run-names-a-place-for-each-missing-clause`, `legal-document.apply-suggestion.r.where-a-missing-clause-goes`; decision `dec.2026-11-14.a-missing-clause-goes-where-the-run-places-it` (PM Apoorva Ankit). Branch `book/lb-632-missing-clause-suggestions` of unify-apps/legal-brain (PR #607).

## What it does
When `LB | review.analyse_document` (6ae6c2536c50a7193c1c20dc) grades a playbook clause as **missing**, the model also names the contract section the clause should follow. The run stores it on the clause row so the app can add the clause there. When no section fits, nothing is stored, and the app adds the clause at the end of the document (PM decision).

## Contract for the app
- AI output key (per clause, in the 4 batch scoring prompts): `insertAfter` — always present; `null` unless `position` is `missing`; for missing either `null` or `{"number": "<as the document numbers it>", "title": "<as the document titles it>"}`.
- Model rule: the section whose subject is closest to the missing clause; never inside or after the signature block; `null` rather than a guess.
- Stored on `OBJ_lb_contract_review_clause` (object v2), optional strings:
  - `insert_after_number` — e.g. `3.2`
  - `insert_after_title` — e.g. `Late Payment and Disputed Fees`
- Written only when `status == "missing"` and `insertAfter` is an object with a non-blank value; each blank part is omitted. Every other row leaves both fields unset. Unset on a missing row = no place found → add at end of document.
- AI output key (per clause, same 4 prompts, added in v27): `shouldAdd` — `true` when the playbook wants the clause in the contract (its starting position or fallbacks describe wording to include); `false` when the playbook's starting position is that the clause should be absent/omitted, or the absence is acceptable and no insertion is needed; `null` for every position other than `missing`. When `shouldAdd` is `false`, `insertAfter` must be `null`.
- Stored on `OBJ_lb_contract_review_clause` (object v3) as optional boolean `should_add` — written only on `status == "missing"` rows when the model sent a real boolean. On a missing row with `should_add = false` the code also drops `insert_after_number` / `insert_after_title`, even if the model sent a place. Non-missing rows never carry it.
- **App rule:** offer "add this clause" only when `status == "missing"` and `should_add != false`. `should_add = false` → the absence is fine, show no add. Unset on a missing row (rows from before v27) → treat as before (offer the add).
- The automation's own inputs and outputs (`contractId`, `contractKey`) are unchanged.

## Platform notes (QA)
- 2026-11-14 follow-up: the object was `standard: true` again when the follow-up started. It was cleared again (helper 6af83d5f20fee3154360e6a4, run 6af85e1f7740815173be1251), and the `should_add` field save set it back to `true`. Every object save re-flags it, so any further field change needs the clear first.
- v26 (an "ask the model once more on an unreadable answer" retry, per batch) was saved and deployed by another session between v25 and v27. v27 adds `shouldAdd` on top of it.
- Both entities came from a package as `standard: true`. On 2026-11-14, with Sujal's OK, QA only: `standard` was cleared on the object (EntityType) and on the automation (WorkflowDefinition) through temp, never-deployed helpers 6af83d5f20fee3154360e6a4 and 6af844de7286f67d88f98ab1.
- The compile check now rejects the old model-call `message` shape (`REQUIRED_INPUT_MISSING message.source`). The working form, used in all 9 model-call nodes: `message: <list>.items.map((v) => ({ role: "user", content: [v] }))` over a `variable_by_unifyapps_create_list` of `{type:"text", text:<prompt>}`. Two forms that compile but send no content at runtime: a hand-written mappedArray with `source: ""`, and a nested `content: list.items.map(...)` inside the outer map.

## Proof (deployed v25)
- Case A run 6af852986201ab116d88484b: missing Taxes and Withholdings → 3.2 Late Payment and Disputed Fees; Suspension of Services → 2 Services; Non-Solicitation of Personnel → 4.1 Confidentiality Term and Duty. Model input identical to v19 run 6af845e27286f67d88f9ecb2 apart from the insertAfter bullet; same missing clauses.
- Case B run 6af853556201ab116d890475 (unnumbered letter + signature block): 17 missing rows, no place stored.

## Proof (deployed v27, `shouldAdd`)
Synthetic MNDA on playbook `eb-mutual-non-disclosure-agreement-mnda-playbook`. It omits Compelled Disclosure (the playbook wants it) and has no time-of-the-essence clause (the playbook's starting position is "Delete any 'Time is of the essence' clause").
- Baseline v25 deployed run 6af85d3b7740815173bde747 (contract WORD-6af85d3b7740815173bde747): both rows plain `missing`, nothing to tell them apart.
- Draft test run 6af861d87740815173bf1b8b and deployed v27 run 6af862826201ab116daec881 (contract WORD-6af862826201ab116daec881): Compelled Disclosure → `should_add: true`, insert after 3 Permitted Disclosures; Time of the Essence Clause → `should_add: false`, no place. The other 11 rows are identical to the baseline (same 13 clauses and statuses, same review_counts and first-pass summary). No non-missing row carries `should_add`. The 9 model-call message shapes are byte-identical to v25, and the prompt sent to the model is the new one.

## v28 (2026-11-14/15): LB-831 and LB-651, on top of v27
- **LB-831:** the 4 scoring prompts now say a clause may be graded `fallback` only when its playbook clause lists a fallback. The prompt's `fallbacks` comes from the non-blank fallback_1..4. In code, if the model still says `fallback` for a clause with no fallback (fallback_1..4 and the `fallbacks` list field all blank), the row is saved as `preferred` when the suggestion is a no-op, otherwise `unacceptable`.
- **LB-651a:** the redline diff compares wording through the same quote/dash/space folding as the LB-585 no-op check, so a change of quote style alone gives no strike and re-insert.
- **LB-651b:** the clause's own heading (its first sentence, matched to the playbook title) is put back on the proposed wording when the model drops it, before the diff and the no-op check. A suggestion that only dropped the heading becomes no change, and Apply can no longer delete the heading.
- insertAfter, shouldAdd and v26's retry are unchanged. The shouldAdd rerun on v28 gives the same results as v27: draft run 6af89ef6f26c5b449bbd18cd, deployed run 6af89f3ff26c5b449bbd2ef0.
- The bugs could not be made to happen live on demand. The fixes were checked against stored bad rows WORD-6af83acc20fee31543604069-rc-1 (Renewal Term, quotes) and WORD-6af83acce9bfd92d845cba1b-rc-1 (dropped heading), and against a test playbook clause with no fallback (draft runs 6af89e2cf26c5b449bbce093 and 6af89e6df26c5b449bbcf28e, deployed run 6af89f53f26c5b449bbd34f5).

## v29 (2026-11-15): LB-833, keep the section number
- When the model's proposed wording leaves out the clause's leading section number ("7.1 ", "8. ", "Section 9 – ", "10) ", "(a) ", roman numerals) and/or its inline heading, the code puts back only the missing part, before the redline and the no-op check, and never doubles one the model kept. This is in the 8 copies of the suggestion step (the 4 batch row steps and the 4 fill-in-the-wording copies). The 8 scoring prompts also gained the line "proposedText starts with the same section number and heading as clauseText."
- Measured on v28 (runs 6af8d829bed875230b5ab86e, 6af8d82abed875230b5ab942): 0 of 9 numbered suggestions dropped the number. The fix went in anyway, because v28's heading check cannot match a bare number, so the model alone decided whether the number stayed (Naman measured 25% drops).
- v29 draft runs 6af8db46bed875230b648c9d and 6af8db7fda6fe77d549165b3: 0 drops, same review counts as v28. Deployed run 6af8dbdbbed875230b6776a3: shouldAdd and insertAfter unchanged.

## v30 (2026-11-15): wording for a missing clause to add
- AI output key (per clause, in the 4 main scoring prompts and their retry copies): `addWording`. It is `{ "starting": "<wording>", "fallbacks": ["<wording>", ...] }` when position is `missing` and `shouldAdd` is true, otherwise `null`. The wording is contract language from the playbook starting position or fallback (startingDrafting / fallbackDrafting when present), uses the document's own defined terms, and has no section number or heading.
- Stored in the row's existing `options` field, on missing rows with `should_add = true` only: `[{key:"starting", label:"Starting position", text, lands:"Preferred"}, {key:"fallback_N", label:"Fallback N", text, lands:"Fallback"}, ...]`. Other rows keep today's single `{key:"suggested", label, summary, text}` option. Note: the new items carry `lands` and no `summary`, and the existing suggested items carry `summary` and no `lands`; the app has to read both.
- Proof on the Northwind/Bluefin NDA with the MNDA playbook. v29 baseline run 6af8e04fda6fe77d5494b0b7: Compelled Disclosure has should_add true and options []. v30 draft 6af8dfd6da6fe77d549468e5 and deployed 6af8e11cbed875230b84940a: Compelled Disclosure has should_add true, insert after 2., and starting + fallback_1 wording; Time of the Essence has should_add false and options []. 13 of 14 statuses match v29; the exception is Disclaimer of Warranties, fallback → preferred, which is model noise.
