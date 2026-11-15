---
id: bugs.repository-list-group-rows-3
slice: slice.repository-list-group-rows-3
---

# Bugs found during slice.repository-list-group-rows-3

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.repository-group-rows-not-as-designed | S1 | after #654 and #664 the group header rows and the rows under them still did not look like the design: a short header, a faint chevron, a small dark picture, rows 24px in, no line under the header and full-width lines between its rows (LB-853, re-opened by QA a third time) | request | code | book is right: legal-repository-document.r.a-group-header-says-its-name-and-count; missed by dev-loop test [browser check]: the earlier fixes were checked against the prototype and the ticket words, not measured side by side with the design artifact, so sizes, colours and dividers no one wrote down slipped through | none | todo.952980 |
