---
id: widget.widget-history
thing: widget
verb: widget-history
kind: action
---

# Keep a widget's history

## 10. Rules

#### widget.widget-history.r.staff-name · The audit row keeps the staff user's name
**When** a staff user changes a widget, **the system shall** copy that user's name into the audit row.

```rule
id: widget.widget-history.r.staff-name
status: unknown
decision: none
questions: [q.widget-history-staff-name]
```

#### widget.widget-history.r.contact-values · The activity row keeps a contact's own values
**When** a contact's widget changes, **the system shall** copy the contact's own field values into the activity row.

```rule
id: widget.widget-history.r.contact-values
status: unknown
decision: none
questions: []
```

## 14. Open questions

```question
id: q.widget-history-staff-name
blocks: [widget.widget-history.r.staff-name]
ask: May the audit row keep the staff user's name?
options: [yes, keep the name; no, keep only the user id]
default_if_no_answer: yes, keep the name
door: two-way
who: product owner
status: open
answer: none
```

```question
id: q.widget-history-contact-values
blocks: [widget.widget-history.r.contact-values]
ask: May the activity row keep a contact's own values after the contact is deleted?
options: [yes, and the gap is written down; no, a person delete clears them]
default_if_no_answer: wait
door: one-way
who: privacy lead
status: open
answer: none
```
