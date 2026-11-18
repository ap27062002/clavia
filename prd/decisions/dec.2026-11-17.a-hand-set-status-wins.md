---
id: dec.2026-11-17.a-hand-set-status-wins
kind: decision
title: A Status set by hand is stored and wins until a person picks again or an End date or Renewal edit drops it after a warning
status: agreed
---

# A Status set by hand is stored and wins until a person picks again or an End date or Renewal edit drops it after a warning

## 1. Question
Since Atlas LB-871 (dec.2026-11-16.status-dropdown-has-three-choices-no-undo) the Status dropdown of a
Repository document offers Active, Expired and Terminated, and any of them may be picked by hand. Until
then only a termination date was stored, and Active and Expired were always worked out from the End
date and Renewal. How is a hand-picked Active or Expired stored, who may pick it, what happens when the
End date passes or the End date or Renewal is changed, and does it move the 7 years of keeping? Hitansh
Chandra answered four questions on LB-871 on 2026-11-17
(q.legal-repository-document-hand-set-status-storage, q.legal-repository-document-hand-set-active-after-the-end-date,
q.legal-repository-document-hand-set-status-and-an-edit, q.legal-repository-document-hand-set-expired-and-the-seven-years),
and six follow-up questions on LB-871 the same day
(q.legal-repository-document-hand-set-active-and-the-seven-years,
q.legal-repository-document-hand-set-active-on-an-auto-renewing-document,
q.legal-repository-document-which-edits-drop-a-hand-set-status,
q.legal-repository-document-ended-early-and-a-hand-set-status,
q.legal-repository-document-hand-set-active-then-ended-early-and-the-seven-years,
q.legal-repository-document-status-message-names-the-person).

## 2. Choice

```decision
id: dec.2026-11-17.a-hand-set-status-wins
question: How is a hand-picked Active or Expired stored, who may pick it, what happens when the End date passes or the End date or Renewal is changed, and does it move the 7 years of keeping?
options: [a new stored value holds the hand-picked Active or Expired and always wins, set only by a Legal Admin or the owner; a hand-set Active made by the End date still expires the day after it, and one made after it stays Active; an End date or Renewal edit warns, naming the fields it affects, and drops the hand-set status; a hand-set Expired starts no 7-year clock; a hand-set Active stops the 7-year clock until it is dropped; Active picked on an auto-renewing document stores nothing and stays Active; only End date and Renewal edits warn and drop it, other edits keep it; Terminated wins and clears a hand-set status, and Active or Expired on a terminated document undoes the termination; a document set Active by hand after its End date and then terminated counts its 7 years from the End date; the Status message names no person | no new value: the dropdown only sets the End date and Renewal so that they work out to the picked status]
chosen: a new stored value holds the hand-picked Active or Expired and always wins, set only by a Legal Admin or the owner; a hand-set Active made by the End date still expires the day after it, and one made after it stays Active; an End date or Renewal edit warns, naming the fields it affects, and drops the hand-set status; a hand-set Expired starts no 7-year clock; a hand-set Active stops the 7-year clock until it is dropped; Active picked on an auto-renewing document stores nothing and stays Active; only End date and Renewal edits warn and drop it, other edits keep it; Terminated wins and clears a hand-set status, and Active or Expired on a terminated document undoes the termination; a document set Active by hand after its End date and then terminated counts its 7 years from the End date; the Status message names no person
reason: the person's answers on Atlas LB-871, pm:answers.md "Yes manual update always wins (can be done only by legal admin / owner of the file)" · pm:answers.md "Becomes Expired on the date after End Date, if again set to active manually, it stays Active (not automatically changed back to expire)" · pm:answers.md "drop the hand picked status after warning, so that user can act accordingly" · pm:answers.md "a status set to Expired by hand does not start the 7-year keep clock" · pm:answers.md "Q1: Yes, keep it." · pm:answers.md "Q2: Agreed, Active, and nothing extra is stored." · pm:answers.md "Q3: No. Only End date and Renewal changes show the warning and drop a hand-picked status." · pm:answers.md "Q4: Confirmed, both." · pm:answers.md "Q5: From end date" · pm:answers.md "Q6: Drop the name."
door: one-way
decided_by: person: Hitansh Chandra, 2026-11-17
date: 2026-11-17
answers: [q.legal-repository-document-hand-set-status-storage, q.legal-repository-document-hand-set-active-after-the-end-date, q.legal-repository-document-hand-set-status-and-an-edit, q.legal-repository-document-hand-set-expired-and-the-seven-years, q.legal-repository-document-hand-set-active-and-the-seven-years, q.legal-repository-document-hand-set-active-on-an-auto-renewing-document, q.legal-repository-document-which-edits-drop-a-hand-set-status, q.legal-repository-document-ended-early-and-a-hand-set-status, q.legal-repository-document-hand-set-active-then-ended-early-and-the-seven-years, q.legal-repository-document-status-message-names-the-person]
cases: []
row_answer: n/a: no ripple row is answered; the hand-set status links to nothing
reference: pm:request-2026-11-17-lb-871-hand-set-status.md "Yes manual update always wins (can be done only by legal admin / owner of the file)"
reference_option: a new stored value holds the hand-picked Active or Expired and always wins, set only by a Legal Admin or the owner; a hand-set Active made by the End date still expires the day after it, and one made after it stays Active; an End date or Renewal edit warns, naming the fields it affects, and drops the hand-set status; a hand-set Expired starts no 7-year clock; a hand-set Active stops the 7-year clock until it is dropped; Active picked on an auto-renewing document stores nothing and stays Active; only End date and Renewal edits warn and drop it, other edits keep it; Terminated wins and clears a hand-set status, and Active or Expired on a terminated document undoes the termination; a document set Active by hand after its End date and then terminated counts its 7 years from the End date; the Status message names no person
changes: [legal-repository-document.f.status-by-hand, legal-repository-document.s.past-retention, legal-repository-document.r.status-is-worked-out-when-read, legal-repository-document.set-terminated.r.hand-set-active-or-expired-storage, legal-repository-document.set-terminated.r.only-the-owner-or-a-legal-admin-sets-it, legal-repository-document.set-terminated.r.a-hand-set-active-before-the-end-date-expires-after-it, legal-repository-document.r.an-end-date-or-renewal-edit-drops-a-hand-set-status, legal-repository-document.r.a-hand-set-expired-starts-no-clock, legal-repository-document.c.past-seven-years, legal-repository-document.set-end-date.t.status-warning, legal-repository-document.set-renewal.t.status-warning, legal-repository-document.set-terminated.t.refused, legal-repository-document.set-terminated.t.set-by-hand, legal-repository-document.set-terminated~legal-repository-document.s.past-retention, legal-repository-document.r.a-hand-set-active-and-the-seven-years, legal-repository-document.r.a-hand-set-active-then-terminated-counts-from-the-end-date, legal-repository-document.r.other-field-edits-and-a-hand-set-status, legal-repository-document.set-terminated.r.a-hand-set-active-on-an-auto-renewing-document, legal-repository-document.set-terminated.r.terminated-ends-it-that-day, legal-repository-document.set-terminated.r.undo-clears-the-date, legal-repository-document.r.a-field-dropdown-saves-at-once, legal-repository-document.f.terminated-while-in-force, legal-repository-document.set-terminated.t.set-to-terminated, legal-repository-document.set-terminated.t.set-back]
may_change_if: the PM later makes the 7-year keep a setting, or adds a change history that records who set a status
```

## 3. Why
Hitansh Chandra answered on Atlas LB-871 on 2026-11-17
(prd-work/pm/request-2026-11-17-lb-871-hand-set-status.md). A manual pick always wins, and only a
Legal Admin or the document's owner may make it; those are exactly the document's Editors
(legal-repository-document.r.viewer-and-editor), who could already pick Terminated.

How the book applies his second answer: a pick that matches the status the document already works out
to stores nothing. So a hand-set Active made while the End date has not passed leaves the status worked
out, and it reads Expired from the day after the End date, as he said. Active picked after the End date
passed is stored and stays Active.

His third answer says "any change" warns and drops the hand-set status. The question was about the End
date and Renewal, the two fields the status is worked out from. Asked again, he answered that only
those two warn and drop it, and an edit of any other field saves as today and keeps it
(q.legal-repository-document-which-edits-drop-a-hand-set-status). Cancel in the warning saves nothing,
as the erase warning's Cancel does (dec.2026-11-13.warn-before-an-edit-makes-it-due).

His six follow-up answers, the same day: a hand-set Active keeps a document from the retention erase,
and the clock runs again once it is dropped (Q1); Active picked on an auto-renewing document reads
Active after its End date, with nothing stored (Q2); only End date and Renewal edits drop it (Q3);
Terminated wins and clears a hand-set status, and Active or Expired on a terminated document undoes the
termination (Q4), and a pick its dates already give stores nothing extra, as Q2 says; a document set
Active by hand after its End date and then terminated counts its 7 years from the End date (Q5); and
the Status message names no person, "Status set to Expired.", since who changed it belongs in the
history (Q6).
