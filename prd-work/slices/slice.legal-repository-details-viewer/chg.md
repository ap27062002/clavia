---
slice: slice.legal-repository-details-viewer
title: LB-758: the code follows the book
written_by: write_short_slice.py
---

```change
id: chg.2026-11-14.legal-repository-details-viewer
why: target text kept; the code must follow it (gap rows missing-screen-control:screen.repository-details.document)
decisions: []
added: []
changed: [screen.repository-details.document, legal-repository-document.r.the-viewer-shows-the-signed-file-as-it-is]
removed: []
```

The screen-control id above names no proven shape by itself (write-proofs' `slice_ids` only reads
a rule, ripple, part-way or action id). The 1 rule id added here is the rule that control carries
out, read from `legal-repository-document/00-about.md`, in parens on the control's own row of
`screens/part-6-vault.md`: `legal-repository-document.r.the-viewer-shows-the-signed-file-as-it-is`
(the right pane shows the signed file exactly, read-only). Unlike the layout and field-highlight
slices' own added rule ids, this one has no agreed proof row yet in `prd/proofs.md` (its own
`proofs:` list is empty) — a separate, pre-existing book gap this PR does not fix, left for the
proofs step. Added by write-proofs (not decide-cases) so `--slice` can find it (plan-tasks'
`start.py` P05).
