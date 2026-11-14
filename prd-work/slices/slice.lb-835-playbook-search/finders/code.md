---
finder: code
slice: slice.lb-835-playbook-search
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | `useFindMarks`/`matchSpans`/`findCount`/`paint` are only imported by `PlaybookView.tsx` (one caller, grep-confirmed), so the fix's only regression surface is that one component and its one render path (editable and read-only playbooks both use it) | a fix that changed `paint()`'s observable marks, or `PlaybookView`'s filtering/folding results, would be silent elsewhere, since nothing else calls these functions; the existing `findMarks.test.ts` and the full `playbooks/` test suite (197 tests) must still pass unchanged | fe:clavia/playbooks/PlaybookView.tsx "import { findCount, useFindMarks } from '@/clavia/playbooks/findMarks'" · fe:clavia/artifact/viewers/PlaybookArtifact.tsx "<PlaybookView key=" (the one other file that renders `PlaybookView`, with no new props needed) |
| code.2 | `useDeferredValue(q)` must defer every place `q` drives the *expensive* work (filtering, fold-bypass, the index pane, `useFindMarks`) without touching the handful of cheap, cosmetic `q` uses (disabling drag while searching, the search box's own open/has-q styling) — missing one of the expensive ones leaves part of the freeze, and deferring a cheap one changes no behaviour but is pointless churn | the sheet and the clause-index pane each keep their own fold Set and their own `q ? visible : …` branch, so the same mistake (an un-deferred fold bypass) can hide in either place; the similar-miss hunt (bugs.md -> sm.07) found exactly one more instance of it, in the index pane, fixed in the same PR | fe:clavia/playbooks/PlaybookView.tsx "const open = !!dq \|\| !idxFolded.has(g.name)" |
