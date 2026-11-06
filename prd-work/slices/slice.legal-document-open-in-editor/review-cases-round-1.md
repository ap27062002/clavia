---
slice: slice.legal-document-open-in-editor
round: 1
status: done
---

# Case review: slice.legal-document-open-in-editor (round 1)

Reviewer: a fresh agent that answered no row and judged nothing in this slice.

- Rows in cases.md: 8 (3 ripple, 0 part-way, 2 step-kind, 0 history, 3 other).
- One-way rows checked: 4 of 4: `legal-document.open-in-editor~kind.legal-document-editor.google`, `legal-document.open-in-editor~kind.legal-document-editor.sharepoint`, `legal-document.open-in-editor.k.behind-seen-by-another-viewer`, `legal-document.open-in-editor.k.two-opens-rebuild`.
- Other rows, numbered in file order from section 3 to section 7: 1 `legal-document.open-in-editor~legal-document.l.request`, 2 `legal-document.reclaim-as-version~legal-document.l.request`, 3 `legal-document.reconnect-editor~legal-document.l.request`, 4 `legal-document.open-in-editor.k.word-opened-elsewhere`. Sample (every 5th): none, as there are only 4. All 4 were also read outside the sample. Each holds.
- Rows checked: 8 (4 one-way, 4 others read outside the sample).
- Findings: 2 (1 blocking, 1 not blocking).

## What was checked and held
- `~kind.legal-document-editor.sharepoint` (old-for-started, one-way): q.legal-document-word-gets-page-changes-after-close is answered. pm:answers.md:328 "yes, the recommended option". The backend source quote is in the export: be:entities/WORKFLOW_DEFINITION/6ae5fdc8bd879d1920878b09_25.json "F('behind', true), F('rebuildError', say)". Holds.
- `k.behind-seen-by-another-viewer` (unknown, one-way): the learned set lives in tab state only. fe:clavia/intake/RequestPage.tsx "const [wordBehindKnown, setWordBehindKnown] = useState<ReadonlySet<string>>(() => new Set())". The only page writer is `onWrote` and the Open in Word answer. The session key does take rebuiltAt (fe:clavia/intake/wordBehind.ts "`${d.id}:${d.wordClosedAt ?? 0}:${d.wordRebuiltAt ?? 0}`"), and the rebuild stamps it (be:entities/WORKFLOW_DEFINITION/6ae5fdc8bd879d1920878b09_25.json "if (rebuild) { ef.rebuiltAt = now"). Holds. The door is right: stored data and backend writers.
- `k.two-opens-rebuild` (unknown, one-way): the rebuild writes the whole editorFile with one opener. be:entities/WORKFLOW_DEFINITION/6ae5fdc8bd879d1920878b09_25.json "openedBy: [asMap(pk.me) + [at: now]]". No hold or lock joins two opens. Holds.
- `k.word-opened-elsewhere` (unknown, two-way): fe:clavia/intake/RequestPage.tsx "if (!editingInWord) return". Re-reading is screen-only and stores nothing, and its question is two-way. Holds.
- The 3 ripple rows `keep`: the band only reads `editorFile`, and nothing in the build writes the request. Holds.

## Findings
| id | row id | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| r1.01 | section 4 "Part-way rows" (no row; the session's people part way through) | wrong-fact | slice:cases.md "None: no touched action is on a thing that people part way through reach." Against: a Word session is a member list of people inside it, book:part-4-requests/legal-document/00-about.md "who has it open right now as a list of platform users under `openedBy`". The change does reach those already inside: slice:hard-parts.md "Sessions live when this shipped, with page edits made before it, have no `behind` key". That hard part becomes only a proof, with no row and no `decided_by`. Outside sample (a section claim, not a row). | yes | open |
| r1.02 | legal-document.open-in-editor~kind.legal-document-editor.google | unclear | The reason says "no Google session is ever written to editorFile, so the band never shows for it". This holds only because no writer exists yet. The band's live test does not check the provider: fe:data/intakeRecords.ts "if (!f \|\| !f.uniqueId \|\| String(f.gone).toLowerCase() === 'true') return false". So the first Google session written would show the Word sentence, against the recommended "until then the note shows for Word sessions only". | no | open |

## Fixes for the decider
- **r1.01:** add a part-way row, for example `legal-document.open-in-editor~state.editor-file.live-before-lb-514`. Give it the answer the hard part states: sessions already live show no band for that one session, and the next open after everyone closes catches up through the `liveRev` check. Door one-way (it changes what people already inside are told). Name a person in `decided_by`, or add a question for the PM. Then change the "None" sentence in section 4.
- **r1.02:** in the reason, say that the band has no provider test and shows for any live `editorFile`. Then either add a proof that a Google-provider `editorFile` shows no band, or add a note to the question that the Word-only gate is still to be built.
