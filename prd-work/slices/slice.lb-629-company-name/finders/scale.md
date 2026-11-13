---
finder: scale
slice: slice.lb-629-company-name
status: done
---

# Hard parts found by reading: scale

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| scale.1 | The company column has no length limit and the header's brand has no truncation, so a long company name on the row pushes the header (quill, name, and the signed-in person beside it) wider than a phone screen | the change draws a free stored text in a header that used to hold a fixed 11-character name | be:entities/ENTITY_TYPE/legal_intake_settings_2.json "Company name" · fe:clavia/clavia.css ".rqo-brand { display: inline-flex;" |

None of the 5 rows in limits.md is reached by this change: they cap counterparties, deals, activity and the DocuSign document read, and the change's own read is `limit: 1` on `key`, which the object declares unique (`uniqueKey: true`).
