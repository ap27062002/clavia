---
slice: slice.lb-637-playbook-chat-editors
round: 2
status: done
checked: [obj-lb-playbook.lb-playbook-archive-archive~chat-thread.l.playbook, obj-lb-playbook-clause.remove~obj-lb-contract-review-clause.l.playbook-clause, canvas.close~canvas.l.request-draft, obj-lb-playbook-clause.edit~obj-lb-playbook-clause.history.none, canvas.close~canvas.history.none, obj-lb-playbook.rename.k.chat-editor-renames, canvas.open-playbook.k.chat-rights-unknown, obj-lb-playbook-clause.edit.k.same-time]
skill_version: git:a264ba28 files:829bc25f
---

# Case review: slice.lb-637-playbook-chat-editors, round 2

Rows checked: 8 (round 1's `checked:` list, all still in cases.md; the two rows the decider changed, `obj-lb-playbook.rename.k.chat-editor-renames` and `obj-lb-playbook.lb-playbook-archive-archive~chat-thread.l.playbook`, are in it). One-way rows checked: 0 (cases.md still has no one-way row and no "no one is part way through" line).

Rows that hold, with what was read:
- `obj-lb-playbook.rename.k.chat-editor-renames` (rewritten): holds. The new reason matches the code: fe:clavia/playbooks/playbookTitleMenu.ts "if (!s.mine) return [...(restoreVersion" gives a non-owner only Restore version and Delete, so the title menu's Rename is the owner's; fe:clavia/artifact/viewers/PlaybookArtifact.tsx "const latest = owner && current === last" with `owner = canEdit(row, me.userId, chat.rights)` makes `editable` true for a chat Admin or Contributor on the newest, unarchived version, so the header shows "<NameField pb={pb} onRename={rename}" when no title menu is drawn, and fe:clavia/playbooks/PlaybookView.tsx "<SheetTitle name={pb.name} rename={(to) => change((p) => void (p.name = to))} />" is editable on the latest. It agrees with the decided rule (book:part-2-playbooks/obj-lb-playbook/00-about.md "edit the playbook: its clauses, sections, name and description") and with the proof, which forbids Rename only in the title menu (book:proofs.md "Cara sees no Publish, no Rename and no Versions in the title menu"). rename.md's owner-only sentence is a `status: today` rule describing UAT's automation, sent to slice.obj-lb-playbook-rename, which exists. A Contributor renaming on UAT gets the rename-failed toast until QA's edit automation moves; the book already names that gap ("UAT's copies still let the owner alone"). Small: a non-owner editor who is also a deleter sees the title button (Delete only) instead of the name field in the full header, and renames on the sheet title; the reason's "its own title" covers it.
- `obj-lb-playbook.lb-playbook-archive-archive~chat-thread.l.playbook` (rewritten): holds; the reason now names everyone the chat opens for, including a Commenter, read only.
- `obj-lb-playbook-clause.remove~obj-lb-contract-review-clause.l.playbook-clause`: holds, unchanged since round 1.
- `canvas.close~canvas.l.request-draft`: holds; fe:clavia/artifact/artifactStore.ts "close: () => set({ open: null, expanded: false })".
- `obj-lb-playbook-clause.edit~obj-lb-playbook-clause.history.none`: holds; the saved export be:entities/WORKFLOW_DEFINITION/6ae9162c9be7ac5b0797fb4b_3.json still has no history, activity or audit write.
- `canvas.close~canvas.history.none`: holds; book:part-1-chat/canvas/00-about.md "not one of the six writes a history, audit, log or activity row anywhere".
- `canvas.open-playbook.k.chat-rights-unknown`: holds against the branch's code: fe:data/chatShare.ts "the platform refused: no rights from it" returns no rights object, and fe:data/chatShare.ts "the grants could not be read: they open the chat, and edit nothing" gives `canSend: false, canComment: false`, as the reason says.
- `obj-lb-playbook-clause.edit.k.same-time`: holds; fe:clavia/playbooks/usePlaybookEditor.ts "so only what actually changed is sent".

## Findings
| id | row id | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| r1.01 | obj-lb-playbook.rename.k.chat-editor-renames | wrong-fact | Round 1: the reason said a chat Admin or Contributor "gets no Rename here", while the title field is editable for any editor. Re-read: the row now says they rename by typing in the title and only the title menu's Rename item stays the owner's, which matches fe:clavia/playbooks/playbookTitleMenu.ts "if (!s.mine) return [...(restoreVersion" and fe:clavia/artifact/viewers/PlaybookArtifact.tsx "const latest = owner && current === last"; slice:today.md t.07 was rewritten to match ("may still type a new name in the playbook's own title"). The hard-parts text round 1 named is still stale: see r2.01. | yes | fixed |
| r1.02 | obj-lb-playbook.lb-playbook-archive-archive~chat-thread.l.playbook | unclear | Round 1: the reason named who edits, not who opens the chat. Re-read: slice:cases.md "a Commenter or anyone else it is shared with, read only". | no | fixed |
| r2.01 | obj-lb-playbook.rename.k.chat-editor-renames | unclear | outside sample (brother of r1.01, not a cases row): slice:hard-parts.md "t.07 keeps rename the owner's" and "the screens keep Rename and Versions the owner's" still say Rename is the owner's alone, while the fixed row and t.07 say a chat editor renames in the title and only the title menu's Rename item is the owner's. Also slice:decisions-review.md rv1.02 says the row "keeps Rename the owner's". The hard part's reason should say the menu item, not renaming. | no | open |
