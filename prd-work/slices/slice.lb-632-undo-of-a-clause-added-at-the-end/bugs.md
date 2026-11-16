---
slice: slice.lb-632-undo-of-a-clause-added-at-the-end
kind: bugs
skill_version: git:c887d863 files:882d9a07
---

# Bugs: slice.lb-632-undo-of-a-clause-added-at-the-end

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.undo-left-an-empty-paragraph | dev-loop | At the end of the document, where a clause the run gave no place goes (legal-document.apply-suggestion.r.where-a-missing-clause-goes), Word marks the last paragraph's own mark as inserted. The add's read-back then started from the wrong paragraph and said "mismatch"; Undo read each paragraph without its mark and left an empty paragraph behind; a second clause added right after the first lost its own place once the first was undone | request | code | book is right: legal-document.undo-suggestion.r.undo-takes-the-apply-back; missed by write-proofs [card]: its proof rows for legal-document.apply-suggestion.r.where-a-missing-clause-goes and legal-document.undo-suggestion.r.undo-takes-the-apply-back covered only a middle-of-document insert (x.ana-inserts-after-9-2), never the end-of-document example (x.no-place-found) that pm:answers.md names ("when no place is found the clause goes at the end of the document"), where Word's own last-paragraph-mark behaviour applies | n/a | todo.276069 |

