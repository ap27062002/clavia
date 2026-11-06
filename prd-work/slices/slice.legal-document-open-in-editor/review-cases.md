---
slice: slice.legal-document-open-in-editor
round: 2
status: done
skill_version: git:none files:e3b0c442
---

# Case review: slice.legal-document-open-in-editor (round 2)

Reviewer: a fresh agent that answered no row and judged nothing in this slice. Round 1 is kept as review-cases-round-1.md.

- Rows in cases.md: 9 (3 ripple, 0 part-way, 2 step-kind, 0 history, 4 other).
- One-way rows checked: 5 of 5: `legal-document.open-in-editor~kind.legal-document-editor.google`, `legal-document.open-in-editor~kind.legal-document-editor.sharepoint`, `legal-document.open-in-editor.k.behind-seen-by-another-viewer`, `legal-document.open-in-editor.k.two-opens-rebuild`, `legal-document.open-in-editor.k.sessions-live-before-lb-514` (new this round).
- Other rows, numbered in file order from section 3 to section 7: 1 `legal-document.open-in-editor~legal-document.l.request`, 2 `legal-document.reclaim-as-version~legal-document.l.request`, 3 `legal-document.reconnect-editor~legal-document.l.request`, 4 `legal-document.open-in-editor.k.word-opened-elsewhere`. Sample (every 5th): none, as there are only 4, the same as round 1. All 4 were read again outside the sample. Each holds.
- Rows the decider changed this round, all re-checked: section 4's sentence, `~kind.legal-document-editor.google` (reason), `k.sessions-live-before-lb-514` (new), and hard-parts.md `hp.sessions-live-before-lb-514-show-no-band` (becomes).
- Rows checked: 9 (5 one-way, 4 others read outside the sample).
- Findings: 3 (0 blocking open; r1.01 and r1.02 fixed; 1 new, not blocking).

## What was checked and held
- `k.sessions-live-before-lb-514` (unknown, one-way, q.legal-document-word-sessions-live-at-release): a session made before LB-514 has no `liveRev`, and the next open after everyone closes treats that as behind and makes the file again: be:entities/WORKFLOW_DEFINITION/6ae5fdc8bd879d1920878b09_25.json "if (lr == null) why << 'the file was made before its revision was recorded'". The timer's merge cannot set `behind` true on such a session in the meantime, since merging needs a `liveRev`: be:entities/WORKFLOW_DEFINITION/6ae5fdc8bd879d1920878b09_25.json "boolean merging = num(ef.liveRev) != null". So "no note for that one session, then the next open catches up" holds. Door one-way is right (what people already in Word are told), with an open PM question. Holds.
- Section 4: the sentence is true to the book, book:part-4-requests/legal-document/00-about.md "None: no link carries a wait from another thing into a document", and it now names the section 7 row for the people inside a live session. A row of kind `other` from a hard part is the skill's own shape for this. Holds.
- `hp.sessions-live-before-lb-514-show-no-band` now becomes the row, the question and a proof; check of its proof against the code above holds.
- `~kind.legal-document-editor.google` (unknown, one-way): the reason now says the live test does not read the provider, which the code shows: fe:data/intakeRecords.ts "if (!f || !f.uniqueId || String(f.gone).toLowerCase() === 'true') return false", and that the Word-only gate comes with Open in Google Docs. Holds.
- `~kind.legal-document-editor.sharepoint`, `k.behind-seen-by-another-viewer`, `k.two-opens-rebuild`, `k.word-opened-elsewhere` and the 3 ripple rows: unchanged since round 1; their source quotes were found again (be:entities/WORKFLOW_DEFINITION/6ae5fdc8bd879d1920878b09_25.json "F('behind', true), F('rebuildError', say)", "openedBy: [asMap(pk.me) + [at: now]]", "if (rebuild) { ef.rebuiltAt = now"; fe:clavia/intake/RequestPage.tsx "if (doc.editor) knowWordBehind(doc)", "if (!editingInWord) return"). pm:answers.md:328 still holds the answer to q.legal-document-word-gets-page-changes-after-close. Each holds.

## Findings
| id | row id | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| r1.01 | section 4 "Part-way rows" (no row; the session's people part way through) | wrong-fact | Round 1: slice:cases.md said "None: no touched action is on a thing that people part way through reach." Now: slice:cases.md "are row legal-document.open-in-editor.k.sessions-live-before-lb-514 in section 7", a one-way `unknown` row with q.legal-document-word-sessions-live-at-release, and slice:hard-parts.md "legal-document.open-in-editor.k.sessions-live-before-lb-514; q.legal-document-word-sessions-live-at-release". Re-read against be:entities/WORKFLOW_DEFINITION/6ae5fdc8bd879d1920878b09_25.json "if (lr == null) why << 'the file was made before its revision was recorded'". | yes | fixed |
| r1.02 | legal-document.open-in-editor~kind.legal-document-editor.google | unclear | Now: slice:cases.md "the band's live test (`liveEditorFile`) does not read the provider", and "the Word-only gate is to be built with Open in Google Docs". Matches fe:data/intakeRecords.ts "export const liveEditorFile = (f: LegalEditorFile \| undefined): f is LegalEditorFile". | no | fixed |
| r2.01 | section 4 "Part-way rows" | unclear | The book page says no part-way thing reaches a document, book:part-4-requests/legal-document/00-about.md "None: no link carries a wait from another thing into a document, and this thing has no action page that could own a part-way row", while the same page keeps a list of people inside a live session, book:part-4-requests/legal-document/00-about.md "who has it open right now as a list of platform users under `openedBy`". So `list_rows.py` never asks for a part-way row on a Word session, and this slice had to add it by hand as `other`. The slice row is fine; the book's section 5 is the gap, and other slices touching `editorFile` will miss the same row. Outside sample (a book page, not a row). | no | open |

## Fixes for the decider
- **r2.01:** no change to cases.md is needed. Write a finding (prd-work/findings.md) or a write-prd question so the book's legal-document section 5 names the live Word session (`editorFile.openedBy`) as a part-way state, so later slices get the row from the script.
