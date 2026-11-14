---
finder: book
slice: slice.legal-repository-details-switcher
status: done
---

# Hard parts found by reading: book

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| book.1 | The switcher's "No documents match." text has no worked example in the book. | legal-repository-document.r.the-switcher-opens-another-document-in-place declares cases: [empty-input], but its only examples entry (legal-repository-document.x.switch-to-the-dpa) is case: state. No example anywhere in the book shows the empty-input text. This change builds the switcher's search box for the first time, so the empty state is new UI with nothing worked out to build it against. | legal-repository-document.r.the-switcher-opens-another-document-in-place (cases: [empty-input], examples: [legal-repository-document.x.switch-to-the-dpa], which is case: state, not empty-input) |
| book.2 | A build could quietly add a write with no grid row to catch it. | feat.repository-details.step.switch says the switch action writes nothing, and the rule's own uses and states lists are empty, confirming it touches no link, field or part-way state — which is exactly why list_rows.py found 0 required rows for this slice. A build that quietly adds a write (for example, a "recently viewed" list, or a history row) would be adding an undecided behaviour with no grid row to catch it. | feat.repository-details.step.switch; legal-repository-document.r.the-switcher-opens-another-document-in-place (uses: [], states: []) |
| book.3 | The slice's rule-differs gap row could be mistaken for the known closeTo/highlight-closeness code-vs-book point, or re-opened as an unresolved disagreement. | The gap row rule-differs:screen.repository-details.how-records-open is already read and confirmed in today.md (claim t.03, agree: yes): the gap is only that the Repository details page and its switcher do not exist in code yet (gaps.json code_does: "the app has no Repository details page and no switcher"), not a behaviour disagreement. It is a different fault from the known closeTo/highlight-closeness point (book's 70% text-similarity highlight rule vs. the Get automation's equal/contains/Levenshtein clamp): that automation and its highlight rule are not in this slice's touched.json, and no book page this slice touches mentions closeness, highlighting or Levenshtein. | legal-repository-document.r.the-switcher-opens-another-document-in-place; prd-work/slices/slice.legal-repository-details-switcher/today.md "t.03 ... agree: yes" |
