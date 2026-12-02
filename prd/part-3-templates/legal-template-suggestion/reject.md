---
id: legal-template-suggestion.reject
kind: action
thing: legal-template-suggestion
verb: update
title: Reject a suggested change
feature: feat.template-review.scope.accept-and-reject
who_may: [actor.lawyer, actor.legal-admin, actor.requester]
started_from: [screen.template-page.suggestion-reject]
started_by: [legal-template.open-in-editor]
touches: [legal-template-suggestion.l.template]
writes_fields: [legal-template-suggestion.f.state]
writes_history: [kind.legal-template-activity.change-rejected]
edits_kinds: []
reads: [legal-template]
ours: no-code-yet
status: draft
old_ids: [legal-template-suggestion.reject.x.roger-rejects-the-jurisdiction -> legal-template-suggestion.reject.x.roger-rejects-the-liability-change]
---

# Reject a suggested change

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-template-suggestion-reject.md](../../answers/legal-template-suggestion-reject.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
**Nothing new is left to reject** once Open in Word went on 2026-12-03 (dec.2026-12-03.templates-have-no-open-in-word). Whether Reject stays is q.legal-template-suggestions-with-no-source.

Turning down a suggestion, a change Word tracked in the template's file, is for the owner or a Legal
Admin in Clavia, or for whoever Word lets in Word. The draft stays as it was, the suggestion is Rejected, its mark goes, and the template's
Activity says who rejected whose change, which is how its author learns of it. A rejected suggestion
is never reopened.

Who may reject, what the author is told, a template that is read only, Word mode and two people
settling the same suggestion are written once on the accept page (legal-template-suggestion.accept):
in Clavia mode it is done from the mark in Clavia; in Word mode the suggestions are read only in
Clavia and a tracked change is rejected in Word, by whoever Word lets
(legal-template.open-in-editor.r.accept-or-reject-in-word). How rejecting is done follows Intake's
tracked changes once they are settled (q.legal-template-suggestion-accept-and-reject-follow-intake).
Nothing of it is built (`ours: no-code-yet`).

## 2. Rules

#### legal-template-suggestion.reject.r.how-a-suggestion-is-rejected · How the owner or a Legal Admin rejects
**When** suggestions are turned down, **the system shall** offer Reject in the same places, to the same people, and for as many suggestions at once, as Accept is offered, in Clavia mode only, and take a reject made in Word in Word mode (legal-template-suggestion.accept.r.how-a-suggestion-is-accepted).

```rule
id: legal-template-suggestion.reject.r.how-a-suggestion-is-rejected
ears: event
uses: [legal-template-suggestion.f.author, legal-template.c.may-manage, legal-template.c.wording-is-edited-in-word]
cases: [locked]
states: [legal-template-suggestion.s.waiting]
status: decided
decision: dec.2026-11-27.in-word-mode-the-content-is-read-only-in-clavia
questions: []
examples: [legal-template-suggestion.reject.x.asha-rejects-all-of-sanas]
sources:
  - pm:request-2026-11-26-templates.md "**Accepting and rejecting** follows Intake's tracked changes, which are being updated; Templates takes the same behaviour once it is settled."
  - pm:answers.md "one at a time from its mark on the template page, or every waiting suggestion of one Editor at once"
  - pm:request-2026-11-26-templates.md "in Word mode the template's content in Clavia (wording, fields, placeholders, suggestions) is read only"
```

The control's words and place (screen.template-page.suggestion-reject) wait on the same question.

#### legal-template-suggestion.reject.r.a-rejected-change-leaves-the-draft-as-it-was · A rejected change leaves the draft as it was
**When** a suggestion is rejected, in Clavia or in Word, **the system shall** set it to Rejected, take its mark away for everyone, and leave the draft's wording, name, fields, details and Last updated as they were, with the suggestion's author and its change kept as they were.

```rule
id: legal-template-suggestion.reject.r.a-rejected-change-leaves-the-draft-as-it-was
ears: event
uses: [legal-template-suggestion.f.state, legal-template-suggestion.f.author, legal-template-suggestion.f.change, legal-template.f.last-updated]
cases: []
states: [legal-template-suggestion.s.waiting, legal-template-suggestion.s.rejected]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template-suggestion.reject.x.roger-rejects-the-liability-change]
sources:
  - pm:request-2026-11-26-templates.md "is a **suggested change**, not a change to the draft."
  - pm:request-2026-11-26-templates.md "Only accepted text is published."
  - pm:request-2026-11-26-templates.md "When its wording, fields or details last changed."
```

Who may reject is legal-template-suggestion.accept.r.only-the-owner-and-legal-admins-settle. The
Activity line and the author's only way of learning it are
legal-template-suggestion.accept.r.the-editor-sees-it-in-activity; a reject writes
legal-template.history.change-rejected. Nothing is rejected while the template is read only
(legal-template-suggestion.accept.r.nothing-is-settled-while-read-only). A suggestion whose
placeholder's field is gone can still be rejected (legal-template-suggestion.r.a-suggestion-whose-text-or-field-is-gone).

## 3. Examples

```example
id: legal-template-suggestion.reject.x.roger-rejects-the-liability-change
rules: [legal-template-suggestion.reject.r.a-rejected-change-leaves-the-draft-as-it-was, legal-template-suggestion.accept.r.the-editor-sees-it-in-activity, legal-template-suggestion.accept.r.only-the-owner-and-legal-admins-settle]
case: happy path
states: [legal-template-suggestion.s.rejected]
given:
  - Roger Bennett owns "Mutual NDA (UK)"; a tracked change of Matt Rivera's, its Editor, left from Word, caps liability at 1x fees in clause 9, headed Liability
when: Roger rejects the suggestion from its mark
then:
  - clause 9 reads as before and Last updated has not moved; the suggestion is Rejected and its mark is gone
  - Activity reads "Roger Bennett rejected Matt Rivera's change to Liability"; Matt gets no email
  - read back: Matt reopens the template, sees no mark of his on clause 9, and reads the line in Activity
proof: none
```

```example
id: legal-template-suggestion.reject.x.asha-rejects-all-of-sanas
rules: [legal-template-suggestion.reject.r.how-a-suggestion-is-rejected]
case: n/a: rejecting many at once
states: [legal-template-suggestion.s.rejected]
given:
  - Sana has two suggestions waiting on "DPA (EU)" and Matt has one
when: Asha, a Legal Admin, rejects all of Sana's
then:
  - Sana's two are Rejected and the draft is unchanged; Matt's still waits
  - read back: Asha reopens "DPA (EU)" and sees only Matt's mark
proof: none
```

```example
id: legal-template-suggestion.reject.x.sana-cannot-reject-matts
rules: [legal-template-suggestion.accept.r.only-the-owner-and-legal-admins-settle]
case: who-may
states: [legal-template-suggestion.s.waiting]
given:
  - Sana and Matt are Editors of "DPA (EU)"; a tracked change of Matt's waits on clause 2
when: a reject call for Matt's suggestion reaches the server in Sana's name
then:
  - it is refused; Matt's suggestion still waits
  - read back: Roger reopens the template and sees Matt's mark on clause 2
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-template-suggestion.reject~legal-template-suggestion.l.template | legal-template-suggestion.l.template | keep | the template's draft, name, fields, details and Last updated stay as they were; only its Activity gains a line | legal-template-suggestion.reject.r.a-rejected-change-leaves-the-draft-as-it-was | decided | see legal-template-suggestion.reject.r.a-rejected-change-leaves-the-draft-as-it-was |

## 5. People part way through
None: a suggestion has no part-way state, and no reach row names one (legal-template-suggestion,
sections 4 and 5).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-template-suggestion.reject.k.same-time | same-time | legal-template-suggestion.accept.r.a-suggestion-already-settled |
| legal-template-suggestion.reject.k.copy | copy | n/a: rejecting copies nothing; a suggestion is never copied |
| legal-template-suggestion.reject.k.outside | outside | n/a: a reject in Clavia calls nothing outside the app, and a reject in Word comes in from it; the author learns of it only in Activity, with no email and no notification (legal-template-suggestion.accept.r.the-editor-sees-it-in-activity) |
| legal-template-suggestion.reject.k.who-may | who-may | legal-template-suggestion.accept.r.only-the-owner-and-legal-admins-settle |
| legal-template-suggestion.reject.k.server-check | server-check | legal-template-suggestion.accept.r.only-the-owner-and-legal-admins-settle |
| legal-template-suggestion.reject.k.time | time | n/a: a reject takes effect at once; nothing settles a suggestion on a timer |
| legal-template-suggestion.reject.k.changed-while-open | changed-while-open | legal-template-suggestion.accept.r.two-suggestions-on-the-same-words |
| legal-template-suggestion.reject.k.empty-input | empty-input | n/a: Reject takes no input; it acts on the suggestion pressed |
| legal-template-suggestion.reject.k.deleted-link | deleted-link | legal-template-suggestion.r.a-suggestion-whose-text-or-field-is-gone |
| legal-template-suggestion.reject.k.template-gone | template-gone | legal-template.r.a-deleted-templates-link-says-so |
| legal-template-suggestion.reject.k.read-cap | read-cap | n/a: it reads one suggestion and its one template; no list of rows is read |
| legal-template-suggestion.reject.k.read-only | read-only | legal-template-suggestion.accept.r.nothing-is-settled-while-read-only |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-template-suggestion.reject.t.activity-line | screen.template-page.tab-activity | Roger Bennett rejected Matt Rivera's change to Liability | the suggestion was turned down; the draft is as it was, and the line names who rejected it, whose change it was and where | legal-template-suggestion.accept.r.the-editor-sees-it-in-activity | n/a: no code yet |

## 8. Open questions
None: how rejecting is done is q.legal-template-suggestion-accept-and-reject-follow-intake, on the
accept page.
