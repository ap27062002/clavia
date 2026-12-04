---
finder: book
slice: slice.lb-1781-non-legal-status-view
status: done
---

# Hard parts found by reading: book

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| book.1 | The rule names the share list as what keeps a row, and the screen row repeats it. | "only while they are on the share list of a template that row holds" is the one condition a build may get wrong: gating on the person's role alone would hide a Draft a Non-legal Editor may see, and gating on nothing would leave the rows the ticket is about. | legal-template.r.the-status-view-counts · screen.templates-list.status-option |
| book.2 | The rule keeps All Status as the default and the button reading the chosen view. | The rows are filtered, not the view: dropping All Status or letting the button fall back would break the rule's other half, which this change must not touch. | legal-template.r.the-status-view-counts |
| book.3 | The example names the exact menu after a share: All Status 8, Draft 1 and Published 7, with still no Archived row. | The counts move with the share, so the row that appears must carry the server's own count for that status, not a count of the rows loaded. | legal-template.x.nora-sees-no-draft-view |
| book.4 | The book's empty state for a view with nothing in it still applies while a row is shown. | A Draft row kept for a shared draft is shown while its count is above 0; the empty state "Nothing under Draft." belongs to a view that has no template, which is unchanged. | legal-template.r.empty-nothing-under-a-status |
| book.5 | The parent request's other ask — the Status cell and the Details Status row offering only the allowed changes — is not this ticket's. | The rule's own `uses` name legal-template.c.may-see and legal-template.f.status, so a build could widen into the Status cell's menu, which decide marked `out`. | legal-template.r.the-status-view-counts · screen.template-page.detail-status-option |
