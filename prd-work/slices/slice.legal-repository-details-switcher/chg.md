---
slice: slice.legal-repository-details-switcher
title: LB-757: the code follows the book
written_by: write_short_slice.py
---

```change
id: chg.2026-11-14.legal-repository-details-switcher
why: target text kept; the code must follow it (gap rows missing-screen-control:screen.repository-details.switcher-search, rule-differs:screen.repository-details.how-records-open, missing-screen-control:screen.repository-details.switcher, missing-screen-control:screen.repository-details.switcher-item)
decisions: []
added: []
changed: [screen.repository-details.switcher-search, screen.repository-details, screen.repository-details.switcher, screen.repository-details.switcher-item, legal-repository-document.r.the-switcher-opens-another-document-in-place, legal-repository-document.r.what-the-switcher-lists]
removed: []
```

The 4 screen ids above name no proven shape by themselves (write-proofs' `slice_ids` only reads
a rule, ripple or part-way id, or an action id). The 2 rule ids added here are the rules those
controls carry out, read from `screens/part-6-vault.md`: the switcher and switcher-item both say
"no action: opens the switcher..." / "opens that document's details page in place", which
`screen.repository-details.k.how-records-open` names as
`legal-repository-document.r.the-switcher-opens-another-document-in-place`; switcher-search's row
names its own rule in parens, `legal-repository-document.r.what-the-switcher-lists`. Added by
write-proofs (not decide-cases) so `--slice` can find them (plan-tasks' `start.py` P05).
