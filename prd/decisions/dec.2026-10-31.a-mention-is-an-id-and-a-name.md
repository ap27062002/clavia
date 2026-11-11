---
id: dec.2026-10-31.a-mention-is-an-id-and-a-name
kind: decision
title: A mention on an activity line is an id and a name together, declared that way and marked personal
status: agreed
---

# A mention on an activity line is an id and a name together, declared that way and marked personal

## 1. Question
`legal_activity.mentions` was declared as a list of plain strings, and `Legal Intake | Add Note` and
`Legal Intake | Change Comment` both wrote a list of objects carrying a person's `userId` and their own
`name`. So the code and the record disagreed, a person's name sat in an undeclared shape in a field the
store marked as neither personal nor encrypted, the line holding it is kept for ever with nothing masked
and nothing erased, and no screen read the field back at all. The PM was asked what a mention should
store and **delegated the choice to the developers** on 2026-10-30, with three consequences in front of
them (`pm:answers.md "the developers' call: they will build this"`). This is that choice, made under
the delegation. It is a one-way door: once rows carry mentions, the shape cannot be changed.

## 2. Choice

```decision
id: dec.2026-10-31.a-mention-is-an-id-and-a-name
question: The stored object declares `mentions` as a list of plain strings; two automations write a list of objects holding a person's id and their own name. So a person's name is kept in an undeclared shape, in a field the store marks as neither personal nor encrypted, for ever and with nothing masked or erased — and nothing in the app reads it back. What should a mention store on an activity line?
options: [the person's id only, so the name is read from the member record at the time of drawing and no copy of it is kept on the line; the id and the name together, as the automations write today, with the field declared that way and marked personal so an erase could at least find it; the name only, as a plain string, which is the shape the object declares today; nothing: drop the field from this object, because no screen reads it and the mention is already carried in the words of `what`]
chosen: the id and the name together, as the automations write today, with the field declared that way and marked personal so an erase could at least find it
reason: the PM delegated the shape to the developers on 2026-10-30 with all three consequences in front of them, pm:answers.md "the developers' call: they will build this". The developers chose the second option on 2026-10-31, against each consequence in turn, and the reasoning is §3 of this page. In short: visibility must rest on an id and not on a spelling, because a spelling collides and a rename breaks it (pm:answers.md "so the shape decides whether visibility rests on an id or on a spelling"); of the two sides of pm:answers.md "the code already disagrees with the record", the record is the side that moves, because the deployed automations already write an id and a name and `legal_comment` already declares that very shape; and on pm:answers.md "any name copied onto a line stays there for ever with no route to remove it", the name is on the line for ever either way, inside the words of `what`, so the choice is only whether the one copy is findable — a declared, personal-marked field is, and free text is not. The store has NOT yet been moved to the chosen shape: the platform refuses the change on an object that holds rows and the only route is a field delete, so the declaration still reads a list of plain strings and the conflict row stays open — see "The store has not been moved to this shape yet" below.
door: one-way
decided_by: the developers, delegated by Apoorva Ankit on 2026-10-30 (pm:answers.md:84); step: safest for people's data
date: 2026-10-31
answers: [q.legal-activity-mentions-shape]
changes: [legal-activity.f.mentions, legal-activity.conflict.mentions-is-a-list-of-people]
may_change_if: an erase is built and cannot reach a mention through the declared field, or roles arrive and a mention's reach has to be decided by something other than the person's id
```

## 3. Why

### The three consequences, one at a time
The PM put three things on the question before delegating, because the door is one-way. Each is answered
here on its own, and all three point the same way.

**1. "So the shape decides whether visibility rests on an id or on a spelling"** — the mention now grants
sight of a comment, settled the same day by `q.legal-comment-internal-mark`. A spelling cannot carry that
weight. Two colleagues may share a name, so a spelling would give one person's sight to another; a person
who changes their name loses the reach a mention gave them, while the old spelling keeps it; and a name
typed by hand that matches nobody grants nothing while looking exactly like a mention that grants
something. An id has none of those faults, and it is the same key everything else about a person on this
object already turns on — `who.userId`, and on the request `submitter.userId`, `assignee`,
`followers` and `dealTeam[].userId`. **So the id must be there.** That rules out the name-only option,
which is the shape the store declared, and it is the reason the field could not simply be left alone.

**2. "The store declares a list of plain strings while two automations write objects holding an id and a
name, so the code already disagrees with the record"** — one of the two had to move, and the record is
the side that moves. Three reasons. The automations are deployed and write an id and a name today, so
moving the record costs nothing and breaks nothing. `legal_comment.mentions` already declares exactly
`{userId, name}` objects, so declaring the same here gives a mention **one shape across the book**
instead of two. And moving the code instead — making the automations write bare strings — would throw the
id away and walk straight back into the first consequence, as well as breaking
`Legal Intake | Change Comment`, which then fed the first mention's `userId` into the thread's assignee
(version 12; since version 15 it reads the assignee only from `assignTo`:
`be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_18.json "Map asg = asMap(p.assignTo) ?: asMap(p.assignee)"`). The record moving is the cheap,
safe direction; the code moving is the expensive, unsafe one.

**3. "Any name copied onto a line stays there for ever with no route to remove it"** — true, and it is
the real cost of this choice. Under
[dec.2026-10-29.kept-for-ever-and-only-free-text-masked](dec.2026-10-29.kept-for-ever-and-only-free-text-masked.md)
a line is kept for ever, and under
[dec.2026-10-29.nothing-is-masked-access-is-the-protection](dec.2026-10-29.nothing-is-masked-access-is-the-protection.md)
nothing in one is masked or erased and no erase is to be built for now. So a copied name is permanent.

**But keeping the name out of the field does not keep it off the line, and this is what decided it.**
The name is already on the line twice over, whatever this field holds:

- `legal-activity.f.who` embeds the author's own full name and own email address on **every** line, in
  clear, for ever, by the same decisions. A mentioned person's name is not a new kind of exposure on this
  object; it is the kind already weighed and accepted.
- The mention itself goes into the words. The PM settled that the name is stored in the words
  (`pm:answers.md "the name is stored, and the person named is told"`), and the prototype's own
  composer puts the `@name` into the sentence as text rather than lifting it into a pill, on the ground
  that in a conversation an `@` is part of what you are saying
  (`proto:src/composer.js "In a conversation an @ is part of the sentence"`), and its request
  composer inserts the picked name straight into the words
  (`proto:src/modules-work.js "const c = before.length + p.name.length + 2"`). Those words land in
  `legal-activity.f.what`, which is free text, personal, and kept for ever.

So the id-only option — the one the question marked recommended — would have removed **no name from the
store at all.** It would have left every spelling sitting in `what`, where nothing knows it is a name,
and taken away the one structured copy an erase could ever have found. That is worse for the person, not
better: it makes the exposure identical and the remedy impossible. The option chosen keeps the same
number of names and puts one of them somewhere an erase can reach, which is why `step:` on this decision
is **safest for people's data** and not **recommended**.

### What marking it personal does, and what it does not
It does **not** mask anything and does not erase anything. Nothing is masked and nothing is erased on
this object, by `dec.2026-10-29.nothing-is-masked-access-is-the-protection`, and this decision does not
reopen that. Marking the field personal records **where the personal copy is**, so that the erase that
decision says is not being built could find it on the day it is. The question's own option says no more
than that — "so an erase could at least find it" — and neither does this page. `legal-activity.keep.with-request`
and `legal-activity.history.thread` are unchanged by this: they said the line is kept whole and for ever
before, and they say it now.

### The store has not been moved to this shape yet

**Update, 2026-11-05 (LB-325).** The shape half below is now done. With the PM's yes, `legal_activity`
version 5 declares `mentions` as a list of `{userId, name}`, and the old rows that held a mention as
text were converted: see
[dec.2026-11-05.mentions-is-stored-as-a-list-of-people](dec.2026-11-05.mentions-is-stored-as-a-list-of-people.md)
and [dec.2026-11-05.old-mention-rows-are-converted](dec.2026-11-05.old-mention-rows-are-converted.md).
`piiFields` is still empty, so the personal mark below is still owed. The rest of this section is kept
as it was written on 2026-10-31.

**The decision is made; the record does not carry it.** `legal_activity.mentions` still declares a list
of plain strings. This section says why, and what it costs, because a decision whose record has not
moved is worth nothing if the gap is not written down.

**Nothing had to be migrated, and that was checked first.** Read on orbit UAT on 2026-10-31:
`legal_activity` held 233 rows; 24 carried `mentions: []`, an empty list, and the other 209 did not carry
the key at all. **Not one row held a single mention.** An empty list and an absent key are both valid
under either shape, so there was no stored value to read under the old declaration or rewrite under the
new one. This is the one window in which this one-way door could be opened for free.

**The platform refused it anyway.** Changing `items` on an object that holds rows is refused outright —
`errorCode 5008`, "Please delete data before updating entity schema, conflicting fields [mentions]" —
even though no row holds a value and the field's own type stays `array`. The only route left is to drop
the field and add it back. That is a delete, nobody's to run unasked, and it opens a window in which
`mentions` is not in the schema at all; with `additionalProperties: false` and schema validation on,
anything writing a mention in that window is rejected. The object is taking live writes (six rows
arrived while this was being read), so the window is not theoretical. It was not done.

**What that costs today, exactly.** A mention object written against a string declaration is not
refused — **it is silently stringified.** `{userId: '116065', name: 'Zoe Park'}` is stored as the text
`{"userId":"116065","name":"Zoe Park"}`, proved by writing one through the deployed
`Legal Intake | Add Note` and reading the row back (`e_6ae5d3c87a5baa53a9a028d5`, orbit UAT,
2026-10-31). Nothing warns. So the id a mention exists to carry is in the store as characters rather
than as a value, and reading `.name` off it gives nothing. **This is the first real harm the
record/code disagreement has done** — before today the field was only ever written empty, so the
disagreement cost nothing and the book could record it as a latent conflict. It is no longer latent.

**So the app reads both shapes.** `readMentions` takes an entry either as the object it should be or as
the JSON string the store makes of it, which is what makes the mention path work before the declaration
is fixed, and keeps working after. That is a reader working around a record, written down here rather
than left in the code to be discovered.

**What is still owed**, in order: `remove_fields` on `mentions` then `add_fields` with the chosen
declaration and `reorder_fields` to put it back between `attachments` and `at`, run back to back and
with a person's yes on the delete; and `metadata.piiFields` set to `["mentions"]`, which no tool
reaches — the settings panels do not accept it and there is no field-level key for it on this tenant
(`legal_comment`, which already declares the object shape, also has `piiFields: []`), so it needs the
Object UI or an admin. Until both are done, `legal-activity.f.mentions` is marked personal in this book
and not in the store, and the book says so on the row rather than implying the marking is real.

### What this does not settle
**Which table the id names.** This decision settles the shape — an id and a name — and not the id's
target. No foreign key is declared on the field and no link row is drawn for it. In practice the app
writes a platform user's id, because the picker offers the app's platform users under
[dec.2026-10-31.intake-people-are-platform-users](dec.2026-10-31.intake-people-are-platform-users.md)
(`pm:request-2026-10-31-intake-people.md "Platform user search (Recommended)"`). The sibling field's
target is still open as `q.legal-activity-who-userid-target`, and the comment object's as
`q.legal-comment-mentions-userid-target`; both are two-way doors and neither is answered here.

**Telling the person they were mentioned.** The PM settled that the person named is told
(`pm:answers.md:69`). Nothing tells them. No notification exists in the app or in any `Legal Intake`
automation, and none is built by the change that carries this decision — it belongs with `LB-42`. The
mention is stored and shown; the telling is owed.

The standing authority for an answer of this kind is [dec.2026-10-27.pm-is-the-reference](dec.2026-10-27.pm-is-the-reference.md).
