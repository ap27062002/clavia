---
id: conv.deleted-link
kind: conventions
title: What a screen shows when a linked thing is gone
status: draft
old_ids: []
---

# What a screen shows when a linked thing is gone

## 1. What it covers

Every screen of the app that shows a thing another record points at: a person (an owner, an author,
someone a playbook is shared with), a playbook, a version, a clause, or a line of history. When the
thing it points at has been deleted, or the platform can no longer name it, the screen must still
draw, and must say plainly that the thing is gone.

The PM asked for this for the whole app, in the same answer that settled the publish history row
(pm:answers.md "wherever a screen shows a linked thing (a person, a playbook, a version, an activity line), it must cope when that thing was deleted and show a plain deleted state, never a blank or a crash").
So it lives here, once, and not on one action's page. Part 2 (Playbooks) cites it from its link rows
and its screens page. Parts 1, 4 and 7 still owe the same hunt for their own screens
(prd-work/findings.md); that is not this page's work.

**Not the same as** dec.2026-10-28.history-keeps-a-name-until-erasure, which decides what an Intake
history row may store. This page decides only what a screen shows when the thing is gone, whatever
the row stores.

## 2. Rules

#### conv.deleted-link.r.a-deleted-link-reads-as-deleted · A link to a thing that is gone shows a plain deleted state
**While** a screen shows a link whose thing has been deleted, or can no longer be read, **the system shall** show a plain deleted state in its place, in words, and keep drawing everything else on the screen; it shall never show a blank, a raw id, or an error that stops the screen.

```rule
id: conv.deleted-link.r.a-deleted-link-reads-as-deleted
ears: state
uses: []
cases: [link]
states: []
status: decided
decision: dec.2026-11-02.playbook-versions-and-history
questions: [q.obj-lb-playbook-version-publish-history-row]
examples: [conv.deleted-link.x.a-version-by-a-gone-author, conv.deleted-link.x.a-link-to-a-gone-playbook]
proofs: []
sources:
  - pm:answers.md "it must cope when that thing was deleted and show a plain deleted state, never a blank or a crash"
```

The words for each kind of thing are not set, except for a person (the next rule). Each screen picks
words that name the kind: a playbook, a version, a clause. Some screens already meet this rule:
- A playbook's address that names a playbook that is gone says "This playbook no longer exists."
  (fe:clavia/artifact/viewers/PlaybookArtifact.tsx "This playbook no longer exists.").
- A link page whose name no playbook holds says "This artifact link is broken"
  (fe:clavia/playbooks/ArtifactBlocked.tsx "title: 'This artifact link is broken',").
- A version whose snapshot cannot be read says "Couldn't open this version" and stays on the version
  that was open (obj-lb-playbook-version.r.the-snapshot-holds-the-playbook-as-it-read).

#### conv.deleted-link.r.a-gone-person-reads-deleted-user · A person who is gone shows as Deleted user
**While** a Playbooks screen shows a person by their platform user id, and the platform can no longer name that person, **the system shall** show "Deleted user" in place of the name, keep the id behind it, and draw the rest of the row as usual.

```rule
id: conv.deleted-link.r.a-gone-person-reads-deleted-user
ears: state
uses: []
cases: [link]
states: []
status: decided
decision: dec.2026-11-02.playbook-versions-and-history
questions: [q.obj-lb-playbook-history-kept-for]
examples: [conv.deleted-link.x.a-version-by-a-gone-author]
proofs: []
sources:
  - pm:answers.md "when a person is erased their id stays and the screen shows Deleted user"
```

These words hold for the Playbooks screens, because the PM gave them in a Playbooks history answer.
The other parts keep "a plain deleted state" from the rule above, in their own words, until their
own PM answer.

**Today it says "Unknown user"**, for a gone person and for anyone the platform will not name
(fe:data/users.ts "export const UNKNOWN_USER = 'Unknown user'"). Every person on a Playbooks
screen reads through it: the list's Owner column, the Versions list's author, the people a playbook
is shared with. That is the gap. A person who is not gone, but whom the platform will not name to
this viewer, is the next rule. It holds for the Playbooks screens only, because its answer is the
Playbooks delegation; the other parts keep today's words until their own PM answer.

#### conv.deleted-link.r.a-person-not-named-reads-unknown-user · A person the platform will not name, who is not gone, shows as Unknown user
**While** a Playbooks screen shows a person whom the platform will not name to this viewer, and who has not been erased, **the system shall** show "Unknown user", so "Deleted user" is kept for a person who is really gone.

```rule
id: conv.deleted-link.r.a-person-not-named-reads-unknown-user
ears: state
uses: []
cases: [link]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.conv-deleted-link-person-not-named]
examples: [conv.deleted-link.x.a-person-hidden-from-ben]
proofs: []
sources:
  - pm:answers.md "yes, use the recommended option for each of the small two-way questions of part-2-playbooks opened on 2026-11-02"
  - fe:data/users.ts "export const UNKNOWN_USER = 'Unknown user'"
```

## 3. Examples

```example
id: conv.deleted-link.x.a-version-by-a-gone-author
rules: [conv.deleted-link.r.a-deleted-link-reads-as-deleted, conv.deleted-link.r.a-gone-person-reads-deleted-user]
case: link
states: []
given:
  - Raj published v2 of "Vendor MSA" and has since been erased from the platform
when: Ana opens "Vendor MSA" and its Versions list
then:
  - v2 shows with its number, its name and its date, and "Deleted user" where Raj's name was
  - no row of the list is blank, and the list draws every other version as usual
proof: none
```

```example
id: conv.deleted-link.x.a-link-to-a-gone-playbook
rules: [conv.deleted-link.r.a-deleted-link-reads-as-deleted]
case: link
states: []
given:
  - Ana saved the address /playbooks/nda of the draft "NDA", and "NDA" has since been really deleted
when: Ana opens the saved address
then:
  - the page says This playbook no longer exists.
  - the app around it still works, and the Playbooks list does not show "NDA"
proof: none
```

```example
id: conv.deleted-link.x.a-person-hidden-from-ben
rules: [conv.deleted-link.r.a-person-not-named-reads-unknown-user]
case: link
states: []
given:
  - Raj shared "Vendor MSA" with Ben's colleague, and the platform does not name Raj to Ben
when: Ben opens the Playbooks list
then:
  - the Owner column shows Unknown user for "Vendor MSA", not Deleted user
proof: none
```

## 4. Open questions
Which words each kind of thing shows is left to each screen, within the rule.

```question
id: q.conv-deleted-link-person-not-named
blocks: [conv.deleted-link.r.a-person-not-named-reads-unknown-user]
ask: A person who is not gone may still be one the platform will not name to this viewer. Do they read Deleted user, or Unknown user?
options: [Unknown user, keeping Deleted user for a person who is really gone (recommended); Deleted user, as for a person who is gone]
recommended: Unknown user, keeping Deleted user for a person who is really gone (recommended)
default_if_no_answer: Unknown user, keeping Deleted user for a person who is really gone (recommended)
door: two-way
who: the PM, Saumya Pandey
status: answered
answer: the first option — pm:answers.md "yes, use the recommended option for each of the small two-way questions of part-2-playbooks opened on 2026-11-02". Decided by Saumya Pandey (delegated in chat 2026-11-02); step: recommended. dec.2026-10-27.pm-is-the-reference carries it
```
