---
slice: slice.legal-repository-field-highlight
title: LB-754: the code follows the book
written_by: write_short_slice.py
---

```change
id: chg.2026-11-14.legal-repository-field-highlight
why: target text kept; the code must follow it (gap rows missing-screen-control:screen.repository-details.custom-field)
decisions: [dec.2026-11-14.legal-repository-field-highlight-clears-on-switch, dec.2026-11-14.legal-repository-field-highlight-doc-file-kind-note, dec.2026-11-14.legal-repository-field-how-close-an-edit-is]
added: []
changed: [screen.repository-details.custom-field, legal-repository-field.r.a-click-highlights-the-source-passage, legal-repository-field.r.an-edited-value-highlights-only-while-close]
removed: []
```

The screen-control id above names no proven shape by itself (write-proofs' `slice_ids` only reads
a rule, ripple, part-way or action id). The 2 rule ids added here are the rules that control
carries out, read from `legal-repository-field/00-about.md`:
`legal-repository-field.r.a-click-highlights-the-source-passage` (clicking a custom field
highlights its source passage) and `legal-repository-field.r.an-edited-value-highlights-only-while-close`
(an edited value keeps highlighting only while close to what was read); both are proven, agreed,
by `proof.repository-details-highlight-on-click-and-after-edit` in `prd/proofs.md`. Added by
write-proofs (not decide-cases) so `--slice` can find them (plan-tasks' `start.py` P05).

## 3. New and changed rows in full


### part-6-vault/legal-repository-field/00-about.md, 9. Always-true rules

#### legal-repository-field.r.a-click-highlights-the-source-passage · Clicking a custom field highlights where it was read
**When** a Legal user clicks a custom field, **the system shall** highlight, in the document on the right, the passage its value was read from, scroll it into view, and keep the highlight until another custom field is clicked, the open document changes by any means (the in-page switcher, the browser's Back or Forward buttons, or any other navigation to a different document), or the page is left; a Document Field highlights nothing, and no hint line shows under the document. A `.doc` document's own download card has nothing to highlight, so a click there says "Preview isn't available for this file, so nothing can be highlighted" (dec.2026-11-14.legal-repository-field-highlight-doc-file-kind-note).

#### legal-repository-field.r.an-edited-value-highlights-only-while-close · An edited value highlights its passage only while it stays close to what was read
**When** a Legal user clicks a custom field whose value was changed, **the system shall** highlight the passage it was read from only while the value is still close to the value read from the document (legal-repository-field.f.read-value) — a text similarity of 70% or more between the edited value and the value read — and highlight nothing once it has changed by more than that. Unchanged by this slice: `dec.2026-11-14.legal-repository-field-how-close-an-edit-is` records that the person's existing answer (`q.legal-repository-field-how-close-an-edit-is`) already settles this wording; `hp.closeto-vs-70-percent` (a mismatch between this wording and the server's shipped `closeTo` formula) is left for the PM team, not corrected by this slice.
