---
finder: scale
slice: slice.legal-review-instruction-save-edge
status: done
---

# Hard parts found by reading: scale

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| scale.1 | A rule of up to 2,000 characters is checked with find() anywhere in its text, so one matching phrase in a long pasted rule (a playbook paragraph that quotes "only the supplier may change the documents", or "approve it in writing") refuses the whole rule | the longer the rule, the more of the 20 patterns can hit a clause that is about the contract; with saves-nothing and refusal words that name no phrase, a long rule is the case most likely to be lost | be:docs/features/review-tables/automations/review-table-instruction.ts "if (rule.length() > 2000) return fail" · be:docs/features/review-tables/automations/review-table-instruction.ts "CANT_PATTERNS.any { it.matcher(r).find() }" |

The two rows of limits.md decide nothing wrong for this change: line 117 reads at most 200 of a table's instructions, and the save refuses at 100 (`have.size() >= 100`), so the read always holds every instruction; line 257 writes upserts in batches of 200, and a remove renumbers at most 99. Neither touches the rule check, which reads only the one rule text. Answer Row reads 100 instructions, the same as the cap.
