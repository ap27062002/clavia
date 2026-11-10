---
id: dec.2026-11-10.request-doc-playbook-ask-load-and-cost
kind: decision
title: Playbook and Ask Clavia beside a request's document: 20 people at once, 200 runs and 500 questions a day, under 10 cents a run and 2 cents an answer
status: agreed
---

# Playbook and Ask Clavia beside a request's document: 20 people at once, 200 runs and 500 questions a day, under 10 cents a run and 2 cents an answer

## 1. Question
An engineer needs these numbers before picking a design. On LB-542 the book asked: How many people use the document side pane's Playbook and Ask Clavia at once, how many runs and questions a day, and what may one playbook run or one answer cost?

## 2. Choice

```decision
id: dec.2026-11-10.request-doc-playbook-ask-load-and-cost
question: How many people use the document side pane's Playbook and Ask Clavia at once, how many runs and questions a day, and what may one playbook run or one answer cost?
options: [20 people at once, 200 runs and 500 questions a day, under 10 cents a run and 2 cents an answer (recommended); 100 people at once, 2,000 runs a day, under 25 cents a run; no target yet: measure the first month]
chosen: 20 people at once, 200 runs and 500 questions a day, under 10 cents a run and 2 cents an answer
reason: pm:answers.md "20 people at once, 200 runs and 500 questions a day, under 10 cents a run and 2 cents an answer"
door: two-way
decided_by: Apoorva Ankit
date: 2026-11-10
answers: [q.request-doc-playbook-ask-load-and-cost]
changes: [feat.request-doc-playbook-ask, target.request-doc-pane-load, cost.request-doc-playbook-run, cost.request-doc-ask-answer]
may_change_if: the first month's use is far from these numbers
```

## 3. Why
On 2026-11-10 Apoorva Ankit answered on Atlas LB-542, in comment e_6af2ef89fca19c09b4bf55d3, her reply to the numbered questions Sujal Aggarwal asked in e_6af2eb5c2a78505607cd144d; this was her number 12. Her reply writes out the recommended option's words. The numbers are target.request-doc-pane-load, cost.request-doc-playbook-run and cost.request-doc-ask-answer on goals-duties-cost.md.
