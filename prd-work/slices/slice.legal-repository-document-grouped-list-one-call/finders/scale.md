---
finder: scale
slice: slice.legal-repository-document-grouped-list-one-call
status: done
---
<!-- TEMPLATE for finders/scale.md. One finder agent writes it, alone.
     id: scale.<n>, counting from 1. evidence: a quote in the shape alias:path "quote",
     or a book id. Use alias "findings" for the findings file and an alias from `reference.aliases` for the reference docs.
     Write only what is true of THIS change. A word from the prompt list alone is not a hard part. -->

# Hard parts found by reading: scale

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| scale.1 | `limits.md` marks every row "not shown", but one is traceable: the same automation this slice changes (`6af6f0d52b51f02afcc9084b`, "Legal Repository List") reads `legal_repository_document` with a limit of 5000 before it builds `groups`, picks the first `fg` keys and fills `groupRows` — all in one in-memory pass over that same capped set. Past 5000 documents, the grouped combined read's new "first groups" selection and seeding run over an incomplete universe, exactly as the existing (unchanged) group counts and facets already do; this is not a new truncation, but it is now also load-bearing for which groups the "no second call" promise applies to, not only for what a count label shows. | the cap was already true before this slice for `groups`/`facets`; this slice is the first time that same capped set also decides which groups get the LB-921 fast path, so a Repository past 5000 documents gets an optimization whose "first groups" picture can silently disagree with the true first groups | be:docs/automations/exports/6af6f0d52b51f02afcc9084b_51.QA.json `"limit": 5000,` (line 1014) |
| scale.2 | The frontend's own constants (`FIRST_SCREEN_GROUPS` = 12, `REPOSITORY_PAGE_SIZE` = 25) sit well inside the CURRENT backend's accepted ranges (`firstGroups` at most 50, `groupLimit` 1–100, defaulting to 25 outside that range) — so today nothing clamps silently. But the clamp itself is silent (`Math.min(50, fgIn)`, `Math.min(100, glIn)`, with no refusal and no flag back to the caller), so if either frontend constant is ever raised past the backend's cap without updating both sides together, the mismatch produces no error anywhere — only a quietly smaller `groupRows` answer than the page asked for, which `seedsByKey` would read as "this group has no seed" for groups the page still expects to be eager. | this is a scale coupling this change newly creates between two independently-edited numbers (a React constant and a Groovy clamp) that previously had nothing to agree on, since `firstGroups`/`groupLimit` did not exist before LB-921 | fe:clavia/repository/repositoryView.ts "export const FIRST_SCREEN_GROUPS = 12" · be:docs/automations/exports/6af6f0d52b51f02afcc9084b_51.QA.json "int fg = Math.min(50, fgIn)" |

0 further rows: `limits.md`'s other six rows (two more `5000` rows for `legal_counterparty_name`
and `legal_request`, three `500` rows for `legal_repository_import`) sit in the same automation
export but feed duplicate-counterparty matching and the in-process import card, not the List
mode's grouping/seeding path this slice touches, and `find_limits.py` found no loop words near
any of them — no touched action runs those, so they are left out per the brief (a "not shown" row
counts only when a call can be traced from a touched action to it; these cannot be).
