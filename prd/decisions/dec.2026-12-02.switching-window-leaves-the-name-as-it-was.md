---
id: dec.2026-12-02.switching-window-leaves-the-name-as-it-was
kind: decision
title: A name being typed beside a chat is left as it was when another window takes the focus
status: agreed
---

# A name being typed beside a chat is left as it was when another window takes the focus

## 1. Question
The template's name in the header of the template beside its conversation is typed over to rename it
(screen.template-page.beside-name). What happens when the person is mid-typing and another window takes
the focus, so nothing on the page was pressed? Vinay Khatri answered it on Atlas LB-1979 on 2026-12-02.

## 2. Choice

```decision
id: dec.2026-12-02.switching-window-leaves-the-name-as-it-was
question: While the name in the header of the template beside its conversation is being typed, does a switch to another window keep the typed name and say Renamed, or leave the name as it was?
options: [leave the name as it was and save nothing, as the playbook's name field does | keep the typed name and say Renamed]
chosen: leave the name as it was and save nothing, as the playbook's name field does
reason: pm:request-2026-12-02-template-beside-chat-rename-answers.md "leave the name as it was and save nothing, as the playbook's name field does"
door: two-way
decided_by: Vinay Khatri
date: 2026-12-02
answers: []
changes: [legal-template.update.r.switching-window-keeps-the-name, legal-template.update.x.grace-switches-window-mid-name]
may_change_if: people report losing a half-typed name when they switch windows
```

## 3. Why
A switch to another window is not a press on the page, so it must not settle the field: the name stays
as it was, nothing is saved, and the words already typed are still in the field when the person comes
back. The playbook's own name field already treats a lost focus this way
(fe:clavia/artifact/viewers/PlaybookArtifact.tsx "if (!document.hasFocus()) return"), so the template
copies it. Two-way: how one field settles, with nothing stored differently and no permission changed.
