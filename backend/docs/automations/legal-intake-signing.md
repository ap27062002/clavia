---
nebula: 3
slug: "legal-intake-signing"
name: "Send for signature (LB-286)"
summary: "The request page's Send for signature dialog calls Legal Intake | DocuSign (op send), which makes the DocuSign envelope and records it through Legal Intake | Signing."
entities: [{"kind":"automation","name":"Legal Intake | Signing"},{"kind":"automation","name":"Legal Intake | DocuSign"},{"kind":"automation","name":"Legal Intake | DocuSign Sync"},{"kind":"automation","name":"Legal Intake | DocuSign Event"},{"kind":"automation","name":"Legal Intake | DocuSign Event | a signer signed"},{"kind":"automation","name":"Legal Intake | DocuSign Event | a signer declined"},{"kind":"automation","name":"Legal Intake | DocuSign Event | a signer opened it"},{"kind":"automation","name":"Legal Intake | DocuSign Event | an email bounced"},{"kind":"automation","name":"Legal Intake | DocuSign Event | voided or expired in DocuSign"},{"kind":"automation","name":"Legal Intake | DocuSign Event | edited inside DocuSign"},{"kind":"automation","name":"Legal Intake | DocuSign Event | everyone signed"},{"kind":"object","name":"legal_intake_settings"}]
planIds: []
updatedAt: "2026-11-05T01:30:00.000+05:30"
---
## What it does
Legal sends a request's documents to be signed from "Select docs for signature" in the request header, or from Send for Signature in a document's ⋯ menu. Book: the 32 signing rules on prd/part-4-requests/legal-request/00-about.md, carried in from the PM's 46 answers (PR #301).

## Automations
- `Legal Intake | DocuSign` (6ae5ad4f6db84f2d75f8c4c9), live v12, deployed 2026-11-05 by the backend team (export `backend/entities/WORKFLOW_DEFINITION/6ae5ad4f6db84f2d75f8c4c9_12.json`). Inputs: requestId, op (send | sync | remind | void | change_signer), documents, signers, levels, emailSubject, note (up to 10,000 characters, in DocuSign's email), draft, envelopeId, reason, signer (index), to {name, email, title?}. Output: {ok, error, envelopeId, ...}. Refuses before DocuSign is asked: a done or cancelled request, a document locked out or signed, a missing version, a signer with no name or a bad email, no signer for our side. A DocuSign failure returns "DocuSign did not take it: <reason>…". That refusal is the no-connection guard the book asks for (legal-request.r.the-workflow-is-the-no-connection-guard); the app never reads the connection itself.
  - v8: every DocuSign step takes `domain` and `account_id` from `settings.signing.docusign`, so it saves from code.
  - v8, op sync: an envelope whose DocuSign signers (by email) are no longer the ones sent from here is treated as edited inside DocuSign (legal-request.r.an-edit-inside-docusign-voids-the-envelope). Nothing DocuSign says about it is taken; the first time, it stamps `envelopes[].docusign.editedAt` and writes one Activity line ("…changed inside DocuSign… void it on the Signatures tab and send it again"), and the envelope card shows the same warning. Proven live on RQ-9903 by changing our copy of one signer's email, run 6aeadfd81c0b6c07bfa94846; a second sync (6aeadfe603b6cd105e088f83) wrote nothing more; the record was restored and synced clean (6aeae02da3092015b249648b).
  - v9, op void: calls `docusign_update_envelope` (status voided, voidedReason), then Signing op void via docusign. The sync's edited branch voids the same way; if that void fails it stamps `docusign.voidTriedAt` and the card asks a person to void it.
  - v9, op change_signer: updates one recipient in DocuSign in place, then Signing op change_signer; everyone else is left as they are. The app calls it from the Signatures tab (Change signer on an unsigned row or a bounce line).
  - v9: anchors at each signer block when the document was drafted in Clavia, and every-N-days reminders from `reminders.everyDays`.
  - op remind: `docusign_resend_envelope` re-sends to everyone still to sign, then Signing op remind marks each row "Reminded". Proven live on RQ-9903.
  - v10: the sync passes the envelope and signers it has just read to Signing, so a change is read from DocuSign once.
  - v11 to v12, DocuSign's 15-minute rule: DocuSign flags a GET of one envelope's URL made more often than once per 15 minutes, whatever prompted it, webhooks included, and that fails its Go-Live review (developers.docusign.com/docs/esign-rest-api/esign101/rules-and-limits). So op sync does not read an envelope read in the last 16 minutes: it answers it in `deferred` with `readAfter`. Each read stamps `envelopes[].docusign.readAt`; a send stamps only `lastSyncAt`, since a send is not a read.
  - v11: op void, the S-27 void and op change_signer hand Signing DocuSign's own answer (`dsEnvelope`, with the envelope id DocuSign echoed), so Signing does not read DocuSign again seconds later. Change signer no longer reads the signers first: DocuSign's recipient id is the signer's place + 1, because the send numbers them that way (S-12), and DocuSign itself refuses a change to a signer who has signed (`RECIPIENT_UPDATE_FAILED`), which the op passes on.
- `Legal Intake | Signing` (6addd56ffabd1f57db884308), deployed 2026-11-05 from draft v16 (export `…/6addd56ffabd1f57db884308_16.json`). It keeps v12's S-40 and S-17 below, and takes DocuSign's copy only from Legal Intake | DocuSign (the runtime's `parentWorkflowId`) and only for this envelope (the echoed envelope id must be its own); any other caller is checked against DocuSign as before (S-43). Carries S-03, S-14, S-22, S-30 (never moves to Done by itself), S-43 and S-36. v12 adds:
  - its DocuSign reads (n_dsEnvR, n_dsRcpR) take `domain` and `account_id` from `settings.signing.docusign`, so it saves from code; run 6aeaddeb03a4380110c65bf8 read DocuSign and refused an unconfirmed signature (S-43);
  - S-40: only a document's latest non-comparison version is sent ("<title> can only be sent at its latest version, vN");
  - S-17: every level's rule is stored as `all`.
- `Legal Intake | DocuSign Sync` (6ae5ad503687116aeda74a8d), deployed 2026-11-05 from draft v5 (export `…/6ae5ad503687116aeda74a8d_5.json`): every hour instead of every 15 minutes, op sync for each request with an envelope out. It is the backstop for an event DocuSign did not send.

## DocuSign events (DocuSign Connect), 2026-11-05
DocuSign tells Clavia when something happens to an envelope, and Clavia then reads that envelope and records what DocuSign has.
- `Legal Intake | DocuSign Event` (6aeb73e2056184234463c9aa), deployed from draft v4 (export `…/6aeb73e2056184234463c9aa_4.json`). Takes one event: `dsEnvelopeId`, `event`, `eventAt` (DocuSign's `generatedDateTime`). It finds the request by `properties.envelopes.docusign.envelopeId`; an envelope from outside Clavia matches none and is left alone. An event that a read made after it has already seen (`readAt` at least 5 seconds after `eventAt`) does nothing. Otherwise it runs op sync for that envelope. When DocuSign was read for it in the last 16 minutes, it schedules one read for when they end, under the schedule name `clavia_docusign_<DocuSign envelope id>` with `cancel_existing`, so a later event replaces it and that one read covers both. After a read that finds the envelope edited inside DocuSign and not yet voided, it books the second look (S-27) the same way.
- One automation per DocuSign Connect event, `Legal Intake | DocuSign Event | <what>`. A trigger takes one event, and deploying one registers its Connect configuration with DocuSign on `Legal CLM - AP`:

| Event | Automation | What it does |
|---|---|---|
| recipient-completed, a signer signed | 6aeb7544a3092015b2aaa423 | reads at once |
| recipient-declined | 6aeb7546a3092015b2aaa44c | reads at once |
| recipient-autoresponded, an email bounced (S-26) | 6aeb754903a4380110cdcda4 | reads at once |
| envelope-voided, voided or expired in DocuSign | 6aeb740703b6cd105ecc062f | reads at once |
| envelope-corrected, edited inside DocuSign (S-27) | 6aeb754b03b6cd105ecc1f68 | reads at once; the handler books the second look. DocuSign sends this for a correction in its web app, or for an API edit made under an envelope lock; a plain API edit sends nothing, and the hourly sync finds it |
| envelope-completed, everyone signed | 6aeb754d03b6cd105ecc1f74 | waits a minute; the last signature's read usually covers it |
| recipient-delivered, a signer opened it | 6aeb754803a4380110cdcd94 | waits 17 minutes, so a signature right after the opening is read first; the opened time comes with that read |

- When the app shows a change: within seconds; a second change within 16 minutes of the last read of that envelope, when the 16 minutes end; anything DocuSign did not report, at the hourly sync.
- All nine are linked to the Legal Brain solution (2026-11-05).
- Proven live on Orbit, 2026-11-04 and 05, on RQ-1938: a void inside DocuSign reached Clavia through its event and was read once the 16 minutes ended; two syncs at once, where the second read nothing and was deferred; an edit inside DocuSign, first look at the scheduled read and second look 18 minutes later voiding it with the reason; Change signer without reading DocuSign first. The signing path (signed, everyone signed, decline, expiry, bounce, edit; Signing's record of each, S-30 and S-43) has 19 cases on Orbit's own runtime with DocuSign's answers as data, in the backend team's round-5 tests.
- DocuSign connection: `Legal CLM - AP` (6a90288519330c5f1b6c023d), active, the demo account.

Not on the tenant:
- S-15 (only the assignee or a legal admin) inside Signing: it knows the caller's id but not their roles. The app enforces it.
- `Legal Intake | Update Field` v17 (6adca4097922217b4163b717): a cancel with an envelope out asks first (`ok:false`, "…Confirm to go ahead (confirmed=true).") and, with `confirmed: true`, voids every live envelope before it cancels; nothing is cancelled if a void fails. The app's Cancel dialog sends `confirmed: true`. v19 (2026-11-04, from code): the settings read now fetches `automationIds` (v17 read only `timezone`, so every void was called with an empty automation id: "No automation found to invoke"), and a confirmed cancel compares `expected` with the status read before the voids (a void moves Out for signature to Negotiation, so v17 then refused "the status moved under you"). Proven live on RQ-1422: send to dummy signers, Void and cancel, envelope voided in DocuSign with "Request cancelled", request Cancelled. v17 also dropped `followers` (f.2026-11-04-update-field-v17-dropped-followers), so the repo keeps the v11 export until the book is updated.

## App data sources (made 2026-11-04 with create_code_app_data_sources, app-7d0745e1e831)
Data sources belong to the app's global page and cannot be linked to the solution:
- LEGAL_INTAKE_SIGNING: e_6aeacc1300c509147d810491 → 6addd56ffabd1f57db884308
- LEGAL_INTAKE_DOCUSIGN: e_6aeacc13336f1b3fe2134443 → 6ae5ad4f6db84f2d75f8c4c9

## Settings › Signing seed (S-37)
legal_intake_settings `default` (e_6ae1c9e541396c4fb6aa5e86), `signing`, v882: provider docusign; them level `@contact`; us level, rule all, two dummy signers "Dana Signer (dummy)" dana.signer@example.com and "Sam Signer (dummy)" sam.signer@example.com. The PM asked for dummy signers until the Settings › Signing screen exists; replace them there. `signing.docusign` = {domain `https://demo.docusign.net`, accountId `f4f50466-717f-47ea-8c14-3c214a111f1a`}: the DocuSign account both automations read from (the bare host is refused by DocuSign).
