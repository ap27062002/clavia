---
id: legal-request.open-slack-form
kind: action
thing: legal-request
verb: domain
title: Open the Slack request form, from Slack's create shortcut or from Clavia's option
feature: feat.intake-channels.scope.the-slack-form
who_may: [actor.channel]
started_from: [actor.channel]
started_by: [legal-request.offer-two-ways-to-ask]
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: [legal-template]
ours: no-code-yet
status: draft
old_ids: []
---

# Open the Slack request form, from Slack's create shortcut or from Clavia's option

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-request-open-slack-form.md](../../answers/legal-request-open-slack-form.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Not built yet (`ours: no-code-yet`). A person in Slack opens Clavia's request form, from Slack's
create shortcut or from the form link Clavia gives in its sentence
(legal-request.offer-two-ways-to-ask). The form is drawn by Slack. It first asks what the person
needs, with two choices, Ask legal a question and Get a contract drafted or reviewed, and then shows
that kind's fields. Opening it writes nothing. Submitting it is legal-request.submit-slack-form.

## 2. Rules

#### legal-request.open-slack-form.r.opens-from-the-shortcut-or-the-option · The form opens from Slack's create shortcut or from Clavia's option
**When** a person picks Clavia's request form from Slack's create shortcut, or follows the form link in Clavia's two options or in its ask for what is missing, **the system shall** open the Slack request form for that person.

```rule
id: legal-request.open-slack-form.r.opens-from-the-shortcut-or-the-option
ears: event
uses: [legal-request.f.source]
cases: [outside]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-request.open-slack-form.x.priya-uses-the-shortcut]
proofs: []
sources:
  - pm:request-2026-11-21-slack-form-and-updates.md "The form opens from Slack's create shortcut, or from the option Clavia gives in section 1."
  - proto:slack-v2/slack.html "Create request"
```

How it looks: Slack's shortcut menu lists the form as Create request, and the form opens as a Slack
pop-up titled the same, with Cancel and Submit at its foot (proto:slack-v2/slack.html "Create request"). Since
2026-11-28 Clavia offers the form as a link in its sentence, not a button
(dec.2026-11-28.four-slack-messages-are-plain); how a link opens a Slack pop-up is
legal-request.open-slack-form.r.how-a-form-link-opens-the-form.

#### legal-request.open-slack-form.r.how-a-form-link-opens-the-form · How the form link in Clavia's sentence opens the Slack form
**When** a person follows the form link in one of Clavia's plain Slack messages, **the system shall** open the Slack request form for them, carrying the thread the message is in, as the open question decides.

```rule
id: legal-request.open-slack-form.r.how-a-form-link-opens-the-form
ears: event
uses: [legal-request.f.source]
cases: [outside]
states: []
status: unknown
decision: none
questions: [q.legal-request-slack-how-a-form-link-opens-the-form]
level: edge
feature: feat.intake-channels.scope.the-slack-form
examples: [legal-request.open-slack-form.x.priya-follows-the-form-link]
proofs: []
sources:
  - pm:request-2026-11-28-slack-message-formats.md "just give the hyperlink in the text for the from."
```

Slack opens a pop-up form from a button or a shortcut, not from a link in a message's text, so the
link needs a way in that engineering names.

#### legal-request.open-slack-form.r.it-first-asks-what-the-person-needs · The form first asks what the person needs, with two choices
**When** the form opens, **the system shall** first ask what the person needs, with two choices: Ask legal a question, and Get a contract drafted or reviewed.

```rule
id: legal-request.open-slack-form.r.it-first-asks-what-the-person-needs
ears: event
uses: [legal-request.f.type]
cases: [outside]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-request.open-slack-form.x.priya-uses-the-shortcut]
proofs: []
sources:
  - pm:request-2026-11-21-slack-form-and-updates.md "It starts by asking what the person needs. There are two choices."
  - pm:request-2026-11-21-slack-form-and-updates.md "Ask legal a question"
  - pm:request-2026-11-21-slack-form-and-updates.md "Get a contract drafted or reviewed"
  - proto:slack-v2/slack.html "What do you need?"
  - proto:slack-v2/slack.html "Ask legal a question"
  - proto:slack-v2/slack.html "Get a contract drafted or reviewed"
```

How it looks: the first field is What do you need?, one required pick between the two choices, and
picking one redraws the form below it with that kind's fields. Submitted with neither picked, the
field says Choose what you need. (proto:slack-v2/slack.html "Choose what you need.").

#### legal-request.open-slack-form.r.the-question-kind-asks-three-things · Ask legal a question asks for details, and offers a due date and an attachment
**When** the person picks Ask legal a question, **the system shall** show a Details field that is required, a Due date field that is optional, and an Attachment field that is optional.

```rule
id: legal-request.open-slack-form.r.the-question-kind-asks-three-things
ears: event
uses: [legal-request.f.detail, legal-request.f.due]
cases: [empty-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-request.open-slack-form.x.the-question-fields]
proofs: []
sources:
  - pm:request-2026-11-21-slack-form-and-updates.md "Details: required."
  - pm:request-2026-11-21-slack-form-and-updates.md "Due date: optional."
  - pm:request-2026-11-21-slack-form-and-updates.md "Attachment: optional."
  - proto:slack-v2/slack.html "What do you need from legal? Add whatever context helps."
  - proto:slack-v2/slack.html "Attachment"
  - proto:slack-v2/slack.html "Select a date"
```

How it looks, in this order: Details, a multi-line box whose hint reads What do you need from legal?
Add whatever context helps.; Due date, a date picker whose hint reads Select a date; Attachment, a
file upload. The date field is labelled Due date, her word; the prototype's label for it is not
taken.

#### legal-request.open-slack-form.r.the-contract-kind-asks-the-new-request-fields · Get a contract drafted or reviewed asks the New Request form's fields
**When** the person picks Get a contract drafted or reviewed, **the system shall** show the fields of New Request in the app: a title, our template (choose one) or their paper (upload it), and the counterparty's name; and, as optional fields, a due date, the counterparty's address and details.

```rule
id: legal-request.open-slack-form.r.the-contract-kind-asks-the-new-request-fields
ears: event
uses: [legal-request.f.title, legal-request.f.template-ids, legal-request.f.paper, legal-request.f.counterparty-name, legal-request.f.counterparty, legal-request.f.due, legal-request.f.detail]
cases: [outside]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-request.open-slack-form.x.the-contract-fields]
proofs: []
sources:
  - pm:request-2026-11-21-slack-form-and-updates.md "The same fields as New Request in the app:"
  - pm:request-2026-11-21-slack-form-and-updates.md "start from our template (choose one) or their paper (upload it);"
  - pm:request-2026-11-21-slack-form-and-updates.md "counterparty name."
  - pm:request-2026-11-21-slack-form-and-updates.md "Optional: due date, counterparty address, details."
  - proto:slack-v2/slack.html "Request title"
  - proto:slack-v2/slack.html "Start from"
  - proto:slack-v2/slack.html "Our template"
  - proto:slack-v2/slack.html "Their paper"
  - proto:slack-v2/slack.html "Choose a template"
  - proto:slack-v2/slack.html "Their document"
  - proto:slack-v2/slack.html "Counterparty name"
  - proto:slack-v2/slack.html "Counterparty address"
  - proto:slack-v2/slack.html "Anything legal should know: the deal, the timing, what matters"
```

How it looks, in this order: Request title; Start from, a pick between Our template and Their paper,
where Our template shows a template list whose hint reads Choose a template and Their paper shows a
Their document upload; Counterparty name; Due date (her word, as on the question kind); Counterparty
address; and Details, a multi-line box whose hint reads Anything legal should know: the deal, the
timing, what matters. The template names in the prototype are sample data.

#### legal-request.open-slack-form.r.what-the-contract-kind-requires · The title, the template or paper, and the counterparty's name are required
**If** the person submits Get a contract drafted or reviewed with no title, no template and no paper, or no counterparty name, **then the system shall** keep the form open and mark each missing field as required.

```rule
id: legal-request.open-slack-form.r.what-the-contract-kind-requires
ears: unwanted
uses: [legal-request.f.title, legal-request.f.template-ids, legal-request.f.paper, legal-request.f.counterparty-name]
cases: [empty-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-request-channel-what-the-contract-form-requires]
examples: [legal-request.open-slack-form.x.no-counterparty-name, legal-request.open-slack-form.x.the-contract-fields]
proofs: []
sources:
  - pm:request-2026-11-21-slack-form-and-updates.md "Optional: due date, counterparty address, details."
  - pm:answers.md "yes, all three are required, and the form will not submit without them"
  - proto:slack-v2/slack.html "Please complete this required field."
  - proto:slack-v2/slack.html "Choose the template to start from."
```

How it looks: each missing field says Please complete this required field. under it, and a missing
template says Choose the template to start from.

The same list, minus the title, is what Clavia asks a typed agreement ask for before its confirm, in
Slack and Teams, with whether there is a due date
(legal-request.ask-for-missing-details.r.what-a-contract-request-needs).

#### legal-request.open-slack-form.r.which-templates-are-offered · The templates offered are the ones the New Request form offers: every Published template
**When** the form shows Start from our template, **the system shall** offer the same templates the New Request form in the app lists (legal-request.r.the-request-form-counts-the-templates-it-holds), so every template that is offered (legal-template.c.is-offered), all of them, one to be chosen, with a search box when there are more than Slack shows at once.

```rule
id: legal-request.open-slack-form.r.which-templates-are-offered
ears: event
uses: [legal-request.f.template-ids, legal-template.c.is-offered, legal-template-version.c.is-the-last-published]
cases: [scope]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-request-channel-which-templates-the-form-offers]
level: edge
examples: [legal-request.open-slack-form.x.the-contract-fields]
proofs: []
sources:
  - pm:request-2026-11-21-slack-form-and-updates.md "start from our template (choose one) or their paper (upload it);"
  - pm:answers.md "the same templates the New Request form in the app lists, all of them, with a search box when there are more than Slack shows at once"
  - pm:request-2026-11-26-templates.md "is offered in Intake: the New Request form's"
  - pm:request-2026-11-26-templates.md "the Slack and Teams forms, and Submit with AI. Intake always uses the published version."
```

#### legal-request.open-slack-form.r.who-may-use-the-form · Anybody in the connected workspace may open the form
**When** anybody in the connected Slack workspace opens the form, **the system shall** open it for them, match them to a user by address as legal-request.match-channel-sender does for every other doorway, and keep them as a name and an address when no user has it.

```rule
id: legal-request.open-slack-form.r.who-may-use-the-form
ears: event
uses: [legal-request.f.submitter]
cases: [who-may]
states: []
status: decided
decision: dec.2026-11-21.anybody-in-the-workspace-may-use-the-form
questions: [q.legal-request-channel-who-may-use-the-form]
examples: [legal-request.open-slack-form.x.priya-uses-the-shortcut]
proofs: []
sources:
  - pm:request-2026-11-21-slack-form-and-updates.md "The form opens from Slack's create shortcut, or from the option Clavia gives in section 1."
  - pm:answers.md "anybody in the connected workspace, matched to a user by address as on every doorway, and kept as a name and an address when no user has it"
```

## 3. Examples

```example
id: legal-request.open-slack-form.x.priya-uses-the-shortcut
rules: [legal-request.open-slack-form.r.opens-from-the-shortcut-or-the-option, legal-request.open-slack-form.r.it-first-asks-what-the-person-needs, legal-request.open-slack-form.r.who-may-use-the-form]
case: outside
states: []
given:
  - Slack is connected, and Priya (priya@acme.example) is in the workspace
when: Priya opens Slack's create shortcut and picks Clavia's request form
then:
  - the form opens and asks what she needs, with Ask legal a question and Get a contract drafted or reviewed
  - read back: the Intake list shows no new request, because opening writes nothing
proof: none
```

```example
id: legal-request.open-slack-form.x.the-question-fields
rules: [legal-request.open-slack-form.r.the-question-kind-asks-three-things]
case: empty-input
states: []
given:
  - the form is open for Priya
when: she picks Ask legal a question
then:
  - the form shows Details (required), Due date (optional) and Attachment (optional)
  - read back: the form submits with Details alone filled in
proof: none
```

```example
id: legal-request.open-slack-form.x.the-contract-fields
rules: [legal-request.open-slack-form.r.the-contract-kind-asks-the-new-request-fields, legal-request.open-slack-form.r.which-templates-are-offered, legal-request.open-slack-form.r.what-the-contract-kind-requires]
case: outside
states: []
given:
  - the form is open for Priya; the workspace has the Published templates Mutual NDA and MSA, and the Draft template DPA
when: she picks Get a contract drafted or reviewed
then:
  - the form shows Title, Start from our template (Mutual NDA, MSA, and not the Draft DPA) or Their paper (upload), Counterparty name, and optional Due date, Counterparty address and Details
  - read back: with Title, Mutual NDA and Acme filled in, the form submits
proof: none
```

```example
id: legal-request.open-slack-form.x.no-counterparty-name
rules: [legal-request.open-slack-form.r.what-the-contract-kind-requires]
case: empty-input
states: []
given:
  - Priya picked Get a contract drafted or reviewed, wrote the title "NDA" and chose Mutual NDA
when: she presses Submit with no counterparty name
then:
  - the form stays open, with Counterparty name marked as required
  - read back: the Intake list shows no new request
proof: none
```

```example
id: legal-request.open-slack-form.x.priya-follows-the-form-link
rules: [legal-request.open-slack-form.r.how-a-form-link-opens-the-form]
case: outside
states: []
given:
  - Clavia asked Priya in #deal-acme for what her NDA request is missing, with the form as a link in its sentence
when: Priya follows the link
then:
  - the Slack request form opens for Priya, and the request it makes answers in the #deal-acme thread
  - read back: the request-created message is in the #deal-acme thread
proof: none
```

## 4. Ripple
None: opening the form changes no link.

## 5. People part way through
None: nobody is part way through a request while the form is open.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-request.open-slack-form.k.same-time | same-time | legal-request.submit-slack-form.r.one-submission-makes-one-request |
| legal-request.open-slack-form.k.copy | copy | n/a: nothing is stored, so nothing can be copied |
| legal-request.open-slack-form.k.outside | outside | legal-request.open-slack-form.r.opens-from-the-shortcut-or-the-option |
| legal-request.open-slack-form.k.who-may | who-may | legal-request.open-slack-form.r.who-may-use-the-form |
| legal-request.open-slack-form.k.server-check | server-check | q.legal-request-channel-how-the-run-knows-the-channel-called |
| legal-request.open-slack-form.k.time | time | n/a: the form is open until the person submits or closes it; Slack closes it, and nothing is kept |
| legal-request.open-slack-form.k.empty-input | empty-input | legal-request.open-slack-form.r.what-the-contract-kind-requires |
| legal-request.open-slack-form.k.deleted-link | deleted-link | legal-intake-settings.connect-slack.r.listens-only-where-connected |
| legal-request.open-slack-form.k.read-cap | read-cap | legal-request.open-slack-form.r.which-templates-are-offered |
| legal-request.open-slack-form.k.scope | scope | legal-request.open-slack-form.r.which-templates-are-offered |
| legal-request.open-slack-form.k.outside-value | outside-value | legal-request.open-slack-form.r.which-templates-are-offered |
| legal-request.open-slack-form.k.outside-must-not-hold | outside-must-not-hold | legal-request.read-channel-ask.r.what-a-reply-must-not-hold |

## 7. Screen text that must match
None: the form is drawn by Slack, not by the app. Its words are in the rules above, and its look
follows the Slack prototype (prototype/slack-v2/README.md) wherever her words do not say otherwise.

## 8. Open questions

```question
id: q.legal-request-channel-what-the-contract-form-requires
blocks: [legal-request.open-slack-form.r.what-the-contract-kind-requires]
ask: On Get a contract drafted or reviewed, the due date, the counterparty's address and the details are optional. Are the title, the template or paper, and the counterparty's name required?
options: [yes, all three are required, and the form will not submit without them; only the title is required; none is required, and legal fills the gaps]
recommended: yes, all three are required, and the form will not submit without them
default_if_no_answer: yes, all three are required, and the form will not submit without them
door: two-way
level: main
who: the PM, Nishtha Sharma
status: answered
answer: the first option, Nishtha Sharma on 2026-11-21 - pm:answers.md "yes, all three are required, and the form will not submit without them"
```

```question
id: q.legal-request-channel-which-templates-the-form-offers
blocks: [legal-request.open-slack-form.r.which-templates-are-offered]
ask: Start from our template lets the person choose one. Which templates does the Slack form list, and how many?
options: [the same templates the New Request form in the app lists, all of them, with a search box when there are more than Slack shows at once; only the templates legal marks for self-serve; a fixed short list set in Settings]
recommended: the same templates the New Request form in the app lists, all of them, with a search box when there are more than Slack shows at once
default_if_no_answer: the same templates the New Request form in the app lists, all of them, with a search box when there are more than Slack shows at once
door: two-way
level: edge
who: the PM, Nishtha Sharma
status: answered
answer: the first option, Nishtha Sharma on 2026-11-21 - pm:answers.md "the same templates the New Request form in the app lists, all of them, with a search box when there are more than Slack shows at once"
```

```question
id: q.legal-request-channel-who-may-use-the-form
blocks: [legal-request.open-slack-form.r.who-may-use-the-form, legal-request.submit-slack-form.r.the-submitter-is-who-submitted]
ask: Who may open and submit the Slack request form? Every doorway already takes an ask from anybody the channel can name, matched by address, with no user needed.
options: [anybody in the connected workspace, matched to a user by address as on every doorway, and kept as a name and an address when no user has it; only people the workspace has a user for; only people with the Non-Legal or Legal access role]
recommended: anybody in the connected workspace, matched to a user by address as on every doorway, and kept as a name and an address when no user has it
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Nishtha Sharma
status: answered
answer: the first option, Nishtha Sharma on 2026-11-21 - pm:answers.md "anybody in the connected workspace, matched to a user by address as on every doorway, and kept as a name and an address when no user has it". Carried by dec.2026-11-21.anybody-in-the-workspace-may-use-the-form
```

```question
id: q.legal-request-slack-how-a-form-link-opens-the-form
blocks: [legal-request.open-slack-form.r.how-a-form-link-opens-the-form]
ask: Since 2026-11-28 Clavia offers the Slack form as a link in its sentence. Slack opens its pop-up forms from a button or a shortcut, not from a link in text. How does the link open the form?
options: [a Slack link that starts Clavia's Create request shortcut in that conversation, carrying the thread | a link to Clavia's New Request page in the browser, for a person who can sign in | a link that makes Clavia post a one-off message with an Open form button]
recommended: a Slack link that starts Clavia's Create request shortcut in that conversation, carrying the thread
default_if_no_answer: a Slack link that starts Clavia's Create request shortcut in that conversation, carrying the thread
door: two-way
level: edge
who: engineering
status: open
answer: none
```
