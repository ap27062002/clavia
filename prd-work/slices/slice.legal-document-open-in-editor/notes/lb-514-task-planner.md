---
agent: lb-514-task-planner
slice: slice.legal-document-open-in-editor
---

# Notes: lb-514-task-planner

## What I weighed
- Feature feat.intake-documents, depth small (chosen in features.md), cap 8 rows per build task.
- Rows to cover 13: 7 to build, 6 need no build (section 4). Build items 2 (code-app: Legal Brain app, automation: Legal Document | SharePoint), layers 2, data moves 0, proofs 0. Range 2 to 14; 9 tasks.
- The band itself (the r, t and f rows) is one code-app task: it is already built on branch lb-514-word-behind-band (PR #411), and part of it (the session key with rebuiltAt, the editWhy gate) is still uncommitted in the working tree. The task lands and verifies it.
- The backend writes behind, rebuildError and rebuiltAt since the LB-514 backend change (commit 23afec7f). Nothing in the backend is built for the band. The backend tasks exist only because the recommended answers of three open questions change Open in Word.

## For decide-cases (questions and rows)
- k.behind-seen-by-another-viewer: the recommended answer ("the server sets editorFile.behind on every live-doc write") names no item. The page's save writes the live doc from the browser straight to the doc API (fe:data/liveDocMd.ts "ifRev: revision, ifHash: b.hash"), with no automation in its path; the chat edit runs in an automation (6aed5648ad938653b0173d49) that inventory.json does not list yet. I put the task on Legal Document | SharePoint, waiting on q.legal-document-word-behind-marked-by-every-writer. When the answer comes, decide-cases should name the writers as rows, and inventory.json should be refreshed.
- k.sessions-live-before-lb-514: if the PM picks "show the note for every session live at release", that is a data move (mark live sessions behind once). cases.md has no row for it; it would come back through decide-cases then.
- Rows I think may be missing: none that cases.md should have now. The rows on the band's audience, the locked document, the older version and the rebuildError reason are rule or proof matters (hard-parts.md "proof:" targets), not missing rows.

## Proofs to write (the proofs step)
See tasks.md section 6, the lines that start "proofs step:". They come from hard-parts.md. I wrote no proof row.

## Skill problems seen (not written to skills-todo.md: my write list is the slice folder only)
- plan-tasks P19: "PR #407" in a section 4 why was read as a figure with no reading. A PR or ticket number is not a cost figure. Smallest fix: let FIGURE skip a number after '#'.
- plan-tasks P05/P20: when the book has no proofs page at all, every task blocks on P05 too. That is a wait on a later step's result (the proofs step), so the plan cannot pass until /next-step runs it.
