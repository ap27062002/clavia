---
id: legal-counterparty-name.add
kind: action
thing: legal-counterparty-name
verb: create
title: Put a new counterparty name in the stored list
feature: feat.repository-details.scope.document-fields
who_may: [actor.lawyer, actor.legal-admin, actor.requester, actor.clavia]
started_from: []
started_by: [legal-repository-document.add, legal-repository-document.set-counterparty, legal-activity.legal-intake-update-field, legal-intake-settings.legal-intake-create-request]
touches: []
writes_fields: [legal-counterparty-name.f.name]
writes_history: []
edits_kinds: []
reads: [legal-counterparty-name]
ours: no-code-yet
status: removed
old_ids: [legal-counterparty-name.add.r.a-draft-requests-name-joins -> legal-counterparty-name.add.r.a-drafts-name-joins-on-submit]
---

# Put a new counterparty name in the stored list

> **Removed on 2026-11-15** (dec.2026-11-15.counterparty-is-free-text-on-each-document). The company-wide list of counterparty names is not made. A Repository document keeps its own counterparty names as free text (legal-repository-document.f.counterparty), and no document or Intake request hands a name to a list. This page is kept as history; nothing on it is built.

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-counterparty-name-add.md](../../answers/legal-counterparty-name-add.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Four actions set a counterparty name that joins the list: on a Repository document,
legal-repository-document.add and legal-repository-document.set-counterparty; on an Intake request,
legal-activity.legal-intake-update-field and legal-intake-settings.legal-intake-create-request. A
name on Clavia's chat draft joins only when the request is submitted, so
legal-request.legal-intake-update-draft does not start it
(legal-counterparty-name.add.r.a-drafts-name-joins-on-submit). Each hands this action every
counterparty name it saves, matched or not, and this action is the one place that decides whether
the name is new: it reads the stored names and compares
(the approximate name match, removed with this page, legal-counterparty-name.r.names-only-never-removed). No person
starts it from a screen, and nothing on a screen tells anyone it ran; see
legal-counterparty-name.r.only-the-counterparty-dropdown-shows-it for where the names are seen.
Nothing of this is built yet.

## 2. Rules

#### legal-counterparty-name.add.r.a-new-name-is-stored-as-saved · A name no stored name matches is stored as its record holds it
**When** it is handed a name from any starter but a Legal user's typing in the Repository's Counterparty field, and the approximate name match, removed with this page finds it in no stored row, **the system shall** write one new row holding that name in the exact spelling of the record that first held it, in the same moment that record is saved.

```rule
id: legal-counterparty-name.add.r.a-new-name-is-stored-as-saved
ears: event
uses: [legal-counterparty-name.f.name]
cases: []
states: []
status: removed
decision: dec.2026-11-12.the-counterparty-list-is-stored-names
questions: []
examples: []
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "Also if user edits and writes a new name then add that in the list"
  - pm:request-2026-11-12-repository.md "Store names only"
  - pm:request-2026-11-12-repository.md "First try to match, if you find an approximate match then don't create a new one"
```

#### legal-counterparty-name.add.r.a-typed-name-is-new-unless-exactly-stored · A name typed in the Repository is stored unless the very same name is
**When** it is handed a name a Legal user typed and saved in a Repository document's Counterparty field (legal-repository-document.set-counterparty), **the system shall** store it as a new name unless a stored name is exactly the same, capitals and leading, trailing and repeated spaces aside; a name that only approximately matches a stored one is stored as a new name, since the person chose to type it rather than pick it.

```rule
id: legal-counterparty-name.add.r.a-typed-name-is-new-unless-exactly-stored
ears: event
uses: [legal-counterparty-name.f.name]
cases: [bad-input]
states: []
status: removed
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: []
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "The stored 'Acme Corp'"
  - pm:request-2026-11-12-repository.md "Ignore case and spaces"
  - pm:request-2026-11-12-repository.md "A typed counterparty adds nothing only on an exact match. Does exact ignore capitals and extra spaces?"
  - pm:request-2026-11-12-repository.md "When user is typing the relevant search option from the list dropdown appear, then user can click if they find the relevant OR press enter / click outside the box to save the value (if exact match in this cas then dont create new duplicate, if approx match then create a new)"
```

Spaces at the ends are trimmed first (legal-counterparty-name.add.r.spaces-around-a-name).

#### legal-counterparty-name.add.r.spaces-around-a-name · Spaces around a name are trimmed before the match
**If** the saved name has spaces at its start or end, or is only spaces, **then the system shall** trim them before it matches and stores, so a name of only spaces is blank and adds nothing.

```rule
id: legal-counterparty-name.add.r.spaces-around-a-name
ears: unwanted
uses: [legal-counterparty-name.f.name]
cases: [bad-input, empty-input]
states: []
level: edge
status: removed
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: []
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "Trim both ends before matching; only spaces counts as blank and adds nothing"
  - pm:request-2026-11-12-repository.md "Store names only"
```

#### legal-counterparty-name.add.r.a-drafts-name-joins-on-submit · A name on a chat draft request joins the list only when the request is submitted
**When** Clavia's draft request in a chat is given a counterparty name, **the system shall** add nothing to the list until the request is submitted; on submit (legal-intake-settings.legal-intake-create-request) the name joins as for any request, and a draft never submitted adds nothing.

```rule
id: legal-counterparty-name.add.r.a-drafts-name-joins-on-submit
ears: event
uses: [legal-counterparty-name.f.name, legal-request.f.counterparty-name]
cases: []
states: []
level: edge
status: removed
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: []
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "Only once the request is submitted"
  - pm:request-2026-11-12-repository.md "For now make the list with the Counterparty names present across documents in Repository, playbook and Intake section documents, requests etc"
```

#### legal-counterparty-name.add.r.two-near-names-at-once · Two near names saved at once store one name
**If** two actions save approximately matching new names at the same moment, **then the system shall** store only the first to reach the list, and the second shall add nothing.

```rule
id: legal-counterparty-name.add.r.two-near-names-at-once
ears: unwanted
uses: [legal-counterparty-name.f.name]
cases: [same-time]
states: []
level: edge
status: removed
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-counterparty-name-add-two-at-once]
examples: []
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "First try to match, if you find an approximate match then don't create a new one"
  - pm:answers.md "one: the store refuses a name that matches one written a moment before, and the second adds nothing"
```

#### legal-counterparty-name.add.r.a-failed-add-leaves-the-record-saved · A failed add leaves the document or request saved
**If** storing the name fails or does not answer, **then the system shall** keep the document or request saved with its name, and add the name the next time any record is saved with it.

```rule
id: legal-counterparty-name.add.r.a-failed-add-leaves-the-record-saved
ears: unwanted
uses: [legal-counterparty-name.f.name]
cases: [call-fails, part-done]
states: []
level: edge
status: removed
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-counterparty-name-add-fails]
examples: []
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "Store names only"
  - pm:answers.md "the record stays saved with no error shown, and the name is added the next time any record is saved with it"
```

## 3. Examples








## 4. Ripple
None: the action changes no link. A stored name holds no id of any record, and no record stores
the id of a name (legal-counterparty-name, section 6).

## 5. People part way through
None: a stored name has no part-way state, and no reach row names one.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-counterparty-name.add.k.same-time | same-time | legal-counterparty-name.add.r.two-near-names-at-once |
| legal-counterparty-name.add.k.copy | copy | n/a: a name is never copied |
| legal-counterparty-name.add.k.outside | outside | n/a: the name is stored in the app, and nothing is sent out of it |
| legal-counterparty-name.add.k.who-may | who-may | n/a: no person calls it; it runs inside the four actions that start it, each of which checks its own who-may on the server |
| legal-counterparty-name.add.k.time | time | n/a: the name is stored in the same moment its record is saved |
| legal-counterparty-name.add.k.part-done | part-done | legal-counterparty-name.add.r.a-failed-add-leaves-the-record-saved |
| legal-counterparty-name.add.k.call-fails | call-fails | legal-counterparty-name.add.r.a-failed-add-leaves-the-record-saved |
| legal-counterparty-name.add.k.empty-input | empty-input | legal-counterparty-name.r.names-only-never-removed |
| legal-counterparty-name.add.k.deleted-link | deleted-link | n/a: it stores only the name and links to no record; a document or request deleted after it saved the name leaves the name in the list (legal-counterparty-name.r.names-only-never-removed) |
| legal-counterparty-name.add.k.read-cap | read-cap | n/a: the match reads every stored name on the server to compare one name with them, with no row cap, and returns no list to a screen |

## 7. Screen text that must match
None: the list appears on no screen. Nothing shows that a name was added, and no message is shown
(pm:request-2026-11-12-repository.md "This list wont appear anywhere, it would just be in the dropdown of fields");
the stored names are seen only as the Counterparty dropdown's options
(legal-counterparty-name.r.only-the-counterparty-dropdown-shows-it).

## 8. Open questions

```question
id: q.legal-counterparty-name-add-spaces
blocks: [legal-counterparty-name.add.r.spaces-around-a-name]
ask: A counterparty name is saved with spaces at its start or end, or is only spaces. What goes in the stored list?
options: [the spaces at both ends are trimmed before the match, and a name of only spaces is blank and adds nothing; the name is stored exactly as saved]
recommended: the spaces at both ends are trimmed before the match, and a name of only spaces is blank and adds nothing
default_if_no_answer: the spaces at both ends are trimmed before the match, and a name of only spaces is blank and adds nothing
door: two-way
level: edge
who: [product]
status: answered
answer: the spaces at both ends are trimmed before the match, and a name of only spaces is blank and adds nothing — decided by Hitansh Chandra, pm:request-2026-11-12-repository.md "Trim both ends before matching; only spaces counts as blank and adds nothing"
```

```question
id: q.legal-counterparty-name-add-from-a-draft
blocks: [legal-counterparty-name.add.r.a-drafts-name-joins-on-submit]
ask: Clavia builds a draft request in a chat, and a person may never submit it. Does a counterparty name on such a draft join the stored list?
options: [yes, at once, since the answer names requests and a draft is one; no, only once the request is submitted]
recommended: yes, at once, since the answer names requests and a draft is one
default_if_no_answer: yes, at once, since the answer names requests and a draft is one
door: two-way
level: edge
who: [product]
status: answered
answer: no, only once the request is submitted — decided by Hitansh Chandra, pm:request-2026-11-12-repository.md "Only once the request is submitted". legal-request.legal-intake-update-draft no longer starts legal-counterparty-name.add
```

```question
id: q.legal-counterparty-name-add-two-at-once
blocks: [legal-counterparty-name.add.r.two-near-names-at-once]
ask: Two saves at the same moment bring two new names that approximately match each other, such as "Acme Corp" and "ACME Corp.". How many names are stored?
options: [one: the store refuses a name that matches one written a moment before, and the second adds nothing; two, and the list keeps both]
recommended: one: the store refuses a name that matches one written a moment before, and the second adds nothing
default_if_no_answer: one: the store refuses a name that matches one written a moment before, and the second adds nothing
door: two-way
level: edge
who: [engineering]
status: answered
answer: one: the store refuses a name that matches one written a moment before, and the second adds nothing — pm:answers.md "one: the store refuses a name that matches one written a moment before, and the second adds nothing". Decided by Sujal Aggarwal, 2026-11-14
```

```question
id: q.legal-counterparty-name-add-fails
blocks: [legal-counterparty-name.add.r.a-failed-add-leaves-the-record-saved]
ask: A document or request is saved with a new counterparty name, and storing the name in the list fails. What happens?
options: [the record stays saved with no error shown, and the name is added the next time any record is saved with it; the record's save is undone and the person sees the error; the record stays saved and a nightly run adds every missing name]
recommended: the record stays saved with no error shown, and the name is added the next time any record is saved with it
default_if_no_answer: the record stays saved with no error shown, and the name is added the next time any record is saved with it
door: two-way
level: edge
who: [engineering]
status: answered
answer: the record stays saved with no error shown, and the name is added the next time any record is saved with it — pm:answers.md "the record stays saved with no error shown, and the name is added the next time any record is saved with it". Decided by Sujal Aggarwal, 2026-11-14
```

```question
id: q.legal-counterparty-name-add-what-exact-means
blocks: [legal-counterparty-name.add.r.a-typed-name-is-new-unless-exactly-stored]
ask: A typed counterparty name adds no new name only when it is an exact match of a stored one. Is "kestrel ltd" an exact match of "Kestrel Ltd"?
options: [yes: letter case is ignored, and spaces at the ends are trimmed, nothing else; no: every letter must be the same, case included]
recommended: yes: letter case is ignored, and spaces at the ends are trimmed, nothing else
default_if_no_answer: yes: letter case is ignored, and spaces at the ends are trimmed, nothing else
door: two-way
level: edge
who: [product]
status: answered
answer: yes: a typed name is exact when it equals a stored name once capitals are ignored and leading, trailing and repeated spaces are set aside — decided by Hitansh Chandra, pm:request-2026-11-12-repository.md "Ignore case and spaces", on the line pm:request-2026-11-12-repository.md "A typed counterparty adds nothing only on an exact match. Does exact ignore capitals and extra spaces?"
```
