# Match the whole signing book (LB-286): work list

State on 2026-11-04. Done means built and proven live, or with a test where live is not possible.

Backend
- [x] B1 Signing v12: DocuSign reads take domain/account_id from settings.signing.docusign (saves from code); S-40, S-17
- [x] B2 settings.signing.docusign = {domain https://demo.docusign.net, accountId f4f50466-…} (v882)
- [x] B3 DocuSign v8: same domain fix; the sync catches an envelope edited inside DocuSign and alerts (Activity + card). Voiding it is blocked (B4)
- [ ] B4 Void: **blocked**. The UAT DocuSign connector has no void action (f.2026-11-04-uat-docusign-connector-cannot-void)
- [x] B5 Remind, live on RQ-9903
- [x] B6 Send again on an expired envelope = a new send to the same signers (app; not run live, because no envelope has expired)
- [x] B7 Cancel asks first, then voids every live envelope; it stays put when a void fails (live: the void fails, per B4)

App
- [x] A1 Signatures tab: envelope card, signer rows, states, decline reason, bounce warning, expired + Send again, edited-in-DocuSign warning
- [x] A2 Remind / Void (reason required) / Open signed copy / Download certificate
- [x] A3 Everything signed → banner + Mark as completed (assignee/admin)
- [x] A4 Doc menu: Void and Edit
- [x] A5 Cancel asks first, voids live envelopes
- [x] A6 Request delete blocked while out
- [x] A7 Requester view: chip + "Waiting on …" line
- [x] A8 Counterparty signer: from the newest envelope to that counterparty, on any request
- [ ] A9 Settings › Signing: deferred. The book allows the seeded interim (S-37)

PM doors / connector limits (in prd-work/findings.md, "From matching the whole signing book")
- Change signer in place: no DocuSign recipient-update action. PM door: is void-and-resend acceptable meanwhile?
- Anchors, the email note, reminders every N days: the connector takes only name + email
- Remind goes to everyone still to sign, not one person
- Bell + email notifications: no notification store. PM door
- Proofs: the signing rules need an action page (legal-document.legal-intake-signing) through write-prd before write-proofs can run

PR #315 is updated with the book ids, the backend table and the live evidence.
