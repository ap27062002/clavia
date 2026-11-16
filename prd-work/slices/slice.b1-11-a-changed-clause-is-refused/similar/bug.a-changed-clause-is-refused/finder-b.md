---
slice: slice.b1-11-a-changed-clause-is-refused
bug: bug.a-changed-clause-is-refused
finder: finder-b
angle: by thing
kind_of_miss: "an action that locates a paragraph by a fuzzy or anchor-based match and then writes new words into it has no check that the paragraph's own text still reads as it did when the write was planned, so a human edit made in between is silently overwritten"
---

| place | why it may be the same miss |
|---|---|
| legal-document.apply-suggestion.r.a-changed-clause-is-refused | The rule this bug broke on the web request page's own side too: the task names it as already checked there through fe:data/liveDoc.ts's ifRev/ifHash guard, on every POST /api/doc/<id>/ops write. Worth confirming it really is guarded for the request page's own Apply (screen.request-doc-playbook.apply), not only for Clavia's proposed edits, since both write through the same Doc API. |
| legal-document.propose-edits-by-chat.r.clavia-proposes-from-both-chats | Clavia "marks only the words that change" on the live doc from a chat reply; it opens the SAME request-page document editor (fe:clavia/chat/ProposedEditPanel.tsx "never a separate doc") the request page's own Apply uses, so it should write through the same guarded Doc API ops — worth confirming it is not a separate, unguarded write path. |
| legal-document.edit-in-place.r.with-the-clavia-pane-open-word-and-the-page-meet-in-seconds | The Word add-in's OWN live-sync writer (not the request-page apply, not the playbook Apply this bug fixed) periodically writes the page's saved changes into the open Word document, locating by two unchanged neighbour paragraphs and replacing everything between them; the rule names only "the cursor is in it" and "neighbours Word no longer has" as reasons to wait, nothing about the replaced paragraphs' own current words matching what the page's edit was computed against. |
| obj-lb-contract-review-clause.accept-suggestion.r.accept-takes-the-change | Both accept and reject locate their clause by the same kind of fuzzy word match Apply used before this fix; worth checking whether either one, once it has located the clause, acts on anything besides Word's own already-existing tracked-change objects (which would make a changed-since check unnecessary, since those objects are read fresh every time). |
| obj-lb-contract-review-clause.reject-suggestion.r.reject-drops-the-change | Both accept and reject locate their clause by the same kind of fuzzy word match Apply used before this fix; worth checking whether either one, once it has located the clause, acts on anything besides Word's own already-existing tracked-change objects (which would make a changed-since check unnecessary, since those objects are read fresh every time). |
| obj-lb-contract-review-clause.restore-original | Undo-of-an-Accept, in the Word add-in's own `accept/undoAccept` flow (a different object from `obj-lb-contract-review-clause`'s own book id, which is the web Review screen and still `ours: no-code-yet`): worth checking it has the same kind of guard this bug's fix just added for Apply/Undo of a playbook suggestion. |

