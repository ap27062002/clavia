---
id: chg.2026-12-02.lb-1979-the-name-beside-the-chat-settles-and-two-comments
kind: change
title: The name beside the chat settles on a switch to another window, the playbook's header keeps its own way, and both Comment buttons stay (LB-1979)
slice: slice.legal-template-update
status: open
---

# The name beside the chat settles on a switch to another window, the playbook's header keeps its own way, and both Comment buttons stay (LB-1979)

## 1. Why
Atlas LB-1979 built the template's name in the header of the template beside its conversation
(screen.template-page.beside-name). Its build found two cases the book did not state, and Vinay Khatri
answered both on 2026-12-02 (prd-work/pm/request-2026-12-02-template-beside-chat-rename-answers.md
"Q1 -> 1" and "Q2 -> 2"), and answered the open question on the two Comment buttons the same day
("keep both"). This note records the three rows the answers add or change, and the two proof rows
written for the two rule rows.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-template.update.r.switching-window-keeps-the-name | added | part-3-templates/legal-template/update.md | a switch to another window while the name is being typed leaves the name as it was and saves nothing |
| legal-template.update.x.grace-switches-window-mid-name | added | part-3-templates/legal-template/update.md | the example of that rule |
| obj-lb-playbook.rename.t.header-saving | added | part-2-playbooks/obj-lb-playbook/rename.md | the playbook's own header keeps Saving… while it writes and says no Renamed |
| q.chat-thread-template-thread-two-comment-buttons | changed | part-1-chat/chat-thread/template-thread.md | answered: keep both Comment buttons |
| screen.thread-screen.comment | changed | screens/part-1-chat.md | it stays beside the template's own Comment while a template is open beside the chat |
| dec.2026-12-02.switching-window-leaves-the-name-as-it-was | added | decisions/dec.2026-12-02.switching-window-leaves-the-name-as-it-was.md | new |
| dec.2026-12-02.the-playbooks-header-keeps-its-own-rename-way | added | decisions/dec.2026-12-02.the-playbooks-header-keeps-its-own-rename-way.md | new |
| dec.2026-12-02.a-templates-chat-keeps-both-comment-buttons | added | decisions/dec.2026-12-02.a-templates-chat-keeps-both-comment-buttons.md | new |
| proof.tp-a-switch-to-another-window-leaves-the-name-beside-the-chat-as-it-was | added | proofs.md | the proof row of the new rule |
| proof.playbook-header-keeps-its-own-rename-way | added | proofs.md | the proof row of the playbook header's own way |

## 3. New and changed rows in full

Each row is written in full on its page; this note names them.

```change
id: chg.2026-12-02.lb-1979-the-name-beside-the-chat-settles-and-two-comments
why: the build of screen.template-page.beside-name found two cases the book did not state, and the open question on the two Comment buttons was answered; Vinay Khatri answered all three on 2026-12-02
decisions: [dec.2026-12-02.switching-window-leaves-the-name-as-it-was, dec.2026-12-02.the-playbooks-header-keeps-its-own-rename-way, dec.2026-12-02.a-templates-chat-keeps-both-comment-buttons]
added: [legal-template.update.r.switching-window-keeps-the-name, legal-template.update.x.grace-switches-window-mid-name, obj-lb-playbook.rename.t.header-saving, dec.2026-12-02.switching-window-leaves-the-name-as-it-was, dec.2026-12-02.the-playbooks-header-keeps-its-own-rename-way, dec.2026-12-02.a-templates-chat-keeps-both-comment-buttons, proof.tp-a-switch-to-another-window-leaves-the-name-beside-the-chat-as-it-was, proof.playbook-header-keeps-its-own-rename-way]
changed: [q.chat-thread-template-thread-two-comment-buttons, screen.thread-screen.comment]
removed: []
```

### part-3-templates/legal-template/update.md, 2. Rules

#### legal-template.update.r.switching-window-keeps-the-name · A switch to another window leaves the name as it was
**While** the name in the header of the template beside its conversation is being typed and the person switches to another window, so the field loses the focus without a press on the page, **the system shall** leave the name as it was and save nothing, and the words already typed **shall** be in the field again when the person comes back.

### part-2-playbooks/obj-lb-playbook/rename.md, 7. Screen text that must match

| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| obj-lb-playbook.rename.t.header-saving | screen.playbook-artifact.name | Saving… while the rename writes, then the new name, with no Renamed | the header's own write mark stands for a rename as it does for every other save of the playbook, so a second word for the rename alone would say the same thing twice on one control | obj-lb-playbook.rename.r.rename-writes-the-name | n/a: no code yet |
