---
slice: slice.lb-1160-refused-move-answers-a-reader
kind: finder
source: code
status: done
---

# Hard parts found in the code: slice.lb-1160-refused-move-answers-a-reader

| id | where | what could go wrong | answer |
|---|---|---|---|
| f.01 | the gate's refusal (n_6jf6f) | the request handed to a caller who may not read it | answered only when may_read is yes, by the gated read's test; tested both ways on QA |
| f.02 | the request's properties | portalToken handed back | stripped before it is answered |
| f.03 | ids stored as numbers (520396.0) | a submitter, assignee or team id stored as a number fails a text compare | compared through idOf, which writes a whole number without its .0, as the gated read does |
| f.04 | the screens' wrapper useUpdateField | an extra request key on a refusal changes the screen | it throws on ok false before reading the request: no screen change |
