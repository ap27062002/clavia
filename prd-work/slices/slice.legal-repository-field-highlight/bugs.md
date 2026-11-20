---
id: bugs.legal-repository-field-highlight
slice: slice.legal-repository-field-highlight
---

# Bugs found during slice.legal-repository-field-highlight

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.lb-905-word-split-across-lines | S1 | Clicking a custom field highlighted nothing and did not scroll when the PDF breaks a word of its passage across lines or text pieces ("non-" / "public"): the finder put a space at every piece boundary and matched space-for-space, so it read "non- public" and never found "non-public" (LB-905, reported by QA) | fe:src/lib/textHighlight.ts "if (spanIndex > 0 && !lastWasSpace" | code | book is right: legal-repository-field.r.a-click-highlights-the-source-passage; missed by write-proofs [proof rows]: its proof uses only passages on whole lines, so no proof tried a word split across lines | n/a | todo.766859 |
