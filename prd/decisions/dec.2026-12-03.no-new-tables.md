---
id: dec.2026-12-03.no-new-tables
kind: decision
title: Clavia writes no new table into a template
status: agreed
---

# Clavia writes no new table into a template

## 1. Question
In a QA Describe chat Clavia wrote an SoW's schedules as markdown tables, which the template showed as raw text and locked. The book said nothing about tables. May Clavia write tables into a template?

## 2. Choice

```decision
id: dec.2026-12-03.no-new-tables
question: In a QA Describe chat Clavia wrote an SoW's schedules as markdown tables, which the template showed as raw text and locked. The book said nothing about tables. May Clavia write tables into a template?
options: [Clavia writes no new table; a table already in the template it starts from is kept and its deal values become fields; otherwise schedules are numbered lists | Clavia writes tables wherever the wording needs one]
chosen: Clavia writes no new table; a table already in the template it starts from is kept and its deal values become fields; otherwise schedules are numbered lists
reason: Hitansh Chandra, for the PM team, in chat, 2026-12-03: pm:request-2026-12-03-templates-chat-flow-no-plan.md "No tables within templates can be creataed by agent, only if an existing template already has then it can redact othersie no"; the plain reading: pm:request-2026-12-03-templates-chat-flow-no-plan.md "It keeps a table only when the template it starts from already has one". Asked on a card after the second review whether a signed contract's table in Extract becomes a numbered list and a request for a table gets a list and a one-line note: pm:request-2026-12-03-templates-chat-flow-no-plan.md "Both right (Recommended)", the option reading pm:request-2026-12-03-templates-chat-flow-no-plan.md "Only a template Clavia starts from (basis, uploaded template file, template being edited) keeps its tables."
door: two-way
decided_by: Hitansh Chandra
date: 2026-12-03
answers: []
changes: [conv.template-drafting.r.no-new-tables]
may_change_if: the template editor shows and edits tables well, and the PM wants Clavia to write them
```

## 3. Why
His "redact" is read as turning each deal value in a kept table into a field, as Clavia does for every deal value. "An existing template" covers a basis, a template file uploaded in Upload, and the template being changed in Edit with Chat; Extract's signed contracts are contracts, not templates, so none of their tables is kept. A request for a table gets a numbered list and a one-line note, so the person knows why. With no table to start from, a schedule is a numbered list, each value a field. The raw-text and locked rendering of the QA template is a build bug for the engineering team; this decision only stops Clavia making new tables.
