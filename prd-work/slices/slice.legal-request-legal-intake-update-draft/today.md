---
slice: slice.legal-request-legal-intake-update-draft
kind: today
from: gap rows (seed:legal-request-legal-intake-update-draft, seed:legal-request-clavia-agent-has-the)
book: prd
inventory: prd-work/inventory.json
reader: lb-338 dev agent
made_at: 2026-11-10T12:30:00Z
status: done
slice_kind: bug
bug_class: code error
note: written on 2026-11-10 after the build, from the record of PR #312 and PR #381 (LB-338), so the slice path is on file. Nothing below is new; each fact is in the PR, the decision pages or the book page.
---

# Today: a Submit with AI draft could not be edited later

## 1. The ask
LB-338: "Submit with AI writes two fields the request record does not have. A later edit of that row then fails. The agent it uses is also not saved, so nobody can check its tools."

## 2. What the code did before the fix
- `Legal Intake | Update Draft` wrote `noDeal` and `draftFiles` to `legal_request` with the store's shape check off (`be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_30.json "skipSchemaValidation"`).
- `legal_request` v3 declared neither, nor `heldFiles`, which the same run writes for a second file. A later edit that checks the shape was refused: HTTP 500 "Validating entity legal_request ... additionalProperties draftFiles" (and `heldFiles` for a draft holding a file). Reproduced on UAT on 2026-11-05.
- The Clavia agent had no export in `backend/`.

## 3. What the book says
`legal-request.legal-intake-update-draft` recorded the two undeclared columns as a defect for the developers (`f.a-draft-writes-two-columns-the-record-does-not-declare`). The fix adds stored fields, a one-way door, so the PM was asked.

## 4. Bug class
Code error: the book had already named the gap. `heldFiles` was missed by the book and found while building (dec.2026-11-05.a-draft-declares-held-files).

## 5. What changes
- `legal_request` v5 declares `noDeal` (boolean), `draftFiles` and `heldFiles` (lists of file entries). No stored value changes.
- The Clavia agent export and its page are saved in `backend/` (PR #312, merged 2026-11-04).
