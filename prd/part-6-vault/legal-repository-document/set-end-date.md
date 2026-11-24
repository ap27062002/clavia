---
id: legal-repository-document.set-end-date
kind: action
thing: legal-repository-document
verb: update
title: Change a document's End date
feature: feat.repository-details.scope.document-fields
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.repository-details.end-date-day, screen.repository-details.end-date-today, screen.repository-details.end-date-clear]
started_by: []
touches: []
writes_fields: [legal-repository-document.f.end-date, legal-repository-document.f.status-by-hand, legal-repository-document.f.status-set-on, legal-repository-document.f.status-set-by, legal-repository-document.f.last-updated, legal-repository-document.f.erase-not-before]
writes_history: []
edits_kinds: []
reads: []
ours: no-code-yet
status: draft
old_ids: [legal-repository-document.set-end-date.r.today-picks-and-saves-today -> legal-repository-document.set-end-date.r.today-saves-today-as-intake-does, legal-repository-document.set-end-date.r.today-only-moves-to-this-month -> legal-repository-document.set-end-date.r.today-saves-today-as-intake-does, legal-repository-document.set-end-date.r.an-end-date-cannot-be-emptied -> legal-repository-document.set-end-date.r.clear-empties-the-end-date, legal-repository-document.set-end-date.x.today-ends-the-notice-period -> legal-repository-document.set-end-date.x.today-saves-today, legal-repository-document.set-end-date.x.today-moves-the-calendar-only -> legal-repository-document.set-end-date.x.today-saves-today, legal-repository-document.set-end-date.x.a-wrong-end-date-on-a-notice -> legal-repository-document.set-end-date.x.a-wrong-end-date-is-cleared]
---

# Change a document's End date

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-repository-document-set-end-date.md](../../answers/legal-repository-document-set-end-date.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
A Legal user corrects when a document ends: they pick a day in the End date calendar of its details
page, or Clear it. The day is
saved at once as the End date, Last updated moves, and the status is worked out
again from it. Nothing of this is built yet (`ours: no-code-yet`).

The calendar works as the custom-field date editor does (previous and next month, weekdays from
Monday, the current date marked, a Today link that saves today, and a Clear link), and
it is Intake's date picker. The system itself never moves an End date forward
(legal-repository-document.f.end-date). What every Document
Field edit shares is on the thing page: legal-repository-document.r.a-field-dropdown-saves-at-once,
legal-repository-document.r.last-updated-moves-on-every-change and
legal-repository-document.r.two-people-change-one-document. When the new day would put the document more than 7
years past its end, the save first warns that it will be erased in 24 hours, as
legal-repository-document.erase-after-retention.r.a-hand-edit-into-retention-asks-first. On a document
whose status was set by hand, the save first warns that the change can affect Status, and on confirm
clears the status set by hand (legal-repository-document.r.an-end-date-or-renewal-edit-drops-a-hand-set-status). The change
writes no history row (legal-repository-document.history.none).
When a new End date makes the document past its 7 years, the 24-hour wait starts in
legal-repository-document.f.erase-not-before; a later day or Clear that ends it empties the field
(legal-repository-document.r.a-newly-due-document-waits-a-day).

## 2. Rules

#### legal-repository-document.set-end-date.r.a-picked-day-is-the-end-date · A day picked in the calendar becomes the End date
**When** a Legal user picks a day other than the current End date in a document's End date calendar, **the system shall** store it as the End date, close the calendar, and work the status out again from it, so a passed End date reads Expired, whatever Renewal says, and a future one reads Active; picking the day it already holds does nothing.

```rule
id: legal-repository-document.set-end-date.r.a-picked-day-is-the-end-date
ears: event
uses: [legal-repository-document.f.end-date, legal-repository-document.c.is-expired, legal-repository-document.f.erase-not-before, legal-repository-document.f.owner, legal-repository-document.f.shared-with, legal-repository-document.f.general-access]
cases: [time]
states: [legal-repository-document.s.active, legal-repository-document.s.expired, legal-repository-document.s.past-retention]
status: decided
decision: dec.2026-11-17.expired-goes-by-the-end-date-alone
questions: []
examples: [legal-repository-document.set-end-date.x.a-dpa-gets-its-end-date, legal-repository-document.set-end-date.x.a-later-end-date-brings-it-back]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "Picking a day saves at once and shows"
  - pm:request-2026-11-12-repository.md "End date set to <date> by <person>."
  - pm:answers.md "Let expired go by end date alone for now (manually set possible by admin and assignees)"
  - pm:request-2026-11-12-repository.md "A person can still set Terminated or an End date by hand."
  - pm:request-2026-11-12-repository.md "No, nothing happens"
```



#### legal-repository-document.set-end-date.r.a-new-end-date-reworks-the-clock · A changed End date re-works the 7 years from the new expiry
**Removed** (dec.2026-11-18.seven-years-from-the-end-date-for-every-document): there is no day Renewal left Auto any more; the new expiry always counts, as legal-repository-document.r.an-end-date-change-reworks-the-clock says. Before: **When** a Legal user changes or clears the End date of a document whose Renewal left Auto after its old End date, **the system shall** empty the day Renewal left Auto, so its 7 years count from the new expiry, the day after the new End date; while the document is Terminated, its termination date still governs.

```rule
id: legal-repository-document.set-end-date.r.a-new-end-date-reworks-the-clock
ears: event
uses: [legal-repository-document.f.end-date, legal-repository-document.f.auto-renewal-ended-on, legal-repository-document.f.terminated-on, legal-repository-document.c.past-seven-years]
cases: [time]
states: [legal-repository-document.s.expired, legal-repository-document.s.active, legal-repository-document.s.terminated]
level: edge
status: removed
decision: dec.2026-11-18.seven-years-from-the-end-date-for-every-document
questions: []
examples: [legal-repository-document.set-end-date.x.alpen-bank-gets-an-extension]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "An auto-renewing NDA switched to Renewal None in 2026, then given an End date in 2030: when do its 7 years start?"
  - pm:request-2026-11-12-repository.md "From the new expiry"
```

Which day counts is the thing page's legal-repository-document.c.past-seven-years
(legal-repository-document.r.an-end-date-change-reworks-the-clock).

#### legal-repository-document.set-end-date.r.today-saves-today-as-intake-does · The calendar's Today link saves today, as Intake's picker does
**When** a Legal user clicks Today in a document's End date calendar, **the system shall** save today as the End date and close the calendar, as picking today's day does, the way Intake's date picker does.

```rule
id: legal-repository-document.set-end-date.r.today-saves-today-as-intake-does
ears: event
uses: [legal-repository-document.f.end-date]
cases: [time]
states: [legal-repository-document.s.active, legal-repository-document.s.expired]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-repository-document.set-end-date.x.today-saves-today]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "Intake's date picker saves today when Today is clicked, while the earlier answer said Today only scrolls. Which wins?"
  - pm:request-2026-11-12-repository.md "Match Intake exactly"
  - fe:components/ui/date-picker.tsx "onClick={() => choose(new Date())}"
  - pm:request-2026-11-12-repository.md "but make sure this calendar picker and all is same as it is for the intake fields"
```

The End date calendar is Intake's date picker, the one its Due date opens (see
screen.intake-list.due-button), and follows it in look and keys. Today is the date in the person's own
browser (legal-repository-document.r.today-is-the-persons-own-date). The custom-date calendar's
Today link is legal-repository-field.edit.r.the-today-link-saves-today, under the same answer. The
person's answer "Match Intake exactly" replaces the earlier "only scrolls" answer. Today, like any day, may make the document past its 7 years; then the erase warning
comes first (legal-repository-document.erase-after-retention.r.a-hand-edit-into-retention-asks-first).

#### legal-repository-document.set-end-date.r.clear-empties-the-end-date · Clear empties the End date
**When** a Legal user clicks Clear in a document's End date calendar, **the system shall** empty its End date and close the calendar, so the document reads Active unless it is Terminated, never Expired, shows under No end date of its own, and stops counting toward its 7 years of keeping from that End date.

```rule
id: legal-repository-document.set-end-date.r.clear-empties-the-end-date
ears: event
uses: [legal-repository-document.f.end-date, legal-repository-document.c.has-no-end-date, legal-repository-document.c.past-seven-years, legal-repository-document.f.erase-not-before]
cases: [empty-input]
states: [legal-repository-document.s.expired, legal-repository-document.s.active, legal-repository-document.s.past-retention]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-repository-document.set-end-date.x.a-wrong-end-date-is-cleared]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "Yes, a Clear link"
  - pm:request-2026-11-12-repository.md "lets keep it 7 years long after expiry for now (might change later or can be configurable)"
  - pm:request-2026-11-12-repository.md "they would never appear as 'Follows the main agreement'"
```

The message it shows is the thing's dropdown message rule (legal-repository-document.r.a-field-dropdown-saves-at-once)
with a blank value; its words are the screens page's. Clear on a blank End date does nothing.

## 3. Examples

```example
id: legal-repository-document.set-end-date.x.a-dpa-gets-its-end-date
rules: [legal-repository-document.set-end-date.r.a-picked-day-is-the-end-date]
case: happy path
states: [legal-repository-document.s.active, legal-repository-document.s.expired]
given:
  - "Kestrel DPA" has no End date, so it reads Active and its End date is blank
when: on 12 Nov 2026, Raj, a Legal Junior, opens its End date calendar and picks 30 Sep 2026
then:
  - the message reads "End date set to 30 Sep 2026 by Raj Mehta."
  - its status now reads Expired, since the End date has passed
  - read back: Raj goes back to the list; the row shows End date 30 Sep 2026 and Status Expired, and the End date chip counts it under Already passed, not under No end date of its own
proof: none
```

```example
id: legal-repository-document.set-end-date.x.a-later-end-date-brings-it-back
rules: [legal-repository-document.set-end-date.r.a-picked-day-is-the-end-date]
case: time
states: [legal-repository-document.s.expired, legal-repository-document.s.active, legal-repository-document.s.past-retention]
given:
  - "Orbit MSA" has End date 31 Mar 2018; it reads Expired, and its 7 years end in 2025, so it waits for the retention erase
when: before the timer runs, Meera, a Legal Admin, finds the extension and picks 31 Mar 2028 as its End date
then:
  - it reads Active
  - read back: the retention timer runs that night and does not erase "Orbit MSA"; the list still shows it, Active, End date 31 Mar 2028
proof: none
```

```example
id: legal-repository-document.set-end-date.x.alpen-bank-gets-an-extension
rules: [legal-repository-document.set-end-date.r.a-new-end-date-reworks-the-clock]
case: time
states: [legal-repository-document.s.expired, legal-repository-document.s.active]
given:
  - "Alpen Bank AG NDA" had End date 31 Dec 2016 and Renewal Auto; on 13 Nov 2026 Meera set Renewal None, so it reads Expired and its day Renewal left Auto is 13 Nov 2026
when: on 20 Nov 2026, after an extension is signed, Lena, a Legal Senior, sets its End date to 31 Dec 2030
then:
  - the day Renewal left Auto is emptied, and the document reads Active until 31 Dec 2030 and Expired from 1 Jan 2031
  - its 7 years count from 1 Jan 2031, not from 13 Nov 2026
  - read back: on 14 Nov 2033 the list still shows "Alpen Bank AG NDA", Expired since 1 Jan 2031
proof: none
```

```example
id: legal-repository-document.set-end-date.x.today-saves-today
rules: [legal-repository-document.set-end-date.r.today-saves-today-as-intake-does]
case: time
states: [legal-repository-document.s.expired, legal-repository-document.s.active]
given:
  - "Orbit SOW" has End date 31 Mar 2025, so it reads Expired; it is 13 Nov 2026 in Ana's browser
when: Ana, a Legal Senior, opens its End date calendar, which opens on March 2025, and clicks Today
then:
  - the calendar closes and the message reads "End date set to 13 Nov 2026 by Ana Silva."
  - it reads Active, since its End date is today
  - read back: Ana reopens "Orbit SOW"; End date reads 13 Nov 2026 and Status Active
proof: none
```

```example
id: legal-repository-document.set-end-date.x.a-wrong-end-date-is-cleared
rules: [legal-repository-document.set-end-date.r.clear-empties-the-end-date]
case: empty-input
states: [legal-repository-document.s.expired, legal-repository-document.s.active]
given:
  - Ana, a Legal Senior, set an End date of 1 Feb 2025 on "Acme notice of non-renewal" by mistake, so it reads Expired; the notice has no end of its own
when: Ana opens its End date calendar and clicks Clear
then:
  - the End date is blank and the document reads Active
  - read back: Ana goes back to the list; the row shows End date "—", and the End date chip counts it under No end date of its own
proof: none
```

## 4. Ripple
None: the End date is held on the document itself and links to nothing.

## 5. People part way through
| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| legal-repository-document.set-end-date~legal-repository-document.s.past-retention | legal-repository-document.s.past-retention | clear | a document waiting for the retention erase that gets a later End date, back in force, or whose End date is cleared, stops waiting: the next run reads the condition again and keeps it | legal-repository-document.erase-after-retention.r.a-document-back-in-force-is-not-erased | decided | see legal-repository-document.erase-after-retention.r.a-document-back-in-force-is-not-erased |

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-repository-document.set-end-date.k.same-time | same-time | legal-repository-document.r.two-people-change-one-document |
| legal-repository-document.set-end-date.k.copy | copy | n/a: changing an End date copies nothing; the date is held on the one document |
| legal-repository-document.set-end-date.k.outside | outside | n/a: the date is saved inside the app and sent nowhere |
| legal-repository-document.set-end-date.k.who-may | who-may | legal-repository-document.r.viewer-and-editor |
| legal-repository-document.set-end-date.k.server-check | server-check | legal-repository-document.r.every-call-is-checked-at-the-server |
| legal-repository-document.set-end-date.k.time | time | legal-repository-document.set-end-date.x.a-later-end-date-brings-it-back |
| legal-repository-document.set-end-date.k.changed-while-open | changed-while-open | legal-repository-document.r.two-people-change-one-document |
| legal-repository-document.set-end-date.k.empty-input | empty-input | legal-repository-document.set-end-date.r.clear-empties-the-end-date |
| legal-repository-document.set-end-date.k.deleted-link | deleted-link | legal-repository-document.delete.r.a-gone-document-refuses-what-an-open-page-sends |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-repository-document.set-end-date.t.today | screen.repository-details.end-date-today | Today | today is saved as the End date at once, as Intake's picker does, and the calendar closes | legal-repository-document.set-end-date.r.today-saves-today-as-intake-does | n/a: no code yet |
| legal-repository-document.set-end-date.t.clear | screen.repository-details.end-date-clear | Clear | the End date is emptied and saved at once, and the document reads Active unless Terminated | legal-repository-document.set-end-date.r.clear-empties-the-end-date | n/a: no code yet |
| legal-repository-document.set-end-date.t.set-to | screen.repository-details.end-date-day | End date set to <date> by <person>. | the End date is the picked day, Last updated moves, and the status may change with it, which the message does not say | legal-repository-document.set-end-date.r.a-picked-day-is-the-end-date | n/a: no code yet |
| legal-repository-document.set-end-date.t.erase-warning | screen.repository-details.end-date-day | a warning that the document will be erased in 24 hours, with Cancel | the End date change is saved only when the person confirms, and the first retention run 24 hours or more later erases the document for good; Cancel saves nothing (dec.2026-11-13.warn-before-an-edit-makes-it-due, dec.2026-11-13.every-newly-due-document-waits-a-day) | legal-repository-document.erase-after-retention.r.a-hand-edit-into-retention-asks-first | n/a: no code yet |
| legal-repository-document.set-end-date.t.status-warning | screen.repository-details.end-date-day | a warning naming Status as the field the change can affect, saying the status set by hand will be cleared, with Cancel | on a document whose status was set by hand, the End date change (a picked day, Today or Clear) is saved only when the person confirms, and the status set by hand is then cleared, so Status is worked out from the new End date; Cancel saves nothing | legal-repository-document.r.an-end-date-or-renewal-edit-drops-a-hand-set-status | n/a: no code yet |

## 8. Open questions

```question
id: q.legal-repository-document-end-date-can-be-cleared
blocks: [legal-repository-document.set-end-date.r.clear-empties-the-end-date]
ask: The End date calendar picks a day. A Legal user who set an End date by mistake on a document with no end of its own (a notice, a DPA) cannot make it blank again. Should the calendar have a way to clear it?
options: [no: the calendar only picks a day, as the request describes; yes: a Clear link under the calendar empties the End date and saves at once, with the message End date cleared by <person>.]
recommended: no: the calendar only picks a day, as the request describes
default_if_no_answer: no: the calendar only picks a day, as the request describes
door: two-way
level: edge
who: [product]
status: answered
answer: yes, a Clear link — decided by Hitansh Chandra, pm:request-2026-11-12-repository.md "Yes, a Clear link"
```
