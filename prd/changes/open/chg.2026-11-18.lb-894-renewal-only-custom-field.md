---
id: chg.2026-11-18.lb-894-renewal-only-custom-field
kind: change
title: "LB-894: Renewal is only a custom field, and every document's 7 years start the day after its End date"
status: open
---

# LB-894: Renewal is only a custom field, and every document's 7 years start the day after its End date

## 1. Why
Hitansh Chandra, on the PM team, answered the two questions left open by
chg.2026-11-17.lb-894-expired-by-end-date on Atlas LB-894 on 2026-11-17
(pm:request-2026-11-18-lb-894-seven-years-and-renewal.md): pm:answers.md "Yes, 7 years from end date" and
pm:answers.md "Renewal - only add in custom field if present". dec.2026-11-18.seven-years-from-the-end-date-for-every-document carries the first: the
7 years of every document, one that renews by itself included, start the day after its End date, so
such a document whose End date is over 7 years old is erased. dec.2026-11-18.renewal-is-only-a-custom-field carries the second: the
hidden Auto, Manual or None, its term, Last renewal and the hand edit of Renewal go; the read adds a
Renewal custom field only when the document says how it renews.

Kept at `status: removed`: the set-renewal action page and its rule, the Last renewal rules, the
"day Renewal left Auto" rules and the hand-set Active rule for an auto-renewing document. Kept as
rows that are no longer used: f.renewal, f.auto-renewal-ended-on (stored values) and f.last-renewal.
Whether the values already stored are cleared is a new one-way door:
q.legal-repository-document-stored-renewal-values.

Proof rows: five that proved only removed rules are deleted from proofs.md
(proof.repository-auto-renewal-keeps-the-end-date-and-names-the-last-renewal,
proof.repository-renewal-off-auto-and-a-new-end-date-rework-the-clock,
proof.repository-details-end-date-change-reworks-the-clock,
proof.repository-details-renewal-picked-reworks-status,
proof.repository-status-hand-set-active-on-an-auto-renewing-document). The rows that set Renewal as
setup no longer do, and each row changed here is back to `draft` for write-proofs to agree again.
legal-repository-document.r.an-end-date-change-reworks-the-clock lost its proof row with the second
one and needs a new one; legal-repository-field.r.renewal-is-a-custom-field-when-present needs one too.

Gap rows dropped: missing-action:legal-repository-document.set-renewal,
missing-action:legal-repository-document.set-end-date.r.a-new-end-date-reworks-the-clock,
missing-screen-control:screen.repository-details.renewal, and
rule-differs:legal-repository-document.r.nine-document-fields-in-order.renewal-is-no-longer-a-document-field-row
(the book now says what PR #708 built).

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| q.legal-repository-document-stored-renewal-values | added | part-6-vault/legal-repository-document/00-about.md | open one-way door: clear or leave unread the Auto, Manual or None already stored; why: ripple of dec.2026-11-18.renewal-is-only-a-custom-field |
| legal-repository-field.r.renewal-is-a-custom-field-when-present | added | part-6-vault/legal-repository-field/00-about.md | Renewal is a custom field, only when the document says how it renews; why: PM answer |
| legal-repository-field.x.an-nda-says-how-it-renews | added | part-6-vault/legal-repository-field/00-about.md | its example; why: PM answer |
| legal-repository-document.x.type-picked-again | added | part-6-vault/legal-repository-document/00-about.md | replaces x.renewal-picked-again, on Type; why: Renewal has no dropdown |
| legal-repository-document.x.type-from-the-keyboard | added | part-6-vault/legal-repository-document/00-about.md | replaces x.renewal-from-the-keyboard, on Type; why: Renewal has no dropdown |
| legal-repository-document.x.renewal-picked-again | removed | part-6-vault/legal-repository-document/00-about.md | the Renewal dropdown is gone; why: PM answer |
| legal-repository-document.x.renewal-from-the-keyboard | removed | part-6-vault/legal-repository-document/00-about.md | the Renewal dropdown is gone; why: PM answer |
| feat.repository-details.step.renewal | removed | part-6-vault/feature-repository-details.md | the step started a removed action; why: PM answer |
| q.legal-repository-document-seven-years-of-an-auto-document-past-its-end-date | changed | part-6-vault/legal-repository-document/00-about.md | Renewal no longer decides the status or the 7 years, and is only a custom field; why: PM answers |
| q.legal-repository-document-what-renewal-still-does | changed | part-6-vault/legal-repository-document/00-about.md | Renewal no longer decides the status or the 7 years, and is only a custom field; why: PM answers |
| legal-repository-document.f.renewal | changed | part-6-vault/legal-repository-document/00-about.md | Renewal no longer decides the status or the 7 years, and is only a custom field; why: PM answers |
| legal-repository-document.f.last-renewal | changed | part-6-vault/legal-repository-document/00-about.md | Renewal no longer decides the status or the 7 years, and is only a custom field; why: PM answers |
| legal-repository-document.f.auto-renewal-ended-on | changed | part-6-vault/legal-repository-document/00-about.md | Renewal no longer decides the status or the 7 years, and is only a custom field; why: PM answers |
| legal-repository-document.f.terminated-while-in-force | changed | part-6-vault/legal-repository-document/00-about.md | Renewal no longer decides the status or the 7 years, and is only a custom field; why: PM answers |
| legal-repository-document.f.end-date | changed | part-6-vault/legal-repository-document/00-about.md | Renewal no longer decides the status or the 7 years, and is only a custom field; why: PM answers |
| legal-repository-document.c.past-seven-years | changed | part-6-vault/legal-repository-document/00-about.md | Renewal no longer decides the status or the 7 years, and is only a custom field; why: PM answers |
| legal-repository-document.r.a-value-not-found-stays-blank | changed | part-6-vault/legal-repository-document/00-about.md | Renewal no longer decides the status or the 7 years, and is only a custom field; why: PM answers |
| legal-repository-document.x.no-renewal-clause | changed | part-6-vault/legal-repository-document/00-about.md | Renewal no longer decides the status or the 7 years, and is only a custom field; why: PM answers |
| legal-repository-document.r.a-passing-day-changes-no-stored-field | changed | part-6-vault/legal-repository-document/00-about.md | Renewal no longer decides the status or the 7 years, and is only a custom field; why: PM answers |
| legal-repository-document.r.no-end-date-shows-blank | changed | part-6-vault/legal-repository-document/00-about.md | Renewal no longer decides the status or the 7 years, and is only a custom field; why: PM answers |
| legal-repository-document.r.the-end-date-never-moves-and-last-renewal-says-so | changed | part-6-vault/legal-repository-document/00-about.md | Renewal no longer decides the status or the 7 years, and is only a custom field; why: PM answers |
| legal-repository-document.r.last-renewal-names-the-latest-anniversary | changed | part-6-vault/legal-repository-document/00-about.md | Renewal no longer decides the status or the 7 years, and is only a custom field; why: PM answers |
| legal-repository-document.r.kept-seven-years-after-expiry | changed | part-6-vault/legal-repository-document/00-about.md | Renewal no longer decides the status or the 7 years, and is only a custom field; why: PM answers |
| legal-repository-document.r.the-seven-years-start-at-the-documents-end | changed | part-6-vault/legal-repository-document/00-about.md | Renewal no longer decides the status or the 7 years, and is only a custom field; why: PM answers |
| legal-repository-document.r.renewal-off-auto-starts-the-clock-that-day | changed | part-6-vault/legal-repository-document/00-about.md | Renewal no longer decides the status or the 7 years, and is only a custom field; why: PM answers |
| legal-repository-document.r.an-end-date-change-reworks-the-clock | changed | part-6-vault/legal-repository-document/00-about.md | Renewal no longer decides the status or the 7 years, and is only a custom field; why: PM answers |
| legal-repository-document.x.alpen-bank-gets-an-extension | changed | part-6-vault/legal-repository-document/00-about.md | Renewal no longer decides the status or the 7 years, and is only a custom field; why: PM answers |
| legal-repository-document.r.an-end-date-or-renewal-edit-drops-a-hand-set-status | changed | part-6-vault/legal-repository-document/00-about.md | Renewal no longer decides the status or the 7 years, and is only a custom field; why: PM answers |
| legal-repository-document.x.the-status-warning-is-cancelled | changed | part-6-vault/legal-repository-document/00-about.md | Renewal no longer decides the status or the 7 years, and is only a custom field; why: PM answers |
| legal-repository-document.r.other-field-edits-and-a-hand-set-status | changed | part-6-vault/legal-repository-document/00-about.md | Renewal no longer decides the status or the 7 years, and is only a custom field; why: PM answers |
| legal-repository-document.r.a-hand-set-expired-starts-no-clock | changed | part-6-vault/legal-repository-document/00-about.md | Renewal no longer decides the status or the 7 years, and is only a custom field; why: PM answers |
| legal-repository-document.r.a-hand-set-active-then-terminated-counts-from-the-end-date | changed | part-6-vault/legal-repository-document/00-about.md | Renewal no longer decides the status or the 7 years, and is only a custom field; why: PM answers |
| legal-repository-document.r.end-date-windows-count-from-today | changed | part-6-vault/legal-repository-document/00-about.md | Renewal no longer decides the status or the 7 years, and is only a custom field; why: PM answers |
| legal-repository-document.r.nine-document-fields-in-order | changed | part-6-vault/legal-repository-document/00-about.md | Renewal no longer decides the status or the 7 years, and is only a custom field; why: PM answers |
| legal-repository-document.r.a-field-dropdown-saves-at-once | changed | part-6-vault/legal-repository-document/00-about.md | Renewal no longer decides the status or the 7 years, and is only a custom field; why: PM answers |
| legal-repository-document.r.the-keys-the-request-does-not-give | changed | part-6-vault/legal-repository-document/00-about.md | Renewal no longer decides the status or the 7 years, and is only a custom field; why: PM answers |
| legal-repository-document.history.none | changed | part-6-vault/legal-repository-document/00-about.md | Renewal no longer decides the status or the 7 years, and is only a custom field; why: PM answers |
| legal-repository-document.set-renewal | changed | part-6-vault/legal-repository-document/set-renewal.md | Renewal no longer decides the status or the 7 years, and is only a custom field; why: PM answers |
| legal-repository-document.set-renewal.r.a-picked-renewal-is-saved | changed | part-6-vault/legal-repository-document/set-renewal.md | Renewal no longer decides the status or the 7 years, and is only a custom field; why: PM answers |
| q.legal-repository-document-renewal-term-units-and-editing | changed | part-6-vault/legal-repository-document/set-renewal.md | Renewal no longer decides the status or the 7 years, and is only a custom field; why: PM answers |
| legal-repository-document.set-terminated.r.hand-set-active-or-expired-storage | changed | part-6-vault/legal-repository-document/set-terminated.md | Renewal no longer decides the status or the 7 years, and is only a custom field; why: PM answers |
| legal-repository-document.set-terminated.r.a-hand-set-active-before-the-end-date-expires-after-it | changed | part-6-vault/legal-repository-document/set-terminated.md | Renewal no longer decides the status or the 7 years, and is only a custom field; why: PM answers |
| legal-repository-document.set-terminated.r.a-hand-set-active-on-an-auto-renewing-document | changed | part-6-vault/legal-repository-document/set-terminated.md | Renewal no longer decides the status or the 7 years, and is only a custom field; why: PM answers |
| legal-repository-document.set-terminated.r.terminated-ends-it-that-day | changed | part-6-vault/legal-repository-document/set-terminated.md | Renewal no longer decides the status or the 7 years, and is only a custom field; why: PM answers |
| legal-repository-document.set-terminated.r.undo-clears-the-date | changed | part-6-vault/legal-repository-document/set-terminated.md | Renewal no longer decides the status or the 7 years, and is only a custom field; why: PM answers |
| legal-repository-document.set-terminated.x.an-auto-renewing-dpa-is-terminated | changed | part-6-vault/legal-repository-document/set-terminated.md | Renewal no longer decides the status or the 7 years, and is only a custom field; why: PM answers |
| legal-repository-document.set-terminated.t.set-back | changed | part-6-vault/legal-repository-document/set-terminated.md | Renewal no longer decides the status or the 7 years, and is only a custom field; why: PM answers |
| legal-repository-document.set-end-date.r.a-picked-day-is-the-end-date | changed | part-6-vault/legal-repository-document/set-end-date.md | Renewal no longer decides the status or the 7 years, and is only a custom field; why: PM answers |
| legal-repository-document.set-end-date.r.a-new-end-date-reworks-the-clock | changed | part-6-vault/legal-repository-document/set-end-date.md | Renewal no longer decides the status or the 7 years, and is only a custom field; why: PM answers |
| legal-repository-document.erase-after-retention.r.a-hand-edit-into-retention-asks-first | changed | part-6-vault/legal-repository-document/erase-after-retention.md | Renewal no longer decides the status or the 7 years, and is only a custom field; why: PM answers |
| legal-repository-field.c.shown | changed | part-6-vault/legal-repository-field/00-about.md | Renewal no longer decides the status or the 7 years, and is only a custom field; why: PM answers |
| screen.repository-details.renewal | changed | screens/part-6-vault.md | Renewal no longer decides the status or the 7 years, and is only a custom field; why: PM answers |
| screen.repository-details.renewal-option | changed | screens/part-6-vault.md | Renewal no longer decides the status or the 7 years, and is only a custom field; why: PM answers |
| screen.repository-retention-warning | changed | screens/part-6-vault.md | Renewal no longer decides the status or the 7 years, and is only a custom field; why: PM answers |
| screen.repository-status-warning | changed | screens/part-6-vault.md | Renewal no longer decides the status or the 7 years, and is only a custom field; why: PM answers |
| screen.repository-retention-warning.save | changed | screens/part-6-vault.md | Renewal no longer decides the status or the 7 years, and is only a custom field; why: PM answers |
| screen.repository-status-warning.save | changed | screens/part-6-vault.md | Renewal no longer decides the status or the 7 years, and is only a custom field; why: PM answers |
| feat.repository-details.scope.document-fields | changed | part-6-vault/feature-repository-details.md | Renewal no longer decides the status or the 7 years, and is only a custom field; why: PM answers |
| feat.repository-details.scope.cancelled-renewals-detected | changed | part-6-vault/feature-repository-details.md | Renewal no longer decides the status or the 7 years, and is only a custom field; why: PM answers |
| feat.repository-details.scope.manual-renewals | changed | part-6-vault/feature-repository-details.md | Renewal no longer decides the status or the 7 years, and is only a custom field; why: PM answers |
| feat.repository-add.scope.extraction | changed | part-6-vault/feature-repository-add.md | Renewal no longer decides the status or the 7 years, and is only a custom field; why: PM answers |
| feat.repository-add.work.fields | changed | part-6-vault/feature-repository-add.md | Renewal no longer decides the status or the 7 years, and is only a custom field; why: PM answers |
| word.document-field | changed | part-0-front/glossary.md | Renewal no longer decides the status or the 7 years, and is only a custom field; why: PM answers |
| actor.field-extractor | changed | part-0-front/actors.md | Renewal no longer decides the status or the 7 years, and is only a custom field; why: PM answers |

## 3. New and changed rows in full

```change
id: chg.2026-11-18.lb-894-renewal-only-custom-field
why: PM answers on Atlas LB-894, pm:answers.md "Yes, 7 years from end date" and pm:answers.md "Renewal - only add in custom field if present"
decisions: [dec.2026-11-18.seven-years-from-the-end-date-for-every-document, dec.2026-11-18.renewal-is-only-a-custom-field]
added: [q.legal-repository-document-stored-renewal-values, legal-repository-field.r.renewal-is-a-custom-field-when-present, legal-repository-field.x.an-nda-says-how-it-renews, legal-repository-document.x.type-picked-again, legal-repository-document.x.type-from-the-keyboard]
changed: [q.legal-repository-document-seven-years-of-an-auto-document-past-its-end-date, q.legal-repository-document-what-renewal-still-does, legal-repository-document.f.renewal, legal-repository-document.f.last-renewal, legal-repository-document.f.auto-renewal-ended-on, legal-repository-document.f.terminated-while-in-force, legal-repository-document.f.end-date, legal-repository-document.c.past-seven-years, legal-repository-document.r.a-value-not-found-stays-blank, legal-repository-document.x.no-renewal-clause, legal-repository-document.r.a-passing-day-changes-no-stored-field, legal-repository-document.r.no-end-date-shows-blank, legal-repository-document.r.the-end-date-never-moves-and-last-renewal-says-so, legal-repository-document.r.last-renewal-names-the-latest-anniversary, legal-repository-document.r.kept-seven-years-after-expiry, legal-repository-document.r.the-seven-years-start-at-the-documents-end, legal-repository-document.r.renewal-off-auto-starts-the-clock-that-day, legal-repository-document.r.an-end-date-change-reworks-the-clock, legal-repository-document.x.alpen-bank-gets-an-extension, legal-repository-document.r.an-end-date-or-renewal-edit-drops-a-hand-set-status, legal-repository-document.x.the-status-warning-is-cancelled, legal-repository-document.r.other-field-edits-and-a-hand-set-status, legal-repository-document.r.a-hand-set-expired-starts-no-clock, legal-repository-document.r.a-hand-set-active-then-terminated-counts-from-the-end-date, legal-repository-document.r.end-date-windows-count-from-today, legal-repository-document.r.nine-document-fields-in-order, legal-repository-document.r.a-field-dropdown-saves-at-once, legal-repository-document.r.the-keys-the-request-does-not-give, legal-repository-document.history.none, legal-repository-document.set-renewal, legal-repository-document.set-renewal.r.a-picked-renewal-is-saved, q.legal-repository-document-renewal-term-units-and-editing, legal-repository-document.set-terminated.r.hand-set-active-or-expired-storage, legal-repository-document.set-terminated.r.a-hand-set-active-before-the-end-date-expires-after-it, legal-repository-document.set-terminated.r.a-hand-set-active-on-an-auto-renewing-document, legal-repository-document.set-terminated.r.terminated-ends-it-that-day, legal-repository-document.set-terminated.r.undo-clears-the-date, legal-repository-document.set-terminated.x.an-auto-renewing-dpa-is-terminated, legal-repository-document.set-terminated.t.set-back, legal-repository-document.set-end-date.r.a-picked-day-is-the-end-date, legal-repository-document.set-end-date.r.a-new-end-date-reworks-the-clock, legal-repository-document.erase-after-retention.r.a-hand-edit-into-retention-asks-first, legal-repository-field.c.shown, screen.repository-details.renewal, screen.repository-details.renewal-option, screen.repository-retention-warning, screen.repository-status-warning, screen.repository-retention-warning.save, screen.repository-status-warning.save, feat.repository-details.scope.document-fields, feat.repository-details.scope.cancelled-renewals-detected, feat.repository-details.scope.manual-renewals, feat.repository-add.scope.extraction, feat.repository-add.work.fields, word.document-field, actor.field-extractor]
removed: [legal-repository-document.x.renewal-picked-again, legal-repository-document.x.renewal-from-the-keyboard, feat.repository-details.step.renewal]
```

The rows are written in the book as this change gave them.
