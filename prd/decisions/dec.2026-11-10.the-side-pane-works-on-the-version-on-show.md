---
id: dec.2026-11-10.the-side-pane-works-on-the-version-on-show
kind: decision
title: Once every version is editable, a run, Apply and Undo in a document's side pane work on the version on show
status: agreed
---

# Once every version is editable, a run, Apply and Undo in a document's side pane work on the version on show

## 1. Question
Once every version of a document is editable (feat.every-version-editable), which version does the side pane's Playbook tab check, and which version do Apply and Undo write into (feat.every-version-editable.scope.playbook-and-ask)? Until it is built, Apply is off on an older version (dec.2026-11-10.no-apply-on-an-older-version-until-every-version-editable, which said it may change once every version is editable).

## 2. Choice

```decision
id: dec.2026-11-10.the-side-pane-works-on-the-version-on-show
question: Once every version is editable, which version do a run, Apply and Undo in a document's side pane work on?
options: [a run, Apply and Undo work on the version on show (recommended); they always work on the newest version]
chosen: a run, Apply and Undo work on the version on show
reason: pm:answers.md "a run, Apply and Undo work on the version on show"
door: two-way
decided_by: Apoorva Ankit
date: 2026-11-10
answers: [q.every-version-editable-playbook-and-ask]
replaces: [dec.2026-11-10.no-apply-on-an-older-version-until-every-version-editable]
changes: [feat.every-version-editable.scope.playbook-and-ask, legal-document.apply-suggestion.r.apply-works-on-the-version-on-show, legal-document.apply-suggestion.r.apply-writes-into-the-live-document, legal-document.apply-suggestion.t.apply-menu, legal-document.apply-suggestion~legal-document.l.artifact, legal-document.run-playbook.r.a-run-checks-the-document-as-word-does, legal-document.run-playbook.r.a-new-version-after-a-run, legal-document.run-playbook.t.tab-off-today, legal-document.undo-suggestion.r.undo-takes-the-apply-back, legal-document.undo-suggestion.t.undo, legal-document.undo-suggestion~legal-document.l.artifact, legal-document.ask-in-pane.r.clavia-answers-from-the-document, legal-document.ask-in-pane.t.tab-off-today]
may_change_if: the PM wants the side pane to work on the newest version whatever version is on show
```

## 3. Why
Apoorva Ankit answered "9 A" on Atlas LB-542 on 2026-11-10 (comment e_6af31a50fca19c09b4c26217, replying to Sujal Aggarwal's comment e_6af318082a78505607d04675), the recommended option. It ends the interim "0B" rule. Under dec.2026-11-10.only-new-versions-get-an-editable-copy the versions already stored get no editable doc, so for them alone the older-version line of that interim rule still stands. Ask Clavia reads the version on show too, under the request's own words, "user can perform all the actions as in the latest version" (prd-work/pm/request-2026-11-10-every-version-editable.md).
