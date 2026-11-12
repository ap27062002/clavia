---
who: Apoorva Ankit
date: 2026-11-11
kind: request
part: part-4-requests
source: said in chat, the change to the Outlook flow, alongside the DocuSign handoff of the same day
---

# Request: the Outlook flow hands off a draft to Outlook

The PM's words, as given:

this is the change to be done for outlook change in the flow that :
the outlook flow also opens a modal where user can select the documents and choose an ai summary to be attached in the body as text
then the handoff is directly done to outlook where we open a draft where user will add to from subject do formatting and then send from outlook itseklf

## The plain reading

The Email with Outlook modal picks two things and nothing else: which documents go, and an AI
summary to carry in the body as text. It asks for no recipient, no sender, no subject, and no typed
message. Pressing it hands the picked documents and that summary to Outlook, where a draft opens
with the documents attached and the summary in the body as text; the person adds To, From and
Subject there, formats the mail as they like, and sends it from Outlook.

This is the same shape as the DocuSign handoff she ruled the same day
(prd-work/pm/request-2026-11-11-docusign-handoff.md): the app picks what goes, the other tool is
where the person addresses it and sends.

## What this overrules, both her own

- The Review step's From and To, and Open in Outlook waiting on an address: the person addresses the
  mail in Outlook now (legal-email.create.r.to-is-typed-on-review).
- The redraft banner and the block on moving to Review while the typed message names something
  unattached: nothing is typed in the app, so neither can arise
  (legal-email.create.r.a-stale-edited-message-blocks-review).
- The drafted subject goes with the subject itself, to Outlook
  (legal-email.create.r.the-draft-wording).

## What survives

Who may draft one, any document and any version being attachable (her ruling of 2026-11-04), the
failed handoff leaving no orphan draft, the one row and one activity line a successful handoff
writes, and the refusal of a second handoff for the same request and document at once.

## What she did not say

- **What else the body carries.** The summary goes in "as text", but whether Clavia's old drafted
  wording — "Hi,", then the please-find-attached line — still opens the body above it, or whether
  the body is the summary alone, she did not say. Asked as
  q.legal-email-what-the-handed-off-body-carries.
- **Which summary, and whether choosing one is required.** Her word is "choose", so the plain
  reading is that a person may pick one and may pick none; where the summary comes from (the
  request's own AI summary is the only one the book has) and whether more than one is ever on offer
  is not said.
- **Whether the mail that is finally sent comes back.** The handoff writes its draft-created line as
  before; nothing says Clavia learns what was sent, to whom, or when, once the person sends from
  Outlook. The book already said the app never sees the sent mail, and nothing here changes that.
