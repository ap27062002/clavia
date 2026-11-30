---
id: legal-review-table.rename
kind: action
thing: legal-review-table
verb: update
title: Rename a review table
feature: feat.review-table-lifecycle.scope.rename
who_may: [actor.legal-admin, actor.lawyer]
started_from: [screen.review-rename-dialog.rename, screen.composer.send]
started_by: []
touches: [legal-review-table.l.chat]
writes_fields: [legal-review-table.f.name, legal-review-table.f.last-updated, chat-thread.f.title]
writes_history: []
edits_kinds: []
reads: []
ours: no-code-yet
status: draft
old_ids: []
---

# Rename a review table

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-review-table-rename.md](../../answers/legal-review-table-rename.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
The owner, an Edit person or a Legal Admin renames a table from the pencil beside its name in the
table's header ("Rename table", up to 100 characters, Cancel · Rename), or by telling the table's chat
"rename this table to <new>". The name changes for everyone on the table at once. The table's chat keeps
its own title, unless that title was the table's old name, in which case it follows. Clavia's rename has
Undo. Only the name changes: the owner, the people, General access and the status stay unchanged.
Nothing of it is built (`ours: no-code-yet`).

## 2. Rules

#### legal-review-table.rename.r.pencil-beside-table-name-chat-owner · Who renames, and from where
**The system shall** show the pencil beside the table's name, and act on a rename by chat, only for the table's owner, an Edit person and a Legal Admin, and only while the table is Active.

```rule
id: legal-review-table.rename.r.pencil-beside-table-name-chat-owner
ears: ubiquitous
uses: [legal-review-table.c.may-rename-duplicate-and-save, legal-review-table.c.is-read-only, legal-review-table.f.people, legal-review-table.f.owner]
cases: [who-may, locked]
states: [legal-review-table.s.archived]
status: decided
decision: dec.2026-11-30.review-table-roles
questions: []
examples: [legal-review-table.rename.x.nina-has-no-pencil, legal-review-table.rename.x.grace-renames-from-the-pencil, legal-review-table.rename.x.no-rename-while-archived]
sources:
  - pm:request-2026-11-30-review-tables.md "From the pencil beside the table's name, or the chat. Owner, Edit, Legal Admin."
  - pm:request-2026-11-30-review-tables.md "Rename, Duplicate, Save as template"
```

The server refuses a rename from anyone else (legal-review-table.r.the-server-checks-every-action). A
Review person who asks the chat to rename is told what they may change
(conv.review-table-chat.r.cant-add-columns-documents-instructions-rename).

#### legal-review-table.rename.r.rename-table-name-100-characters-cancel · The Rename table box
**When** a person presses the pencil, **the system shall** open "Rename table" with one Name box holding the current name, up to 100 characters, and Cancel · Rename; Rename or Enter saves the new name for everyone on the table, changing only the name and Last updated, with the owner, the people, General access and the status unchanged, and shows legal-review-table.rename.t.renamed; an empty box keeps the old name, and Cancel or Escape changes nothing.

```rule
id: legal-review-table.rename.r.rename-table-name-100-characters-cancel
ears: event
uses: [legal-review-table.f.name, legal-review-table.r.table-name-100-characters-empty-name, legal-review-table.f.owner, legal-review-table.f.people, legal-review-table.f.general-access, legal-review-table.f.status]
cases: [empty-input, numeric-range]
states: [legal-review-table.s.active]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.rename.x.grace-renames-from-the-pencil, legal-review-table.rename.x.an-empty-name, legal-review-table.rename.x.a-101st-character]
sources:
  - pm:request-2026-11-30-review-tables.md "**Name** (up to 100 characters) — **Cancel** · **Rename**. Enter renames; an empty name keeps the old one."
```

A name the person already has on another table is kept as typed: names need not be unique, and only
Clavia numbers a name it gives (legal-review-table.r.names-need-not-unique-clavia-names).

#### legal-review-table.rename.r.two-saves-at-once-the-later-wins · Two saves at once: the later one wins, live
**If** two people rename the table, or press Done in Share, at the same moment, **then the system shall** keep the later save and show it to the other person live, with no refusal.

```rule
id: legal-review-table.rename.r.two-saves-at-once-the-later-wins
ears: unwanted
uses: [legal-review-table.f.name, legal-review-table.f.people, legal-review-table.f.general-access]
cases: [same-time]
states: [legal-review-table.s.active]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.rename.x.grace-and-matt-rename-at-once]
sources:
  - pm:request-2026-11-30-review-tables.md "Later save wins (Rec.)"
```

It holds for Share's Done too (legal-review-table.share.r.done-saves-people-roles-and-general-access): the later Done's
people, roles and General access stand, and only the people it newly adds are told.

#### legal-review-table.rename.r.table-chat-keeps-own-title-unless · The chat's title follows only when it was the old name
**When** a table is renamed, **the system shall** change its chat's title to the new name only when that title was the table's old name, and keep any other title as it was; when the chat's title cannot follow (the chat is gone, or its save fails), the table keeps its new name, the chat its old title, and nothing more is said.

```rule
id: legal-review-table.rename.r.table-chat-keeps-own-title-unless
ears: event
uses: [chat-thread.f.title, legal-review-table.f.chat]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.rename.x.grace-renames-from-the-pencil, legal-review-table.rename.x.chat-keeps-its-title]
sources:
  - pm:request-2026-11-30-review-tables.md "The table's chat keeps its own title unless it was the same as the old name, in which case it follows."
```

#### legal-review-table.rename.r.rename-by-chat · Rename by chat, with Undo
**When** a person who may rename tells the chat "rename this table to <new>", **the system shall** rename the table open beside the chat at once, with no card first, say legal-review-table.rename.t.renamed-the-table-to with Undo, and let Undo put the old name back (legal-review-table.r.undo-stays-10-seconds).

```rule
id: legal-review-table.rename.r.rename-by-chat
ears: event
uses: [legal-review-table.f.name, legal-review-chat.f.open-table, legal-review-table.r.undo-stays-10-seconds, kind.review-chat-change]
cases: [time]
states: [legal-review-table.s.active]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.rename.x.rename-by-chat-and-undo]
sources:
  - pm:request-2026-11-30-review-tables.md "**Rename the table:**"
  - pm:request-2026-11-30-review-tables.md "+ Undo (A28.1)."
```

A rename by chat follows the chat's title as the pencil's does (legal-review-table.rename.r.table-chat-keeps-own-title-unless),
and Undo puts that back too.

## 3. Examples

```example
id: legal-review-table.rename.x.grace-renames-from-the-pencil
rules: [legal-review-table.rename.r.rename-table-name-100-characters-cancel, legal-review-table.rename.r.table-chat-keeps-own-title-unless, legal-review-table.rename.r.pencil-beside-table-name-chat-owner]
case: happy path
states: [legal-review-table.s.active]
given:
  - "Supplier renewals" is Active; its chat's title is also "Supplier renewals"; Grace has Edit; Nina has View
when: Grace presses the pencil, types "Supplier renewals 2027" and presses Enter
then:
  - "Renamed" shows, and the header reads "Supplier renewals 2027"
  - the chat's title in History is now "Supplier renewals 2027"
  - Share still lists Nina with View, and the Owner and Status cells do not change
  - read back: Nina opens Review Tables; the row reads "Supplier renewals 2027"
proof: none
```

```example
id: legal-review-table.rename.x.nina-has-no-pencil
rules: [legal-review-table.rename.r.pencil-beside-table-name-chat-owner]
case: who-may
states: [legal-review-table.s.active]
given:
  - Nina has View on "Supplier renewals"; Omar has Review on it
when: each opens the table
then:
  - neither sees the pencil beside the name
  - a rename call sent for Nina straight to the server is refused, and the name stays "Supplier renewals"
proof: none
```

```example
id: legal-review-table.rename.x.no-rename-while-archived
rules: [legal-review-table.rename.r.pencil-beside-table-name-chat-owner]
case: locked
states: [legal-review-table.s.archived]
given:
  - Matt owns "Old NDAs", which is Archived
when: Matt opens it and looks for the pencil that starts legal-review-table.rename
then:
  - no pencil shows beside the name
  - asked in the chat to rename it, Clavia says "This table is archived. Restore it to change it."
proof: none
```

```example
id: legal-review-table.rename.x.an-empty-name
rules: [legal-review-table.rename.r.rename-table-name-100-characters-cancel]
case: empty-input
states: [legal-review-table.s.active]
given:
  - Grace opens "Rename table" on "Supplier renewals"
when: she clears the box and presses Rename
then:
  - the table keeps the name "Supplier renewals"
  - read back: Grace reloads the table; the header still reads "Supplier renewals"
proof: none
```

```example
id: legal-review-table.rename.x.a-101st-character
rules: [legal-review-table.rename.r.rename-table-name-100-characters-cancel]
case: numeric-range
states: [legal-review-table.s.active]
given:
  - Grace has typed a name of 100 characters in "Rename table"
when: she types one more character
then:
  - the box takes no 101st character, and a name of exactly 100 characters saves whole
proof: none
```

```example
id: legal-review-table.rename.x.chat-keeps-its-title
rules: [legal-review-table.rename.r.table-chat-keeps-own-title-unless]
case: happy path
states: [legal-review-table.s.active]
given:
  - the chat is titled "MSAs renewing in the next 90 days" and holds the table "MSA review"
when: Grace renames the table to "MSA review Q1"
then:
  - the chat keeps the title "MSAs renewing in the next 90 days"
  - read back: Grace opens History; the chat's title has not changed
proof: none
```

```example
id: legal-review-table.rename.x.rename-by-chat-and-undo
rules: [legal-review-table.rename.r.rename-by-chat]
case: time
states: [legal-review-table.s.active]
given:
  - "DPA review" is open beside its chat; Matt is a Legal Admin
when: Matt sends "rename this table to EU DPAs", then presses Undo within 10 seconds
then:
  - Clavia says "Renamed the table to EU DPAs." with Undo, and the header read "EU DPAs" until Undo
  - after Undo the table is "DPA review" again; after 10 seconds the message and its Undo are gone
  - read back: Matt reloads the list; the row reads "DPA review"
proof: none
```

```example
id: legal-review-table.rename.x.grace-and-matt-rename-at-once
rules: [legal-review-table.rename.r.two-saves-at-once-the-later-wins]
case: same-time
states: [legal-review-table.s.active]
given:
  - Grace and Matt both have "Supplier renewals" open, with Edit
when: Grace renames it "Renewals 2026" and Matt, a moment later, "Supplier renewals Q1"
then:
  - the table is named "Supplier renewals Q1"; Grace sees the name change live, with no error
  - read back: Grace reloads the list; the table reads "Supplier renewals Q1"
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-review-table.rename~legal-review-table.l.chat | legal-review-table.l.chat | keep | the chat stays the table's chat; its title follows the new name only when it was the old one | legal-review-table.rename.r.table-chat-keeps-own-title-unless | decided | see legal-review-table.rename.r.table-chat-keeps-own-title-unless |

## 5. People part way through
| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| legal-review-table.rename~legal-review-row.s.assigned | legal-review-row.s.assigned | keep | a Review person keeps their rows; a notice they were sent earlier opens the same table under its new name | n/a: a rename leaves every row and its assignee as they were | decided | pm:request-2026-11-30-review-tables.md "The table's chat keeps its own title unless it was the same as the old name, in which case it follows." |

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-review-table.rename.k.same-time | same-time | legal-review-table.rename.r.two-saves-at-once-the-later-wins |
| legal-review-table.rename.k.copy | copy | n/a: a rename copies nothing; a duplicate is named "<name> (copy)" by legal-review-table.duplicate |
| legal-review-table.rename.k.outside | outside | n/a: a rename sends nothing out of the app |
| legal-review-table.rename.k.who-may | who-may | legal-review-table.rename.r.pencil-beside-table-name-chat-owner |
| legal-review-table.rename.k.server-check | server-check | legal-review-table.r.the-server-checks-every-action |
| legal-review-table.rename.k.time | time | legal-review-table.rename.r.rename-by-chat |
| legal-review-table.rename.k.changed-while-open | changed-while-open | legal-review-table.r.changes-by-others-show-live |
| legal-review-table.rename.k.empty-input | empty-input | legal-review-table.rename.x.an-empty-name |
| legal-review-table.rename.k.numeric-range | numeric-range | legal-review-table.rename.x.a-101st-character |
| legal-review-table.rename.k.deleted-link | deleted-link | legal-review-table.r.losing-access-closes-the-table-with-its-message |
| legal-review-table.rename.k.part-done | part-done | legal-review-table.rename.r.table-chat-keeps-own-title-unless |
| legal-review-table.rename.k.call-fails | call-fails | legal-review-table.rename.r.table-chat-keeps-own-title-unless |
| legal-review-table.rename.k.locked | locked | legal-review-table.rename.x.no-rename-while-archived |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-review-table.rename.t.renamed | screen.review-rename-dialog.rename | Renamed | the new name is saved for everyone on the table and shows on the list, in the header and on the table card; the chat's title follows only when it was the old name; this message has no Undo | legal-review-table.rename.r.rename-table-name-100-characters-cancel | n/a: no code yet |
| legal-review-table.rename.t.renamed-the-table-to | screen.composer.send | Renamed the table to <New>. | the table open beside the chat is renamed at once, with Undo for 10 seconds; Undo puts the old name back, and the chat's title with it when it had followed | legal-review-table.rename.r.rename-by-chat | n/a: no code yet |

## 8. Open questions

```question
id: q.legal-review-table-two-saves-at-once
blocks: [legal-review-table.rename.r.rename-table-name-100-characters-cancel, legal-review-table.share.r.done-saves-people-roles-and-general-access]
ask: Two people rename a table, or press Done in Share, at the same moment. Which change stands?
options: [the later save wins, and the other person sees it live (recommended) | the second save is refused with "Someone changed this just now", and the box shows the new value]
recommended: the later save wins, and the other person sees it live
default_if_no_answer: the later save wins, and the other person sees it live
door: two-way
level: edge
who: [product, engineering]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Later save wins (Rec.)": Hitansh Chandra, 2026-11-30, the recommended option; the later save wins, and the other person sees it live, carried into legal-review-table.rename.r.two-saves-at-once-the-later-wins
```

```question
id: q.legal-review-table-rename-and-the-chat-title-apart
blocks: [legal-review-table.rename.r.table-chat-keeps-own-title-unless]
ask: A rename saves the table's name, but the chat's title can't follow (the chat is gone, or its save fails). What is left?
options: [the table keeps its new name and the chat its old title, and nothing more is said (recommended) | the rename is undone and the person is told it failed]
recommended: the table keeps its new name and the chat its old title, and nothing more is said
default_if_no_answer: the table keeps its new name and the chat its old title, and nothing more is said
door: two-way
level: edge
who: [product, engineering]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Same everywhere (Rec.)": Hitansh Chandra, 2026-11-30, his answer for group 6 of the open-question groups, given for every question of the group (owner rule: as the start's answer: keep showing the work while it looks again briefly, keep what was made and offer Try again for the step that failed (or take away a half-made copy), end with one short error in place, keep the person's words, and never make a second copy on a retry); for this question it means the recommended option: the table keeps its new name and the chat its old title, and nothing more is said, carried into legal-review-table.rename.r.table-chat-keeps-own-title-unless
```
