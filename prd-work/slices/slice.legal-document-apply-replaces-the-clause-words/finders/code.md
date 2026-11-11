---
finder: code
slice: slice.legal-document-apply-replaces-the-clause-words
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | the row step is copied into 8 nodes, two per playbook batch | a copy left on the old logic gives that batch's clauses the duplicate back | be:entities/WORKFLOW_DEFINITION/6ae6c2536c50a7193c1c20dc_15.json "def byPara = [:]" |
| code.2 | whether a suggestion carries a neighbouring sentence is a word-overlap test | a suggestion that reworded the neighbour heavily may fall under the threshold and keep the quote; the prompt is the second guard | be:entities/WORKFLOW_DEFINITION/6ae6c2536c50a7193c1c20dc_15.json "sw.size() >= 4 && (sw.findAll { pw.contains(it) }.size() / sw.size()) >= 0.6" |
| code.3 | the Word engine never stretches a change past a sentence end | it applies exactly the original it is given, so the original must already cover the paragraph | fe:word/engine/apply/locate/widen.ts "export function widenSpan" |
