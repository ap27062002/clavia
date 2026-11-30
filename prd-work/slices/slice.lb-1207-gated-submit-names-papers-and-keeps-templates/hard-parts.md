# Hard parts: slice.lb-1207-gated-submit-names-papers-and-keeps-templates

1. **Not a second document.** The key must not go into Create Request's `templateIds` input: its loop makes a
   document per key, and the gated "promised documents" check could then undo the submission. The key is
   written on the row after the papers step instead, in the same write as the LB-1308 count.
2. **Which submit line.** A submitted draft may already hold rows; only a submit row not in the run's
   `before_ids` is rewritten.
3. **The live base was wrong.** QA ran an older v75 (and v77 on it); building on it would have shipped v74's
   losses. v78 = v74 + LB-1577's one-line change + this slice, checked node by node against the v74 export.
