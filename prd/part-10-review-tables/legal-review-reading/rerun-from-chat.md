---
id: legal-review-reading.rerun-from-chat
kind: action
thing: legal-review-reading
verb: create
title: Ask Clavia in the table's chat to re-run a column, a row or one answer
feature: feat.review-table-chat-changes.scope.rerun
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.composer.send]
started_by: []
touches: [legal-review-reading.l.table, legal-review-reading.l.columns, legal-review-reading.l.rows, legal-review-reading.l.started-by]
writes_fields: [legal-review-reading.f.table, legal-review-reading.f.kind, legal-review-reading.f.columns, legal-review-reading.f.rows, legal-review-reading.f.state, legal-review-reading.f.started-by, legal-review-reading.f.read, legal-review-reading.f.total, legal-review-reading.f.changed, legal-review-reading.f.to-choose, legal-review-reading.f.reread-verified]
writes_history: []
edits_kinds: []
reads: [legal-review-table, legal-review-column, legal-review-row, legal-review-answer, legal-review-chat]
ours: no-code-yet
status: draft
old_ids: []
---

# Ask Clavia in the table's chat to re-run a column, a row or one answer

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-review-reading-rerun-from-chat.md](../../answers/legal-review-reading-rerun-from-chat.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
In the chat beside a table, a person asks Clavia to read part of it again: re-run <column>, read the Brightline
row again, re-read the notice period for Kestrel. It is message kind 6 of B6, a column change (kinds-review-table-message.md).
Clavia always asks first, on the confirm card of part-1's question card (conv.review-table-chat.r.every-choice-uses-the-existing-question-card;
the confirm card row of kinds-review-table-card.md); on Re-run it starts the same re-run reading as the table's own controls
(legal-review-reading.start, kind rerun-column or rerun-row), shows the reading row, and ends with the outcome in
the chat and the box in the toolbar. One answer is read again in place by legal-review-answer.rerun-one. The
re-run the card after an instruction offers is legal-review-reading.rerun-after-an-instruction. Nothing of it is
built (`ours: no-code-yet`).

## 2. Rules

#### legal-review-reading.rerun-from-chat.r.the-confirm-card-then-the-reading · The confirm card, then the reading and its outcome
**When** a person who may re-run asks in the chat to re-run a column, a row or one answer, **the system shall** have Clavia show the confirm card Re-run <Column>? with N answers will be read again. Verified and edited answers that read differently will wait for you to accept or reject., Re-run and Cancel; and on Re-run, start the re-run reading, show the reading row, and end with Re-ran <Column> · 3 changed · 1 to choose. in the chat and the same box in the toolbar.

```rule
id: legal-review-reading.rerun-from-chat.r.the-confirm-card-then-the-reading
ears: event
uses: [legal-review-table.c.may-use-the-chat, legal-review-reading.f.kind, legal-review-reading.f.columns, legal-review-reading.f.rows, legal-review-reading.f.started-by, legal-review-reading.f.changed, legal-review-reading.f.to-choose, legal-review-reading.f.read, legal-review-reading.f.total]
cases: []
states: [legal-review-reading.s.running, legal-review-reading.s.done]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-reading.rerun-from-chat.x.grace-reruns-notice-period]
sources:
  - pm:request-2026-11-30-review-tables.md "Then the reading row, and the outcome: "
  - pm:request-2026-11-30-review-tables.md "The same box shows in the toolbar with **Show changed** and **Dismiss** (A15.6)."
  - pm:request-2026-11-30-review-tables.md "N answers will be read again. Verified and edited answers that read differently will wait for you to accept or reject."
```

A column is re-run for every row, a row for every column (legal-review-reading.rerun.r.rerun-column-reads-every-answer-of-the-column,
legal-review-reading.rerun.r.rerun-row-reads-every-column-for-the-row); one answer is read again in place with no
message (legal-review-answer.rerun-one.r.reads-again-in-place-with-no-message). A column the table doesn't have is
legal-review-column.change-from-chat.r.unknown-column-cant-find-column-called.

#### legal-review-reading.rerun-from-chat.r.chat-re-run-always-after-confirm · A chat re-run always waits for the card's Re-run
**If** the person has not pressed Re-run on the confirm card, **then the system shall** read nothing again: Clavia never starts a re-run from a message alone, and Cancel leaves every answer as it was.

```rule
id: legal-review-reading.rerun-from-chat.r.chat-re-run-always-after-confirm
ears: unwanted
uses: [legal-review-reading.f.state]
cases: [confirm-first]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-reading.rerun-from-chat.x.matt-cancels, legal-review-reading.rerun-from-chat.x.grace-reruns-notice-period]
sources:
  - pm:request-2026-11-30-review-tables.md "By chat as B6.6 (Re-run), always after the confirm card."
  - pm:request-2026-11-30-review-tables.md "Bulk edit, re-run, re-run after an instruction, changing a column's prompt or type"
```

The re-run changes answers, so it is the confirm-first kind of chat change (the changes-answers row of
kinds-review-chat-change.md).

#### legal-review-reading.rerun-from-chat.r.outcomes-same-answer-stays-changed-unverified · The outcomes are the re-run's, and the choice is the person's
**When** a chat re-run reads an answer, **the system shall** give it the same outcome as any re-run (legal-review-answer.reread), and leave every Accept and Reject to a person: Clavia never accepts or rejects a re-run's reading for them.

```rule
id: legal-review-reading.rerun-from-chat.r.outcomes-same-answer-stays-changed-unverified
ears: event
uses: [legal-review-answer.f.waiting-reading, legal-review-answer.f.rerun-outcome]
cases: []
states: [legal-review-reading.s.running]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-reading.rerun-from-chat.x.grace-reruns-notice-period]
sources:
  - pm:request-2026-11-30-review-tables.md "a verified or hand-edited answer that reads differently waits for the person's **Accept** or **Reject**. Clavia never accepts or rejects for them."
```

Asked to accept or reject, Clavia points to the card (legal-review-chat.point-to-the-control.r.accept-or-reject-is-the-persons).

#### legal-review-reading.rerun-from-chat.r.re-read-verified-ones-too-said · Re-read the verified ones too replaces them, after the card says so
**When** the person asks to re-read the verified ones too, **the system shall** add N verified answers will be replaced and need verifying again. to the confirm card, and on Re-run replace those verified answers outright with the new reading, Not yet verified, instead of letting them wait.

```rule
id: legal-review-reading.rerun-from-chat.r.re-read-verified-ones-too-said
ears: event
uses: [legal-review-reading.f.reread-verified, legal-review-answer.f.review-state]
cases: []
states: [legal-review-reading.s.running]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-reading.rerun-from-chat.x.grace-reruns-notice-period]
sources:
  - pm:request-2026-11-30-review-tables.md " (said, or ticked in Edit column) replaces verified answers outright, after the confirm card says so: "
  - pm:request-2026-11-30-review-tables.md "N verified answers will be replaced and need verifying again."
```

An answer edited by hand is verified by that edit (legal-review-answer.edit), so while it stays verified it is
replaced too. The tick in Edit question is legal-review-column.edit.r.reread-the-verified-answers-too.

#### legal-review-reading.rerun-from-chat.r.who-may-rerun-from-chat · Who may re-run from the chat
**If** a person who may not re-run asks for it (a Review person beyond one answer of their own rows, or anyone while the table is archived), **then the system shall** have Clavia read nothing and say who can, in the words of conv.review-table-chat for that role; the server refuses the call.

```rule
id: legal-review-reading.rerun-from-chat.r.who-may-rerun-from-chat
ears: unwanted
uses: [legal-review-table.c.may-change-columns, legal-review-table.c.may-review-the-row, legal-review-table.c.is-read-only, legal-review-reading.f.started-by]
cases: [who-may, server-check]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-reading.rerun-from-chat.x.lena-asks-for-a-column, legal-review-reading.rerun-from-chat.x.lena-reruns-her-own-answer]
sources:
  - pm:request-2026-11-30-review-tables.md "Owner, Edit, Legal Admin. Others: "
  - pm:request-2026-11-30-review-tables.md "A Review person may re-run one of their own answers this way."
```

The words are conv.review-table-chat.x.not-allowed-by-role (Only people who can edit this table can change its
columns. <Owner> or someone with Edit can.), conv.review-table-chat.x.review-beyond-own-rows for a Review person
asking beyond their rows, and conv.review-table-chat.x.archived-restore-it-to-change-it for an archived table.
View has no chat (conv.review-table-chat.r.view-no-chat).

## 3. Examples

```example
id: legal-review-reading.rerun-from-chat.x.grace-reruns-notice-period
rules: [legal-review-reading.rerun-from-chat.r.the-confirm-card-then-the-reading, legal-review-reading.rerun-from-chat.r.chat-re-run-always-after-confirm, legal-review-reading.rerun-from-chat.r.outcomes-same-answer-stays-changed-unverified, legal-review-reading.rerun-from-chat.r.re-read-verified-ones-too-said]
case: happy path
states: [legal-review-reading.s.running, legal-review-reading.s.done]
given:
  - Supplier renewals has 54 agreements; Notice period has 50 answers Not yet verified and 4 verified
when: Grace, the owner, writes re-run notice period, and the verified ones too
then:
  - the confirm card reads Re-run Notice period? with 54 answers will be read again. Verified and edited answers that read differently will wait for you to accept or reject. and 4 verified answers will be replaced and need verifying again., with Re-run (Recommended) and Cancel
  - on Re-run, the reading row Reading N of 54 shows with Stop; nothing was read before she pressed it
  - 3 unverified answers read differently and take the new reading; 1 verified one does too and is replaced, Not yet verified, without waiting
  - the chat says Re-ran Notice period · 4 changed · 0 to choose. and the toolbar shows the same box
  - read back: Matt opens the table after the reading; the 4 changed answers show their new values, none waits for Accept or Reject
proof: none
```

```example
id: legal-review-reading.rerun-from-chat.x.matt-cancels
rules: [legal-review-reading.rerun-from-chat.r.chat-re-run-always-after-confirm]
case: confirm-first
states: []
given:
  - Matt has Edit on Supplier renewals
when: Matt writes read the Brightline row again, and presses Cancel on the card Re-run Brightline MSA?
then:
  - no reading is made and no answer of Brightline changes
  - read back: Matt opens Brightline's cards; none shows an outcome line
proof: none
```

```example
id: legal-review-reading.rerun-from-chat.x.lena-asks-for-a-column
rules: [legal-review-reading.rerun-from-chat.r.who-may-rerun-from-chat]
case: who-may
states: []
given:
  - Lena has Review on Supplier renewals, with the Pylon rows assigned to her; Grace is the owner
when: Lena writes re-run liability cap, and a re-run call for the column is sent to the server in her name
then:
  - Clavia reads nothing and says You review the rows assigned to you, so I can change only those. Grace Lee or someone with Edit can change the rest.
  - the call is refused
  - read back: Grace opens the table; no re-run box shows and no reading ran
proof: none
```

```example
id: legal-review-reading.rerun-from-chat.x.lena-reruns-her-own-answer
rules: [legal-review-reading.rerun-from-chat.r.who-may-rerun-from-chat]
case: who-may
states: []
given:
  - Lena has Review on Supplier renewals, with the Pylon MSA row assigned to her
when: Lena writes re-read the notice period for Pylon, and presses Re-run on the card
then:
  - Pylon's Notice period is read again in place, by legal-review-answer.rerun-one, with its outcome under the answer
  - read back: Lena reopens the Pylon Notice period card; its History ends with a re-ran it line
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-review-reading.rerun-from-chat~legal-review-reading.l.table | legal-review-reading.l.table | keep | the table itself is not changed; its answers change only by each answer's outcome | legal-review-reading.rerun-from-chat.r.outcomes-same-answer-stays-changed-unverified | decided | see legal-review-reading.rerun-from-chat.r.outcomes-same-answer-stays-changed-unverified |
| legal-review-reading.rerun-from-chat~legal-review-reading.l.columns | legal-review-reading.l.columns | keep | the column's name, prompt, type and options stay as they are | legal-review-reading.rerun-from-chat.r.the-confirm-card-then-the-reading | decided | see legal-review-reading.rerun-from-chat.r.the-confirm-card-then-the-reading |
| legal-review-reading.rerun-from-chat~legal-review-reading.l.rows | legal-review-reading.l.rows | keep | the rows keep their file, name and assignee | legal-review-reading.rerun-from-chat.r.the-confirm-card-then-the-reading | decided | see legal-review-reading.rerun-from-chat.r.the-confirm-card-then-the-reading |
| legal-review-reading.rerun-from-chat~legal-review-reading.l.started-by | legal-review-reading.l.started-by | keep | the person's user is not touched; the reading keeps their id | legal-review-reading.rerun-from-chat.r.the-confirm-card-then-the-reading | decided | see legal-review-reading.rerun-from-chat.r.the-confirm-card-then-the-reading |

## 5. People part way through
None: legal-review-reading has no reach row (its section 5).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-review-reading.rerun-from-chat.k.same-time | same-time | legal-review-reading.start.r.one-reading-at-a-time-per-table |
| legal-review-reading.rerun-from-chat.k.copy | copy | n/a: a re-run reading is never copied |
| legal-review-reading.rerun-from-chat.k.outside | outside | legal-review-reading.start.r.each-cell-is-read-by-the-model |
| legal-review-reading.rerun-from-chat.k.who-may | who-may | legal-review-reading.rerun-from-chat.r.who-may-rerun-from-chat |
| legal-review-reading.rerun-from-chat.k.server-check | server-check | legal-review-reading.rerun-from-chat.r.who-may-rerun-from-chat |
| legal-review-reading.rerun-from-chat.k.time | time | n/a: the reading starts when Re-run is pressed on the card, or waits behind a running reading; no date or timer changes it |
| legal-review-reading.rerun-from-chat.k.part-done | part-done | legal-review-reading.start.r.a-cell-that-fails-is-tried-again |
| legal-review-reading.rerun-from-chat.k.call-fails | call-fails | legal-review-reading.start.r.a-cell-that-fails-is-tried-again |
| legal-review-reading.rerun-from-chat.k.empty-input | empty-input | n/a: a message that names no column, row or answer to read again is not a re-run ask; a name the table has no column for gets legal-review-column.change-from-chat's unknown-column reply, and nothing is read |
| legal-review-reading.rerun-from-chat.k.deleted-link | deleted-link | legal-review-reading.r.a-removed-column-or-row-leaves-the-reading |
| legal-review-reading.rerun-from-chat.k.read-cap | read-cap | n/a: it reads every answer of the named column or row, up to a table's 10,000 documents and 100 columns (feat.review-table-documents.scope.limits); no page size stops it short |
| legal-review-reading.rerun-from-chat.k.outside-value | outside-value | conv.review-reading.r.follows-column-prompt-answer-type-options |
| legal-review-reading.rerun-from-chat.k.outside-must-not-hold | outside-must-not-hold | conv.review-reading.r.reads-only-that-file |
| legal-review-reading.rerun-from-chat.k.numeric-range | numeric-range | legal-review-reading.start.r.a-reading-with-nothing-to-read |
| legal-review-reading.rerun-from-chat.k.lands-where | lands-where | n/a: the reading is filed on the table open beside the chat (legal-review-chat.f.open-table); naming another table switches to it first |
| legal-review-reading.rerun-from-chat.k.lost-answer | lost-answer | n/a: the chat turn is part-1's; a lost answer to the message is chat-thread.ask's, and once Re-run is pressed the reading row shows live for everyone on the table (legal-review-reading.start.r.everyone-on-the-table-sees-a-reading) |
| legal-review-reading.rerun-from-chat.k.input-while-busy | input-while-busy | conv.review-table-chat.r.one-message-is-answered-at-a-time |
| legal-review-reading.rerun-from-chat.k.confirm-first | confirm-first | legal-review-reading.rerun-from-chat.r.chat-re-run-always-after-confirm |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-review-reading.rerun-from-chat.t.rerun-column | screen.question-card.option | Re-run <Column>? — N answers will be read again. Verified and edited answers that read differently will wait for you to accept or reject. | nothing is read until Re-run is pressed; then every answer named is read again, and only unverified, unedited ones that read differently change at once | legal-review-reading.rerun-from-chat.r.the-confirm-card-then-the-reading | n/a: no code yet |
| legal-review-reading.rerun-from-chat.t.re-ran | screen.composer.send | Re-ran <Column> · 3 changed · 1 to choose. | how many answers read differently, and how many of them wait for Accept or Reject on their cards; the toolbar shows the same box | legal-review-reading.rerun-from-chat.r.the-confirm-card-then-the-reading | n/a: no code yet |
| legal-review-reading.rerun-from-chat.t.verified-will-be-replaced | screen.question-card.option | N verified answers will be replaced and need verifying again. | on Re-run, those verified answers take the new reading at once, Not yet verified, with no Accept or Reject | legal-review-reading.rerun-from-chat.r.re-read-verified-ones-too-said | n/a: no code yet |

## 8. Open questions
None: the request settles every rule on this page.
