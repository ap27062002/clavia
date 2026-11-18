---
id: dec.2026-11-18.renewal-is-only-a-custom-field
kind: decision
title: Renewal is only a custom field
status: agreed
---

# Renewal is only a custom field

## 1. Question
Renewal has no Document Fields row since Atlas LB-894, and no longer decides Expired. What is left
of the hidden Auto, Manual or None, its term, the hand edit of Renewal and Last renewal?

## 2. Choice

```decision
id: dec.2026-11-18.renewal-is-only-a-custom-field
question: Renewal no longer decides the status. What is left of the hidden Auto, Manual or None?
options: [keep the stored Auto, Manual or None for the 7-year clock only, set by the read; nobody changes it by hand, and Last renewal is no longer shown | keep it and let a Legal user change it through the Renewal custom field, which also sets Auto, Manual or None; Last renewal stays | drop it: Renewal is only a custom field, and Last renewal goes]
chosen: drop it: Renewal is only a custom field, and Last renewal goes
reason: Hitansh Chandra answered on Atlas LB-894, pm:answers.md "Renewal - only add in custom field if present".
door: one-way
decided_by: Hitansh Chandra
date: 2026-11-17
answers: [q.legal-repository-document-what-renewal-still-does]
replaces: [dec.2026-11-14.the-renewal-field-holds-its-own-term]
changes: [legal-repository-document.f.renewal, legal-repository-document.f.last-renewal, legal-repository-document.set-renewal, legal-repository-document.set-renewal.r.a-picked-renewal-is-saved, legal-repository-document.r.last-renewal-names-the-latest-anniversary, legal-repository-document.r.the-end-date-never-moves-and-last-renewal-says-so, legal-repository-document.set-renewal.t.set-to, legal-repository-document.set-renewal.t.status-warning]
may_change_if: the PM brings back a renewal kind the app reads
```

## 3. Why
Hitansh Chandra decided this for the PM team on Atlas LB-894 on 2026-11-17. One-way: stored data
shape. The read stops asking for Auto, Manual or None and stores a Renewal custom field only when the
document says how it renews. The Renewal field, its term, Last renewal and the action that changed
Renewal by hand all go. What happens to the Auto, Manual or None already stored on documents is
q.legal-repository-document-stored-renewal-values.
