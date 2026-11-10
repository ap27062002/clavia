---
slice: slice.legal-document-doc-playbook-ask
round: 2
status: done
skill_version: git:none files:e3b0c442
---

# Case review, round 2: slice.legal-document-doc-playbook-ask

- Rows checked: 9 of 9 (all 6 one-way rows, the 1 sampled other row, and the 2 other rows the decider changed).
- One-way rows checked: 6 of 6: legal-document.run-playbook~legal-document.l.contract, legal-document.apply-suggestion~legal-document.l.artifact, legal-document.undo-suggestion~legal-document.l.artifact, legal-document.apply-suggestion.k.approval-waiting, legal-document.undo-suggestion.k.comment-has-replies, legal-document.ask-in-pane.k.chat-after-delete.
- Other rows, numbered in file order from section 3 to section 7: 1 legal-document.run-playbook.k.two-panes-one-contract, 2 legal-document.apply-suggestion.k.part-written, 3 legal-document.apply-suggestion.k.word-session-open. There are 3, so the every-5th sample (5, 10, ...) is empty; the reviewer takes at least one, the last. Sampled ids: legal-document.apply-suggestion.k.word-session-open.
- Rows the decider changed since round 1, checked again: legal-document.apply-suggestion~legal-document.l.artifact (r1.01), legal-document.apply-suggestion.k.part-written (r1.02), legal-document.run-playbook.k.two-panes-one-contract (r1.03).
- Read for this round: review-cases-round-1.md, cases.md, hard-parts.md (hp.apply-on-an-older-version, hp.clause-spans-several-paragraphs, hp.two-runs-write-one-contract, hp.run-contracts-outlive-document-delete); book pages apply-suggestion.md, undo-suggestion.md (its only working-tree change is a code-quote path), run-playbook.md, edit-in-place.md, ask-in-pane.md, 00-about.md (legal-document.keep.for-ever), legal-request/delete.md; decisions dec.2026-11-10.one-run-at-a-time-in-a-pane, dec.2026-11-10.document-ask-chats-stay-out-of-history, dec.2026-10-28.delete-is-a-hard-delete; code fe:data/liveDoc.ts. The 0B answer was read from `origin/book/lb-542-round4` (open PR #453, dec.2026-11-10.no-apply-on-an-older-version-until-every-version-editable); it is not in this worktree's book.
- Rows that hold: every one-way row. Each cited rule or decision exists and says what the reason says. The three unknown one-way rows each have an open, one-way question in section 8 with `default_if_no_answer: wait`, and none is sent to anyone. legal-document.apply-suggestion.k.word-session-open holds: book:part-4-requests/legal-document/edit-in-place.md "keep it editable on the request page too, both at once".

## Round 1 fixes
- r1.01 fixed. The reason no longer states the 0B answer as a book fact. It says keep holds under either option of q.legal-document-apply-suggestion-older-version-until-every-version-editable, and names PR #453 as pending. That question is still `status: open` in book:part-4-requests/legal-document/apply-suggestion.md, and both its options either write the same live doc (same id, no version added) or write nothing, so keep holds. Re-check the row when #453 merges.
- r1.02 fixed. The row is now `unknown` and names q.legal-document-apply-suggestion-part-written, which asks what the card and the live doc show when a take-back is refused. hp.clause-spans-several-paragraphs now has the proof "taking back the paragraphs that landed is refused with the changed-since line and overwrites nothing when someone typed in one of them since". The door two-way holds: the question is about what a card shows and what stays in the live doc after a refused write. It changes no stored shape, sends nothing, deletes nothing and moves nobody part way.

## Findings
| id | row id | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| r1.01 | legal-document.apply-suggestion~legal-document.l.artifact | wrong-fact | Fixed in round 2. slice:cases.md "keep holds under either option of q.legal-document-apply-suggestion-older-version-until-every-version-editable"; the book question is still open: book:part-4-requests/legal-document/apply-suggestion.md "Apply is not refused on an older version". | yes | fixed |
| r1.02 | legal-document.apply-suggestion.k.part-written | wrong-answer | Fixed in round 2. The row is now unknown with a question: slice:cases.md "no book rule says what the card and the live doc show then"; the take-back case is in the proof: slice:hard-parts.md "taking back the paragraphs that landed is refused with the changed-since line". | yes | fixed |
| r1.03 | legal-document.run-playbook.k.two-panes-one-contract | unclear | Fixed in round 2. The reason now names the two-first-runs case: slice:cases.md "two first runs started at once in two tabs must not each make a contract"; the proof has it: slice:hard-parts.md "two first runs started at once in two tabs leave one contract". Whether the automation can hold this is still o.02 and a proof, not a rule. | no | fixed |
| r1.04 | legal-document.undo-suggestion~legal-document.l.artifact | unclear | Still open. The reason still does not say whether Undo is on or off while an older version is on show, and the book's undo page says nothing of an older version. slice:cases.md "an undo takes the applied words back out of the same live doc, which keeps its id". keep holds either way. | no | open |
| r1.05 | legal-document.run-playbook~legal-document.l.contract | unclear | Still open. The proof of hp.run-contracts-outlive-document-delete covers a delete after the runs, not a run that finishes after its document's delete: slice:hard-parts.md "a document deleted after runs by two readers on two playbooks leaves no OBJ_lb_contract". keep on the document's contract column still holds. | no | open |
