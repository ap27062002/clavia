---
id: dec.2026-12-02.a-locked-file-is-asked-for-its-password
kind: decision
title: A locked file is asked for its password, on a card of its own, and the password is kept nowhere
status: agreed
---

# A locked file is asked for its password, on a card of its own, and the password is kept nowhere

## 1. Question
A person hands the product a file they can open and we cannot, because it is locked. Do we ask them
for its password, or do we leave the file out and tell them to take the lock off and hand it to us
again? Apoorva Ankit answered this twice. On 26 November, for a Templates upload, the answer was to
leave it out. On 2 December, in her PRD of the chat flows, she reversed herself for the chat and
specified the card that asks.

## 2. Choice

```decision
id: dec.2026-12-02.a-locked-file-is-asked-for-its-password
question: A person hands us a locked file. Do we ask for its password, or leave the file out and tell them to take the lock off and add it again?
options: [never ask; the file is left out with the message that it is password protected and must be added again without one, and nothing in the chat brings it back (the answer that held from 26 November) | ask for the password on a card of its own, with a masked field outside the conversation; use it once, keep it nowhere, and hand the file back if it is not given or three tries fail]
chosen: ask for the password on a card of its own, with a masked field outside the conversation; use it once, keep it nowhere, and hand the file back if it is not given or three tries fail
reason: Apoorva Ankit reversed her own answer in her PRD of 2026-12-02, in rule 4 and in flow 59, and recorded the reversal in her open decision 2: pm:request-2026-12-02-chat-flows.md "A password is asked for only to open a file the person gave us, and is never kept." and pm:request-2026-12-02-chat-flows.md "Revised 2 December: this rule used to say never ask." and pm:request-2026-12-02-chat-flows.md "Ask for the password on its own card, use it once and never keep it; hand the file back if it is not given." Her reason for the reversal is in the same rule: a locked file is one the person may open, and without its password a batch cannot go on, while a password typed into a conversation is the thing most likely to end up in a transcript, so it goes in a field the conversation does not hold.
door: one-way
decided_by: Apoorva Ankit
date: 2026-12-02
answers: [q.chat-thread-unlock-a-locked-file-which-surfaces, q.chat-asks-cannot-do-which-surfaces-the-unlock-card-reaches, q.chat-thread-unlock-a-locked-file-which-locks-and-what-is-recorded]
changes: [chat-thread.unlock-a-locked-file.r.a-locked-file-is-asked-for-its-password, chat-thread.unlock-a-locked-file.r.not-given-or-three-tries-hands-the-file-back, chat-thread.unlock-a-locked-file.r.which-surfaces-the-card-serves, chat-thread.unlock-a-locked-file.r.which-locks-it-opens-and-what-is-recorded, chat-thread.unlock-a-locked-file.t.needs-its-password, chat-thread.unlock-a-locked-file.t.wrong-password, chat-thread.history.a-file-was-unlocked, chat-turn.say-what-it-cannot-do.r.a-locked-file-is-named-in-the-message-and-asked-for-on-its-own-card, chat-turn.say-what-it-cannot-do.t.a-locked-file-is-handed-back, legal-template.upload-sort-out-other-files.r.file-password-protected, legal-template.upload-sort-out-other-files.t.password-protected, feat.chat-unlock-a-locked-file.scope.the-templates-upload]
may_change_if: a password typed into the field is found in a transcript, a log or a store
```

## 3. Why

**One-way, because it is privacy.** It puts a field for a secret in front of people, and once a
product has asked for passwords it cannot unask: the habit is what an attacker imitates. So it is
hers and not an agent's, and the record of who decided it is her name.

**The answer it reverses is kept, not written over.** From 26 November until 2 December her answer
was that a file nobody can read is left out of a Templates upload and cannot be brought back in that
chat: `pm:request-2026-11-26-templates.md "Files that cannot be read, are password protected or are not contracts cannot be brought back."`,
with the words the person is shown being `pm:request-2026-11-26-templates.md "it is password protected. Remove the password and add it again."`
That answer is written in the book as legal-template.upload-sort-out-other-files.r.file-password-protected,
and it now carries `status: removed`: the rule, its id and both quotes above stay on its own page, so
a reader of part-3 can still see what the upload used to do with a locked file and who said so.

**So this decision carries no `replaces:`.** Her 26 November answer has no decision page of its own;
it sits under the floor decision dec.2026-10-27.pm-is-the-reference, which seventy-five rules across
the book name. Naming that in `replaces:` would say every one of those rules had ended, which is
false. The one rule it does end is named in `changes:` and carries `removed` on its own page, which
is how this book ends a single rule without ending the floor it stood on.

**How far the reversal reaches: she settled it on 2026-12-02.** Her PRD named the chat flows and
said nothing about the Templates upload, which left the same product asking on one surface and
dropping the file on another. Asked which, she said the card belongs on every surface that takes a
file, the Templates upload among them, so that a locked file is never simply dropped:
`pm:answers.md "every surface that takes a file, the templates upload included, so a locked file is never simply dropped"`.
One answer closed two questions, because the same collision had been written up twice — once on the
card (q.chat-thread-unlock-a-locked-file-which-surfaces) and once on the message that names what
cannot be read (q.chat-asks-cannot-do-which-surfaces-the-unlock-card-reaches).

**What it costs part-3.** The templates ruling of 26 November is the price, and it is paid in full:
legal-template.upload-sort-out-other-files.r.file-password-protected goes to `removed`, the words
that rule put on the screen (legal-template.upload-sort-out-other-files.t.password-protected) are no
longer said, and the upload's own example stops leaving a locked file out. Its sibling rules on that
page — a file that cannot be opened, one that does not read like a contract, one that is the same
document twice — are untouched: she answered about locks, not about unreadable files. The one thing
her answer does not reach is what the rest of an upload run does while one of its files waits at the
card, since the others are already being read and grouped by then; that is
q.templates-upload-the-rest-of-the-run-while-a-locked-file-waits, a two-way door on the templates
page.

**The second door, which locks it opens and what is recorded.** That was her open decision 17, and
she answered it on the same day:
`pm:answers.md "a password to open only, and a record of who unlocked which file and when, holding no password and erased with the conversation it belongs to"`.
Of the two kinds of lock, only the first is ours to undo, and one record is kept of each undoing.
Because that record is about a person, it has a home and an erase path written where the book's privacy checks
read them: the history row chat-thread.history.a-file-was-unlocked, which says no field of it is the
password and that it goes when its conversation goes. What a file locked only against editing gets
instead of a card is now q.chat-thread-unlock-a-locked-file-a-lock-that-only-stops-editing, an edge
door.

**What this decision does not settle.** It settles that we ask, where we ask, on which surfaces, the
one kind of lock it opens, that the value is used once and kept nowhere, what is recorded and what
erases it, and what happens when the password is not given. It does not settle who may type into the
card, what the card does while a file is opening, the words a handed-back file gets, what a file
locked only against editing is told, or what the rest of an upload run does while one of its files
waits; those are written as open questions on chat-thread.unlock-a-locked-file and
legal-template.upload-sort-out-other-files.
