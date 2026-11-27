---
id: legal-template-suggestion.accept
kind: action
thing: legal-template-suggestion
verb: update
title: Accept an Editor's suggested change into the template's draft
feature: feat.template-review.scope.accept-and-reject
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.template-page.suggestion-accept]
started_by: []
touches: [legal-template-suggestion.l.template, legal-template-suggestion.l.field]
writes_fields: [legal-template-suggestion.f.state, legal-template-suggestion.f.text-changed-since, legal-template.f.blocks, legal-template.f.title, legal-template.f.field-list, legal-template.f.type, legal-template.f.language, legal-template.f.jurisdiction, legal-template.f.last-updated]
writes_history: [kind.legal-template-activity.change-accepted, kind.legal-template-activity.detail-changed]
edits_kinds: []
reads: [legal-template, legal-template-field]
ours: no-code-yet
status: draft
old_ids: []
---

# Accept an Editor's suggested change into the template's draft

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-template-suggestion-accept.md](../../answers/legal-template-suggestion-accept.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
The template's owner or a Legal Admin accepts a suggestion an Editor made. Its change goes into the
template's draft as if they had made it themselves: words into the wording, a field added, renamed
or deleted, a detail or the name set. The suggestion is Accepted, its mark goes, and the template's
Activity says who accepted whose change, which is how the Editor learns of it. Nothing is published:
the change waits in the draft for the next Publish (legal-template-version.publish).

How accepting is done (one at a time, several at once, in Clavia or in Word) follows Intake's tracked
changes, which the request says are being updated, so those rules wait on
q.legal-template-suggestion-accept-and-reject-follow-intake. Intake today shows tracked changes in
the app and settles them in Word only (legal-document.accept-reject-change.r.changes-are-settled-in-word).
Rejecting is legal-template-suggestion.reject. Nothing of it is built (`ours: no-code-yet`).


**Word mode:** it works here too (legal-template.r.in-word-mode-only-typing-moves-to-word).
## 2. Rules

#### legal-template-suggestion.accept.r.only-the-owner-and-legal-admins-settle · Only the owner and Legal Admins accept or reject
**If** someone who is neither the template's owner nor a Legal Admin tries to accept or reject a suggestion, an Editor on their own suggestion included, **then the system shall** offer them no Accept and no Reject, refuse the call on the server, and leave the suggestion waiting with its author and its via-Clavia mark unchanged.

```rule
id: legal-template-suggestion.accept.r.only-the-owner-and-legal-admins-settle
ears: unwanted
uses: [legal-template.c.may-manage, legal-template.f.owner, legal-template-suggestion.f.author, legal-template-suggestion.f.via-clavia]
cases: [who-may, server-check]
states: [legal-template-suggestion.s.waiting]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template-suggestion.accept.x.matt-has-no-accept, legal-template-suggestion.accept.x.roger-accepts-thirty-days, legal-template-suggestion.reject.x.roger-rejects-the-jurisdiction, legal-template-suggestion.reject.x.sana-cannot-reject-matts]
sources:
  - pm:request-2026-11-26-templates.md "Only the Owner and Legal Admins accept or reject."
  - pm:request-2026-11-26-templates.md "**Accepting and rejecting** — by the owner or a Legal Admin — follows Intake's tracked changes"
  - pm:request-2026-11-26-templates.md "Every control is shown only to the people who may use it; the server checks every action."
```

Accepting or rejecting never changes a suggestion's author, so Activity goes on naming that Editor
(legal-template-suggestion.r.who-sees-the-marks). Whether an Editor may take back their own
waiting words is legal-template-suggestion.r.the-author-takes-it-back, not a reject.

#### legal-template-suggestion.accept.r.how-a-suggestion-is-accepted · How the owner or a Legal Admin accepts
**When** the owner or a Legal Admin accepts suggestions, **the system shall** let them accept one suggestion at a time from its mark on the template page, or every waiting suggestion of one Editor at once; a wording suggestion may also be accepted in Word in Editing mode (legal-template.open-in-editor.r.accept-or-reject-in-word), and a field, detail or name suggestion only in Clavia, until Intake's tracked changes are settled, when Templates takes the same behaviour.

```rule
id: legal-template-suggestion.accept.r.how-a-suggestion-is-accepted
ears: event
uses: [legal-template-suggestion.f.kind, legal-template-suggestion.f.author, legal-template.c.may-manage]
cases: []
states: [legal-template-suggestion.s.waiting]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template-suggestion.accept.x.roger-accepts-all-of-matts]
sources:
  - pm:request-2026-11-26-templates.md "**Accepting and rejecting** follows Intake's tracked changes, which are being updated; Templates takes the same behaviour once it is settled."
  - pm:request-2026-11-26-templates.md "follows Intake's tracked changes, which are being updated; Templates takes the same behaviour once settled."
  - pm:answers.md "one at a time from its mark on the template page, or every waiting suggestion of one Editor at once; a wording suggestion also in Word in Editing mode; a field, detail or name suggestion only in Clavia"
```

The control's words and place on the template page (screen.template-page.suggestion-accept) wait on
the same question.

#### legal-template-suggestion.accept.r.an-accepted-change-goes-into-the-draft · An accepted change goes into the draft
**When** the owner or a Legal Admin accepts a suggestion, **the system shall** make its change in the template's draft as their own change would be made (words into the wording; a field added, renamed or deleted with its placeholders; the detail or the name set), set the suggestion to Accepted, take its mark away for everyone, and move Last updated, publishing nothing.

```rule
id: legal-template-suggestion.accept.r.an-accepted-change-goes-into-the-draft
ears: event
uses: [legal-template-suggestion.f.change, legal-template-suggestion.f.kind, legal-template-suggestion.f.state, legal-template.f.blocks, legal-template.f.last-updated]
cases: []
states: [legal-template-suggestion.s.waiting, legal-template-suggestion.s.accepted]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template-suggestion.accept.x.roger-accepts-thirty-days, legal-template-suggestion.accept.x.roger-accepts-the-rename]
sources:
  - pm:request-2026-11-26-templates.md "Everything — typing in Clavia, edits in Word, changes asked of Clavia, accepted suggestions — goes into the template's **draft**. Nothing of that makes a version."
  - pm:request-2026-11-26-templates.md "Only accepted wording is published."
  - pm:request-2026-11-26-templates.md "When its wording, fields or details last changed."
```

A field change lands as legal-template-field.add, legal-template-field.rename,
legal-template-field.delete or legal-template-field.delete-placeholder land it; a detail as
legal-template.set-detail does; the name as legal-template.update does. Because it is a change to the
draft, a Published template then has unpublished changes (legal-template.c.has-unpublished-changes),
and Intake and Use Template keep using the last published version until the next Publish
(legal-template.r.drafts-come-from-the-published-version). A suggestion whose text changed since it
was made is still applied (legal-template-suggestion.r.a-suggestion-survives-a-change-to-its-text);
one whose text or field is gone is legal-template-suggestion.r.a-suggestion-whose-text-or-field-is-gone.
A suggested name is not checked against other names here; the check is made at Publish
(legal-template.r.two-published-templates-never-share-a-name).

#### legal-template-suggestion.accept.r.the-editor-sees-it-in-activity · The Editor learns of an accept or a reject in Activity only
**When** a suggestion is accepted or rejected, **the system shall** write one line in the template's Activity that names who settled it and whose change it was, "Roger Bennett accepted Matt Rivera's change to Liability", and tell the Editor in no other way: no tag in the list, no email, no notification.

```rule
id: legal-template-suggestion.accept.r.the-editor-sees-it-in-activity
ears: event
uses: [legal-template-suggestion.f.author, legal-template-suggestion.f.state]
cases: [outside]
states: [legal-template-suggestion.s.accepted, legal-template-suggestion.s.rejected]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template-suggestion.accept.x.roger-accepts-thirty-days, legal-template-suggestion.reject.x.roger-rejects-the-jurisdiction]
sources:
  - pm:request-2026-11-26-templates.md "The Editor sees in the template's Activity when a suggestion was accepted or rejected"
  - pm:request-2026-11-26-templates.md "Roger Bennett accepted Matt Rivera's change to Liability"
  - pm:request-2026-11-26-templates.md "No list tag, no email."
  - pm:request-2026-11-26-templates.md "The Editor sees in Activity when a suggestion was accepted or rejected. No other notification."
```

An accept writes legal-template.history.change-accepted; a reject writes
legal-template.history.change-rejected (legal-template-suggestion.reject). Both hold ids and the
heading of the place changed ("to Liability"), and read the two names live. Notifications are planned
for later (feat.template-review.scope.notifications, out).

#### legal-template-suggestion.accept.r.which-activity-lines-an-accept-writes · An accepted detail or field change also writes its own line
**When** a detail suggestion is accepted, **the system shall** write the accepted line and also the line a Details change writes, "changed Jurisdiction to Ireland"; an accepted field suggestion writes the accepted line and the field's own line (added, renamed or deleted a field).

```rule
id: legal-template-suggestion.accept.r.which-activity-lines-an-accept-writes
ears: event
uses: [legal-template-suggestion.f.kind, legal-template.f.type, legal-template.f.language, legal-template.f.jurisdiction]
cases: []
states: [legal-template-suggestion.s.accepted]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template-suggestion.accept.x.roger-accepts-the-jurisdiction]
sources:
  - pm:request-2026-11-26-templates.md "Each change saves at once and writes an Activity line."
  - pm:request-2026-11-26-templates.md "changed <detail> to <value>; added, renamed or deleted a field"
  - pm:answers.md "both: the accepted line, then the detail's or field's own line"
```

#### legal-template-suggestion.accept.r.nothing-is-settled-while-read-only · Nothing is accepted or rejected while the template is read only
**If** the template is Archived, or an older version is on show, **then the system shall** offer no Accept and no Reject, refuse either call on the server, and leave every suggestion waiting until the template is a Draft or Published again.

```rule
id: legal-template-suggestion.accept.r.nothing-is-settled-while-read-only
ears: unwanted
uses: [legal-template.c.is-read-only, legal-template-suggestion.f.state]
cases: [who-may]
states: [legal-template.s.archived, legal-template-suggestion.s.waiting]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template-suggestion.accept.x.old-msa-is-archived, legal-template-suggestion.accept.x.roger-accepts-thirty-days]
sources:
  - pm:request-2026-11-26-templates.md "An archived template is read only, offered nowhere (Intake, Use Template), and keeps its versions, comments and activity."
  - pm:request-2026-11-26-templates.md "Fields, Details and Activity are read only while an older version is on show."
```

Restoring an Archived template brings it back as a Draft (legal-template.restore), and its waiting
suggestions can be settled again.

#### legal-template-suggestion.accept.r.two-suggestions-on-the-same-words · Two suggestions on the same words
**When** a suggestion is accepted and another waiting suggestion is on the same words, **the system shall** keep the other waiting, mark it "The text changed since this was suggested", and still apply it if it is accepted later.

```rule
id: legal-template-suggestion.accept.r.two-suggestions-on-the-same-words
ears: event
uses: [legal-template-suggestion.f.text-changed-since, legal-template-suggestion.f.change]
cases: [same-time, changed-while-open]
states: [legal-template-suggestion.s.waiting]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template-suggestion.accept.x.matt-and-sana-on-clause-4]
sources:
  - pm:request-2026-11-26-templates.md "If the owner changes text that has a waiting suggestion, the suggestion stays, marked"
  - pm:request-2026-11-26-templates.md "accepting it still applies it."
  - pm:answers.md "it keeps waiting, marked The text changed since this was suggested, and can still be accepted"
```

Two Editors who suggest on the same words each see the other's mark too
(legal-template-suggestion.r.who-sees-the-marks), and either may still suggest there.

#### legal-template-suggestion.accept.r.a-suggestion-already-settled · A suggestion already settled is not settled again
**If** an Accept or a Reject arrives for a suggestion that is no longer waiting, because another owner or Legal Admin settled it a moment before, **then the system shall** change nothing, keep the first answer, and take the mark off the screen of the person who pressed.

```rule
id: legal-template-suggestion.accept.r.a-suggestion-already-settled
ears: unwanted
uses: [legal-template-suggestion.f.state]
cases: [same-time]
states: [legal-template-suggestion.s.accepted, legal-template-suggestion.s.rejected]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template-suggestion.accept.x.roger-and-asha-at-once, legal-template-suggestion.accept.x.roger-accepts-thirty-days]
sources:
  - pm:request-2026-11-26-templates.md "Only the Owner and Legal Admins accept or reject."
  - pm:answers.md "the first to arrive stands; the second changes nothing and the mark goes from that person's screen"
```

#### legal-template-suggestion.accept.r.an-accept-lands-whole-or-not-at-all · An accept lands whole, or not at all
**If** any write of an accept fails (the draft, the suggestion's state or the Activity line), **then the system shall** leave the draft, the suggestion and Activity as they were before, keep the suggestion waiting with its mark, and say the accept did not go through.

```rule
id: legal-template-suggestion.accept.r.an-accept-lands-whole-or-not-at-all
ears: unwanted
uses: [legal-template-suggestion.f.state, legal-template.f.blocks]
cases: [part-done, call-fails]
states: [legal-template-suggestion.s.waiting]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template-suggestion.accept.x.the-draft-write-fails]
sources:
  - pm:request-2026-11-26-templates.md "Only accepted wording is published."
  - pm:answers.md "nothing: all three land together or none does, the suggestion still waits, and a message says the accept did not go through"
```

## 3. Examples

```example
id: legal-template-suggestion.accept.x.roger-accepts-thirty-days
rules: [legal-template-suggestion.accept.r.an-accepted-change-goes-into-the-draft, legal-template-suggestion.accept.r.the-editor-sees-it-in-activity, legal-template-suggestion.accept.r.only-the-owner-and-legal-admins-settle, legal-template-suggestion.accept.r.nothing-is-settled-while-read-only, legal-template-suggestion.accept.r.a-suggestion-already-settled]
case: happy path
states: [legal-template.s.published, legal-template-suggestion.s.waiting]
given:
  - Roger Bennett owns "Mutual NDA (UK)", Published as v1; Matt Rivera, its Editor, suggested "30 days" for "60 days" in clause 4, headed Liability
when: Roger accepts Matt's suggestion on the template page
then:
  - clause 4 reads "30 days" with no mark; the suggestion is Accepted
  - Details reads "v2 · v1 published"; Last updated reads today
  - Activity reads "Roger Bennett accepted Matt Rivera's change to Liability"
  - Matt gets no email and no tag in the list
  - read back: Matt reopens the template and reads that line in Activity, and clause 4 reads "30 days"; Use Template from the list still reads "60 days" until the next Publish
proof: none
```

```example
id: legal-template-suggestion.accept.x.matt-has-no-accept
rules: [legal-template-suggestion.accept.r.only-the-owner-and-legal-admins-settle]
case: who-may
states: [legal-template-suggestion.s.waiting]
given:
  - Matt Rivera, an Editor, sees his own suggestion on clause 4 of "Mutual NDA (UK)"
when: he points at it, and an accept call for it is sent to the server in his name
then:
  - his mark shows who and when, with no Accept and no Reject
  - the call is refused; the suggestion still waits, still his
  - read back: Roger reopens the template and sees Matt's mark still waiting
proof: none
```

```example
id: legal-template-suggestion.accept.x.roger-accepts-all-of-matts
rules: [legal-template-suggestion.accept.r.how-a-suggestion-is-accepted]
case: n/a: settling many at once
states: [legal-template-suggestion.s.waiting, legal-template-suggestion.s.accepted]
given:
  - Matt has three suggestions waiting on "DPA (EU)" and Sana has one
when: Asha, a Legal Admin, accepts all of Matt's
then:
  - Matt's three go into the draft and are Accepted; Sana's still waits
  - read back: Asha reopens "DPA (EU)" and sees only Sana's mark
proof: none
```

```example
id: legal-template-suggestion.accept.x.roger-accepts-the-rename
rules: [legal-template-suggestion.accept.r.an-accepted-change-goes-into-the-draft]
case: n/a: a field suggestion accepted
states: [legal-template-suggestion.s.accepted]
given:
  - Matt suggested "rename [Customer] to [Client]" on "Mutual NDA (UK)", where Customer is used in 4 places
when: Roger accepts it
then:
  - the field is Client in the Fields list and in all 4 places, as Rename makes it
  - read back: Roger reloads the page and the Fields list reads Client, Used in 4 places
proof: none
```

```example
id: legal-template-suggestion.accept.x.roger-accepts-the-jurisdiction
rules: [legal-template-suggestion.accept.r.which-activity-lines-an-accept-writes]
case: n/a: a detail suggestion accepted
states: [legal-template-suggestion.s.accepted]
given:
  - Matt suggested Jurisdiction Ireland on "Mutual NDA (UK)", whose Jurisdiction is England and Wales
when: Roger accepts it
then:
  - Details reads Ireland
  - Activity has two new lines: Roger Bennett accepted Matt Rivera's change to Jurisdiction, and Roger Bennett changed Jurisdiction to Ireland
  - read back: Matt reopens the template's Activity tab and reads both lines, newest first
proof: none
```

```example
id: legal-template-suggestion.accept.x.old-msa-is-archived
rules: [legal-template-suggestion.accept.r.nothing-is-settled-while-read-only]
case: who-may
states: [legal-template.s.archived, legal-template-suggestion.s.waiting]
given:
  - "Old MSA" is Archived with one of Matt's suggestions waiting
when: Roger opens it and points at the mark, and an accept call for it reaches the server
then:
  - the mark offers no Accept and no Reject, and the call is refused
  - read back: after Roger restores "Old MSA", it is a Draft and the same suggestion offers Accept again
proof: none
```

```example
id: legal-template-suggestion.accept.x.matt-and-sana-on-clause-4
rules: [legal-template-suggestion.accept.r.two-suggestions-on-the-same-words]
case: same-time
states: [legal-template-suggestion.s.waiting]
given:
  - on clause 4 of "Mutual NDA (UK)", Matt suggested "30 days" and Sana suggested "45 days" for "60 days"
when: Roger accepts Sana's
then:
  - clause 4 reads "45 days"
  - Matt's still waits, marked "The text changed since this was suggested"
  - read back: Roger reopens the template and Matt's suggestion is still there, marked
proof: none
```

```example
id: legal-template-suggestion.accept.x.roger-and-asha-at-once
rules: [legal-template-suggestion.accept.r.a-suggestion-already-settled]
case: same-time
states: [legal-template-suggestion.s.rejected]
given:
  - Roger and Asha both have "DPA (EU)" open, with Matt's suggestion on clause 2 waiting
when: Asha rejects it, and a moment later Roger presses Accept on the same mark
then:
  - the suggestion stays Rejected and clause 2 is unchanged
  - Roger's mark goes from his screen
  - read back: Activity holds one line, Asha's reject, and no accept
proof: none
```

```example
id: legal-template-suggestion.accept.x.the-draft-write-fails
rules: [legal-template-suggestion.accept.r.an-accept-lands-whole-or-not-at-all]
case: call-fails
states: [legal-template-suggestion.s.waiting]
given:
  - Matt's suggestion waits on clause 4; the server will fail the write of the draft
when: Roger accepts it
then:
  - the suggestion still waits with its mark, clause 4 is unchanged, and Activity has no new line
  - read back: Roger reloads the page and the mark is still there
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-template-suggestion.accept~legal-template-suggestion.l.template | legal-template-suggestion.l.template | cascade | the template's draft takes the change, and its Last updated moves; nothing is published | legal-template-suggestion.accept.r.an-accepted-change-goes-into-the-draft | decided | see legal-template-suggestion.accept.r.an-accepted-change-goes-into-the-draft |
| legal-template-suggestion.accept~legal-template-suggestion.l.field | legal-template-suggestion.l.field | cascade | an accepted field suggestion renames or deletes the field it names, with every placeholder of it, as the field's own action does | legal-template-suggestion.accept.r.an-accepted-change-goes-into-the-draft | decided | see legal-template-suggestion.accept.r.an-accepted-change-goes-into-the-draft |

## 5. People part way through
None: a suggestion has no part-way state, and no reach row names one (legal-template-suggestion,
sections 4 and 5). An Editor whose suggestion is accepted is in the middle of nothing.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-template-suggestion.accept.k.same-time | same-time | legal-template-suggestion.accept.r.a-suggestion-already-settled |
| legal-template-suggestion.accept.k.copy | copy | n/a: accepting copies nothing; a suggestion is never copied, and a clone carries none |
| legal-template-suggestion.accept.k.outside | outside | n/a: an accept calls nothing outside the app; the Editor learns of it only in Activity, with no email and no notification (legal-template-suggestion.accept.r.the-editor-sees-it-in-activity) |
| legal-template-suggestion.accept.k.who-may | who-may | legal-template-suggestion.accept.r.only-the-owner-and-legal-admins-settle |
| legal-template-suggestion.accept.k.server-check | server-check | legal-template-suggestion.accept.r.only-the-owner-and-legal-admins-settle |
| legal-template-suggestion.accept.k.time | time | n/a: an accept takes effect at once; a suggestion waits without end and nothing settles it on a timer |
| legal-template-suggestion.accept.k.part-done | part-done | legal-template-suggestion.accept.r.an-accept-lands-whole-or-not-at-all |
| legal-template-suggestion.accept.k.call-fails | call-fails | legal-template-suggestion.accept.x.the-draft-write-fails |
| legal-template-suggestion.accept.k.changed-while-open | changed-while-open | legal-template-suggestion.accept.r.two-suggestions-on-the-same-words |
| legal-template-suggestion.accept.k.empty-input | empty-input | n/a: Accept takes no input; it acts on the suggestion pressed |
| legal-template-suggestion.accept.k.deleted-link | deleted-link | legal-template-suggestion.r.a-suggestion-whose-text-or-field-is-gone |
| legal-template-suggestion.accept.k.template-gone | template-gone | legal-template.r.a-deleted-templates-link-says-so |
| legal-template-suggestion.accept.k.read-cap | read-cap | n/a: it reads one suggestion and its one template; no list of rows is read |
| legal-template-suggestion.accept.k.read-only | read-only | legal-template-suggestion.accept.r.nothing-is-settled-while-read-only |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-template-suggestion.accept.t.activity-line | screen.template-page.tab-activity | Roger Bennett accepted Matt Rivera's change to Liability | the suggestion's change is now in the draft, not yet published; the line names who accepted it, whose change it was and where | legal-template-suggestion.accept.r.the-editor-sees-it-in-activity | n/a: no code yet |
| legal-template-suggestion.accept.t.text-changed | screen.template-page.suggestion-mark | The text changed since this was suggested | the words under the suggestion were changed after it was made; it still waits, and accepting it still applies its change | legal-template-suggestion.r.a-suggestion-survives-a-change-to-its-text | n/a: no code yet |

## 8. Open questions

```question
id: q.legal-template-suggestion-accept-and-reject-follow-intake
blocks: [legal-template-suggestion.accept.r.how-a-suggestion-is-accepted, legal-template-suggestion.reject.r.how-a-suggestion-is-rejected]
ask: The request says accepting and rejecting suggestions follows Intake's tracked changes, which are being updated, and Templates takes the same behaviour once it is settled. Intake today shows tracked changes in the app and settles them only in Word (legal-document.accept-reject-change.r.changes-are-settled-in-word). Until Intake's new way is settled, how do the owner and Legal Admins accept and reject a template's suggestions?
options: [one at a time from its mark on the template page, or every waiting suggestion of one Editor at once; a wording suggestion also in Word in Editing mode; a field, detail or name suggestion only in Clavia | one at a time from its mark on the template page only | in Word only, as Intake today, with field, detail and name suggestions on the template page | wait: nothing is built until Intake's new way is written, then copy it]
recommended: one at a time from its mark on the template page, or every waiting suggestion of one Editor at once; a wording suggestion also in Word in Editing mode; a field, detail or name suggestion only in Clavia
default_if_no_answer: one at a time from its mark on the template page, or every waiting suggestion of one Editor at once; a wording suggestion also in Word in Editing mode; a field, detail or name suggestion only in Clavia
door: two-way
level: main
who: [product]
status: answered
answer: the recommended option, Hitansh Chandra on 2026-11-27 - pm:answers.md "one at a time from its mark on the template page, or every waiting suggestion of one Editor at once; a wording suggestion also in Word in Editing mode; a field, detail or name suggestion only in Clavia"
```

```question
id: q.legal-template-suggestion-accept-writes-which-lines
blocks: [legal-template-suggestion.accept.r.which-activity-lines-an-accept-writes]
ask: Accepting a detail or field suggestion changes the template as a Details or Fields change does, and each of those writes its own Activity line. Does an accept write that line too, or only the accepted line?
options: [both: the accepted line, then the detail's or field's own line | only the accepted line, which says what changed | only the detail's or field's own line, naming the person who accepted it]
recommended: both: the accepted line, then the detail's or field's own line
default_if_no_answer: both: the accepted line, then the detail's or field's own line
door: two-way
level: edge
who: [product]
status: answered
answer: the recommended option, Hitansh Chandra on 2026-11-27 - pm:answers.md "both: the accepted line, then the detail's or field's own line"
```

```question
id: q.legal-template-suggestion-two-on-the-same-words
blocks: [legal-template-suggestion.accept.r.two-suggestions-on-the-same-words]
ask: Two Editors suggest different changes to the same words, and the owner accepts one. What becomes of the other?
options: [it keeps waiting, marked The text changed since this was suggested, and can still be accepted | it is rejected by itself, and Activity says so | it keeps waiting unmarked]
recommended: it keeps waiting, marked The text changed since this was suggested, and can still be accepted
default_if_no_answer: it keeps waiting, marked The text changed since this was suggested, and can still be accepted
door: two-way
level: edge
who: [product]
status: answered
answer: the recommended option, Hitansh Chandra on 2026-11-27 - pm:answers.md "it keeps waiting, marked The text changed since this was suggested, and can still be accepted"
```

```question
id: q.legal-template-suggestion-settled-twice
blocks: [legal-template-suggestion.accept.r.a-suggestion-already-settled]
ask: The owner and a Legal Admin both have a template open, and each settles the same suggestion a moment apart, one accepting and one rejecting. Which answer stands?
options: [the first to arrive stands; the second changes nothing and the mark goes from that person's screen | the last to arrive stands | the second is refused with a message saying who settled it first]
recommended: the first to arrive stands; the second changes nothing and the mark goes from that person's screen
default_if_no_answer: the first to arrive stands; the second changes nothing and the mark goes from that person's screen
door: two-way
level: edge
who: [product]
status: answered
answer: the recommended option, Hitansh Chandra on 2026-11-27 - pm:answers.md "the first to arrive stands; the second changes nothing and the mark goes from that person's screen"
```

```question
id: q.legal-template-suggestion-accept-half-done
blocks: [legal-template-suggestion.accept.r.an-accept-lands-whole-or-not-at-all]
ask: An accept writes the draft, the suggestion's state and an Activity line. If one of those writes fails, what is left?
options: [nothing: all three land together or none does, the suggestion still waits, and a message says the accept did not go through | the draft keeps the change and the suggestion is marked Accepted later, when the write is tried again]
recommended: nothing: all three land together or none does, the suggestion still waits, and a message says the accept did not go through
default_if_no_answer: nothing: all three land together or none does, the suggestion still waits, and a message says the accept did not go through
door: two-way
level: edge
who: [engineering]
status: answered
answer: the recommended option, Hitansh Chandra on 2026-11-27 - pm:answers.md "nothing: all three land together or none does, the suggestion still waits, and a message says the accept did not go through"
```
