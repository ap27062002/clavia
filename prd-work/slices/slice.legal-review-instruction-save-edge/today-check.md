---
slice: slice.legal-review-instruction-save-edge
kind: today-check
checker: rt-checker-1
made_at: 2026-12-04T10:30:00Z
status: done
skill_version: git:217936b40 files:15578cd5
---

# Today check: a table's instruction refusal caught reading rules that name sharing, access, a role or checking

Sample from `check.py --sample`: t.01, t.02, t.03 (3 of 6 claims).

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.01 | yes | yes | yes | ledger quote is in ledger-fix-1871-1792.json; the v1 code itself is on disk in commit 01ff90246 (review-table-instruction.ts): `def cant = { String r -> r =~ /(?i)\\b(verify\|verifies\|verified\|unverify\|share\|sharing\|access\|permission\|role\|can edit\|may edit\|edit rights\|give .+ (edit\|review\|view))\\b/ }` then `if (cant(rule)) return fail('BAD_INPUT', CANT)` on save and change; Groovy =~ is a find, so "revenue share", "data access clauses", "the supplier's role", "verify against" were all refused |
| t.02 | yes | yes | yes | same v1 regex (01ff90246) has no word in "only Grace may change columns", "let Lena add documents" or "mark answers approved" (approved is not in the list), so all three passed to the save; the ledger's v1 test row says the same. Limit: v1 did refuse some who-may rules that used "can edit", "may edit" or "give .. edit/review/view", so "saved real who-may rules" holds for these phrasings, not for every one |
| t.03 | yes | yes | yes | current review-table-instruction.ts (the only copy on disk, v2): the quoted words are a code comment, but the code below it does it: 20 CANT_PATTERNS (only/let/give/grant/remove ..'s access/make .. an editor/who may/permission to/mark .. verified/verify .. answers/you may verify/auto-verif), `cant = { CANT_PATTERNS.any { it.matcher(r).find() } }`, used by save and change; no bare share/access/role/verify word pattern is left. Other refusals on the same path (archived, not allowed, empty, over 2,000 chars, 100 cap) are not about the rule's content, so they do not break the claim |
