---
id: legal-counterparty-name
kind: thing
title: Counterparty name
part: part-6-vault
features: [feat.repository-details, feat.repository-add]
stored_as: legal_counterparty_name
parent: none
held_by: []
runs: no
status: draft
old_ids: []
---

# Counterparty name

## 1. What it is
One counterparty name in the company's stored list, and nothing else: no link to a document, a
request or a company record. The list is what the Repository details page's Counterparty dropdown
offers. A name joins it the first time a Repository document or an Intake request holds it, unless
an approximately matching name is already there, and no delete or erase ever takes it out.

The list has no screen of its own: nobody sees it, edits it or removes a name from it. Nothing of
this record is built yet; the table name `legal_counterparty_name` is planned.

**Not the same as** `OBJ_lb_counterparty`, the company register record, which keeps its not-written
row (pm:request-2026-11-12-repository.md "No, leave it unwritten"). **Not the same as** a document's
counterparty (legal-repository-document.f.counterparty) or a request's
(legal-request.f.counterparty-name): those keep their name as words on their own row, and this list
only offers names to pick.

## 2. Fields
| id | name | stored as | type | required | personal | holds ids of | meaning | source |
|---|---|---|---|---|---|---|---|---|
| legal-counterparty-name.f.name | name | `name` | text | yes | no | n/a: words, not an id | one counterparty name, as first set on a document or a request. No two rows hold names that approximately match (legal-repository-document.c.names-match), and none is blank. Not marked personal: a counterparty that is a person, such as a sole trader, keeps their name here like any other name, as Intake keeps its request's counterparty (dec.2026-11-13.a-persons-counterparty-name-is-kept) | pm:request-2026-11-12-repository.md "Store names only" · pm:request-2026-11-12-repository.md "Yes, keep it like any other name, as Intake already does" |

## 3. States
None: a stored name has no status. It is in the list from the moment it is added, for good.

## 4. Part-way states
None: nobody moves through a name over time, and nothing about it runs on a clock.

## 5. Part-way things that reach it
None: this thing has no part-way state.

## 6. Links it stores
None: a name holds no id of any record. A document or a request that uses the name keeps it as
words, and no record stores the id of a name either.

## 7. Points at me
Made by the script into [generated/points-at-me.md](../../generated/points-at-me.md). Not written here.

<!-- made by build.py: start. Do not edit by hand. -->
**What happens when someone acts on it:** [Put a new counterparty name in the stored list](../../answers/legal-counterparty-name-add.md).

**Everything that reaches me.** Every action on another thing that changes this thing. The answer and its rule live on the page in the last column.

Nothing on another thing reaches it.

**Its own actions that other things start:**

| started by | runs | full answer |
|---|---|---|
| the action Make a Repository document from a file that passed its checks (`legal-repository-document.add`) | legal-counterparty-name.add | [open](../../answers/legal-counterparty-name-add.md) |
| the action Change a document's counterparty (`legal-repository-document.set-counterparty`) | legal-counterparty-name.add | [open](../../answers/legal-counterparty-name-add.md) |
| the action Change one field of a request (`legal-activity.legal-intake-update-field`) | legal-counterparty-name.add | [open](../../answers/legal-counterparty-name-add.md) |
| the action Submit a request (`legal-intake-settings.legal-intake-create-request`) | legal-counterparty-name.add | [open](../../answers/legal-counterparty-name-add.md) |

<!-- made by build.py: end -->

## 8. Conditions
None: the one test this list needs, whether two names approximately match, is
legal-repository-document.c.names-match on the document's page.

## 9. Always-true rules

#### legal-counterparty-name.r.names-only-never-removed · The list keeps names only, adds a new one once, and never removes one
**The system shall** store each counterparty name once, as words only, adding a name the first time a Repository document or a submitted Intake request is given it (a chat draft's name joins on submit, legal-counterparty-name.add.r.a-drafts-name-joins-on-submit), unless a stored name already matches it (approximately, for a name read on arrival or set by Intake, legal-repository-document.c.names-match; exactly, case and spaces aside, for a name a Legal user types on a document, legal-counterparty-name.add.r.a-typed-name-is-new-unless-exactly-stored), never adding a blank name, and never removing a name, whatever is later deleted or erased.

```rule
id: legal-counterparty-name.r.names-only-never-removed
ears: ubiquitous
uses: [legal-counterparty-name.f.name, legal-repository-document.c.names-match]
cases: [empty-input, deleted-link]
states: []
status: decided
decision: dec.2026-11-12.the-counterparty-list-is-stored-names
questions: []
examples: [legal-counterparty-name.x.a-name-outlives-its-last-document, legal-counterparty-name.x.a-near-name-is-not-added]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "Store names only"
  - pm:request-2026-11-12-repository.md "No, it stays"
  - pm:request-2026-11-12-repository.md "Also if user edits and writes a new name then add that in the list"
  - pm:request-2026-11-12-repository.md "First try to match, if you find an approximate match then don't create a new one"
  - pm:request-2026-11-12-repository.md "When user is typing the relevant search option from the list dropdown appear, then user can click if they find the relevant OR press enter / click outside the box to save the value (if exact match in this cas then dont create new duplicate, if approx match then create a new)"
  - pm:request-2026-11-12-repository.md "A counterparty on an Intake draft that is never submitted: does it join the list?"
  - pm:request-2026-11-12-repository.md "Only once the request is submitted"
```

dec.2026-11-12.the-counterparty-list-is-stored-names records these answers. legal-counterparty-name.add does the adding. It is started by every action that sets a
counterparty name: on a Repository document, legal-repository-document.add and
legal-repository-document.set-counterparty; on an Intake request,
legal-activity.legal-intake-update-field and legal-intake-settings.legal-intake-create-request. For a
chat draft, see legal-counterparty-name.add.r.a-drafts-name-joins-on-submit.

```example
id: legal-counterparty-name.x.a-name-outlives-its-last-document
rules: [legal-counterparty-name.r.names-only-never-removed]
case: deleted-link
states: []
given:
  - "Kestrel Ltd" is stored, and one document, which a Legal user then deletes, is the only record that used it
when: the Undo message goes and the delete is sent
then:
  - read back: the Counterparty dropdown on any document still offers "Kestrel Ltd"
proof: none
```

```example
id: legal-counterparty-name.x.a-near-name-is-not-added
rules: [legal-counterparty-name.r.names-only-never-removed]
case: bad-input
states: []
given:
  - "Acme Corp" is stored
when: an Intake request is given the counterparty "ACME Corp."
then:
  - no new name is stored
  - read back: the Counterparty dropdown offers "Acme Corp" once
proof: none
```

#### legal-counterparty-name.r.starts-with-every-name-in-use · The list starts with every name already in use
**When** the stored list is first made, **the system shall** fill it with every distinct counterparty name already on a Repository document or a submitted Intake request, never a chat draft that was not submitted, approximately matching names stored once.

```rule
id: legal-counterparty-name.r.starts-with-every-name-in-use
ears: event
uses: [legal-counterparty-name.f.name, legal-repository-document.f.counterparty, legal-request.f.counterparty-name]
cases: [empty-input]
states: []
status: decided
decision: dec.2026-11-12.the-counterparty-list-is-stored-names
questions: []
examples: [legal-counterparty-name.x.the-list-is-made]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "For now make the list with the Counterparty names present across documents in Repository, playbook and Intake section documents, requests etc"
  - pm:request-2026-11-12-repository.md "Store names only"
  - pm:request-2026-11-12-repository.md "Playbooks and Intake documents have no Counterparty field yet, so for now the counterparty list reads Repository documents and Intake requests only. Is that OK?"
  - pm:request-2026-11-12-repository.md "Yes, for now"
  - pm:request-2026-11-12-repository.md "A counterparty on an Intake draft that is never submitted: does it join the list?"
  - pm:request-2026-11-12-repository.md "Only once the request is submitted"
```

The first answer also names playbooks and Intake's documents. Neither has a counterparty field yet,
so for now the list reads Repository documents and Intake requests only; the person confirmed that
reading. An Intake document's counterparty is its request's.

```example
id: legal-counterparty-name.x.the-list-is-made
rules: [legal-counterparty-name.r.starts-with-every-name-in-use]
case: empty-input
states: []
given:
  - submitted Intake requests name "TechNova UK Ltd.", "Birch Labs" and "BIRCH LABS"; a request with no counterparty also exists
  - a chat draft that was never submitted names "Orion Freight"
when: the list is first made
then:
  - it holds "TechNova UK Ltd." and one Birch Labs name
  - nothing is stored for the request with no counterparty, and nothing for "Orion Freight"
proof: none
```

#### legal-counterparty-name.r.only-the-counterparty-dropdown-shows-it · The list shows only as the Counterparty dropdown's options
**The system shall** show the stored names only as the options of the Counterparty field's dropdown on a Repository document's details page, and shall offer no screen, page, menu item or other way to see, edit or remove the list.

```rule
id: legal-counterparty-name.r.only-the-counterparty-dropdown-shows-it
ears: ubiquitous
uses: [legal-counterparty-name.f.name]
cases: [who-may]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-counterparty-name.x.no-place-to-edit-the-list]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "This list wont appear anywhere, it would just be in the dropdown of fields"
```

A wrongly spelt name stays offered: nothing takes it out. A Legal user can still type the right
spelling on a document (legal-repository-document.r.a-typed-name-joins-the-list).

```example
id: legal-counterparty-name.x.no-place-to-edit-the-list
rules: [legal-counterparty-name.r.only-the-counterparty-dropdown-shows-it]
case: who-may
states: []
given:
  - Ravi is a Legal Admin and "Alpen Bnak AG", a misspelling, is stored
when: he looks in the rail, the Repository, the Intake pages and Settings for the list
then:
  - no page, menu item or control shows, edits or removes it
  - "Alpen Bnak AG" is still offered in a document's Counterparty dropdown
proof: none
```

#### legal-counterparty-name.r.intake-keeps-its-own-counterparty-field · Intake's counterparty field does not offer the list
**The system shall** leave Intake's own counterparty field as it is, not offering the stored names; only the Repository's Counterparty dropdown reads the list.

```rule
id: legal-counterparty-name.r.intake-keeps-its-own-counterparty-field
ears: ubiquitous
uses: [legal-request.f.counterparty-name]
cases: []
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-counterparty-name.x.intake-field-unchanged]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "Should Intake's own Counterparty field offer the stored list too?"
  - pm:request-2026-11-12-repository.md "No"
  - pm:request-2026-11-12-repository.md "This list wont appear anywhere, it would just be in the dropdown of fields"
```

The person answered No on that line.

```example
id: legal-counterparty-name.x.intake-field-unchanged
rules: [legal-counterparty-name.r.intake-keeps-its-own-counterparty-field]
case: state
states: []
given:
  - "Kestrel Ltd" is stored, from a Repository document
when: a requester fills in a new Intake request's counterparty
then:
  - Intake's field does not offer "Kestrel Ltd"
proof: none
```

#### legal-counterparty-name.r.a-persons-name-is-kept-like-any-other · A counterparty that is a person keeps their name in the list
**Where** a counterparty is a person, such as a sole trader, **the system shall** keep their name in the list like any other name, for good.

```rule
id: legal-counterparty-name.r.a-persons-name-is-kept-like-any-other
ears: optional
uses: [legal-counterparty-name.f.name]
cases: [deleted-link]
states: []
status: decided
decision: dec.2026-11-13.a-persons-counterparty-name-is-kept
questions: []
examples: [legal-counterparty-name.x.a-sole-trader]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "Yes, keep it like any other name, as Intake already does"
  - pm:request-2026-11-12-repository.md "No, it stays"
```

dec.2026-11-13.a-persons-counterparty-name-is-kept records it. The name holds no link to the
document or request that used it, and nothing erases it.

```example
id: legal-counterparty-name.x.a-sole-trader
rules: [legal-counterparty-name.r.a-persons-name-is-kept-like-any-other]
case: deleted-link
states: []
given:
  - a consultancy agreement's counterparty is "Maria Okafor", a sole trader, and the document is later deleted
when: a Legal user opens the Counterparty dropdown on another document
then:
  - "Maria Okafor" is still offered
proof: none
```

## 10. Actions
| verb | action | source |
|---|---|---|
| create | legal-counterparty-name.add | pm:request-2026-11-12-repository.md "Also if user edits and writes a new name then add that in the list" |
| update | n/a: a stored name is never changed; a new spelling is a new name, unless it approximately matches one already stored | pm:request-2026-11-12-repository.md "Store names only" |
| delete | n/a: a name is never removed, and the list has no screen to remove one from | pm:request-2026-11-12-repository.md "No, it stays" |
| archive | n/a: a name has no archive | pm:request-2026-11-12-repository.md "No, it stays" |
| restore | n/a: nothing removes a name, so nothing is restored | pm:request-2026-11-12-repository.md "No, it stays" |
| move | n/a: the list is one list | pm:request-2026-11-12-repository.md "This list wont appear anywhere, it would just be in the dropdown of fields" |
| copy | n/a: a name is never copied | pm:request-2026-11-12-repository.md "Store names only" |
| merge | n/a: names are never merged; an approximate match only stops a second name being added | pm:request-2026-11-12-repository.md "First try to match, if you find an approximate match then don't create a new one" |

## 11. History rule
| id | action | record written | copies fields | name readable after target delete | kept for | source |
|---|---|---|---|---|---|---|
| legal-counterparty-name.history.none | legal-counterparty-name.add | none: adding a name leaves no history, audit, log or activity row; the name row itself is the only trace | n/a: no history row is written, so no field is copied into one | n/a: no history row exists | n/a: nothing is kept | pm:request-2026-11-12-repository.md "Store names only" |

## 12. Keep and erase rule
| id | rule | duty | source |
|---|---|---|---|
| legal-counterparty-name.keep.for-good | A stored name is kept for good. No delete or retention erase of a document, and no delete of a request, takes it out, and there is no screen to remove one. It holds the name only, with no link, so it says nothing about which document or request used it. A person's name, as a sole trader's, is kept the same way and nothing erases it (legal-counterparty-name.r.a-persons-name-is-kept-like-any-other, under dec.2026-11-13.a-persons-counterparty-name-is-kept) | n/a: no duty in goals-duties-cost.md names the Repository yet | pm:request-2026-11-12-repository.md "No, it stays" · pm:request-2026-11-12-repository.md "Store names only" · pm:request-2026-11-12-repository.md "Yes, keep it like any other name, as Intake already does" |

## 13. Conflicts
None: the sources agree. The first answer described the list as the names present on documents and
requests; the later answers keep those names stored and never removed, which this page follows.

## 14. Open questions

```question
id: q.legal-counterparty-name-intake-offers-the-list
blocks: [legal-counterparty-name.r.intake-keeps-its-own-counterparty-field]
ask: The stored counterparty list shows only in the Repository's Counterparty dropdown. Should Intake's own counterparty field offer the same names?
options: [no: Intake's field stays as it is, and only the Repository dropdown reads the list; yes: Intake's field offers the stored names too]
recommended: no: Intake's field stays as it is, and only the Repository dropdown reads the list
default_if_no_answer: no: Intake's field stays as it is, and only the Repository dropdown reads the list
door: two-way
level: edge
who: [product]
status: answered
answer: no — pm:request-2026-11-12-repository.md "No", on the line pm:request-2026-11-12-repository.md "Should Intake's own Counterparty field offer the stored list too?"
```

```question
id: q.legal-counterparty-name-a-persons-name
blocks: [legal-counterparty-name.r.a-persons-name-is-kept-like-any-other, legal-counterparty-name.keep.for-good]
ask: The list keeps every counterparty name for good, with no way to remove one. Some counterparties are people (a sole trader, a consultant). May a person's name be kept that way?
options: [yes: a counterparty is a party to a signed contract, the list holds the name only, and Intake already keeps the same name on its request, unmasked; no: a person's name leaves the list when no record uses it any more; no: a Legal Admin may remove a person's name on that person's request]
recommended: yes: a counterparty is a party to a signed contract, the list holds the name only, and Intake already keeps the same name on its request, unmasked
default_if_no_answer: wait
door: one-way
level: main
who: [product]
status: answered
answer: yes: a counterparty is a party to a signed contract, the list holds the name only, and Intake already keeps the same name on its request, unmasked — decided by Hitansh Chandra, pm:request-2026-11-12-repository.md "Yes, keep it like any other name, as Intake already does". dec.2026-11-13.a-persons-counterparty-name-is-kept carries it
```
