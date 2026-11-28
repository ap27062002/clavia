---
finder: code
slice: slice.lb-1205-clear-filters-goes-to-the-top
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | the scroller is not the screen's own: it is the Shell's section with class view, an ancestor the Intake list does not hold a ref to | the screen must find it from its own root (closest('.view')); a test that renders IntakeListScreen alone has no .view, so the scroll call must be optional and a unit test cannot prove the scroll | fe:clavia/Shell.tsx "<section className=\"view\">" |
| code.2 | the list header and filter bar are sticky inside the same scroller, so the visible top after a clear is the sticky header, not the page's own top | a check that reads only window.scrollY sees 0 before and after; it must read the .view element's scrollTop | fe:clavia/clavia.css ".view > .pb.is-list > .lib-head { position: sticky;" |
| code.3 | the clear writes the address and the scroll in the same click, while the rows start again from the first batch in the next render | scrolling first and then drawing fewer rows is fine, but the scroll must not depend on the new rows being drawn; the old rows can still be on screen in that tick | fe:clavia/intake/IntakeListScreen.tsx "const now = store.asked === asked ? store" |
| code.4 | the sort must survive the clear: the address keeps every param writeListUrl does not set | a fix that wrote a fresh address (for example navigate('/intake')) would scroll to the top but drop the sort, against the same rule sentence and proof.intake-a-copied-link-carries-the-sort | fe:clavia/intake/intakeUrl.ts "const next = new URLSearchParams(base)" |
