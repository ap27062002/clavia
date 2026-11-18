---
id: legal-repository-document.set-renewal
kind: action
thing: legal-repository-document
verb: update
title: Change a document's Renewal
feature: feat.repository-details.scope.document-fields
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.repository-details.renewal-option]
started_by: []
touches: []
writes_fields: [legal-repository-document.f.renewal, legal-repository-document.f.status-by-hand, legal-repository-document.f.status-set-on, legal-repository-document.f.status-set-by, legal-repository-document.f.last-updated, legal-repository-document.f.erase-not-before, legal-repository-document.f.auto-renewal-ended-on]
writes_history: []
edits_kinds: []
reads: []
ours: no-code-yet
status: removed
old_ids: []
---

# Change a document's Renewal

**This action is gone.** Since Atlas LB-894 (dec.2026-11-18.renewal-is-only-a-custom-field, pm:answers.md "Renewal - only add in custom field if present")
Renewal is only a custom field, added by the read when the document says how it renews, and changed
like any other custom field (legal-repository-field). Nothing starts this action, and the Auto,
Manual or None it wrote is no longer read. The page is kept at `status: removed` as the record of
what it did.

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-repository-document-set-renewal.md](../../answers/legal-repository-document-set-renewal.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
A Legal user records how a document renews: Auto, Manual or None, picked in the Renewal field of its
details page.
The value is saved at once, Last updated moves, and Last renewal is worked out again. The status does
not change: since Atlas LB-894 Expired goes by the End date alone (dec.2026-11-17.expired-goes-by-the-end-date-alone).
Atlas LB-894 also took the Renewal row off the Document Fields, so nothing on the page starts this
action today; whether it stays is open (q.legal-repository-document-what-renewal-still-does).
Nothing of this is built yet (`ours: no-code-yet`).

Detecting a cancelled auto-renewal is planned for later
(feat.repository-details.scope.cancelled-renewals-detected). What every Document Field edit shares
is on the thing page: legal-repository-document.r.a-field-dropdown-saves-at-once,
legal-repository-document.r.last-updated-moves-on-every-change and
legal-repository-document.r.two-people-change-one-document. Switching an auto-renewing
agreement to Manual or None starts its 7 years that day (legal-repository-document.r.renewal-off-auto-starts-the-clock-that-day), so it never
makes a document due at once; if another Renewal change ever does, the save first warns that the
document will be erased in 24 hours, as
legal-repository-document.erase-after-retention.r.a-hand-edit-into-retention-asks-first. When its status was set by hand, a Renewal pick asks first, in the status
warning, and confirming it drops the hand-picked status (legal-repository-document.r.an-end-date-or-renewal-edit-drops-a-hand-set-status). The change
writes no history row (legal-repository-document.history.none). A change from Auto to Manual or None
after the End date passed stores that day in legal-repository-document.f.auto-renewal-ended-on, and a
change back to Auto empties it (legal-repository-document.r.renewal-off-auto-starts-the-clock-that-day).
It sets legal-repository-document.f.erase-not-before when it makes the document past its 7 years and clears it when it ends that, as legal-repository-document.r.a-newly-due-document-waits-a-day says.

## 2. Rules

#### legal-repository-document.set-renewal.r.a-picked-renewal-is-saved · A Renewal picked by hand is saved, and the status stays
**When** a Legal user picks Auto, Manual or None as a document's Renewal, **the system shall** store it and work Last renewal out again, and leave the status as the End date makes it: a document past its End date reads Expired under Auto, Manual or None.

```rule
id: legal-repository-document.set-renewal.r.a-picked-renewal-is-saved
ears: event
uses: [legal-repository-document.f.renewal, legal-repository-document.c.is-expired, legal-repository-document.f.last-renewal, legal-repository-document.f.erase-not-before, legal-repository-document.f.auto-renewal-ended-on, legal-repository-document.f.owner, legal-repository-document.f.shared-with, legal-repository-document.f.general-access]
cases: [time]
states: [legal-repository-document.s.active, legal-repository-document.s.expired, legal-repository-document.s.past-retention]
status: removed
decision: dec.2026-11-18.renewal-is-only-a-custom-field
questions: []
examples: [legal-repository-document.set-renewal.x.the-acme-msa-renewal-is-cancelled, legal-repository-document.set-renewal.x.auto-saves-an-old-nda]
proofs: []
sources:
  - pm:answers.md "Let expired go by end date alone for now (manually set possible by admin and assignees)"
  - pm:request-2026-11-12-repository.md "renews by itself unless notice is given."
  - pm:request-2026-11-12-repository.md "renews only if both sides agree."
  - pm:request-2026-11-12-repository.md "ends on its End date."
```



## 3. Examples

```example
id: legal-repository-document.set-renewal.x.the-acme-msa-renewal-is-cancelled
rules: [legal-repository-document.set-renewal.r.a-picked-renewal-is-saved]
case: happy path
states: [legal-repository-document.s.active, legal-repository-document.s.expired]
given:
  - "Acme MSA" has End date 31 Dec 2025 and Renewal Auto; on 12 Nov 2026 it reads Expired, Last renewal "Auto-renewed on 31 Dec 2025"
  - Acme's notice of non-renewal for that date sits in the Repository as its own document
when: Ana, a Legal Senior, picks None in its Renewal field
then:
  - the message reads "Renewal set to None by Ana Silva."
  - it still reads Expired, and Last renewal is blank
  - read back: Ana goes back to the list; the row reads Expired, and the Status chip counts it under Expired, as before
proof: none
```

```example
id: legal-repository-document.set-renewal.x.auto-saves-an-old-nda
rules: [legal-repository-document.set-renewal.r.a-picked-renewal-is-saved]
case: time
states: [legal-repository-document.s.expired, legal-repository-document.s.active, legal-repository-document.s.past-retention]
given:
  - "Birch Labs NDA" has End date 30 Apr 2018 and a blank Renewal, so it reads Expired; Ana uploaded it at 09:00 today, already past its 7 years, so it waits for the retention erase from 09:00 tomorrow
  - the NDA in fact renews by itself
when: before the timer runs, Raj, a Legal Junior, picks Auto in its Renewal field
then:
  - it still reads Expired, Last renewal "Auto-renewed on 30 Apr 2026"
  - read back: the retention timer runs and does not erase it (q.legal-repository-document-seven-years-of-an-auto-document-past-its-end-date may change this); the list still shows "Birch Labs NDA", Expired
proof: none
```

## 4. Ripple
None: the Renewal is held on the document itself and links to nothing.

## 5. People part way through
| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| legal-repository-document.set-renewal~legal-repository-document.s.past-retention | legal-repository-document.s.past-retention | clear | a document waiting for the retention erase that is set to Auto, back in force, stops waiting: the next run reads the condition again and keeps it | legal-repository-document.erase-after-retention.r.a-document-back-in-force-is-not-erased | decided | see legal-repository-document.erase-after-retention.r.a-document-back-in-force-is-not-erased |

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-repository-document.set-renewal.k.same-time | same-time | legal-repository-document.r.two-people-change-one-document |
| legal-repository-document.set-renewal.k.copy | copy | n/a: changing a Renewal copies nothing; the value is held on the one document |
| legal-repository-document.set-renewal.k.outside | outside | n/a: the value is saved inside the app and sent nowhere; the counterparty is not told by Clavia |
| legal-repository-document.set-renewal.k.who-may | who-may | legal-repository-document.r.viewer-and-editor |
| legal-repository-document.set-renewal.k.server-check | server-check | legal-repository-document.r.every-call-is-checked-at-the-server |
| legal-repository-document.set-renewal.k.time | time | legal-repository-document.r.renewal-off-auto-starts-the-clock-that-day |
| legal-repository-document.set-renewal.k.changed-while-open | changed-while-open | legal-repository-document.r.two-people-change-one-document |
| legal-repository-document.set-renewal.k.empty-input | empty-input | n/a: the dropdown offers Auto, Manual and None only; a blank Renewal is left only by the extractor, and once a value is picked it cannot be made blank again |
| legal-repository-document.set-renewal.k.deleted-link | deleted-link | legal-repository-document.delete.r.a-gone-document-refuses-what-an-open-page-sends |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-repository-document.set-renewal.t.set-to | screen.repository-details.renewal-option | Renewal set to <value> by <person>. | the Renewal is saved, Last updated moves, and Last renewal may change with it, which the message does not say; the status does not change | legal-repository-document.set-renewal.r.a-picked-renewal-is-saved | n/a: no code yet |
| legal-repository-document.set-renewal.t.erase-warning | screen.repository-details.renewal-option | a warning that the document will be erased in 24 hours, with Cancel | the Renewal change is saved only when the person confirms, and the first retention run 24 hours or more later erases the document for good; Cancel saves nothing. Under legal-repository-document.r.renewal-off-auto-starts-the-clock-that-day no change from Auto makes a document due at once, so this warning shows only if a Renewal change ever does (dec.2026-11-13.warn-before-an-edit-makes-it-due, dec.2026-11-13.every-newly-due-document-waits-a-day, dec.2026-11-13.renewal-none-starts-the-clock-that-day) | legal-repository-document.erase-after-retention.r.a-hand-edit-into-retention-asks-first | n/a: no code yet |
| legal-repository-document.set-renewal.t.status-warning | screen.repository-details.renewal-option | a warning naming Status as the field the change can affect, saying the status set by hand will be cleared, with Cancel | on a document whose status was set by hand, the Renewal change is saved only when the person confirms, and the status set by hand is then cleared, so Status is worked out from the End date and the new Renewal; Cancel saves nothing | legal-repository-document.r.an-end-date-or-renewal-edit-drops-a-hand-set-status | n/a: no code yet |

## 8. Open questions

The three values and their effect on the status come from the request, and every other case is a
rule on the thing page. Since Atlas LB-785 (dec.2026-11-14.the-renewal-field-holds-its-own-term)
the field also holds a renewal term for Auto and Manual, and how a Legal user picks or types it is
open.

```question
id: q.legal-repository-document-renewal-term-units-and-editing
blocks: [legal-repository-document.f.renewal]
ask: Atlas LB-785 moved the renewal term into the Renewal field itself, alongside Auto, Manual or None. What units does the term take (months only, or months and years), and how does a Legal user set it on the details page: typed beside the dropdown, a second small field, or a short picker of common terms?
options: [whole months only, typed into a small field beside the Renewal dropdown, shown once Auto or Manual is picked; months or years, picked from a short list of common terms (12 months, 24 months, 1 year, …) plus a typed option; months only, picked from a short list of common terms]
recommended: whole months only, typed into a small field beside the Renewal dropdown, shown once Auto or Manual is picked
default_if_no_answer: whole months only, typed into a small field beside the Renewal dropdown, shown once Auto or Manual is picked
door: two-way
level: main
who: [product]
status: answered
answer: no longer asked: Renewal is only a custom field, so it holds no term the app reads — pm:answers.md "Renewal - only add in custom field if present", dec.2026-11-18.renewal-is-only-a-custom-field
```
