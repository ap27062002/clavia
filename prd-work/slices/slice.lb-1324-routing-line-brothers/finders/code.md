---
slice: slice.lb-1324-routing-line-brothers
kind: finder
source: code
status: done
---

# Hard parts found in the code: slice.lb-1324-routing-line-brothers

| id | where | what could go wrong | answer |
|---|---|---|---|
| f.01 | Get Request actSeen, writer clause | the reader's own internal reply hidden | kept by replyTo != null; tested (L5 kept) |
| f.02 | Get Request actSeen, mention clause | an internal note naming the reader lost | untouched; tested (L3 kept) |
| f.03 | missing internal mark | a reader's own unmarked line lost | internal == null kept; tested (L1, L9) |
| f.04 | Get Request output | the agent tool breaks | unchanged shape {ok, error, request, documents, people, activity, counts, comments, summary}; only fewer activity rows |
| f.05 | Before Turn lineSeen (n_brief, n_note) | the brief's shape or legal's brief changes | the change touches only the writer clause after legalRd; not saved (hp.bt-compiler) |
