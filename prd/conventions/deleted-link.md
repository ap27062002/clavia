---
id: conv.deleted-link
kind: conventions
title: What a screen shows when a linked thing is gone
status: draft
old_ids: [conv.deleted-link.r.a-person-not-named-reads-unknown-user -> conv.deleted-link.r.a-person-with-no-name-reads-unknown-user, conv.deleted-link.r.a-gone-person-reads-deleted-user -> conv.deleted-link.r.a-person-with-no-name-reads-unknown-user, conv.deleted-link.r.a-person-whose-name-read-failed-reads-unknown-user -> conv.deleted-link.r.a-person-with-no-name-reads-unknown-user]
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

#### conv.deleted-link.r.a-person-with-no-name-reads-unknown-user · A person the users lookup gives no name shows as Unknown user
**While** a Playbooks screen shows a person by their platform user id, and the platform's users lookup has given no name for that id (a person who is gone, a builder account that wrote the row from outside the app, a person it will not name, or a read that failed), **the system shall** show "Unknown user" in place of the name, never the raw id, keep the person listed where a list shows them, and draw the rest of the row as usual.

```rule
id: conv.deleted-link.r.a-person-with-no-name-reads-unknown-user
ears: state
uses: []
cases: [link]
states: []
status: decided
decision: dec.2026-11-03.a-person-with-no-name-reads-unknown-user
questions: [q.conv-deleted-link-person-not-named]
examples: [conv.deleted-link.x.a-version-by-a-gone-author, conv.deleted-link.x.a-person-hidden-from-ben, conv.deleted-link.x.a-playbook-made-by-a-builder-account, conv.deleted-link.x.the-names-read-fails]
proofs: []
sources:
  - pm:request-2026-11-03-lb-291-deleted-user.md "Unknown user for everyone"
  - pm:request-2026-11-03-lb-291-deleted-user.md "builder accounts and deleted people alike"
  - pm:request-2026-11-03-lb-291-deleted-user.md "in the Share dialog so they can be removed"
  - fe:data/users.ts "export const UNKNOWN_USER = 'Unknown user'"
```

These words hold for the Playbooks screens. The other parts keep "a plain deleted state" from the
rule above, in their own words, until their own PM answer.

**Gone, builder and not named read alike.** The lookup cannot tell them apart, and nothing on the
row or the id does either. See dec.2026-11-03.a-person-with-no-name-reads-unknown-user for why, and
for when a version's stored `by_label` is shown in place of these words. A builder account is
example conv.deleted-link.x.a-playbook-made-by-a-builder-account; it keeps the words Vinay Khatri
asked for (prd-work/findings.md f.2026-11-02-builder-accounts-show-unknown-user).

**It replaces** conv.deleted-link.r.a-gone-person-reads-deleted-user, which said "Deleted user"
for a person who is gone (pm:answers.md "when a person is erased their id stays and the screen shows Deleted user"),
and conv.deleted-link.r.a-person-whose-name-read-failed-reads-unknown-user. Both are kept in
`old_ids`. Every person on a Playbooks screen reads through one helper, fe:data/users.ts "export function personLabel(",
in the list's Owner column, the Share dialog's people, the Publish dialog's Who has access, and the
editor's owner, last editor and version authors.

#### conv.deleted-link.r.a-name-still-loading-shows-no-name · A person whose name is still loading shows no name yet
**While** a Playbooks screen shows a person by their platform user id, and the users lookup has not answered yet, **the system shall** show no name text in its place (a blank), and shall not show "Unknown user" for that time.

```rule
id: conv.deleted-link.r.a-name-still-loading-shows-no-name
ears: state
uses: []
cases: [link]
states: []
status: decided
decision: dec.2026-11-03.a-person-with-no-name-reads-unknown-user
questions: []
examples: [conv.deleted-link.x.names-still-loading]
proofs: []
sources:
  - pm:request-2026-11-03-lb-291-deleted-user.md "while names are still loading"
```

## 3. Examples

```example
id: conv.deleted-link.x.a-version-by-a-gone-author
rules: [conv.deleted-link.r.a-deleted-link-reads-as-deleted, conv.deleted-link.r.a-person-with-no-name-reads-unknown-user]
case: link
states: []
given:
  - Raj published v2 of "Vendor MSA" and has since been erased from the platform
when: Ana opens "Vendor MSA" and its Versions list
then:
  - v2 shows with its number, its name and its date, and "Unknown user" where Raj's name was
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
rules: [conv.deleted-link.r.a-person-with-no-name-reads-unknown-user]
case: link
states: []
given:
  - Raj shared "Vendor MSA" with Ben's colleague, and the platform's users lookup gives Ben no name for Raj
when: Ben opens the Playbooks list
then:
  - the Owner column shows Unknown user for "Vendor MSA", never Raj's id
proof: none
```

```example
id: conv.deleted-link.x.a-playbook-made-by-a-builder-account
rules: [conv.deleted-link.r.a-person-with-no-name-reads-unknown-user]
case: link
states: []
given:
  - "Seed NDA" was made by a builder account, from outside the app, so its owner is not a user of this app
  - "Vendor MSA" is shared with Raj, and Raj has since been deleted from the platform
when: Ana opens the Playbooks list, then ⋯ > Share on "Vendor MSA"
then:
  - the Owner column shows Unknown user for "Seed NDA", not Deleted user and not the builder's id
  - the Share dialog lists Raj as Unknown user, so Ana can still take him off
proof: none
```

```example
id: conv.deleted-link.x.names-still-loading
rules: [conv.deleted-link.r.a-name-still-loading-shows-no-name]
case: link
states: []
given:
  - Ana owns "Vendor MSA", and the users lookup has not answered yet
when: Ana opens the Playbooks list
then:
  - the Owner cell of "Vendor MSA" is blank until the names come, then reads Ana's name
  - it never reads Unknown user while the names load
proof: none
```

```example
id: conv.deleted-link.x.the-names-read-fails
rules: [conv.deleted-link.r.a-person-with-no-name-reads-unknown-user]
case: link
states: []
given:
  - Ana owns "Vendor MSA", and every read of the users lookup is refused
when: Ana opens the Playbooks list
then:
  - the Owner cell of "Vendor MSA" reads Unknown user, as for anyone with no name
  - the rest of the list draws as usual
proof: none
```

## 4. Open questions
Which words each kind of thing shows is left to each screen, within the rule.

```question
id: q.conv-deleted-link-person-not-named
blocks: [conv.deleted-link.r.a-person-with-no-name-reads-unknown-user]
ask: A person who is not gone may still be one the platform will not name to this viewer. Do they read Deleted user, or Unknown user?
options: [Unknown user, keeping Deleted user for a person who is really gone (recommended); Deleted user, as for a person who is gone]
recommended: Unknown user, keeping Deleted user for a person who is really gone (recommended)
default_if_no_answer: Unknown user, keeping Deleted user for a person who is really gone (recommended)
door: two-way
who: the PM, Saumya Pandey
status: answered
answer: the first option — pm:answers.md "yes, use the recommended option for each of the small two-way questions of part-2-playbooks opened on 2026-11-02". Decided by Saumya Pandey (delegated in chat 2026-11-02); step: recommended. dec.2026-10-27.pm-is-the-reference carried it. Changed on 2026-11-03 by Sujal Aggarwal: Unknown user for every person the lookup gives no name, gone or not, since the app cannot tell them apart: pm:request-2026-11-03-lb-291-deleted-user.md "Unknown user for everyone". dec.2026-11-03.a-person-with-no-name-reads-unknown-user carries it
```
