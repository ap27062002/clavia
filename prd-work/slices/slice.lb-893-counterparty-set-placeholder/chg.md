---
slice: slice.lb-893-counterparty-set-placeholder
title: "LB-893: the code follows the book"
written_by: write_short_slice.py
---

```change
id: chg.2026-11-16.lb-893-counterparty-set-placeholder
why: target text kept; the code must follow it (gap row rule-differs:legal-repository-document.set-counterparty.r.add-counterparty-adds-a-name.empty-state-is-a-link-not-a-set-placeholder)
decisions: []
added: []
changed: [legal-repository-document.set-counterparty.r.add-counterparty-adds-a-name]
removed: []
```

LB-893 (Hitansh Chandra, PM): an empty Counterparty must read as a greyed "Set" placeholder, like
every other empty Document Field, opening the same free-form box on click where the first name is
typed and saved. The rule itself (`legal-repository-document.set-counterparty.r.add-counterparty-
adds-a-name`, decided `dec.2026-11-15.counterparty-is-free-text-on-each-document`) already says
"Add counterparty" opens an empty box and Save adds the name — this ticket is about which CONTROL
opens that box when there is nothing yet, not about what the box does once open, which is why the
gap is `rule-differs` and not a new rule.
