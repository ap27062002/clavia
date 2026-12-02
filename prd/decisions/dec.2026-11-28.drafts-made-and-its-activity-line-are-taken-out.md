---
id: dec.2026-11-28.drafts-made-and-its-activity-line-are-taken-out
kind: decision
title: Drafts made and the "made a draft for <counterparty>" Activity line are taken out of Templates
status: agreed
---

# Drafts made and the "made a draft for <counterparty>" Activity line are taken out of Templates

## 1. Question
For the Intake owners. Drafts made counts the documents drafted from a template, and Activity has a "made a draft for <counterparty>" line, but Use Template left the Templates part on 2026-11-27, so nothing writes them now. Should Intake's draft from a template add one to the template's Drafts made and write that Activity line?

## 2. Choice

```decision
id: dec.2026-11-28.drafts-made-and-its-activity-line-are-taken-out
question: For the Intake owners. Drafts made counts the documents drafted from a template, and Activity has a "made a draft for <counterparty>" line, but Use Template left the Templates part on 2026-11-27, so nothing writes them now. Should Intake's draft from a template add one to the template's Drafts made and write that Activity line?
options: [yes: Intake's draft-from-a-template action adds one to Drafts made and writes the line, naming the request's counterparty | it adds one to Drafts made and writes no line | neither: Drafts made and the line are taken out of Templates]
chosen: neither: Drafts made and the line are taken out of Templates
reason: Hitansh Chandra on a card, 2026-11-28, pm:answers.md "C: remove both (Drafts made and the made a draft for <counterparty> Activity line are taken out of Templates)"
door: one-way
decided_by: Hitansh Chandra
date: 2026-11-28
answers: [q.legal-template-drafts-made-and-its-line-from-intake]
changes: [legal-template.f.drafts-made, legal-template.history.draft-made, kind.legal-template-activity.draft-made, legal-template.conflict.the-draft-made-line-keeps-a-counterparty, legal-template.r.the-default-columns, screen.templates-list.col-drafts-made, feat.templates-list.scope.columns]
may_change_if: the PM wants Templates to count or list the documents drafted from a template, which comes with the drafted-documents list (section 15 of the request)
```

## 3. Why
Hitansh Chandra answered q.legal-template-drafts-made-and-its-line-from-intake on a card on 2026-11-28, for the PM team. It is one-way: it takes a stored field (`draftsMade`) and a kind of stored history row out of the template. Nothing in Templates counts or logs the documents drafted from a template now; drafting from a template stays the Intake part's (legal-document.add), and the documents it drafts are untouched. The field, the history row, the kind, the screen column and the rules that held them keep their ids, marked removed, for the record.
