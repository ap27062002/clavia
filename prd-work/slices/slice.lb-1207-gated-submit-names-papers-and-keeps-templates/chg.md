---
id: chg.2026-11-30.lb-1207-gated-submit-names-papers-and-keeps-templates
kind: change
title: The gated submit names the asker's papers in the submitted line and keeps a picked template on the request (LB-1207, LB-1313)
slice: slice.lb-1207-gated-submit-names-papers-and-keeps-templates
status: open
---

# The gated submit names the asker's papers in the submitted line and keeps a picked template on the request

## 1. Why
Two Dev Blocked tickets from QA run LB-1123, decided by engineering (Harshal Kotti) on 2026-11-30, built on QA
in Create Request (gated) v78, with the code review's fixes in v79. The same build puts back v74 (PR #1006), which an older copy overwrote on QA.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-intake-settings.legal-intake-create-request.r.writes-two-lines | changed | part-9-settings/legal-intake-settings/legal-intake-create-request.md | the gated run names the papers it added; decided: dec.2026-11-30.the-submitted-line-names-the-papers-the-gated-run-added; why: LB-1207 |
| legal-intake-settings.legal-intake-create-request.x.the-submitted-line-names-the-paper | added | same | its example |
| legal-intake-settings.legal-intake-create-request.r.the-request-keeps-the-templates-its-papers-were-made-from | added | same | new rule; decided: dec.2026-11-30.a-picked-template-is-kept-on-the-request; why: LB-1313 |
| legal-intake-settings.legal-intake-create-request.x.a-picked-template-stays-on-the-request | added | same | its example |
| legal-intake-settings.legal-intake-create-request~legal-request.l.templates | changed | same | the request keeps the key |
| legal-intake-settings.legal-intake-create-request~legal-activity.l.who | changed | same | named by the new decision |
| dec.2026-11-30.the-submitted-line-names-the-papers-the-gated-run-added | added | decisions | engineering |
| dec.2026-11-30.a-picked-template-is-kept-on-the-request | added | decisions | engineering |
| proof.legal-intake-the-submitted-line-names-the-papers | added | proofs.md | draft |
| proof.legal-intake-a-picked-template-stays-on-the-request | added | proofs.md | draft |

```change
id: chg.2026-11-30.lb-1207-gated-submit-names-papers-and-keeps-templates
why: engineering decided LB-1207 and LB-1313 and built them on QA on 2026-11-30
decisions: [dec.2026-11-30.the-submitted-line-names-the-papers-the-gated-run-added, dec.2026-11-30.a-picked-template-is-kept-on-the-request]
added: [dec.2026-11-30.the-submitted-line-names-the-papers-the-gated-run-added, dec.2026-11-30.a-picked-template-is-kept-on-the-request, legal-intake-settings.legal-intake-create-request.r.the-request-keeps-the-templates-its-papers-were-made-from, legal-intake-settings.legal-intake-create-request.x.a-picked-template-stays-on-the-request, legal-intake-settings.legal-intake-create-request.x.the-submitted-line-names-the-paper]
changed: [legal-intake-settings.legal-intake-create-request.r.writes-two-lines, legal-intake-settings.legal-intake-create-request~legal-request.l.templates, legal-intake-settings.legal-intake-create-request~legal-activity.l.who]
removed: []
```

The rows are in full on part-9-settings/legal-intake-settings/legal-intake-create-request.md.
