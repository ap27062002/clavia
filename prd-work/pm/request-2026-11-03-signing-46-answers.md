---
who: Apoorva Ankit
date: 2026-11-03
kind: request
part: part-4-requests
source: answered in chat on 3 Nov 2026 against the artifact "Signing: questions the PM team needs to answer" (LB-286)
---

# The PM answers the 46 signing questions (LB-286 / LB-270)

The questions are the artifact "Signing: questions the PM team needs to answer"
(claude.ai/artifact/Nf92Sbnf5uYCQZ6VrpVRua, written 3 Nov 2026 for LB-286; sources named in its
footer: the intake spec prd-work/spec/requests-prd-2026-10-30.md, pm answers, the
dec.2026-10-30.* decisions, Abhishek's Clavia artifact, and the Legal Intake | Signing and
Legal Intake | DocuSign automations). The PM answered in chat on 3 Nov 2026: she took the
artifact's recommended option on everything except where quoted below, and answered S-30 as a
direct question afterwards.

## Her words, verbatim (the modifications)

> S-37 ... direct the user / dev to create some dummy users and show them for this flow for now since there is no screen
> S-46 ... this is there with naman from be ask them
> S-04 A but only assignee
> S-05 A (company name in Settings › General, admin-editable) but this is a later step / process , should not block the v1 rollout
> S-38 ... yes for the first time but lets say the same counterparty comes into deal again then the signer is autoftched with an ability to edit through the button given
> S-10 ... this is in scope but this has to be configured in the be that if the connection is not present then only send the message if there is some connection go ahead do not start reading on the ui itself , let the workflow run and send error
> S-12 ... identify where the signature blocks are and then configure it accordingly
> S-16 ... there is no restriction or rule for this
> S-27 ... void it but the person making changes should see an alert that this is already out for signature
> S-43 ... let docusing handle this
> S-33 ... the samee + email

And on S-30, asked directly as a one-way door (Done is final, Reopen is removed, LB-324's
"mark it completed" assumes a person closes it): **"B — Legal closes by hand"**.

## The resolved sheet, S-01 to S-46

Group: who signs for us, and who decides

| id | question | her answer |
|---|---|---|
| S-01 | Who signs for us? (blocker) | A — one default signer, or a few, for the whole workspace, set by an admin; rules come later |
| S-02 | Who may change Settings › Signing? (blocker) | A — legal admins only |
| S-03 | Nobody is set to sign for us (blocker) | A — block Send and say why, with a pointer to Settings |
| S-04 | Can legal change our signers inside the Send dialog? | her words: "A but only assignee" — our side stays locked in the Send dialog for everyone except the request's assignee, who may change it there; anyone else changes it in Settings. (Plain reading of her words; the artifact's A was "locked for all".) |
| S-05 | Where does the company name come from, and who edits it? | A — Settings › General, editable by legal admins — "but this is a later step / process, should not block the v1 rollout": v1 ships without this editor and nothing waits on it |
| S-06 | Is "only the counterparty signs" in Part 1? | A — not in Part 1 |
| S-37 | What does Settings › Signing hold in Part 1? (blocker) | A — default signers, signing order, the service, reminders, link expiry; the §17 rule editor comes later — and since the screen does not exist yet, "direct the user / dev to create some dummy users and show them for this flow for now": the devs seed dummy signers so the flow can run |
| S-38 | Must the people who sign for us be Legal Brain members? | A — yes, admins pick them from Members; and on the counterparty side her words: "yes for the first time but lets say the same counterparty comes into deal again then the signer is autofetched with an ability to edit through the button given" — the per-counterparty signer memory already ruled (legal-request.r.the-counterparty-signer-is-remembered-per-counterparty), restated |
| S-39 | One of our signers is removed from the workspace | A — Settings flags them and Send is blocked until they are replaced; envelopes already out keep them, and Change signer is offered |

Group: the signing service and DocuSign

| id | question | her answer |
|---|---|---|
| S-07 | Which signing service ships in Part 1? (blocker) | A — DocuSign only (already ruled, Abhishek 30 Oct; pm answer "DocuSign is the default signing service, and nobody can send for signature until DocuSign is connected") |
| S-08 | Whose DocuSign account do envelopes go out from? (blocker) | A — one company account, connected once by an admin |
| S-09 | Who may connect, reconnect and disconnect DocuSign? | A — legal admins only |
| S-10 | What does Send say when DocuSign isn't connected? | A, in scope, with her words on where the guard lives: "this has to be configured in the be that if the connection is not present then only send the message if there is some connection go ahead do not start reading on the ui itself, let the workflow run and send error" — the check is the backend workflow's own: the workflow runs, finds no connection, and returns the error the screen shows; the UI does not pre-read the connection state |
| S-11 | An admin disconnects DocuSign while envelopes are out | A — ask first: "{n} envelopes are out with DocuSign. They carry on there; Clavia stops seeing updates until you reconnect." |
| S-12 | Where do the signature fields go in the PDF? | A — at anchor text ("Signed by", "Signature"), else a signature page at the end — her words: "identify where the signature blocks are and then configure it accordingly" |
| S-46 | Which DocuSign account for dev/UAT, who pays for live? (blocker) | A — a developer (sandbox) account for dev and UAT; each customer connects their own paid account in production — her words: "this is there with naman from be ask them": the account is already set up with Naman on the backend team; the devs confirm with him |

Group: sending

| id | question | her answer |
|---|---|---|
| S-13 | Where can legal start a send? | A — both the header button and Send for Signature in each document's ⋯ menu |
| S-14 | At which request statuses may documents be sent? | A — any open request; sending moves the status on |
| S-15 | Who may press Send? | A — the assignee and legal admins |
| S-16 | In what order do people sign? | her words: "there is no restriction or rule for this" — no ordering rule in Part 1; the backend's level-1/level-2 is an implementation default, not a product rule, and nothing on screen promises an order |
| S-17 | More than one counterparty signer; "any one of them"? | A — yes, several; all of them must sign; "any one of them" waits |
| S-18 | Documents still have open comments when legal sends | A — warn and let them send anyway |
| S-19 | Only some documents are out: request status? | A — Negotiation until all are out, then Out for signature |
| S-20 | Several documents picked together: one envelope or several? | A — one envelope in Part 1; split by rule once rules are on |
| S-40 | Which version of a document may be sent? | A — only the latest version that isn't a comparison |
| S-41 | What email do the signers get? | A — DocuSign's standard email from our company name, subject "Please sign: {document}", with an optional note from legal |
| S-42 | Can our signer sign inside Legal Brain? | A — no; everyone signs in DocuSign from the email |

Group: while an envelope is out

| id | question | her answer |
|---|---|---|
| S-21 | Who may Remind, Change signer and Void? | A — the assignee and legal admins |
| S-22 | Does Void need a reason, and do signers see it? | A — yes; a reason is required and sent to signers |
| S-23 | Should reminders go out on their own? | A — off by default; an admin can set every N days |
| S-24 | How long does a signing link stay valid? | A — DocuSign's account default, shown in Settings |
| S-25 | A signer declines | A — the envelope is Declined with the reason, documents unlock, and the request goes back to Negotiation |
| S-26 | A signer's email bounces | A — tell the assignee "{email} bounced" and offer Change signer |
| S-27 | Someone edits the envelope inside DocuSign | her words: "void it but the person making changes should see an alert that this is already out for signature" — the envelope is voided (the artifact's B), and wherever the app can reach the person making the change, they are alerted the document is out for signature first |
| S-28 | Signing settings change while envelopes are out | A — nothing; envelopes already out keep their signers |
| S-29 | Delete a request or document while out for signature | A — block it until the envelope is voided |
| S-43 | Can legal record a signature or decline by hand (paper)? | her words: "let docusign handle this" — the artifact's B: no hand-recorded signatures; only DocuSign marks anyone as signed |
| S-44 | A new version is uploaded while out for signature | A — block it: "Signers sign exactly v{n}. To change it, void the signature request first", and offer Void and edit |
| S-45 | A request is cancelled or withdrawn while an envelope is out | A — ask first, then void every live envelope with the reason "Request cancelled" |

Group: once everyone has signed

| id | question | her answer |
|---|---|---|
| S-30 | Does the request move to Done by itself when everything is signed? | **B — no; legal closes it by hand.** When everything is signed the assignee is prompted that it is ready; they mark it completed. The backend's auto-move is switched off. Chosen knowingly against the backend's behaviour today, because Done is final (no Reopen) and LB-324's refusal wording assumes a person closes it |
| S-31 | Keep DocuSign's certificate of completion; who downloads? | A — keep it next to the signed copy; anyone who can see the request may download it |
| S-32 | A signed document needs a change | A — it stays locked for good; changes mean adding a new document |

Group: notifications and the requester

| id | question | her answer |
|---|---|---|
| S-33 | Who is told about signing events, and how? | her words: "the same + email" — the artifact's B: the assignee and the requester, in the bell AND by email, for sent, each signature, declined and everyone signed |
| S-34 | What does the requester see? | A — chips for Out for signature and Signed, plus a signing line saying who it is waiting on |

Group: privacy and records

| id | question | her answer |
|---|---|---|
| S-35 | How long do we keep signer details (names, emails, IPs in the certificate)? | A — as long as the request and its contract are kept (one-way door, answered knowingly) |
| S-36 | Which Activity lines does signing write, and who sees them? | A — all of them (sent, each signature, reminded, signer changed, declined with reason, voided, resent, signed copy saved), visible to everyone who can see the request |

## What she did not say

- S-04: "A but only assignee" names no second actor; the reading above (locked for everyone but
  the assignee) is the plain one. If she meant the artifact's A unchanged with S-15's actors, the
  difference only shows for a legal admin who is not the assignee.
- S-27: who exactly "the person making changes" is when the edit happens inside DocuSign — where
  the app cannot put an alert in front of them — is the developers' call; the app alerts wherever
  it owns the surface, and the void itself does not wait on the alert.

## Where each answer landed

Carried into the book on 2026-11-03, on prd/part-4-requests/legal-request/00-about.md. Each question
id below is a question block there and an answer row in prd-work/pm/answers.md; the rule in the last
column is the decided rule that carries the answer.

| S | question in the book | rule |
|---|---|---|
| S-01 | q.legal-request-signing-who-signs-for-us | legal-request.r.our-signers-are-workspace-defaults-picked-from-members |
| S-02 | q.legal-request-signing-settings-who-and-what | legal-request.r.settings-signing-is-admin-only-in-part-1 |
| S-03 | q.legal-request-signing-nobody-set-to-sign | legal-request.r.send-is-blocked-while-nobody-signs-for-us |
| S-04 | q.legal-request-signing-send-dialog-locks-our-side | legal-request.r.the-send-dialog-locks-our-side-except-for-the-assignee |
| S-05 | q.legal-request-signing-company-name | legal-request.r.the-company-name-comes-from-settings-general |
| S-06 | q.legal-request-signing-who-signs-for-us | legal-request.r.our-signers-are-workspace-defaults-picked-from-members |
| S-07 | q.legal-request-signing-service-default (already answered, Abhishek 2026-10-30) | dec.2026-10-30.docusign-is-the-default-signing-service; not re-ruled |
| S-08 | q.legal-request-signing-docusign-account | legal-request.r.one-company-docusign-account-connected-by-admins |
| S-09 | q.legal-request-signing-docusign-account | legal-request.r.one-company-docusign-account-connected-by-admins |
| S-10 | q.legal-request-signing-no-connection-guard | legal-request.r.the-workflow-is-the-no-connection-guard |
| S-11 | q.legal-request-signing-disconnect-with-envelopes-out | legal-request.r.disconnecting-docusign-asks-first |
| S-12 | q.legal-request-signing-field-placement | legal-request.r.signature-fields-go-at-anchor-text |
| S-13 | q.legal-request-signing-where-and-what-may-be-sent | legal-request.r.a-send-starts-two-places-on-any-open-request |
| S-14 | q.legal-request-signing-where-and-what-may-be-sent | legal-request.r.a-send-starts-two-places-on-any-open-request |
| S-15 | q.legal-request-signing-who-may-act | legal-request.r.the-assignee-and-legal-admins-send-and-manage |
| S-16 | q.legal-request-signing-order-and-plurality | legal-request.r.no-signing-order-and-all-signers-must-sign |
| S-17 | q.legal-request-signing-order-and-plurality | legal-request.r.no-signing-order-and-all-signers-must-sign |
| S-18 | q.legal-request-signing-open-comments | legal-request.r.open-comments-warn-and-do-not-block |
| S-19 | q.legal-request-signing-status-while-some-are-out | legal-request.r.the-status-moves-when-all-documents-are-out |
| S-20 | q.legal-request-signing-one-envelope | legal-request.r.documents-picked-together-share-one-envelope |
| S-21 | q.legal-request-signing-who-may-act | legal-request.r.the-assignee-and-legal-admins-send-and-manage |
| S-22 | q.legal-request-signing-void-needs-a-reason | legal-request.r.void-needs-a-reason-signers-see |
| S-23 | q.legal-request-signing-reminders-and-expiry | legal-request.r.reminders-are-off-by-default-and-links-follow-the-account |
| S-24 | q.legal-request-signing-reminders-and-expiry | legal-request.r.reminders-are-off-by-default-and-links-follow-the-account |
| S-25 | q.legal-request-signing-a-decline | legal-request.r.a-decline-unlocks-and-goes-back-to-negotiation |
| S-26 | q.legal-request-signing-a-bounce | legal-request.r.a-bounce-tells-the-assignee-and-offers-change-signer |
| S-27 | q.legal-request-signing-an-edit-inside-docusign | legal-request.r.an-edit-inside-docusign-voids-the-envelope |
| S-28 | q.legal-request-signing-envelopes-keep-their-signers | legal-request.r.envelopes-out-keep-their-signers |
| S-29 | q.legal-request-signing-the-envelope-locks-the-documents | legal-request.r.an-envelope-out-blocks-delete-and-new-versions |
| S-30 | q.legal-request-signing-done-by-hand | legal-request.r.legal-closes-a-signed-request-by-hand (gap: f.the-signing-run-auto-moves-a-request-to-done) |
| S-31 | q.legal-request-signing-the-certificate | legal-request.r.the-certificate-stays-beside-the-signed-copy |
| S-32 | q.legal-request-signing-a-signed-document-is-locked | legal-request.r.a-signed-document-stays-locked-for-good |
| S-33 | q.legal-request-signing-who-is-told | legal-request.r.signing-events-reach-assignee-and-requester-in-bell-and-email |
| S-34 | q.legal-request-signing-what-the-requester-sees | legal-request.r.the-requester-sees-chips-and-a-signing-line |
| S-35 | q.legal-request-signing-signer-details-retention | legal-request.r.signer-details-are-kept-as-long-as-the-request |
| S-36 | q.legal-request-signing-activity-lines | legal-request.r.signing-writes-every-activity-line |
| S-37 | q.legal-request-signing-settings-who-and-what | legal-request.r.settings-signing-is-admin-only-in-part-1 |
| S-38 | q.legal-request-signing-who-signs-for-us | legal-request.r.our-signers-are-workspace-defaults-picked-from-members, with the counterparty half pointed at legal-request.r.the-counterparty-signer-is-remembered-per-counterparty |
| S-39 | q.legal-request-signing-envelopes-keep-their-signers | legal-request.r.envelopes-out-keep-their-signers |
| S-40 | q.legal-request-signing-where-and-what-may-be-sent | legal-request.r.a-send-starts-two-places-on-any-open-request |
| S-41 | q.legal-request-signing-the-signers-email | legal-request.r.everyone-signs-in-docusign-from-its-email |
| S-42 | q.legal-request-signing-the-signers-email | legal-request.r.everyone-signs-in-docusign-from-its-email |
| S-43 | q.legal-request-signing-no-paper-signatures | legal-request.r.only-docusign-marks-anyone-signed |
| S-44 | q.legal-request-signing-the-envelope-locks-the-documents | legal-request.r.an-envelope-out-blocks-delete-and-new-versions |
| S-45 | q.legal-request-signing-cancel-voids | legal-request.r.cancelling-asks-first-then-voids-every-live-envelope |
| S-46 | q.legal-request-signing-docusign-account | legal-request.r.one-company-docusign-account-connected-by-admins |

## Overruled in part on 2026-11-11

The DocuSign handoff (prd-work/pm/request-2026-11-11-docusign-handoff.md) withdrew the answers of
this sheet that put signers in the app: S-01 and S-38 (our signers, picked from Members), S-02 and
S-37 in part (Settings › Signing keeps the service, reminders and link expiry; the default signers,
the signing order and the seeded dummy signers go), S-03 (the send blocked while nobody signs for
us), S-04 (our side locked in the dialog), S-05 (the company name from Settings › General), S-12
(signature fields at anchor text), S-16 and S-17 (no signing order, every signer must sign), and
S-39's half about envelopes keeping their signers. The table above is left as it was answered on
2026-11-03; what holds now is q.legal-request-docusign-prepares-and-sends. Everything else on this
sheet stands — asked directly, she answered "rest all the flows remain same".
