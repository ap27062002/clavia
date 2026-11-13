---
slice: slice.lb-637-playbook-chat-editors
round: 1
status: done
checked: [obj-lb-playbook.lb-playbook-archive-archive~chat-thread.l.playbook, obj-lb-playbook-clause.remove~obj-lb-contract-review-clause.l.playbook-clause, canvas.close~canvas.l.request-draft, obj-lb-playbook-clause.edit~obj-lb-playbook-clause.history.none, canvas.close~canvas.history.none, obj-lb-playbook.rename.k.chat-editor-renames, canvas.open-playbook.k.chat-rights-unknown, obj-lb-playbook-clause.edit.k.same-time]
---

# Case review: slice.lb-637-playbook-chat-editors, round 1

Rows checked: 8 (6 in the every-5th sample of 32 other rows, numbers 5, 10, 15, 20, 25, 30; 2 more as brothers of the blocking finding on row 30, in section 7). One-way rows checked: 0 (cases.md has no one-way row and no "no one is part way through" line).

Rows that hold, with what was read:
- `obj-lb-playbook.lb-playbook-archive-archive~chat-thread.l.playbook` (5): holds; see r1.02 for a wording gap.
- `obj-lb-playbook-clause.remove~obj-lb-contract-review-clause.l.playbook-clause` (10): holds. The rule says "an editor deletes"; after LB-637 a chat Contributor is an editor and the same keep applies. The FK finding `f.review-clause-fk-blocks-clause-delete` is unchanged by this slice.
- `canvas.close~canvas.l.request-draft` (15): holds. fe:clavia/artifact/artifactStore.ts "close: () => set({ open: null, expanded: false })".
- `obj-lb-playbook-clause.edit~obj-lb-playbook-clause.history.none` (20): holds for the saved export: be:entities/WORKFLOW_DEFINITION/6ae9162c9be7ac5b0797fb4b_3.json writes no history, activity or audit row. QA's changed edit automation is not exported (hp.saved-automations-are-owner-only), so its proof should also show no history row is written there.
- `canvas.close~canvas.history.none` (25): holds.
- `canvas.open-playbook.k.chat-rights-unknown` (brother): holds. fe:data/chatShare.ts "a chat they cannot open, or a read the platform refused: no rights from it" returns `rights: undefined` before the all-false object, so the all-false object reaches only a person the platform let open the chat.
- `obj-lb-playbook-clause.edit.k.same-time` (brother): holds; fe:clavia/playbooks/usePlaybookEditor.ts "so only what actually changed is sent".

## Findings
| id | row id | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| r1.01 | obj-lb-playbook.rename.k.chat-editor-renames | wrong-fact | The reason says a chat Admin or Contributor "gets no Rename here" because Rename stays the owner's (t.07), quoting `mine`. But `mine` gates only Publish, Versions and Delete. Rename follows `editable`, which follows `owner` = canEdit with the chat rights: fe:clavia/artifact/viewers/PlaybookArtifact.tsx "const editable = latest && !archived" and fe:clavia/playbooks/playbookTitleMenu.ts "...(s.editable ? (['rename'] as const) : [])," and the sheet title is editable for any editor, fe:clavia/playbooks/PlaybookView.tsx "<SheetTitle name={pb.name} rename={(to) => change((p) => void (p.name = to))} />". Its save sends `op: 'rename'` through the playbook edit automation, which on QA now accepts a Contributor (slice:finders/book.md "QA's edit automation, which carries rename, accepts a Contributor"). So after the change a chat Contributor does rename, on the title menu, the header field and the sheet title, while book:part-2-playbooks/obj-lb-playbook/rename.md "refuses anyone but the owner" and the list row Rename is the owner's by the 2026-11-04 PM decision. The answer `keep` with no question hides a live conflict: who renames is open between the editors rule (names the name), rename.md (owner only) and the code (any editor). Either the row becomes `unknown` with a question, or the slice changes the code to hide Rename from non-owners. Outside sample, same fault: slice:today.md "Publish, Rename and Versions stay the owner's, whoever else may edit." (t.07) and slice:hard-parts.md "the screens keep Rename and Versions the owner's" are wrong for Rename and need fixing with this row. | yes | open |
| r1.02 | obj-lb-playbook.lb-playbook-archive-archive~chat-thread.l.playbook | unclear | The reason says the chat "still opens for an editor, who after LB-637 is the owner or an Admin or a Contributor". After the change it also opens, read only, for a Commenter and anyone else the chat is shared with (slice:chg.md "a Commenter sees the playbook and the chat, read only, and can comment"), and on an archived playbook nobody edits (fe:clavia/artifact/viewers/PlaybookArtifact.tsx "const editable = latest && !archived"). The `keep` holds; the reason should name who opens the chat, not who edits. | no | open |
