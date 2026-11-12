---
id: chg.2026-11-12.send-offers-every-version
kind: change
title: The Send dialog offers every version of a document, comparisons included
slice: slice.legal-request-send-offers-every-version
status: open
---

# The Send dialog offers every version of a document, comparisons included

## 1. Why
LB-595: only one version could be signed. The book already rules every version, comparisons included
(legal-request.r.a-send-offers-every-version, decided). A code error: the dialog offered the latest
non-comparison version alone.
The fix touches `fe:clavia/intake/sendSignature.ts`, `fe:clavia/intake/SendForSignatureDialog.tsx`
and `fe:clavia/intake/RequestPage.tsx`; Legal Intake | Signing v18 already takes any version.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-request.r.a-send-offers-every-version | changed | part-4-requests/legal-request/00-about.md | target text kept; the code must follow it; why: rule-differs:legal-request.r.a-send-offers-every-version.only-the-latest |

## 3. New and changed rows in full

```change
id: chg.2026-11-12.send-offers-every-version
why: the Send dialog offered the latest non-comparison version alone
decisions: []
added: []
changed: [legal-request.r.a-send-offers-every-version]
removed: []
```

#### legal-request.r.a-send-offers-every-version · The Send dialog offers every version of a document, comparisons included
**When** the Send dialog opens on a document, **the system shall** offer every version of it on the version pill, the older ones and the comparisons as well as the latest, and **shall** send the version the sender picked, so each version may go out for signature on its own. Sending one version locks that version alone (legal-document.r.the-signing-lock-covers-the-version-sent), and any version may be emailed the same way (legal-email.create.r.any-version-may-be-attached).
