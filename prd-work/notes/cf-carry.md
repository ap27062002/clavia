# cf-carry — four PM answers of 2026-12-02 carried into the book

Branch `book/chat-flows-58`. Apoorva Ankit answered five rows at the end of `prd-work/pm/answers.md`
on 2026-12-02 (two rows carry one answer). Every quote below was verified with `grep -F` and by
`check.py --changed` (K47 block 0).

## Rules whose status changed

| rule | was | now | under |
|---|---|---|---|
| chat-thread.unlock-a-locked-file.r.which-surfaces-the-card-serves | unknown | decided | dec.2026-12-02.a-locked-file-is-asked-for-its-password |
| chat-thread.unlock-a-locked-file.r.which-locks-it-opens-and-what-is-recorded | unknown | decided | dec.2026-12-02.a-locked-file-is-asked-for-its-password |
| chat-turn.say-what-it-cannot-do.r.a-locked-file-is-named-in-the-message-and-asked-for-on-its-own-card | unknown | decided | dec.2026-12-02.a-locked-file-is-asked-for-its-password |
| legal-template.upload-sort-out-other-files.r.file-password-protected | decided | **removed** | kept under dec.2026-10-27.pm-is-the-reference for its history |
| chat-thread.summarise-every-open-request.r.a-note-is-offered-and-nothing-is-sent | conflict | decided | dec.2026-12-02.the-summary-note-is-drafted-and-never-sent (new) |
| chat-thread.take-a-correction.r.a-correction-holds-for-the-notes-after-this-one | unknown | decided | dec.2026-12-02.a-remembered-habit-is-kept-and-cleared-on-a-screen-that-exists (new) |

No rule became `today`: nothing of the chat flows is built (K48 block 0).

## Questions answered

| question | door | answer row |
|---|---|---|
| q.chat-thread-unlock-a-locked-file-which-surfaces | one-way | pm:answers.md "every surface that takes a file, the templates upload included, so a locked file is never simply dropped" |
| q.chat-asks-cannot-do-which-surfaces-the-unlock-card-reaches | one-way | the same row (one answer settles both) |
| q.chat-thread-unlock-a-locked-file-which-locks-and-what-is-recorded | one-way | pm:answers.md "a password to open only, and a record of who unlocked which file and when, holding no password and erased with the conversation it belongs to" |
| q.chat-thread-summarise-every-open-request-does-the-note-send | one-way | pm:answers.md "that is to explain the flow just that the user can ask this to request" |
| q.chat-thread-where-a-remembered-habit-or-correction-is-kept | one-way | pm:answers.md "kept we have a screen for that already" |

## Questions opened

| question | door | level | who | where |
|---|---|---|---|---|
| q.templates-upload-the-rest-of-the-run-while-a-locked-file-waits | two-way | main | [product] | part-3-templates/legal-template/upload-sort-out-other-files.md |
| q.chat-thread-unlock-a-locked-file-a-lock-that-only-stops-editing | two-way | edge | [product] | part-1-chat/chat-thread/unlock-a-locked-file.md |
| q.chat-thread-a-remembered-habit-into-the-instructions-box-or-beside-it | one-way (`default_if_no_answer: wait`) | main | [product] | part-1-chat/chat-thread/read-my-habits.md |

## Decision pages

- `dec.2026-12-02.a-locked-file-is-asked-for-its-password` — updated: `answers:` gained the three
  unlock question ids, `changes:` gained twelve rows, and its prose now records that she settled the
  surfaces on 2026-12-02 and what that costs part-3.
- `dec.2026-12-02.the-summary-note-is-drafted-and-never-sent` — new, `decided_by: Apoorva Ankit`.
- `dec.2026-12-02.a-remembered-habit-is-kept-and-cleared-on-a-screen-that-exists` — new,
  `decided_by: Apoorva Ankit`.

Both new pages were written because carry-in step 4 asks a one-way door for a decision page; the
brief named neither, so if the caller wanted those two rules under
`dec.2026-10-27.pm-is-the-reference` instead, that is a one-line change on each rule.

## Change note rows owed (nothing in `prd/changes/` was touched)

A change note for this carry-in owes, as `changed`:

- chat-thread.unlock-a-locked-file.r.which-surfaces-the-card-serves
- chat-thread.unlock-a-locked-file.r.which-locks-it-opens-and-what-is-recorded
- chat-thread.unlock-a-locked-file.x.a-locked-file-in-a-templates-upload
- chat-thread.unlock-a-locked-file.x.a-file-that-is-locked-only-for-editing
- chat-turn.say-what-it-cannot-do.r.a-locked-file-is-named-in-the-message-and-asked-for-on-its-own-card
- chat-turn.say-what-it-cannot-do.t.a-locked-file-is-handed-back
- legal-template.upload-sort-out-other-files.r.file-password-protected (to `removed`)
- legal-template.upload-sort-out-other-files.t.password-protected (repointed)
- legal-template.upload-sort-out-other-files.x.a-memo-and-a-locked-file
- chat-thread.history.none
- chat-thread.keep.until-the-page-reloads
- chat-thread.summarise-every-open-request.r.a-note-is-offered-and-nothing-is-sent
- chat-thread.summarise-every-open-request.t.the-note-pill
- chat-thread.take-a-correction.r.a-correction-holds-for-the-notes-after-this-one
- chat-thread.take-a-correction.x.the-next-note-still-leaves-the-call-out
- chat-thread.take-a-correction.k.where-a-remembered-value-is-kept
- chat-thread.read-my-habits.k.where-a-remembered-value-is-kept
- feat.chat-unlock-a-locked-file.scope.the-templates-upload (out → in)
- feat.chat-unlock-a-locked-file.scope.a-lock-that-only-stops-editing (reason repointed)
- feat.chat-the-note.scope.a-kept-profile-of-how-somebody-writes (out → in)

and as `added`: chat-thread.history.a-file-was-unlocked,
chat-thread.unlock-a-locked-file.k.a-lock-that-only-stops-editing,
legal-template.upload-sort-out-other-files.k.the-rest-of-the-run-while-a-locked-file-waits, the
three new questions, and the two new decision pages.

## Rows outside my reach that this carry-in makes stale

- `prd/proofs.md`, row `proof.upload-files-that-cannot-be-used-make-nothing`: it `proves`
  legal-template.upload-sort-out-other-files.r.file-password-protected, which is now removed, and
  its expectation still asserts the words "it is password protected. Remove the password and add it
  again." A proof row for the unlock card on a Templates upload is owed in its place. I did not
  touch proofs.md.
- `prd/generated/` and `prd/answers/` are stale for every page below until `build.py` runs. K36 is
  skipped in a narrow check run.
- `prd/changes/open/chg.2026-11-26.templates-feature.md` and
  `prd/changes/done/chg.2026-11-29.split-upload.md` name the removed rule in their row tables. Both
  are history of how it got there and were left alone.

## Judgement calls (read, not given)

1. **`writes_history` on chat-thread.unlock-a-locked-file is still `[]`** while the new history row
   chat-thread.history.a-file-was-unlocked names that action. Filling it would need a history-kind
   list for part-1-chat, which this carry-in has no answer for. The row's `record written` cell
   therefore avoids the words *audit* and *activity*, so K59 does not ask for the kind ids. If the
   record is later given its own kind, the key and `chat-thread.history.none` both change.
2. **chat-thread.history.none** kept its id and its `n/a:` start, with a clause naming the one
   exception, rather than being rewritten. Two rows, one saying "no history row is written" and one
   writing it, would have contradicted each other.
3. **The erase path** was written in three places the checks read: the `kept for` cell of the new
   history row, one sentence in chat-thread.keep.until-the-page-reloads, and the rule sentence
   itself. No row says the password is in the record; each sentence that mentions the record also
   says what is not in it, which is what K61 reads.
4. **Two feature scope rows flipped `out` → `in`**
   (feat.chat-unlock-a-locked-file.scope.the-templates-upload,
   feat.chat-the-note.scope.a-kept-profile-of-how-somebody-writes). Her answers put both areas in
   scope; leaving them `out` would have left the features saying the opposite of the rules. The row
   ids were kept so the decision pages' `changes:` lists still resolve.
5. **The example legal-template.upload-sort-out-other-files.x.a-memo-and-a-locked-file** was
   repointed from the removed rule to chat-thread.unlock-a-locked-file.r.which-surfaces-the-card-serves
   (and that rule's `examples:` lists it back, K22). The removed rule now has `examples: []`, which
   a removed rule is allowed.
6. **q.chat-thread-a-remembered-habit-into-the-instructions-box-or-beside-it is one-way and open
   while the rule it sits beside is `decided`.** The rule does not name it in `questions:`, because
   K51 refuses that; the case rows of both pages carry it instead.
