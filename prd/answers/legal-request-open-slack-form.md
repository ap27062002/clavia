---
id: book.answer-legal-request-open-slack-form
kind: generated
title: What happens when someone does this: Open the Slack request form, from Slack's create shortcut or from Clavia's option
status: generated
---

# What happens when: Open the Slack request form, from Slack's create shortcut or from Clavia's option

Action `legal-request.open-slack-form`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-4-requests/legal-request/open-slack-form.md](../part-4-requests/legal-request/open-slack-form.md).

## In short

- **Who may:** Channel (`actor.channel`).
- **Started from:** Channel (outside); the action Offer two ways in when somebody asks Clavia to create a request without saying what it is for.
- **Where the code starts it:** `actor.channel`.
- **Its own rules:** 8 (7 decided, 1 unknown).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Not built yet (`ours: no-code-yet`). A person in Slack opens Clavia's request form, from Slack's
create shortcut or from the form link Clavia gives in its sentence
(legal-request.offer-two-ways-to-ask). The form is drawn by Slack. It first asks what the person
needs, with two choices, Ask legal a question and Get a contract drafted or reviewed, and then shows
that kind's fields. Opening it writes nothing. Submitting it is legal-request.submit-slack-form.

(from [part-4-requests/legal-request/open-slack-form.md](../part-4-requests/legal-request/open-slack-form.md))

## 2. Rules it follows

#### legal-request.open-slack-form.r.opens-from-the-shortcut-or-the-option · The form opens from Slack's create shortcut or from Clavia's option
**When** a person picks Clavia's request form from Slack's create shortcut, or follows the form link in Clavia's two options or in its ask for what is missing, **the system shall** open the Slack request form for that person.
- Status: decided.
- Example legal-request.open-slack-form.x.priya-uses-the-shortcut: Given Slack is connected, and Priya (priya@acme.example) is in the workspace. When Priya opens Slack's create shortcut and picks Clavia's request form. Then the form opens and asks what she needs, with Ask legal a question and Get a contract drafted or reviewed; read back: the Intake list shows no new request, because opening writes nothing.

#### legal-request.open-slack-form.r.how-a-form-link-opens-the-form · How the form link in Clavia's sentence opens the Slack form
**When** a person follows the form link in one of Clavia's plain Slack messages, **the system shall** open the Slack request form for them, carrying the thread the message is in, as the open question decides.
- Status: unknown; open: q.legal-request-slack-how-a-form-link-opens-the-form.
- Example legal-request.open-slack-form.x.priya-follows-the-form-link: Given Clavia asked Priya in #deal-acme for what her NDA request is missing, with the form as a link in its sentence. When Priya follows the link. Then the Slack request form opens for Priya, and the request it makes answers in the #deal-acme thread; read back: the request-created message is in the #deal-acme thread.

#### legal-request.open-slack-form.r.it-first-asks-what-the-person-needs · The form first asks what the person needs, with two choices
**When** the form opens, **the system shall** first ask what the person needs, with two choices: Ask legal a question, and Get a contract drafted or reviewed.
- Status: decided.
- Example legal-request.open-slack-form.x.priya-uses-the-shortcut: Given Slack is connected, and Priya (priya@acme.example) is in the workspace. When Priya opens Slack's create shortcut and picks Clavia's request form. Then the form opens and asks what she needs, with Ask legal a question and Get a contract drafted or reviewed; read back: the Intake list shows no new request, because opening writes nothing.

#### legal-request.open-slack-form.r.the-question-kind-asks-three-things · Ask legal a question asks for details, and offers a due date and an attachment
**When** the person picks Ask legal a question, **the system shall** show a Details field that is required, a Due date field that is optional, and an Attachment field that is optional.
- Status: decided.
- Example legal-request.open-slack-form.x.the-question-fields: Given the form is open for Priya. When she picks Ask legal a question. Then the form shows Details (required), Due date (optional) and Attachment (optional); read back: the form submits with Details alone filled in.

#### legal-request.open-slack-form.r.the-contract-kind-asks-the-new-request-fields · Get a contract drafted or reviewed asks the New Request form's fields
**When** the person picks Get a contract drafted or reviewed, **the system shall** show the fields of New Request in the app: a title, our template (choose one) or their paper (upload it), and the counterparty's name; and, as optional fields, a due date, the counterparty's address and details.
- Status: decided.
- Example legal-request.open-slack-form.x.the-contract-fields: Given the form is open for Priya; the workspace has the Published templates Mutual NDA and MSA, and the Draft template DPA. When she picks Get a contract drafted or reviewed. Then the form shows Title, Start from our template (Mutual NDA, MSA, and not the Draft DPA) or Their paper (upload), Counterparty name, and optional Due date, Counterparty address and Details; read back: with Title, Mutual NDA and Acme filled in, the form submits.

#### legal-request.open-slack-form.r.what-the-contract-kind-requires · The title, the template or paper, and the counterparty's name are required
**If** the person submits Get a contract drafted or reviewed with no title, no template and no paper, or no counterparty name, **then the system shall** keep the form open and mark each missing field as required.
- Status: decided; answered: q.legal-request-channel-what-the-contract-form-requires.
- Example legal-request.open-slack-form.x.no-counterparty-name: Given Priya picked Get a contract drafted or reviewed, wrote the title "NDA" and chose Mutual NDA. When she presses Submit with no counterparty name. Then the form stays open, with Counterparty name marked as required; read back: the Intake list shows no new request.
- Example legal-request.open-slack-form.x.the-contract-fields: Given the form is open for Priya; the workspace has the Published templates Mutual NDA and MSA, and the Draft template DPA. When she picks Get a contract drafted or reviewed. Then the form shows Title, Start from our template (Mutual NDA, MSA, and not the Draft DPA) or Their paper (upload), Counterparty name, and optional Due date, Counterparty address and Details; read back: with Title, Mutual NDA and Acme filled in, the form submits.

#### legal-request.open-slack-form.r.which-templates-are-offered · The templates offered are the ones the New Request form offers: every Published template
**When** the form shows Start from our template, **the system shall** offer the same templates the New Request form in the app lists (legal-request.r.the-request-form-counts-the-templates-it-holds), so every template that is offered (legal-template.c.is-offered), all of them, one to be chosen, with a search box when there are more than Slack shows at once.
- Status: decided; answered: q.legal-request-channel-which-templates-the-form-offers.
- Uses the test [legal-template.c.is-offered](../part-3-templates/legal-template/00-about.md) (is offered): the template is Published, so it has a last published version. Then it is offered in Intake (the New Request form's "Our templates", the Slack and Teams forms, Submit with AI) and in Use Template. A Draft, an Archived and a deleted template are offered nowhere
- Uses the test [legal-template-version.c.is-the-last-published](../part-3-templates/legal-template-version/00-about.md) (is the last published version): it has the highest number among its template's versions that a Publish put in use (they have a published on), and the template is Published. A newer version saved by Clavia and not yet put in use does not count. Intake and Use Template draft from this version, and only this one; an Archived template's newest version is offered nowhere
- Example legal-request.open-slack-form.x.the-contract-fields: Given the form is open for Priya; the workspace has the Published templates Mutual NDA and MSA, and the Draft template DPA. When she picks Get a contract drafted or reviewed. Then the form shows Title, Start from our template (Mutual NDA, MSA, and not the Draft DPA) or Their paper (upload), Counterparty name, and optional Due date, Counterparty address and Details; read back: with Title, Mutual NDA and Acme filled in, the form submits.

#### legal-request.open-slack-form.r.who-may-use-the-form · Anybody in the connected workspace may open the form
**When** anybody in the connected Slack workspace opens the form, **the system shall** open it for them, match them to a user by address as legal-request.match-channel-sender does for every other doorway, and keep them as a name and an address when no user has it.
- Status: decided; answered: q.legal-request-channel-who-may-use-the-form.
- Example legal-request.open-slack-form.x.priya-uses-the-shortcut: Given Slack is connected, and Priya (priya@acme.example) is in the workspace. When Priya opens Slack's create shortcut and picks Clavia's request form. Then the form opens and asks what she needs, with Ask legal a question and Get a contract drafted or reviewed; read back: the Intake list shows no new request, because opening writes nothing.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **copy**: n/a, nothing is stored, so nothing can be copied.
- **deleted-link**: [legal-intake-settings.connect-slack.r.listens-only-where-connected](../part-9-settings/legal-intake-settings/connect-slack.md) · It listens only on a connected workspace or mailbox, and says so on Settings when one is not (conflict; open: q.legal-intake-settings-where-channels-are-connected).
- **empty-input**: [legal-request.open-slack-form.r.what-the-contract-kind-requires](../part-4-requests/legal-request/open-slack-form.md) · The title, the template or paper, and the counterparty's name are required (decided; answered: q.legal-request-channel-what-the-contract-form-requires).
- **outside**: [legal-request.open-slack-form.r.opens-from-the-shortcut-or-the-option](../part-4-requests/legal-request/open-slack-form.md) · The form opens from Slack's create shortcut or from Clavia's option (decided).
- **outside-must-not-hold**: [legal-request.read-channel-ask.r.what-a-reply-must-not-hold](../part-4-requests/legal-request/read-channel-ask.md) · What a reply Clavia posts must never hold (decided; answered: q.legal-request-channel-what-a-reply-must-not-hold).
- **outside-value**: [legal-request.open-slack-form.r.which-templates-are-offered](../part-4-requests/legal-request/open-slack-form.md) · The templates offered are the ones the New Request form offers: every Published template (decided; answered: q.legal-request-channel-which-templates-the-form-offers).
- **read-cap**: [legal-request.open-slack-form.r.which-templates-are-offered](../part-4-requests/legal-request/open-slack-form.md) · The templates offered are the ones the New Request form offers: every Published template (decided; answered: q.legal-request-channel-which-templates-the-form-offers).
- **same-time**: [legal-request.submit-slack-form.r.one-submission-makes-one-request](../part-4-requests/legal-request/submit-slack-form.md) · One submission makes one request, however often it is pressed or delivered (unknown; open: q.legal-request-channel-a-form-submitted-twice).
- **scope**: [legal-request.open-slack-form.r.which-templates-are-offered](../part-4-requests/legal-request/open-slack-form.md) · The templates offered are the ones the New Request form offers: every Published template (decided; answered: q.legal-request-channel-which-templates-the-form-offers).
- **server-check**: [q.legal-request-channel-how-the-run-knows-the-channel-called](../part-4-requests/legal-request/raise-from-channel.md). Open question: The create run's gate refuses a caller who is not signed in, and a channel is not a signed-in person. How does the run know a call really came from the channel, so a browser cannot send source slack and a made-up submitter?
- **time**: n/a, the form is open until the person submits or closes it; Slack closes it, and nothing is kept.
- **who-may**: [legal-request.open-slack-form.r.who-may-use-the-form](../part-4-requests/legal-request/open-slack-form.md) · Anybody in the connected workspace may open the form (decided; answered: q.legal-request-channel-who-may-use-the-form).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [legal-intake-settings.connect-slack.r.listens-only-where-connected](../part-9-settings/legal-intake-settings/connect-slack.md) · It listens only on a connected workspace or mailbox, and says so on Settings when one is not (conflict; open: q.legal-intake-settings-where-channels-are-connected).
- [legal-request.read-channel-ask.r.what-a-reply-must-not-hold](../part-4-requests/legal-request/read-channel-ask.md) · What a reply Clavia posts must never hold (decided; answered: q.legal-request-channel-what-a-reply-must-not-hold).
- [legal-request.submit-slack-form.r.one-submission-makes-one-request](../part-4-requests/legal-request/submit-slack-form.md) · One submission makes one request, however often it is pressed or delivered (unknown; open: q.legal-request-channel-a-form-submitted-twice).

## 10. Open questions on the way

- [q.legal-intake-settings-where-channels-are-connected](../part-9-settings/legal-intake-settings/connect-slack.md) (one-way door, open): Where does a legal admin connect Slack and Gmail now, and who sees it? On 2026-11-20 you chose a Channels tab of its own in Settings, gated to a Legal Admin. The design shared on 2026-11-21 puts it under Deployments in the account menu, beside Settings, and draws it for everyone. Underneath, connecting needs the right to deploy Clavia and to make connections on the platform. If no answer: wait.
- [q.legal-request-channel-how-the-run-knows-the-channel-called](../part-4-requests/legal-request/raise-from-channel.md) (one-way door, open): The create run's gate refuses a caller who is not signed in, and a channel is not a signed-in person. How does the run know a call really came from the channel, so a browser cannot send source slack and a made-up submitter? If no answer: wait.
- [q.legal-request-channel-what-a-reply-must-not-hold](../part-4-requests/legal-request/read-channel-ask.md) (one-way door, answered): Clavia's replies go into rooms with other people in them. Besides what the PM already allowed, what must a reply never hold? If no answer: wait.
- [q.legal-request-channel-who-may-use-the-form](../part-4-requests/legal-request/open-slack-form.md) (one-way door, answered): Who may open and submit the Slack request form? Every doorway already takes an ask from anybody the channel can name, matched by address, with no user needed. If no answer: wait.
- [q.legal-request-channel-a-form-submitted-twice](../part-4-requests/legal-request/submit-slack-form.md) (two-way door, open): Slack can deliver one form submission twice, and a person can press twice. How is the second known? If no answer: by Slack's own id for the form view, kept with the request's thread map and checked before the create run is called.
- [q.legal-request-channel-what-the-contract-form-requires](../part-4-requests/legal-request/open-slack-form.md) (two-way door, answered): On Get a contract drafted or reviewed, the due date, the counterparty's address and the details are optional. Are the title, the template or paper, and the counterparty's name required? If no answer: yes, all three are required, and the form will not submit without them.
- [q.legal-request-channel-which-templates-the-form-offers](../part-4-requests/legal-request/open-slack-form.md) (two-way door, answered): Start from our template lets the person choose one. Which templates does the Slack form list, and how many? If no answer: the same templates the New Request form in the app lists, all of them, with a search box when there are more than Slack shows at once.
- [q.legal-request-slack-how-a-form-link-opens-the-form](../part-4-requests/legal-request/open-slack-form.md) (two-way door, open): Since 2026-11-28 Clavia offers the Slack form as a link in its sentence. Slack opens its pop-up forms from a button or a shortcut, not from a link in text. How does the link open the form? If no answer: a Slack link that starts Clavia's Create request shortcut in that conversation, carrying the thread.

See also: [the legal-request page](../part-4-requests/legal-request/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
