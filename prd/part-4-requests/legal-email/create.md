---
id: legal-email.create
kind: action
thing: legal-email
verb: create
title: Draft and hand a document email to Outlook
feature: feat.intake-documents.scope.send-by-outlook
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.request-page.email-review-open-in-outlook]
started_by: []
touches: [legal-email.l.request, legal-email.l.document, legal-email.l.attachment-document, legal-email.l.created-by]
writes_fields: [legal-email.f.request-id, legal-email.f.document-id, legal-email.f.to, legal-email.f.subject, legal-email.f.message, legal-email.f.attachments, legal-email.f.status, legal-email.f.provider, legal-email.f.external-id, legal-email.f.created-by, legal-activity.f.request-id, legal-activity.f.who, legal-activity.f.ev, legal-activity.f.what, legal-activity.f.at]
writes_history: [kind.legal-activity-ev.email]
edits_kinds: []
reads: [legal-request, legal-document]
status: draft
old_ids: []
---

# Draft and hand a document email to Outlook

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-email-create.md](../../answers/legal-email-create.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Built 2026-11-01: the dialog is the app's
(fe:clavia/intake/EmailWithOutlook.tsx), and Open in Outlook calls `Legal Email | Create`
(be:6ae729e16db84f2d754854ee). Since 2026-11-16 the draft is made through the signed-in person's
own Outlook connection, in their own mailbox, and the button is off until they have one
(dec.2026-11-16.connector-levels); until then every draft went to one test mailbox named in
`legal_intake_settings.outlook`. The request's assignee or a legal admin opens the Email with Outlook modal
from a document's viewer toolbar, ticks which documents to attach and the version of each, and
presses Open in Outlook on that one page. This writes one `legal-email` row, creates a draft in the
mailbox over Microsoft Graph with only those files attached, opens it in a new tab, and logs a
"Draft created" line on the request's thread. The person adds To, the subject and the body in
Outlook and sends it from there (legal-email.create.r.the-modal-picks-documents). It never sends
anything itself — see legal-email.r.never-sends-only-drafts on [00-about.md](00-about.md).

## 2. Rules

#### legal-email.create.r.who-may · Only the request's own assignee or a legal admin may draft a document email
**The system shall** show the Outlook icon and let the Open in Outlook handoff run only for the person the request is assigned to, or a legal admin (as legal-request.r.a-person-is-one-team-and-one-role reads one; the earlier reading by either of two Admin app roles let a Non-Legal Admin through), narrower than the two kinds of person every other document control on this page is gated to (dec.2026-11-01.email-with-outlook-is-the-spec).

```rule
id: legal-email.create.r.who-may
ears: ubiquitous
uses: [legal-request.f.assignee]
cases: [who-may]
states: []
status: decided
decision: dec.2026-11-19.side-and-level-roles-given-by-six-teams
questions: []
examples: [legal-email.create.x.a-stakeholder-does-not-see-the-control, legal-email.create.x.a-lawyer-not-assigned-does-not-see-the-control]
proofs: []
sources:
  - pm:answers.md "only the person the request is assigned to, plus a legal admin"
  - pm:request-2026-11-19-side-and-level-access.md "So now I would like to get this implemented um, everywhere in the complete application."
```

**Who is a legal admin.** Since dec.2026-11-19.side-and-level-roles-given-by-six-teams, the one reading
in legal-request.r.a-person-is-one-team-and-one-role. Never from a member record or a tenant-wide role
(pm:answers.md "should have been taken from the app roles and teams itself"); the assignee is `legal-request.f.assignee`'s user id.

**The shipped check differs; that is a gap.** The screen and `Legal Email | Create` both
read the signed-in user's app role against one of the app's own two Admin roles written into the code
(`6ae5d9479bb47a32e2e92165`, the Admin role, and `6ae6e7c19bb47a32e2e9219a`, the Teams by Roles Admin),
chosen on 2026-11-01 by Harshal Kotti, as for Open in Word (prd-work/findings.md, "Email with Outlook
knows a legal admin by app role"). That lets a Non-Legal Admin, and anyone given the share role Admin,
through, and does not test the Legal side.

**Answered narrower than the nearest precedent.** The spec names no role for this control, and the
precedent every other document control on this page reads (lawyer or legal admin) was the
recommended option on q.legal-email-who-may; the PM's own answer draws the line tighter, to the one
lawyer who owns the request plus a legal admin, since sending a document out to a counterparty is a
heavier action than opening or renaming one.

```example
id: legal-email.create.x.a-lawyer-not-assigned-does-not-see-the-control
rules: [legal-email.create.r.who-may]
case: who-may
states: []
given:
  - RQ-1050 is assigned to Roger Bennett
when: Priya Shah, a lawyer not assigned to RQ-1050, opens the Mutual NDA in the document viewer
then:
  - the Outlook icon is not shown to her
  - a hand-sent call to create a draft on her behalf is refused, once the automation itself tests who is calling
proof: none
```

```example
id: legal-email.create.x.a-stakeholder-does-not-see-the-control
rules: [legal-email.create.r.who-may]
case: who-may
states: []
given:
  - Priya Shah is on RQ-1050's deal team as the submitter, not a lawyer or a legal admin
when: Priya opens the Mutual NDA in the document viewer
then:
  - the Outlook icon is not shown to her
  - a hand-sent call to create a draft on her behalf is refused, once the automation itself tests who is calling
proof: none
```

#### legal-email.create.r.to-is-typed-on-review · From and To are not on compose; To is typed on Review
**The system shall** show neither From nor To on the compose step, **shall** let the person move to Review with nobody addressed, **shall** show From and a typed To field, empty at first, on the Review step, and **shall** let Open in Outlook run only once To holds at least one address and nothing in it that is not an address.

```rule
id: legal-email.create.r.to-is-typed-on-review
ears: ubiquitous
uses: [legal-email.f.to]
cases: [empty, bad-input]
states: []
status: removed
decision: none
questions: []
examples: [legal-email.create.x.to-is-typed-on-review, legal-email.create.x.a-typed-to-that-is-not-an-address]
proofs: []
sources:
  - pm:request-2026-11-02-email-outlook-no-to.md "I don't want to show from and to here, only subject attachment and remaining thing should be shown"
  - pm:request-2026-11-02-email-outlook-no-to.md "I would like two to be free-falling input for now. And later will be an drop-down"
```

**Addressing moved to Outlook on 2026-11-11.** Nothing in the app asks for a sender or a recipient, and nothing waits on an address; the record of what stood before is kept here, and legal-email.create.r.the-handoff-opens-a-draft-in-outlook is what holds.

**Replaces the recipient picker, for now.** The 2026-11-01 spec drew a To picker of the deal team
and the contact (pm:answers.md:156). Harshal Kotti asked on 2026-11-02 for From and To to leave
the compose step, and for To to be a typed field on Review, with a picker to come later.
Addresses are split on commas, semicolons or spaces, each kept once, and stored in
`legal-email.f.to` with the address as the name. An empty To is not offered: `Legal Email |
Create` refuses it, though Outlook itself would accept a draft with nobody addressed.

```example
id: legal-email.create.x.to-is-typed-on-review
rules: [legal-email.create.r.to-is-typed-on-review]
case: empty
states: []
given:
  - Roger opens Email with Outlook on the Mutual NDA for RQ-1050
when: Roger ticks Mutual NDA v3, presses Review, types omar@acme.com in To, then presses Open in Outlook
then:
  - the compose step shows Subject, Attach, What changed and Message, and no From or To
  - Review is enabled with nobody addressed
  - the Review step shows From as the connected mailbox and an empty To; Open in Outlook is off until an address is typed
  - the draft opens in Outlook to omar@acme.com with v3 attached; the toast reads "Opened in Outlook as a draft to omar@acme.com"
  - read back: RQ-1050's Activity tab shows "Draft created: Mutual NDA v3"
proof: none
```

```example
id: legal-email.create.x.a-typed-to-that-is-not-an-address
rules: [legal-email.create.r.to-is-typed-on-review]
case: bad-input
states: []
given:
  - Roger is on the Review step for RQ-1050
when: Roger types "omar@acme.com, Layla" in To
then:
  - an inline error reads "Layla is not an email address."
  - Open in Outlook stays off until it is fixed
proof: none
```

#### legal-email.create.r.any-version-may-be-attached · Any document and any of its versions may be attached
**The system shall** accept the tick of any document row in the attach list, **shall** offer every version of the document on its version pill, and **shall** attach the version picked, whether or not any version carries an approval.

```rule
id: legal-email.create.r.any-version-may-be-attached
ears: ubiquitous
uses: [legal-email.f.attachments]
cases: [outside]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-email.create.x.an-unapproved-comparison-is-attached]
proofs: []
sources:
  - pm:request-2026-11-04-attach-any-version.md "remove this rule now"
```

**Replaces the approved-version gate.** On 2026-11-04 the PM removed
legal-email.create.r.only-an-approved-version-may-be-attached (below) with the rule's origin, the
app's enforcement of it and the consequence — that unapproved drafts and comparisons may now be
attached — in front of her
(pm:request-2026-11-04-attach-any-version.md "remove this rule now"). The version pill stays; only
the eligibility gate goes. She did not say what the default version on a fresh tick becomes now
that "latest approved" can be empty: the plain reading is the latest version, and the developers
settle it.

```example
id: legal-email.create.x.an-unapproved-comparison-is-attached
rules: [legal-email.create.r.any-version-may-be-attached]
case: outside
states: []
given:
  - the comparison between the Mutual NDA's v2 and v3 has no approval of its own
when: Roger ticks the comparison row in the attach list
then:
  - the row ticks, with a version shown on its pill
  - no toast appears and nothing about approval is said
  - read back: reopening the attach list shows the comparison row still ticked at that version
proof: none
```

#### legal-email.create.r.only-an-approved-version-may-be-attached · A document with no approved version cannot be ticked
**When** a person ticks a document row in the attach list, **the system shall** accept the tick only if that document has an approved version to attach, and **shall** refuse the tick with a toast naming the document otherwise. (This was the 1 Nov spec's eligibility line; the PM removed it on 2026-11-04 — legal-email.create.r.any-version-may-be-attached is what holds now.)

```rule
id: legal-email.create.r.only-an-approved-version-may-be-attached
ears: event
uses: [legal-email.f.attachments]
cases: [outside]
states: []
status: removed
decision: none
questions: []
examples: [legal-email.create.x.an-ineligible-document-is-refused]
proofs: []
sources:
  - pm:request-2026-11-01-email-with-outlook.md "Eligibility: a document can be attached only if it has an approved version; otherwise the checkbox rejects the tick with a toast."
```

```example
id: legal-email.create.x.an-ineligible-document-is-refused
rules: [legal-email.create.r.only-an-approved-version-may-be-attached]
case: outside
states: []
given:
  - the comparison between the Mutual NDA's v2 and v3 has no approval of its own
when: Roger ticks the comparison row in the attach list
then:
  - the row stays unticked
  - a toast reads "the v2 vs v3 comparison has no approved version yet"
  - read back: reopening the attach list still shows the comparison row unticked
proof: none
```

#### legal-email.create.r.a-stale-edited-message-blocks-review · Review is blocked while the edited message names a document or version that is not attached
**When** a person has typed in the message and then changes which documents or versions are ticked, **the system shall** stop re-drafting the message, **shall** show a banner offering to redraft it or keep it as typed, and **shall** refuse to move to Review while the message's own words name a document or a version that the current tick list does not attach.

```rule
id: legal-email.create.r.a-stale-edited-message-blocks-review
ears: complex
uses: [legal-email.f.message, legal-email.f.attachments]
cases: [outside]
states: []
status: removed
decision: none
questions: []
examples: [legal-email.create.x.redraft-banner-blocks-a-stale-review]
proofs: []
sources:
  - pm:request-2026-11-01-email-with-outlook.md "The most serious issue: once the message is edited, it stops tracking attachments, so the email can describe versions it does not attach."
```

**There is no typed message to go stale, and no Review step to block.** The PM took both away on 2026-11-11; this is kept only as the record of the banner that used to appear.

**The gap this closes.** The prototype's own testing found the Review step showing "Mutual NDA, v2"
and Schedule 1 in the body while v3 alone was attached
(`pm:request-2026-11-01-email-with-outlook.md:132`). G1 in the spec is the fix, carried here as a
decided rule rather than a question, under
[dec.2026-11-01.email-with-outlook-is-the-spec](../../decisions/dec.2026-11-01.email-with-outlook-is-the-spec.md):
the gap rows name their own fix and are not put back to the PM as options.

```example
id: legal-email.create.x.redraft-banner-blocks-a-stale-review
rules: [legal-email.create.r.a-stale-edited-message-blocks-review]
case: outside
states: []
given:
  - Roger has rewritten the message by hand, naming "the Mutual NDA v2"
  - Roger then unticks Schedule 1 and the attach list now reads v3 of the Mutual NDA only
when: Roger presses Review
then:
  - a banner reads "Attachments changed — Redraft / Keep mine"
  - Review is refused while the typed message still names v2 and Schedule 1
  - pressing Redraft rewrites the message from the current attachments and clears the block
proof: none
```

#### legal-email.create.r.the-modal-picks-documents-and-a-summary · The modal picks documents and an AI summary, and asks for nothing else
**While** the Email with Outlook modal is open, **the system shall** offer the request's documents with their versions (legal-email.create.r.any-version-may-be-attached) and let the person choose an AI summary to carry in the body as text, and **shall not** ask for a recipient, a sender, a subject or a typed message: all of those are the person's to add in Outlook.

```rule
id: legal-email.create.r.the-modal-picks-documents-and-a-summary
ears: state
uses: [legal-email.f.attachments, legal-email.f.message]
cases: []
states: []
status: removed
decision: dec.2026-11-14.the-email-modal-picks-documents-only
questions: []
examples: [legal-email.create.x.the-modal-asks-for-no-address]
proofs: []
sources:
  - pm:request-2026-11-11-outlook-handoff.md "the outlook flow also opens a modal where user can select the documents and choose an ai summary to be attached in the body as text"
  - pm:answers.md "the Email with Outlook modal picks the documents and an AI summary to carry in the body as text"
```

**The summary went on 2026-11-14.** Harshal Kotti took the AI summary out of the modal
(q.legal-email-the-modal-offers-a-summary), so this rule is kept only as the record, and
legal-email.create.r.the-modal-picks-documents is what holds.

Three rules went with the 2026-11-11 handoff, each the PM's own: the From and To on Review, the
redraft banner and its block, and the subject and message the app drafted. Each is kept at
`status: removed` as the record.

#### legal-email.create.r.the-modal-picks-documents · The modal picks documents and their versions, and asks for nothing else
**While** the Email with Outlook modal is open, **the system shall** show, on one page, the request's documents with a tick and a version for each (legal-email.create.r.any-version-may-be-attached), a Cancel button and an Open in Outlook button, **shall** let Open in Outlook run once at least one document is ticked, and **shall not** offer an AI summary, a recipient, a sender, a subject, a message or a second step.

```rule
id: legal-email.create.r.the-modal-picks-documents
ears: state
uses: [legal-email.f.attachments]
cases: [empty]
states: []
status: decided
decision: dec.2026-11-14.the-email-modal-picks-documents-only
questions: [q.legal-email-the-modal-offers-a-summary]
examples: [legal-email.create.x.the-modal-is-one-page-of-documents, legal-email.create.x.nothing-ticked-nothing-opens]
proofs: []
sources:
  - pm:request-2026-11-14-email-outlook-attachments-only.md "I only want to keep attachments. I want to remove the summary part. I want to remove the message part. I want to remove the subject part."
  - pm:request-2026-11-14-email-outlook-attachments-only.md "First page itself should have a open in Outlook button with cancel button."
  - pm:answers.md "the documents and their versions only, with Cancel and Open in Outlook on the one page and no next step"
```

```example
id: legal-email.create.x.the-modal-is-one-page-of-documents
rules: [legal-email.create.r.the-modal-picks-documents]
case: n/a: an always-true rule, not a case
states: []
given:
  - RQ-1050 has the Mutual NDA (v1 to v3) and Schedule 1 (v1); Roger is its assignee
when: Roger opens the Mutual NDA at v3 and presses Email with Outlook
then:
  - the modal shows Attach with both documents, the Mutual NDA ticked at v3, and Cancel and Open in Outlook at the bottom
  - there is no summary, no subject, no message, no To or From, and no Review button
  - Roger ticks Schedule 1 and presses Open in Outlook; the draft opens with both files attached
  - read back: RQ-1050's Activity tab shows one "Draft created" line naming Mutual NDA v3 and Schedule 1 v1
proof: none
```

```example
id: legal-email.create.x.nothing-ticked-nothing-opens
rules: [legal-email.create.r.the-modal-picks-documents]
case: empty
states: []
given:
  - Roger has the Email with Outlook modal open on RQ-1050 with the Mutual NDA ticked
when: Roger unticks the Mutual NDA
then:
  - Attach reads 0 of 2 and Open in Outlook is off
  - Cancel still closes the modal, and nothing is written
proof: none
```

```example
id: legal-email.create.x.the-modal-asks-for-no-address
rules: [legal-email.create.r.the-modal-picks-documents-and-a-summary]
case: n/a: an always-true rule, not a case
states: []
given:
  - RQ-1056 has two documents and an AI summary on the request
when: Roger opens Email with Outlook
then:
  - he ticks the documents and the version of each, and chooses the summary to carry in the body
  - the modal asks him for no To, no From, no subject and no message
  - today the modal composes a subject and a message and takes a typed To on a Review step, which is the gap and not the rule
proof: none
```

#### legal-email.create.r.the-handoff-opens-a-draft-in-outlook · The handoff opens an Outlook draft the person addresses, formats and sends
**When** a person hands the picked documents off, **the system shall** open a draft in Outlook with those documents attached and nothing else: no recipient, an empty subject and an empty body, **and shall** leave the rest to the person there: they add To and the subject, write and format the body, and send it from Outlook. `Legal Email | Create` takes such a draft and refuses it for no missing To, subject or body. Clavia writes its draft-created line as before (legal-email.create.r.writes-the-draft-created-line) and never sees what was finally sent.

```rule
id: legal-email.create.r.the-handoff-opens-a-draft-in-outlook
ears: event
uses: [legal-email.f.attachments, legal-email.f.message]
cases: [outside]
states: []
status: decided
decision: dec.2026-11-14.the-email-modal-picks-documents-only
questions: [q.legal-email-outlook-prepares-and-sends]
examples: [legal-email.create.x.the-draft-opens-in-outlook]
proofs: []
sources:
  - pm:request-2026-11-11-outlook-handoff.md "the handoff is directly done to outlook where we open a draft where user will add to from subject do formatting and then send from outlook itseklf"
  - pm:answers.md "the draft opens with only the attachments: no summary, no message and no subject"
```

Until this change `Legal Email | Create` refused a draft with nobody in To or with an empty subject,
though Outlook itself takes one. Those two refusals go: the modal sends none of them.

```example
id: legal-email.create.x.the-draft-opens-in-outlook
rules: [legal-email.create.r.the-handoff-opens-a-draft-in-outlook]
case: outside
states: []
given:
  - Roger ticked the MSA at v4 in the modal
when: Roger presses Open in Outlook
then:
  - a draft opens in Outlook with the MSA v4 attached, no recipient, an empty subject and an empty body
  - Roger types the address, the sender and the subject there, formats the mail and sends it himself
  - the request's thread gets its draft-created line, as it did before, and nothing records what Roger finally sent
  - read back: reopening the request shows that one line on the thread, and the documents unchanged
proof: none
```

#### legal-email.create.r.what-the-body-carries · What else the handed-off body carries
**When** a draft opens in Outlook, **the system shall** leave its body empty: no AI summary and no wording drafted by the app.

```rule
id: legal-email.create.r.what-the-body-carries
ears: event
uses: [legal-email.f.message]
cases: []
states: []
status: decided
decision: dec.2026-11-14.the-email-modal-picks-documents-only
questions: [q.legal-email-what-the-handed-off-body-carries]
examples: [legal-email.create.x.the-body-above-the-summary]
proofs: []
sources:
  - pm:answers.md "the draft opens with only the attachments: no summary, no message and no subject; the person writes the subject and the body in Outlook"
```

```example
id: legal-email.create.x.the-body-above-the-summary
rules: [legal-email.create.r.what-the-body-carries]
case: n/a: an always-true rule, not a case
states: []
given:
  - Roger ticked the Mutual NDA at v3 in the modal
when: the draft opens in Outlook
then:
  - the body is empty: no summary, no "Hi," and no please-find-attached line
  - read back: the legal_email row's message is empty, and the app shows none of the body again
proof: none
```

```question
id: q.legal-email-outlook-prepares-and-sends
blocks: [legal-email.create.r.the-modal-picks-documents-and-a-summary]
ask: Does the app still compose and address the mail — a drafted subject and message, and a To typed on a Review step — or does the modal pick documents and an AI summary and hand a draft to Outlook for the person to address and send?
options: [the app composes and addresses it, as the book had it until now; the modal picks documents and a summary, and the person addresses, formats and sends the draft in Outlook]
recommended: the app composes and addresses it, as the book had it until now
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Apoorva Ankit
status: answered
answer: the handoff — pm:request-2026-11-11-outlook-handoff.md "the handoff is directly done to outlook where we open a draft where user will add to from subject do formatting and then send from outlook itseklf" and pm:answers.md "the Email with Outlook modal picks the documents and an AI summary to carry in the body as text". Apoorva Ankit, in chat, 2026-11-11, the same shape as the DocuSign handoff she ruled that day. Three of her own earlier rules went with it, each kept at status: removed as the record
```

```question
id: q.legal-email-the-modal-offers-a-summary
blocks: [legal-email.create.r.the-modal-picks-documents]
ask: The modal lets the person choose an AI summary to carry in the body as text. Does it keep that choice, or does it offer only the documents and their versions, with Cancel and Open in Outlook on the one page?
options: [the documents and their versions only | the documents and an AI summary to carry in the body as the book had it until now]
recommended: the documents and an AI summary to carry in the body as the book had it until now
default_if_no_answer: wait
door: one-way
level: main
who: the PM team
status: answered
answer: the documents only — pm:answers.md "the documents and their versions only, with Cancel and Open in Outlook on the one page and no next step". Harshal Kotti, in chat, 2026-11-14. Carried by legal-email.create.r.the-modal-picks-documents; legal-email.create.r.the-modal-picks-documents-and-a-summary is kept at status: removed as the record
```

```question
id: q.legal-email-what-the-handed-off-body-carries
blocks: [legal-email.create.r.what-the-body-carries]
ask: The body carries the AI summary the person chose. Does it also open with the wording the app used to draft — "Hi," and the please-find-attached line with the documents in bullets — or is the body the summary alone?
options: [the summary alone, in the body as text; the old drafted wording above the summary, as the app composed it until now; the old wording above the summary, but only when no summary is chosen]
recommended: the summary alone, in the body as text
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Apoorva Ankit
status: answered
answer: neither — the body is empty, pm:answers.md "the draft opens with only the attachments: no summary, no message and no subject; the person writes the subject and the body in Outlook". Harshal Kotti, in chat, 2026-11-14, with the summary taken out of the modal (q.legal-email-the-modal-offers-a-summary). Carried by legal-email.create.r.what-the-body-carries
```

#### legal-email.create.r.the-draft-wording · The subject and message Clavia drafts
**While** the person has not typed in the subject or the message, **the system shall** draft the subject as "<counterparty>: <Doc> v<n>, … for review [RQ-n]", with the counterparty's full name and with the name left out when the request has none, **and shall** draft the message as "Hi,", then "Please find attached v<n> of the <Doc> (our ref RQ-n)." (or "our latest versions" when several documents go), then one "What changed since v<k>:" block of bullets for each document that has bullets, named by document when several go and left out when it has none, then "Happy to discuss any of this on a call.", then "Best," and the sender's first name.

```rule
id: legal-email.create.r.the-draft-wording
ears: state
uses: [legal-email.f.subject, legal-email.f.message, legal-email.f.attachments]
cases: [outside, empty]
states: []
status: removed
decision: none
questions: [q.legal-email-the-draft-wording]
examples: [legal-email.create.x.the-draft-for-one-document, legal-email.create.x.the-draft-with-no-counterparty-and-no-bullets, legal-email.create.x.the-draft-for-several-documents]
proofs: []
sources:
  - pm:answers.md "It uses the full counterparty name, and if there is none, the name is left out"
  - pm:answers.md "all these are fine but the changes need to be in bullet points and the tone needs to be formal"
  - pm:answers.md "With several documents, there is one"
```

**Withdrawn with the Outlook handoff.** The subject goes to Outlook with the addressing, and the body carries the AI summary the person chose rather than wording the app composed. Withdrawn by the PM on 2026-11-11; kept as the record. Since 2026-11-14 the body is empty (legal-email.create.r.what-the-body-carries).

**What she left out, and what is not the app's.** The PM said no to a reply-by line
(pm:answers.md "should the reply date be the request's needed-by date?  no"), so the message
asks for no date. The proposal's "which we sent you on <date>" after "since v<k>" is not drafted:
the What Changed answer names the version it compared with (`since`) but not the day it was sent,
and the app has no other place that holds it. The formal tone of the bullets she asked for is the
`Legal Email | What Changed` step's wording, not this page's. The heading "What changed in <Doc>
v<n> since v<k>:" for several documents is the plain reading of "one block per document", not her
words. Until LB-519 the subject took the counterparty's first word ("The Gulf Company" gave
"The:") and "Them" when there was none, and the message read "In short:" and "Happy to take any of
these on a call."

```example
id: legal-email.create.x.the-draft-for-one-document
rules: [legal-email.create.r.the-draft-wording]
case: outside
states: []
given:
  - RQ-1050's counterparty is The Gulf Company, and Roger Smith opens Email with Outlook on v3 of the Mutual NDA
  - What changed for v3 says, since v2, "we accept your change to the confidentiality period" and "we have kept our wording on governing law"
when: Roger reads the draft before typing anything
then:
  - the subject reads "The Gulf Company: Mutual NDA v3 for review [RQ-1050]"
  - the message reads "Hi," / "Please find attached v3 of the Mutual NDA (our ref RQ-1050)." / "What changed since v2:" / "- we accept your change to the confidentiality period" / "- we have kept our wording on governing law" / "Happy to discuss any of this on a call." / "Best," / "Roger"
  - nothing in the message asks for a reply by a date
proof: none
```

```example
id: legal-email.create.x.the-draft-with-no-counterparty-and-no-bullets
rules: [legal-email.create.r.the-draft-wording]
case: empty
states: []
given:
  - RQ-1050 has no counterparty, and What changed for v3 of the Mutual NDA has no bullets
when: Roger reads the draft before typing anything
then:
  - the subject reads "Mutual NDA v3 for review [RQ-1050]", with no name and no "Them"
  - the message has no "What changed" block: "Hi," / "Please find attached v3 of the Mutual NDA (our ref RQ-1050)." / "Happy to discuss any of this on a call." / "Best," / "Roger"
proof: none
```

```example
id: legal-email.create.x.the-draft-for-several-documents
rules: [legal-email.create.r.the-draft-wording]
case: outside
states: []
given:
  - Roger ticks v3 of the Mutual NDA, whose What changed since v2 says "kept our cap", and v1 of Schedule 1, which has no bullets
when: Roger reads the draft before typing anything
then:
  - the subject reads "The Gulf Company: Mutual NDA v3, Schedule 1 v1 for review [RQ-1050]"
  - the message reads "Please find attached our latest versions (our ref RQ-1050)." and then one block, "What changed in Mutual NDA v3 since v2:" with "- kept our cap"
  - Schedule 1 has no block of its own
proof: none
```

#### legal-email.create.r.a-failed-handoff-leaves-no-orphan-draft · A failure after the draft is created deletes it rather than leaving it half-built
**If** any step after the draft message is created fails — an attachment upload, the final read of its `webLink` — **the system shall** delete that draft from the mailbox, **shall** keep the modal open with an inline error, and **shall** write no `legal-email` row for the attempt.

```rule
id: legal-email.create.r.a-failed-handoff-leaves-no-orphan-draft
ears: unwanted
uses: [legal-email.f.status]
cases: [call-fails]
states: []
status: decided
decision: dec.2026-11-01.email-with-outlook-is-the-spec
questions: []
examples: [legal-email.create.x.a-failed-attachment-upload-cleans-up]
proofs: []
sources:
  - pm:request-2026-11-01-email-with-outlook.md "On any failure after step 2, DELETE the half-built draft and keep the modal open with an inline error; never leave orphan drafts."
```

```example
id: legal-email.create.x.a-failed-attachment-upload-cleans-up
rules: [legal-email.create.r.a-failed-handoff-leaves-no-orphan-draft]
case: call-fails
states: []
given:
  - the draft message has been created in Roger's mailbox
when: the Schedule 1 attachment's upload session fails twice
then:
  - the draft message is deleted from Roger's mailbox
  - the modal stays open on its one page, with an inline error naming Schedule 1, and Open in Outlook is on again
  - no legal-email row is written for this attempt
  - read back: Roger's Drafts folder in Outlook shows nothing from this attempt
proof: none
```

#### legal-email.create.r.writes-the-draft-created-line · A successful handoff writes one row and one activity line, never a sent line
**When** the handoff to Outlook succeeds, **the system shall** write one `legal-email` row with status `draft`, **shall** toast that it opened as a draft (naming the first recipient when there is one), and **shall** write one `legal_activity` line reading "Draft created", naming every attached document and version, before anything has been sent.

```rule
id: legal-email.create.r.writes-the-draft-created-line
ears: event
uses: [legal-email.f.status, legal-email.f.to]
cases: [outside]
states: [legal-email.s.draft]
status: decided
decision: dec.2026-11-01.email-with-outlook-is-the-spec
questions: []
examples: [legal-email.create.x.a-successful-handoff]
proofs: []
sources:
  - pm:request-2026-11-01-email-with-outlook.md "Save the email record (status draft) and fire the toast and the"
```

```example
id: legal-email.create.x.a-successful-handoff
rules: [legal-email.create.r.writes-the-draft-created-line]
case: outside
states: [legal-email.s.draft]
given:
  - Roger has ticked Mutual NDA v3 in the Email with Outlook modal; the modal asks for no recipient
when: Roger presses Open in Outlook and the handoff succeeds
then:
  - a legal-email row is written with status draft, to [] (empty), an empty subject and message, attachments [Mutual NDA v3]
  - a toast reads "Opened in Outlook as a draft", with no " to " and no name after it
  - an activity line reads "Draft created: Mutual NDA v3" on RQ-1050's thread, with no " to " after it
  - no activity line yet says anything was emailed
  - read back: reopening RQ-1050's Activity tab shows the "Draft created" line; reopening the Documents tab shows the Mutual NDA unchanged
proof: none
```

#### legal-email.create.r.a-second-handoff-at-once-is-refused · A second Open in Outlook for the same request and document, pressed while the first is still in flight, is refused

**If** a handoff for this request and document is already in flight when a second Open in Outlook is pressed, **the system shall** refuse the second call and **shall not** create a second draft or a second `legal-email` row until the first handoff has finished.

```rule
id: legal-email.create.r.a-second-handoff-at-once-is-refused
ears: unwanted
uses: [legal-email.f.status]
cases: [same-time]
states: []
status: decided
decision: dec.2026-11-01.email-with-outlook-is-the-spec
questions: []
examples: [legal-email.create.x.a-second-handoff-at-once-is-refused]
proofs: []
sources:
  - pm:answers.md "refuse the second call while the first is still in flight"
```

```example
id: legal-email.create.x.a-second-handoff-at-once-is-refused
rules: [legal-email.create.r.a-second-handoff-at-once-is-refused]
case: same-time
states: []
given:
  - Roger presses Open in Outlook on the Mutual NDA for RQ-1050, and the handoff is still running
when: Roger (or anyone else with access) presses Open in Outlook again for the same request and document before the first finishes
then:
  - the second call is refused
  - no second draft is created and no second legal-email row is written
  - read back: RQ-1050's Documents and Activity tabs show only the one handoff's result once it finishes
proof: none
```

**Fixes carried from the spec's own gap list, not modelled as separate rule blocks.** Since
2026-11-14 the modal is one page of documents (legal-email.create.r.the-modal-picks-documents), so
G2 to G7 are no longer owed: there is no Review step, subject, message or To for them to act on,
and the toast names no recipient. Only G8 and G9 are still owed. The list as it was: G2 (Review
must scroll and show every attachment card in full), G3 (confirm "Discard this email?" when the
subject or message has been edited; a plain backdrop click does nothing), G4 ("Drafted by Clavia"
switches to "Edited" once the person types, with a "Redraft" offered), G5 (a dangling "Gulf:"
subject keeps its last valid value, or shows a placeholder, once every attachment is unticked), G6
(the toast names the first recipient and counts "and n other"), G7 (typed addresses, Cc and Bcc),
G8 (the version picked for an attachment is remembered until the modal closes, not reset by an
untick), and G9 (a tooltip and an aria-label on the Outlook icon reading "Email with Outlook") are
each a client-side fix with no write of its own; they are decided build items under
[dec.2026-11-01.email-with-outlook-is-the-spec](../../decisions/dec.2026-11-01.email-with-outlook-is-the-spec.md),
owed by this page the same way the toast and the banner above are, and are not repeated here as
their own EARS blocks because none of them changes what this book's rules say is stored.

#### legal-email.create.r.off-without-an-own-outlook-connection · Without an Outlook connection of the person's own, Email with Outlook offers Connect instead of its modal
**While** the signed-in person has no active Outlook connection of their own, **the system shall** show the Email with Outlook button on and looking like every other toolbar button, and **when** they click it, **the system shall** open no modal and show a snackbar at the bottom right reading Outlook isn't connected. with a Connect button, whose press opens Settings on the Connectors tab with the Outlook row pointed at; **while** that connection is being read, or could not be read, it **shall** keep the button off with a tooltip saying so, and **shall** open the Email with Outlook modal on a click once the person's own active connection is found.

```rule
id: legal-email.create.r.off-without-an-own-outlook-connection
ears: state
uses: []
cases: [not-found, call-fails]
states: []
status: decided
decision: dec.2026-11-17.outlook-not-connected-snackbar
questions: [q.legal-email-no-own-outlook-connection, q.legal-email-not-connected-offers-connect]
examples: [legal-email.create.x.no-outlook-connection-offers-connect]
proofs: []
sources:
  - pm:request-2026-11-17-outlook-not-connected-snackbar.md "I want it to be clickable. But on click, a snack bar should come at the bottom right."
  - pm:answers.md "Clickable, with a snackbar: with no active Outlook connection of the person's own, Email with Outlook is on and looks normal"
  - fe:data/ownConnection.ts "notConnectedToast: 'Outlook isn’t connected.',"
  - fe:clavia/intake/useEmailOutlookButton.ts "onClick: () => openSettings('connectors', 'outlook'),"
```

The person connects Outlook on Settings › Connectors (feat.settings-app.step.connect-my-outlook,
screen.settings.connectors-connect), closes Settings themselves and clicks Email with Outlook again;
nothing opens the modal by itself (pm:answers.md "The person connects there, closes Settings themselves and clicks Email with Outlook again").
The connection made in Settings reaches the button without a reload
(fe:clavia/shared/useOwnConnection.ts "every other reader of the person's connection sees it too"). Until
2026-11-17 the button was greyed with the tooltip Connect Outlook in Settings first.
(dec.2026-11-16.connector-levels); dec.2026-11-17.outlook-not-connected-snackbar replaced that.
Greyed while the connection is read or could not be read is kept from before as a recommended
default the person did not speak to. Only the person's own connection counts: a connection someone
else owns, even one shared with them, never turns the button on
(fe:data/ownConnection.ts "A connection someone else owns").

```example
id: legal-email.create.x.no-outlook-connection-offers-connect
rules: [legal-email.create.r.off-without-an-own-outlook-connection]
case: not-found
states: []
given:
  - Roger is RQ-1050's assignee and has never connected Outlook
when: Roger opens the Mutual NDA on RQ-1050 and clicks Email with Outlook
then:
  - the button is on and looks like the toolbar's other buttons
  - no modal opens; a snackbar at the bottom right reads Outlook isn't connected. with a Connect button, and nothing is written
  - Connect opens Settings on the Connectors tab with the Outlook row pointed at
  - Roger presses Connect on Outlook and connects his mailbox, closes Settings, and clicks Email with Outlook again; its modal opens
  - read back: RQ-1050's Activity tab has no new line until he presses Open in Outlook
proof: none
```

#### legal-email.create.r.the-draft-is-made-in-the-persons-own-mailbox · The draft is made through the person's own Outlook connection
**When** a person presses Open in Outlook, **the system shall** make, read and attach the draft through that person's own active Outlook connection, in their own mailbox, and never through the organization's or anyone else's; **if** the person has no such connection at that moment, **then the system shall** refuse with Connect Outlook in Settings first. Nothing was sent. and write nothing.

```rule
id: legal-email.create.r.the-draft-is-made-in-the-persons-own-mailbox
ears: event
uses: [legal-email.f.created-by]
cases: [who-may, outside, changed-while-open]
states: []
status: decided
decision: dec.2026-11-16.connector-levels
questions: [q.legal-email-whose-mailbox]
examples: [legal-email.create.x.the-connection-went-away]
proofs: []
sources:
  - pm:answers.md "Own mailbox: a draft is made, read and attached through the signed-in person's own Outlook connection"
  - pm:request-2026-11-16-connector-levels.md "Outlook will be user level"
  - fe:data/ownConnection.ts "notConnected: 'Connect Outlook in Settings first. Nothing was sent.',"
```

`Legal Email | Create` answers the refusal with the code `outlook-not-connected`; the modal shows
the words above for that code and the server's own words for its other refusals
(`outlook-wrong-account`, `outlook-reconnect`, `outlook-consent`).

```example
id: legal-email.create.x.the-connection-went-away
rules: [legal-email.create.r.the-draft-is-made-in-the-persons-own-mailbox]
case: changed-while-open
states: []
given:
  - Roger has Email with Outlook open on RQ-1050 with the Mutual NDA ticked; meanwhile his Outlook connection is removed on the platform
when: Roger presses Open in Outlook
then:
  - the modal says Connect Outlook in Settings first. Nothing was sent.
  - no draft is made in any mailbox
  - read back: RQ-1050's Activity tab has no Draft created line
proof: none
```

## 3. Examples
<!-- examples are declared inline with each rule above -->

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-email.create~legal-email.l.request | legal-email.l.request | keep | the request's own row is never written by this action; only its thread gains an activity line | legal-email.create.r.writes-the-draft-created-line | decided | see legal-email.create.r.writes-the-draft-created-line |
| legal-email.create~legal-email.l.document | legal-email.l.document | keep | the document row is neither read for anything but its versions nor written | legal-email.create.r.any-version-may-be-attached | decided | see legal-email.create.r.any-version-may-be-attached |
| legal-email.create~legal-email.l.attachment-document | legal-email.l.attachment-document | keep | each attached document's row and chosen version are read, never written, by this action | legal-email.create.r.any-version-may-be-attached | decided | see legal-email.create.r.any-version-may-be-attached |
| legal-email.create~legal-email.l.created-by | legal-email.l.created-by | keep | the platform user record is read for the mailbox address only, never written | legal-email.create.r.writes-the-draft-created-line | decided | see legal-email.create.r.writes-the-draft-created-line |

## 5. People part way through
None: this action reaches no part-way state.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-email.create.k.empty | empty | legal-email.create.r.the-modal-picks-documents |
| legal-email.create.k.not-found | not-found | legal-email.create.r.off-without-an-own-outlook-connection |
| legal-email.create.k.bad-input | bad-input | n/a: the modal takes no typed input since 2026-11-14; it offers only ticks and version picks from the request's own documents |
| legal-email.create.k.same-time | same-time | legal-email.create.r.a-second-handoff-at-once-is-refused |
| legal-email.create.k.copy | copy | n/a: an email is never copied; a second handoff from the same request and documents is a second, separate row |
| legal-email.create.k.outside | outside | legal-email.create.r.writes-the-draft-created-line |
| legal-email.create.k.who-may | who-may | legal-email.create.r.who-may |
| legal-email.create.k.time | time | n/a: the draft is created at once; nothing about this action waits on a clock |
| legal-email.create.k.part-done | part-done | legal-email.create.r.a-failed-handoff-leaves-no-orphan-draft |
| legal-email.create.k.call-fails | call-fails | legal-email.create.r.a-failed-handoff-leaves-no-orphan-draft |
| legal-email.create.k.changed-while-open | changed-while-open | legal-email.create.r.the-draft-is-made-in-the-persons-own-mailbox |
| legal-email.create.k.input-while-busy | input-while-busy | n/a: Open in Outlook turns off once pressed, the same as every other document control's single-flight guard |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-email.create.t.connect-outlook-first | screen.request-page.email-outlook | Outlook isn't connected., the snackbar a click shows, with its Connect button | the click opens no modal; Connect opens Settings › Connectors on the Outlook row, where the person connects their own Outlook | legal-email.create.r.off-without-an-own-outlook-connection | yes |
| legal-email.create.t.open-in-outlook | screen.request-page.email-review-open-in-outlook | Open in Outlook | puts a draft in Outlook with the chosen versions attached, opens it in a new tab, and writes "Draft created" on the thread; nothing is sent | legal-email.create.r.writes-the-draft-created-line | yes |

## 8. Open questions

```question
id: q.app-role-ids-are-the-apps-own
blocks: [legal-email.create.r.who-may]
ask: The screens and the server told a legal admin by two tenant-wide UAT "Admin" roles (66f6619ee1b7374cd11869e1, 69d62dc61f85b1915f7de6fd), taken from what the UAT test user held. They are not roles of the app, so they do not move by changeset and nobody on QA holds them. Should every role and team id a who-may check reads be the app's own?
options: [yes, the app's own roles, swapped 1:1: the Admin role 6ae5d9479bb47a32e2e92165 and the Teams by Roles Admin role 6ae6e7c19bb47a32e2e9219a (recommended); keep the tenant-wide roles and add QA's own tenant-wide ids]
recommended: yes, the app's own roles, swapped 1:1: the Admin role 6ae5d9479bb47a32e2e92165 and the Teams by Roles Admin role 6ae6e7c19bb47a32e2e9219a
default_if_no_answer: wait
door: one-way
who: the PM, Harshal Kotti
status: answered
answer: yes, the app's own roles, swapped 1:1, pm:answers.md "should have been taken from the app roles and teams itself". Harshal Kotti, 2026-11-17. Carried by legal-email.create.r.who-may and dec.2026-11-02.no-member-records
```

```question
id: q.legal-email-who-may
blocks: [legal-email.create.r.who-may]
ask: Email with Outlook is not named in the spec's own who-may-ask question; it is carried here from the same answer every other document control on this screen reads. Should it be the same two roles, or does sending a document out to a counterparty warrant a narrower one (for example, only the person assigned the request)?
options: [the same two roles every document control is gated to: a lawyer or a legal admin (recommended); only the person the request is assigned to, plus a legal admin; any lawyer, legal admin or deal-team member, since the recipients are already deal people]
recommended: the same two roles every document control is gated to: a lawyer or a legal admin
default_if_no_answer: the same two roles every document control is gated to: a lawyer or a legal admin
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: only the person the request is assigned to, plus a legal admin, pm:answers.md "only the person the request is assigned to, plus a legal admin". Not the recommended option. Carried by legal-email.create.r.who-may
```

```question
id: q.legal-email-create-two-drafts-at-once
blocks: [legal-email.create.k.same-time]
ask: Two people with access to the same request could each open Email with Outlook on the same document at the same moment and both press Open in Outlook. Nothing in the spec says whether that is refused, allowed as two separate drafts, or guarded some other way. What should happen?
options: [allowed: two separate legal-email rows and two separate Outlook drafts, one in each person's own mailbox, since each draft is created in the pressing person's own mailbox and the two can never collide (recommended); refuse the second call while the first is still in flight; warn the second person that someone else is already emailing this document, without refusing them]
recommended: allowed: two separate legal-email rows and two separate Outlook drafts, one in each person's own mailbox, since each draft is created in the pressing person's own mailbox and the two can never collide
default_if_no_answer: allowed: two separate legal-email rows and two separate Outlook drafts, one in each person's own mailbox, since each draft is created in the pressing person's own mailbox and the two can never collide
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: refuse the second call while the first is still in flight, pm:answers.md "refuse the second call while the first is still in flight". Not the recommended option. Carried by legal-email.create.r.a-second-handoff-at-once-is-refused
```

```question
id: q.legal-email-the-draft-wording
blocks: [legal-email.create.r.the-draft-wording]
ask: The draft's subject is "<first word of the counterparty>: <Doc> v<n>" and its message "Hi, Please find attached v<n> of <Doc>. In short: <bullets>. Happy to take any of these on a call. <first name>" (LB-519 asks to improve them). Is the proposed wording the one you want: the subject "<full counterparty>: <Doc> v<n> for review [RQ-n]", the message with "(our ref RQ-n)", "What changed since v<k>:" and its bullets, a reply-by line, "Happy to discuss any of this on a call." and "Best,"? And should the reply date be the request's needed-by date?
options: [yes, as proposed, with the needed-by date as the reply date (recommended); yes, without a reply-by line; keep today's wording]
recommended: yes, as proposed, with the needed-by date as the reply date
default_if_no_answer: keep today's wording
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: yes, without a reply-by line, pm:answers.md "all these are fine but the changes need to be in bullet points and the tone needs to be formal". She took the "by <date>" line out of the message and said no to the needed-by date as the reply date. Carried by legal-email.create.r.the-draft-wording
```

```question
id: q.legal-email-whose-mailbox
blocks: [legal-email.create.r.the-draft-is-made-in-the-persons-own-mailbox]
ask: Whose Outlook does Email with Outlook make, read and attach the draft through: the person's own connection, or one organization connection?
options: [own mailbox, through the signed-in person's own Outlook connection | one organization connection, as the test mailbox today]
recommended: own mailbox, through the signed-in person's own Outlook connection
default_if_no_answer: wait
door: one-way
level: main
who: the PM team, Harshal Kotti
status: answered
answer: own mailbox, pm:answers.md "Own mailbox: a draft is made, read and attached through the signed-in person's own Outlook connection". Carried by dec.2026-11-16.connector-levels
```

```question
id: q.legal-email-no-own-outlook-connection
blocks: [legal-email.create.r.off-without-an-own-outlook-connection]
ask: What does Email with Outlook do for a person with no active Outlook connection of their own?
options: [disable the button, with a tooltip to connect Outlook in Settings first | keep it on and open Settings › Connectors when pressed]
recommended: disable the button, with a tooltip to connect Outlook in Settings first
default_if_no_answer: disable the button, with a tooltip to connect Outlook in Settings first
door: two-way
level: main
who: the PM team, Harshal Kotti
status: answered
answer: disable + tooltip, pm:answers.md "Disable + tooltip: with no active Outlook connection of the person's own, Email with Outlook is greyed and does nothing". Carried by legal-email.create.r.off-without-an-own-outlook-connection
```

```question
id: q.legal-email-not-connected-offers-connect
blocks: [legal-email.create.r.off-without-an-own-outlook-connection]
ask: Should Email with Outlook stay greyed for a person with no active Outlook connection of their own (the 2026-11-16 answer), or stay clickable and offer Connect?
options: [keep it greyed with the tooltip Connect Outlook in Settings first. | keep it on; a click shows a snackbar at the bottom right, Outlook isn't connected., with a Connect button that opens Settings › Connectors on the Outlook row]
recommended: keep it on; a click shows a snackbar at the bottom right, Outlook isn't connected., with a Connect button that opens Settings › Connectors on the Outlook row
default_if_no_answer: keep it greyed with the tooltip Connect Outlook in Settings first.
door: two-way
level: main
who: the PM team, Harshal Kotti
status: answered
answer: clickable with a snackbar, pm:answers.md "Clickable, with a snackbar: with no active Outlook connection of the person's own, Email with Outlook is on and looks normal". Carried by dec.2026-11-17.outlook-not-connected-snackbar
```

```question
id: q.legal-email-wrong-account
blocks: [legal-email.create.r.the-draft-is-made-in-the-persons-own-mailbox]
ask: `Legal Email | Create` refuses (outlook-wrong-account) when the Microsoft account of the person's own Outlook connection is not their platform email. Should it refuse, or make the draft in whatever mailbox they connected?
options: [refuse, and say the connected Outlook is not their work account | allow it: the draft goes to the mailbox they connected]
recommended: refuse, and say the connected Outlook is not their work account
default_if_no_answer: refuse, and say the connected Outlook is not their work account
door: one-way
level: edge
who: the PM team, Harshal Kotti
status: open
```

```question
id: q.legal-email-old-drafts-watch-through-the-org-connection
blocks: [legal-email.create.r.the-draft-is-made-in-the-persons-own-mailbox]
ask: Emails drafted before 2026-11-16 went to the organization's test mailbox, and their rows are still watched for sends and replies through the organization's Outlook connection for 30 days. Keep watching them that way until the 30 days end, or stop now?
options: [keep watching them through the organization's connection until their 30 days end | stop watching them now; they stay on the thread as drafted]
recommended: keep watching them through the organization's connection until their 30 days end
default_if_no_answer: keep watching them through the organization's connection until their 30 days end
door: one-way
level: edge
who: the PM team, Harshal Kotti
status: open
```
