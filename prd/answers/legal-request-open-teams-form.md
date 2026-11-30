---
id: book.answer-legal-request-open-teams-form
kind: generated
title: What happens when someone does this: Open the request form inside Teams, from Clavia's option
status: generated
---

# What happens when: Open the request form inside Teams, from Clavia's option

Action `legal-request.open-teams-form`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-4-requests/legal-request/open-teams-form.md](../part-4-requests/legal-request/open-teams-form.md).

## In short

- **Who may:** Channel (`actor.channel`).
- **Started from:** Channel (outside); the action Offer two ways in when somebody asks Clavia to create a request without saying what it is for.
- **Where the code starts it:** `actor.channel`.
- **Its own rules:** 4 (3 decided, 1 unknown).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Not built yet (`ours: no-code-yet`). A person in Teams opens Clavia's request form from the form link in
Clavia's sentence (legal-request.offer-two-ways-to-ask), a button until 2026-11-30. There is no Request legal
tab and no pinned post: Nishtha Sharma took them out on 2026-11-25 (dec.2026-11-25.legals-own-teams-channel-on-slacks-rules-and-no-tab). The form opens inside
Teams and is drawn by Teams. Its questions are the Slack form's, kind by kind, and its contract
fields are New Request's. Opening it writes
nothing. Submitting it is legal-request.submit-slack-form, whose rules hold for the Teams form too
(legal-request.submit-slack-form.r.the-teams-form-submits-the-same-way).

(from [part-4-requests/legal-request/open-teams-form.md](../part-4-requests/legal-request/open-teams-form.md))

## 2. Rules it follows

#### legal-request.open-teams-form.r.opens-from-the-tab-the-post-or-the-option · The form opens inside Teams from Clavia's option, and from no tab or pinned post
**When** a person follows the form link in Clavia's two ways to ask, or in its ask for what is missing, **the system shall** open Clavia's request form for that person inside Teams; there is no Request legal tab and no pinned post to open it from.
- Status: decided.
- Example legal-request.open-teams-form.x.priya-opens-the-tab: Given Teams is connected, Priya (priya@acme.example) is in the organisation, and she asked Clavia in her 1:1 chat to create a request without saying what for, so Clavia offered its two options. When Priya presses open the request form. Then the form opens inside Teams and asks what she needs, with Ask legal a question and Get a contract drafted or reviewed; read back: the Intake list shows no new request, because opening writes nothing.

#### legal-request.open-teams-form.r.how-a-form-link-opens-the-teams-form · How the form link in Clavia's sentence opens the Teams form
**When** a person follows the form link in one of Clavia's plain Teams messages, **the system shall** open the Teams request form for them, carrying the post or chat the message is in, as the open question decides.
- Status: unknown; open: q.legal-request-teams-how-a-form-link-opens-the-form.
- Example legal-request.open-teams-form.x.omar-follows-the-form-link: Given Clavia offered Omar the two ways in the Teams channel Partnerships, with the word form as a link. When Omar follows the link. Then the Teams request form opens for Omar, and the request it makes answers as a reply to his post; read back: the request-created card is in the replies to Omar's post.

#### legal-request.open-teams-form.r.the-same-fields-as-the-slack-form · The Teams form asks what the Slack form asks
**When** the Teams form opens, **the system shall** ask exactly what the Slack form asks, the kind before anything else and then the fields of the kind picked, as these Slack rules say: legal-request.open-slack-form.r.the-question-kind-asks-three-things, legal-request.open-slack-form.r.the-contract-kind-asks-the-new-request-fields, legal-request.open-slack-form.r.what-the-contract-kind-requires and legal-request.open-slack-form.r.which-templates-are-offered, so its Our template list too holds every Published template, from its last published version.
- Status: decided.
- Example legal-request.open-teams-form.x.priya-opens-the-tab: Given Teams is connected, Priya (priya@acme.example) is in the organisation, and she asked Clavia in her 1:1 chat to create a request without saying what for, so Clavia offered its two options. When Priya presses open the request form. Then the form opens inside Teams and asks what she needs, with Ask legal a question and Get a contract drafted or reviewed; read back: the Intake list shows no new request, because opening writes nothing.
- Example legal-request.open-teams-form.x.no-details: Given Priya opened the form from Clavia's option and picked Ask legal a question. When she presses Submit with Details empty. Then the form stays open, and Details is marked as required; read back: the Intake list shows no new request.

#### legal-request.open-teams-form.r.who-may-use-the-teams-form · Who may open and submit the form in Teams
**When** anybody in the connected Teams organisation opens the form, **the system shall** open it and let them submit it, as for the Slack form, matched to a user by address as legal-request.match-channel-sender does, and kept as a name and an address when no user has it.
- Status: decided.
- Example legal-request.open-teams-form.x.priya-opens-the-tab: Given Teams is connected, Priya (priya@acme.example) is in the organisation, and she asked Clavia in her 1:1 chat to create a request without saying what for, so Clavia offered its two options. When Priya presses open the request form. Then the form opens inside Teams and asks what she needs, with Ask legal a question and Get a contract drafted or reviewed; read back: the Intake list shows no new request, because opening writes nothing.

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
- **deleted-link**: [legal-intake-settings.connect-teams.r.listens-only-where-connected](../part-9-settings/legal-intake-settings/connect-teams.md) · It listens only while Teams is connected, and says so on Settings when it is not (decided).
- **empty-input**: [legal-request.open-teams-form.x.no-details](../part-4-requests/legal-request/open-teams-form.md). Given Priya opened the form from Clavia's option and picked Ask legal a question. When she presses Submit with Details empty. Then the form stays open, and Details is marked as required; read back: the Intake list shows no new request.
- **outside**: [legal-request.open-teams-form.r.opens-from-the-tab-the-post-or-the-option](../part-4-requests/legal-request/open-teams-form.md) · The form opens inside Teams from Clavia's option, and from no tab or pinned post (decided).
- **outside-must-not-hold**: [legal-request.read-channel-ask.r.what-a-reply-must-not-hold](../part-4-requests/legal-request/read-channel-ask.md) · What a reply Clavia posts must never hold (decided; answered: q.legal-request-channel-what-a-reply-must-not-hold).
- **outside-value**: [legal-request.open-slack-form.r.which-templates-are-offered](../part-4-requests/legal-request/open-slack-form.md) · The templates offered are the ones the New Request form offers: every Published template (decided; answered: q.legal-request-channel-which-templates-the-form-offers).
- **read-cap**: [legal-request.open-slack-form.r.which-templates-are-offered](../part-4-requests/legal-request/open-slack-form.md) · The templates offered are the ones the New Request form offers: every Published template (decided; answered: q.legal-request-channel-which-templates-the-form-offers).
- **same-time**: [legal-request.submit-slack-form.r.one-submission-makes-one-request](../part-4-requests/legal-request/submit-slack-form.md) · One submission makes one request, however often it is pressed or delivered (unknown; open: q.legal-request-channel-a-form-submitted-twice).
- **scope**: [legal-request.open-slack-form.r.which-templates-are-offered](../part-4-requests/legal-request/open-slack-form.md) · The templates offered are the ones the New Request form offers: every Published template (decided; answered: q.legal-request-channel-which-templates-the-form-offers).
- **server-check**: [q.legal-request-channel-how-the-run-knows-the-channel-called](../part-4-requests/legal-request/raise-from-channel.md). Open question: The create run's gate refuses a caller who is not signed in, and a channel is not a signed-in person. How does the run know a call really came from the channel, so a browser cannot send source slack and a made-up submitter?
- **time**: n/a, the form is open until the person submits or closes it; Teams closes it, and nothing is kept.
- **who-may**: [legal-request.open-teams-form.r.who-may-use-the-teams-form](../part-4-requests/legal-request/open-teams-form.md) · Who may open and submit the form in Teams (decided).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [legal-intake-settings.connect-teams.r.listens-only-where-connected](../part-9-settings/legal-intake-settings/connect-teams.md) · It listens only while Teams is connected, and says so on Settings when it is not (decided).
- [legal-request.read-channel-ask.r.what-a-reply-must-not-hold](../part-4-requests/legal-request/read-channel-ask.md) · What a reply Clavia posts must never hold (decided; answered: q.legal-request-channel-what-a-reply-must-not-hold).
- [legal-request.open-slack-form.r.which-templates-are-offered](../part-4-requests/legal-request/open-slack-form.md) · The templates offered are the ones the New Request form offers: every Published template (decided; answered: q.legal-request-channel-which-templates-the-form-offers).
- [legal-request.submit-slack-form.r.one-submission-makes-one-request](../part-4-requests/legal-request/submit-slack-form.md) · One submission makes one request, however often it is pressed or delivered (unknown; open: q.legal-request-channel-a-form-submitted-twice).

## 10. Open questions on the way

- [q.legal-request-channel-how-the-run-knows-the-channel-called](../part-4-requests/legal-request/raise-from-channel.md) (one-way door, open): The create run's gate refuses a caller who is not signed in, and a channel is not a signed-in person. How does the run know a call really came from the channel, so a browser cannot send source slack and a made-up submitter? If no answer: wait.
- [q.legal-request-channel-what-a-reply-must-not-hold](../part-4-requests/legal-request/read-channel-ask.md) (one-way door, answered): Clavia's replies go into rooms with other people in them. Besides what the PM already allowed, what must a reply never hold? If no answer: wait.
- [q.legal-request-teams-who-may-use-the-form](../part-4-requests/legal-request/open-teams-form.md) (one-way door, answered): Who may open and submit the request form in Teams? For Slack it is anybody in the connected workspace, matched by address and kept as a name and an address when no user has it (dec.2026-11-21.anybody-in-the-workspace-may-use-the-form). Her Teams words do not say. If no answer: wait.
- [q.legal-request-channel-a-form-submitted-twice](../part-4-requests/legal-request/submit-slack-form.md) (two-way door, open): Slack can deliver one form submission twice, and a person can press twice. How is the second known? If no answer: by Slack's own id for the form view, kept with the request's thread map and checked before the create run is called.
- [q.legal-request-channel-which-templates-the-form-offers](../part-4-requests/legal-request/open-slack-form.md) (two-way door, answered): Start from our template lets the person choose one. Which templates does the Slack form list, and how many? If no answer: the same templates the New Request form in the app lists, all of them, with a search box when there are more than Slack shows at once.
- [q.legal-request-teams-how-a-form-link-opens-the-form](../part-4-requests/legal-request/open-teams-form.md) (two-way door, open): Since 2026-11-30 Clavia offers the Teams form as a link on the word form in a plain message, not a card button. Teams opens its pop-up forms (dialogs) from a card or a deep link. How does the link open the form? If no answer: a Teams deep link that opens Clavia's request form dialog in that conversation, carrying the post or chat.

See also: [the legal-request page](../part-4-requests/legal-request/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
