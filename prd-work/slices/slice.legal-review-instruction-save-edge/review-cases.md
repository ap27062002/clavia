---
slice: slice.legal-review-instruction-save-edge
round: 1
status: done
checked: [legal-review-instruction.save.k.flag-rule]
skill_version: git:217936b40 files:15578cd5
---

# Review of cases: slice.legal-review-instruction-save-edge, round 1

Rows checked: 1. One-way rows checked: 0 (cases.md has no one-way row). Rows named by a "no one is part way through" line: 0 (cases.md has no such line). Other rows in sections 3 to 7: 2 (both in section 7), fewer than 5, so number 1 is checked: legal-review-instruction.save.k.flag-rule.

## What was checked

- **legal-review-instruction.save.k.flag-rule** (answer `unknown`, door two-way, q.legal-review-instruction-flag-and-needs-review-rules).
  - Source: be:docs/features/review-tables/automations/review-table-answer-row.ts "Set needsReview true when any of these holds" is there. The reading writes needsReview only. reviewState verified and flagged are read for the cell letter, never set.
  - The claim that v2 saves "remove flags from answers you agree with" holds. None of the CANT_PATTERNS names flag. The remove and revoke patterns need access, edit, review, view, role, permission or rights after them.
  - After the change: the slice changes only the pattern check, and the book does not settle a flag rule, so `unknown` with a question is right.
  - Door: a refusal saves nothing. Saving the rule changes no stored shape, sends nothing, deletes nothing and reaches no one part way through. Two-way holds.
  - Given/When/Then tried: given the PM wrote that an instruction may change what Clavia should "flag for review", when someone saves "flag every answer with a cap above $1M", then the recommended option refuses it as a flag rule, though the PM's own word may mean the Needs review mark. The question still covers this, because it is open. See r1.01.
- legal-review-instruction.save.k.which-refusal-first (outside sample, read in passing): the order holds. The gate failure, then archived, then `if (!mayChange) return fail('NOT_ALLOWED'`, then the rule check. A Legal Admin comes in as role admin (be:docs/features/review-tables/automations/review-table-access.ts "else if (admin) role = 'admin'"), so mayChange covers them. No finding.

## Findings

| id | row id | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| r1.01 | legal-review-instruction.save.k.flag-rule | unclear | book:part-10-review-tables/legal-review-instruction/00-about.md "what Clavia should treat as standard or flag for review" · slice:cases.md "is named by neither" | no | open |

r1.01: the reason and the question say the book names a flag rule nowhere. But the PM's source words for legal-review-instruction.r.what-an-instruction-can-change use "flag for review" for what the book calls marking for review. So "flag answers" in a rule can mean the Needs review mark, which may be saved, or the flagged state, which is a person's act. The question should quote the PM words and ask which meaning the refusal uses, so the product owner sees that their own word is part of the doubt. The answer stays `unknown`, so this is not blocking.
