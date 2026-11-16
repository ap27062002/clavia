---
slice: slice.lb-894-drop-renewal-document-field
title: "LB-894: Renewal drops out of Document Fields"
written_by: write_short_slice.py
---

```change
id: chg.2026-11-16.lb-894-drop-renewal-document-field
why: product ask (not every document type has a Renewal) confirmed by the backend dev on the ticket; the code now follows it ahead of the book (gap row rule-differs:legal-repository-document.r.nine-document-fields-in-order.renewal-is-no-longer-a-document-field-row)
decisions: []
added: []
changed: [legal-repository-field.c.shown]
removed: []
```

`legal-repository-document.f.renewal` itself (its own type, its automation op) is left exactly
as it is — only which SCREEN shows it changes.

LB-894: "We should remove Renewal Field from Document Fields (as not all document types would
have it) - FE. If found in any document we should store it as custom field (… BE)." Pranshu
(backend, already on QA): "UI ask: remove Renewal from Document Fields. Nothing else is needed:
Renewal arrives in fields like any other custom field." This PR removes the Renewal row from
Document Fields and un-excludes the name "Renewal" from Custom Fields (`shownFields`). A
write-prd pass should later: drop Renewal from `legal-repository-document.r.nine-document-
fields-in-order`'s list, and update `legal-repository-document.f.renewal`'s row to say it no
longer has its own screen row. Status/Expired (`legal-repository-document.c.is-expired`) is left
exactly as decided — this ticket does not touch it, and an open PM question to Nishtha about
whether it should is still pending.
