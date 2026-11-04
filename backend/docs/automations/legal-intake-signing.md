---
nebula: 3
slug: "legal-intake-signing"
name: "Send for signature (LB-286)"
summary: "The request page's Send for signature dialog calls Legal Intake | DocuSign (op send), which makes the DocuSign envelope and records it through Legal Intake | Signing."
entities: [{"kind":"automation","name":"Legal Intake | Signing"},{"kind":"automation","name":"Legal Intake | DocuSign"},{"kind":"automation","name":"Legal Intake | DocuSign Sync"},{"kind":"object","name":"legal_intake_settings"}]
planIds: []
updatedAt: "2026-11-04T07:40:00.000Z"
---
## What it does
Legal sends a request's documents to be signed from "Select docs for signature" in the request header, or from Send for Signature in a document's ⋯ menu. Book: the 32 signing rules on prd/part-4-requests/legal-request/00-about.md, carried in from the PM's 46 answers (PR #301).

## Automations
- `Legal Intake | DocuSign` (6ae5ad4f6db84f2d75f8c4c9), live v8, deployed 2026-11-04 (export `backend/entities/WORKFLOW_DEFINITION/6ae5ad4f6db84f2d75f8c4c9_8.json`). Inputs: requestId, op (send | sync | remind | void), documents, signers, levels, emailSubject, draft, envelopeId, reason. Output: {ok, error, envelopeId, ...}. Refuses before DocuSign is asked: a done or cancelled request, a document locked out or signed, a missing version, a signer with no name or a bad email, no signer for our side. A DocuSign failure returns "DocuSign did not take it: <reason>…". That refusal is the no-connection guard the book asks for (legal-request.r.the-workflow-is-the-no-connection-guard); the app never reads the connection itself.
  - v8: every DocuSign step takes `domain` and `account_id` from `settings.signing.docusign`, so it saves from code.
  - v8, op sync: an envelope whose DocuSign signers (by email) are no longer the ones sent from here is treated as edited inside DocuSign (legal-request.r.an-edit-inside-docusign-voids-the-envelope). Nothing DocuSign says about it is taken; the first time, it stamps `envelopes[].docusign.editedAt` and writes one Activity line ("…changed inside DocuSign… void it on the Signatures tab and send it again"), and the envelope card shows the same warning. Proven live on RQ-9903 by changing our copy of one signer's email, run 6aeadfd81c0b6c07bfa94846; a second sync (6aeadfe603b6cd105e088f83) wrote nothing more; the record was restored and synced clean (6aeae02da3092015b249648b).
  - v8, op void: returns "Void is not available on this environment yet: its DocuSign connector has no void action. Nothing was changed in DocuSign or here." without calling DocuSign. v7 held a `docusign_update_envelope` step (status voided, voidedReason) that the UAT catalogue does not know, so it failed with the same message, and the compiler refuses to save it. When the connector gains that action, put the step back in op void (try: update_envelope, then Signing op void via docusign; catch: DocuSign's reason) and in the sync's edited branch, before the alert. Finding f.2026-11-04-uat-docusign-connector-cannot-void.
  - op remind: `docusign_resend_envelope` re-sends to everyone still to sign, then Signing op remind marks each row "Reminded". Proven live on RQ-9903.
- `Legal Intake | Signing` (6addd56ffabd1f57db884308), live v12, deployed 2026-11-04 (export `…/6addd56ffabd1f57db884308_12.json`). Carries S-03, S-14, S-22, S-30 (never moves to Done by itself), S-43 and S-36. v12 adds:
  - its DocuSign reads (n_dsEnvR, n_dsRcpR) take `domain` and `account_id` from `settings.signing.docusign`, so it saves from code; run 6aeaddeb03a4380110c65bf8 read DocuSign and refused an unconfirmed signature (S-43);
  - S-40: only a document's latest non-comparison version is sent ("<title> can only be sent at its latest version, vN");
  - S-17: every level's rule is stored as `all`.
- `Legal Intake | DocuSign Sync` (6ae5ad503687116aeda74a8d), v4, unchanged: every 15 minutes, op sync for each request with an envelope out.
- DocuSign connection: `Legal CLM - AP` (6a90288519330c5f1b6c023d), active, the demo account.

Not on the tenant:
- S-15 (only the assignee or a legal admin) inside Signing: it knows the caller's id but not their roles. The app enforces it.
- Void, Change signer, anchors, the email note and every-N-days reminders: the connector has no action or input for them (prd-work/findings.md, "From matching the whole signing book").

## App data sources (made 2026-11-04 with create_code_app_data_sources, app-7d0745e1e831)
Data sources belong to the app's global page and cannot be linked to the solution:
- LEGAL_INTAKE_SIGNING: e_6aeacc1300c509147d810491 → 6addd56ffabd1f57db884308
- LEGAL_INTAKE_DOCUSIGN: e_6aeacc13336f1b3fe2134443 → 6ae5ad4f6db84f2d75f8c4c9

## Settings › Signing seed (S-37)
legal_intake_settings `default` (e_6ae1c9e541396c4fb6aa5e86), `signing`, v882: provider docusign; them level `@contact`; us level, rule all, two dummy signers "Dana Signer (dummy)" dana.signer@example.com and "Sam Signer (dummy)" sam.signer@example.com. The PM asked for dummy signers until the Settings › Signing screen exists; replace them there. `signing.docusign` = {domain `https://demo.docusign.net`, accountId `f4f50466-717f-47ea-8c14-3c214a111f1a`}: the DocuSign account both automations read from (the bare host is refused by DocuSign).
