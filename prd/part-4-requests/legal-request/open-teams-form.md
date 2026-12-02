---
id: legal-request.open-teams-form
kind: action
thing: legal-request
verb: domain
title: Open the request form inside Teams, from Clavia's option
feature: feat.intake-channels.scope.teams-form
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

# Open the request form inside Teams, from Clavia's option

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-request-open-teams-form.md](../../answers/legal-request-open-teams-form.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Not built yet (`ours: no-code-yet`). A person in Teams opens Clavia's request form from the form link in
Clavia's sentence (legal-request.offer-two-ways-to-ask), a button until 2026-11-30. There is no Request legal
tab and no pinned post: Nishtha Sharma took them out on 2026-11-25 (dec.2026-11-25.legals-own-teams-channel-on-slacks-rules-and-no-tab). The form opens inside
Teams and is drawn by Teams. Its questions are the Slack form's, kind by kind, and its contract
fields are New Request's. Opening it writes
nothing. Submitting it is legal-request.submit-slack-form, whose rules hold for the Teams form too
(legal-request.submit-slack-form.r.the-teams-form-submits-the-same-way).

## 2. Rules

#### legal-request.open-teams-form.r.opens-from-the-tab-the-post-or-the-option · The form opens inside Teams from Clavia's option, and from no tab or pinned post
**When** a person follows the form link in Clavia's two ways to ask, or in its ask for what is missing, **the system shall** open Clavia's request form for that person inside Teams; there is no Request legal tab and no pinned post to open it from.

```rule
id: legal-request.open-teams-form.r.opens-from-the-tab-the-post-or-the-option
ears: event
uses: [legal-request.f.source]
cases: [outside]
states: []
status: decided
decision: dec.2026-11-25.legals-own-teams-channel-on-slacks-rules-and-no-tab
questions: []
examples: [legal-request.open-teams-form.x.priya-opens-the-tab]
proofs: []
sources:
  - pm:request-2026-11-25-teams-intake.md "open the request form."
  - pm:request-2026-11-25-teams-intake.md "The form opens inside Teams."
  - pm:request-2026-11-25-teams-intake.md "maybe just remove the teams tab workflow for creating request. It is getting confusing."
```

How it looks: the form opens as a Teams pop-up titled Create request, with Cancel and Submit at its
foot (proto:teams-v1/teams.html "Create request"). The prototype also draws a Request legal tab and a
post pinned in a channel; both are out (dec.2026-11-25.legals-own-teams-channel-on-slacks-rules-and-no-tab).

#### legal-request.open-teams-form.r.how-a-form-link-opens-the-teams-form · How the form link in Clavia's sentence opens the Teams form
**When** a person follows the form link in one of Clavia's plain Teams messages, **the system shall** open the Teams request form for them, carrying the post or chat the message is in, as the open question decides.

```rule
id: legal-request.open-teams-form.r.how-a-form-link-opens-the-teams-form
ears: event
uses: [legal-request.f.source]
cases: [outside]
states: []
status: unknown
decision: none
questions: [q.legal-request-teams-how-a-form-link-opens-the-form]
level: edge
feature: feat.intake-channels.scope.teams-form
examples: [legal-request.open-teams-form.x.omar-follows-the-form-link]
proofs: []
sources:
  - pm:request-2026-11-30-teams-message-boxes.md "apply that box thing to teams too. We only want to the box for the messages like be defined in slack"
```

Teams opens a pop-up form from a card button, not from a link in a message's text, so the link needs
a way in that engineering names, as Slack's does (legal-request.open-slack-form.r.how-a-form-link-opens-the-form).

#### legal-request.open-teams-form.r.the-same-fields-as-the-slack-form · The Teams form asks what the Slack form asks
**When** the Teams form opens, **the system shall** ask exactly what the Slack form asks, the kind before anything else and then the fields of the kind picked, as these Slack rules say: legal-request.open-slack-form.r.the-question-kind-asks-three-things, legal-request.open-slack-form.r.the-contract-kind-asks-the-new-request-fields, legal-request.open-slack-form.r.what-the-contract-kind-requires and legal-request.open-slack-form.r.which-templates-are-offered, so its Our template list too holds every Published template, from its last published version.

```rule
id: legal-request.open-teams-form.r.the-same-fields-as-the-slack-form
ears: event
uses: [legal-request.f.type, legal-request.f.title, legal-request.f.detail, legal-request.f.due, legal-request.f.template-ids, legal-request.f.paper, legal-request.f.counterparty-name, legal-request.f.counterparty]
cases: [outside, empty-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-request.open-teams-form.x.priya-opens-the-tab, legal-request.open-teams-form.x.no-details]
proofs: []
sources:
  - pm:request-2026-11-25-teams-intake.md "It starts by asking what the person needs. There are two choices."
  - pm:request-2026-11-25-teams-intake.md "These are the same fields as New Request in the app."
  - pm:request-2026-11-26-templates.md "the Slack and Teams forms, and Submit with AI. Intake always uses the published version."
  - proto:teams-v1/teams.html "What do you need?"
  - proto:teams-v1/teams.html "Get a contract drafted or reviewed"
  - proto:teams-v1/teams.html "Request title"
  - proto:teams-v1/teams.html "Counterparty name"
```

How it looks, as on the Slack form: What do you need? first; for Ask legal a question, Details
(hint What do you need from legal? Add whatever context helps.), Due date and Attachment; for Get a
contract drafted or reviewed, Request title, Start from (Our template, with a list whose hint reads
Choose a template, or Their paper, with a Their document upload), Counterparty name, Due date,
Counterparty address and Details (hint Anything legal should know: the deal, the timing, what
matters) (proto:teams-v1/teams.html "What do you need from legal? Add whatever context helps.";
proto:teams-v1/teams.html "Choose a template"; proto:teams-v1/teams.html "Their document";
proto:teams-v1/teams.html "Anything legal should know: the deal, the timing, what matters"). The
two refusals read as on the Slack form (proto:teams-v1/teams.html "Tell legal what you need.";
proto:teams-v1/teams.html "Choose the template to start from."). The date field is labelled Due
date, her word; the prototype labels it Needed by and fills in a date five days on when none is
given, which is not taken (legal-request.submit-slack-form.r.no-due-date-means-none).

#### legal-request.open-teams-form.r.who-may-use-the-teams-form · Who may open and submit the form in Teams
**When** anybody in the connected Teams organisation opens the form, **the system shall** open it and let them submit it, as for the Slack form, matched to a user by address as legal-request.match-channel-sender does, and kept as a name and an address when no user has it.

```rule
id: legal-request.open-teams-form.r.who-may-use-the-teams-form
ears: event
uses: [legal-request.f.submitter]
cases: [who-may]
states: []
status: decided
decision: dec.2026-11-25.anybody-in-the-teams-organisation-may-use-the-form
questions: []
examples: [legal-request.open-teams-form.x.priya-opens-the-tab]
proofs: []
sources:
  - pm:request-2026-11-25-teams-intake.md "The form opens inside Teams."
  - pm:answers.md "anybody in the connected Teams organisation, as for the Slack form"
  - pm:answers.md "anybody in the connected workspace, matched to a user by address as on every doorway, and kept as a name and an address when no user has it"
```

## 3. Examples

```example
id: legal-request.open-teams-form.x.priya-opens-the-tab
rules: [legal-request.open-teams-form.r.opens-from-the-tab-the-post-or-the-option, legal-request.open-teams-form.r.the-same-fields-as-the-slack-form, legal-request.open-teams-form.r.who-may-use-the-teams-form]
case: outside
states: []
given:
  - Teams is connected, Priya (priya@acme.example) is in the organisation, and she asked Clavia in her 1:1 chat to create a request without saying what for, so Clavia offered its two options
when: Priya presses open the request form
then:
  - the form opens inside Teams and asks what she needs, with Ask legal a question and Get a contract drafted or reviewed
  - read back: the Intake list shows no new request, because opening writes nothing
proof: none
```

```example
id: legal-request.open-teams-form.x.no-details
rules: [legal-request.open-teams-form.r.the-same-fields-as-the-slack-form]
case: empty-input
states: []
given:
  - Priya opened the form from Clavia's option and picked Ask legal a question
when: she presses Submit with Details empty
then:
  - the form stays open, and Details is marked as required
  - read back: the Intake list shows no new request
proof: none
```

```example
id: legal-request.open-teams-form.x.omar-follows-the-form-link
rules: [legal-request.open-teams-form.r.how-a-form-link-opens-the-teams-form]
case: outside
states: []
given:
  - Clavia offered Omar the two ways in the Teams channel Partnerships, with the word form as a link
when: Omar follows the link
then:
  - the Teams request form opens for Omar, and the request it makes answers as a reply to his post
  - read back: the request-created card is in the replies to Omar's post
proof: none
```

## 4. Ripple
None: opening the form changes no link.

## 5. People part way through
None: nobody is part way through a request while the form is open.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-request.open-teams-form.k.same-time | same-time | legal-request.submit-slack-form.r.one-submission-makes-one-request |
| legal-request.open-teams-form.k.copy | copy | n/a: nothing is stored, so nothing can be copied |
| legal-request.open-teams-form.k.outside | outside | legal-request.open-teams-form.r.opens-from-the-tab-the-post-or-the-option |
| legal-request.open-teams-form.k.who-may | who-may | legal-request.open-teams-form.r.who-may-use-the-teams-form |
| legal-request.open-teams-form.k.server-check | server-check | q.legal-request-channel-how-the-run-knows-the-channel-called |
| legal-request.open-teams-form.k.time | time | n/a: the form is open until the person submits or closes it; Teams closes it, and nothing is kept |
| legal-request.open-teams-form.k.empty-input | empty-input | legal-request.open-teams-form.x.no-details |
| legal-request.open-teams-form.k.deleted-link | deleted-link | legal-intake-settings.connect-teams.r.listens-only-where-connected |
| legal-request.open-teams-form.k.read-cap | read-cap | legal-request.open-slack-form.r.which-templates-are-offered |
| legal-request.open-teams-form.k.scope | scope | legal-request.open-slack-form.r.which-templates-are-offered |
| legal-request.open-teams-form.k.outside-value | outside-value | legal-request.open-slack-form.r.which-templates-are-offered |
| legal-request.open-teams-form.k.outside-must-not-hold | outside-must-not-hold | legal-request.read-channel-ask.r.what-a-reply-must-not-hold |

## 7. Screen text that must match
None: the form is drawn by Teams, not by the app. Their words are in
the rules above, and their look follows the Teams prototype (prototype/teams-v1/README.md) wherever
her words do not say otherwise.

## 8. Open questions

```question
id: q.legal-request-teams-who-may-use-the-form
blocks: [legal-request.open-teams-form.r.who-may-use-the-teams-form]
ask: Who may open and submit the request form in Teams? For Slack it is anybody in the connected workspace, matched by address and kept as a name and an address when no user has it (dec.2026-11-21.anybody-in-the-workspace-may-use-the-form). Her Teams words do not say.
options: [anybody in the connected Teams organisation, as for the Slack form; only people the workspace has a user for; only people with the Non-Legal or Legal access role]
recommended: anybody in the connected Teams organisation, as for the Slack form
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Nishtha Sharma
status: answered
answer: the first option, Nishtha Sharma on 2026-11-25 - pm:answers.md "anybody in the connected Teams organisation, as for the Slack form". Carried by dec.2026-11-25.anybody-in-the-teams-organisation-may-use-the-form
```

```question
id: q.legal-request-teams-how-a-form-link-opens-the-form
blocks: [legal-request.open-teams-form.r.how-a-form-link-opens-the-teams-form]
ask: Since 2026-11-30 Clavia offers the Teams form as a link on the word form in a plain message, not a card button. Teams opens its pop-up forms (dialogs) from a card or a deep link. How does the link open the form?
options: [a Teams deep link that opens Clavia's request form dialog in that conversation, carrying the post or chat | a link to Clavia's New Request page in the browser, for a person who can sign in | a link that makes Clavia post a one-off card with an Open form button]
recommended: a Teams deep link that opens Clavia's request form dialog in that conversation, carrying the post or chat
default_if_no_answer: a Teams deep link that opens Clavia's request form dialog in that conversation, carrying the post or chat
door: two-way
level: edge
who: engineering
status: open
answer: none
```
