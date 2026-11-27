---
id: dec.2026-11-26.the-word-panes-extras-are-in-the-google-docs-sidebar
kind: decision
title: The Word pane's other parts are all in the Google Docs sidebar's first version
status: agreed
---

# The Word pane's other parts are all in the Google Docs sidebar's first version

## 1. Question
Are the Word pane's other parts (Add for a missing clause, Add comment on an applied clause, dismissing and bringing back a proposal, Run another playbook, and the risk bar, filter and search) in the Google Docs sidebar's first version, or later? (q.contract-review-in-editor-word-extras, asked on Atlas LB-1077.)

## 2. Choice

```decision
id: dec.2026-11-26.the-word-panes-extras-are-in-the-google-docs-sidebar
question: Are the Word pane's other parts (Add for a missing clause, Add comment on an applied clause, dismissing and bringing back a proposal, Run another playbook, and the risk bar, filter and search) in the Google Docs sidebar's first version, or later?
options: [in, all of them, as the Word pane has them | later: after the first version works | in: Run another playbook, the risk bar, filter and search; later: Add for a missing clause, Add comment and dismissing]
chosen: in, all of them, as the Word pane has them
reason: the PM's answer on a card, pm:answers.md "in, all of them, as the Word pane has them"
door: one-way
decided_by: Vinay Khatri
date: 2026-11-26
answers: [q.contract-review-in-editor-word-extras]
changes: [feat.contract-review-in-editor.scope.google-docs-word-extras, google-docs-add-on.run-playbook.r.the-word-panes-list-extras, google-docs-add-on.apply-suggestion.r.add-a-missing-clause, google-docs-add-on.apply-suggestion.r.add-comment-on-an-applied-clause]
may_change_if: the first version is too big to ship, and the PM takes some parts out
```

## 3. Why
Vinay Khatri answered this on a card on 2026-11-26, picking the recommended option. Two of these parts write into the shared contract, where the other side sees them: Add writes a missing clause in, and Add comment writes a comment anyone who opens the file can see. Both are in, as the Word pane has them, with the same three ways and the same name as an apply.
