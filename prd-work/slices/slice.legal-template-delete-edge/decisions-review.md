---
slice: slice.legal-template-delete-edge
kind: decisions-review
round: 1
reviewer: slice-writer (templates-next-step, Opus 5.5)
date: 2026-11-30
---

# Decisions review: slice.legal-template-delete-edge

Two-way-door choices the build made where the book is silent (the slice's `// PM:` notes and the code's own choices). A one-way door is never decided here; it goes to questions.md.

| id | choice | why |
|---|---|---|
| d.delete-retry-times | Retries after 1, 3 and 6 more minutes. | the PM answer says up to 3 retries over 10 minutes; the spacing is the build's choice |
| d.delete-fault-seam | A test seam (setDeleteFault) makes a step fail as SharePoint not answering would. | the only way to prove the retry in memory |

## Open findings
- d.01: legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends (t.06)
- d.02: legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends (t.07)

Reviewed by slice-writer (templates-next-step, Opus 5.5): pass with findings: the choices are two-way and reversible; the open findings are listed above and in today.md section 6.
