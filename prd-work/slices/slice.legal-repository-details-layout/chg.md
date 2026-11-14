---
slice: slice.legal-repository-details-layout
title: LB-755: the code follows the book
written_by: write_short_slice.py
---

```change
id: chg.2026-11-14.legal-repository-details-layout
why: target text kept; the code must follow it (gap rows missing-screen-control:screen.repository-details.back, missing-screen-control:screen.repository-details.divider, missing-screen-control:screen.repository-details.close, missing-screen-control:screen.repository-details.escape)
decisions: []
added: []
changed: [screen.repository-details.back, screen.repository-details.divider, screen.repository-details.close, screen.repository-details.escape, legal-repository-document.r.the-details-page-opens-in-place, legal-repository-document.r.the-divider-keeps-25-to-75-percent]
removed: []
```

The 4 screen-control ids above name no proven shape by themselves (write-proofs' `slice_ids`
only reads a rule, ripple or part-way id, or an action id). The 2 rule ids added here are the
rules those controls carry out, read from `screens/part-6-vault.md`: back, close and escape all
say "no action: brings the list back as it was", the same rule the back row's `(...)` names,
`legal-repository-document.r.the-details-page-opens-in-place`; divider's row names its own rule
in parens, `legal-repository-document.r.the-divider-keeps-25-to-75-percent`. Added by write-proofs
(not decide-cases) so `--slice` can find them (plan-tasks' `start.py` P05).
