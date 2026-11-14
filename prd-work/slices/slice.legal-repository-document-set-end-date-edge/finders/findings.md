---
slice: slice.legal-repository-document-set-end-date-edge
finder: findings
status: done
---

# Finder: findings

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|

Read the whole of `prd-work/findings.md` (854 lines) and grepped it for the touched thing and the
things linked to it (`end-date`, `repository-document`, `retention`, `auto-renewal`, `repository`).
Nothing there is about `legal-repository-document.set-end-date`'s rework-the-clock or today-link
rules, or about the fields they touch (`autoRenewalEndedOn`, `eraseNotBefore`, `terminatedOn`).
The nearest lines are about a different rule on a different thing
(`legal-repository-field.edit.r.the-today-link-saves-today-as-intake-does`, a custom field's own
Today link, blocked on UAT because the extractor mis-stores a date field's kind as text —
findings:findings.md "the custom field 'Effective Date' holds the value... but its kind reads
text, not date") and about the Repository's upload/details proof rounds generally, none of which
names this slice's two rules or their fields. 0 rows.
