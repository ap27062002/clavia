---
id: book.answer-legal-request-offer-two-ways-to-ask
kind: generated
title: What happens when someone does this: Offer two ways in when somebody asks Clavia to create a request without saying what it is for
status: generated
---

# What happens when: Offer two ways in when somebody asks Clavia to create a request without saying what it is for

Action `legal-request.offer-two-ways-to-ask`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-4-requests/legal-request/offer-two-ways-to-ask.md](../part-4-requests/legal-request/offer-two-ways-to-ask.md).

## In short

- **Who may:** Channel (`actor.channel`).
- **Started from:** the action Read a channel ask, say what it is, and wait for the person to let it stand.
- **Its own rules:** 9 (9 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Not built yet (`ours: no-code-yet`). Somebody in Slack asks Clavia to create a request and says
nothing about what it is for. The reading (legal-request.read-channel-ask) hands it here. Clavia
replies in the thread with two options: type the details in the conversation, or fill in the
request form. Typed details are taken as the ask and go to the reading. The form option opens the
Slack request form (legal-request.open-slack-form). An ask that already says what is needed skips
this step, and a bare tag of Clavia with no words is asked what the person needs instead
(dec.2026-11-21.a-bare-tag-is-asked-what-it-needs). Nothing is written in the app.

For Slack, this is what the 2026-11-21 request's first section gives. Her Teams request of 2026-11-25 asks the
same in Teams (legal-request.offer-two-ways-to-ask.r.the-same-two-ways-in-teams); mail has its own
ask for details (legal-request.ask-for-mail-details).

(from [part-4-requests/legal-request/offer-two-ways-to-ask.md](../part-4-requests/legal-request/offer-two-ways-to-ask.md))

## 2. Rules it follows

#### legal-request.offer-two-ways-to-ask.r.offers-two-ways · An ask to create a request with no subject gets two options
**When** somebody asks Clavia in Slack to create a request without saying what it is for, **the system shall** reply in the thread with two options: type the details in the conversation, or fill in the request form.
- Status: decided.
- Example legal-request.offer-two-ways-to-ask.x.priya-asks-for-a-request: Given Slack is connected, and the app is in #deal-acme. When Priya writes "@Clavia create a request" in #deal-acme. Then Clavia replies in the thread with one plain message naming both ways, telling it here or filling in the form, with the form as a link in the sentence and no button; nothing is raised; read back: the Intake list shows no new request, and the thread holds one reply from Clavia.

#### legal-request.offer-two-ways-to-ask.r.typed-details-are-the-ask · Details typed after the options are taken as the ask
**When** the person answers the two options by typing the details in the thread, **the system shall** take that message as the ask and hand it to legal-request.read-channel-ask.
- Status: decided.
- Example legal-request.offer-two-ways-to-ask.x.priya-types-the-details: Given Clavia offered Priya the two options in #deal-acme. When Priya replies "an NDA with Acme, mutual, by Friday". Then her message is handed to the reading as her ask; Clavia replies with what it read and asks whether to raise it; read back: the thread shows the reading, and the Intake list still shows no request until Priya confirms.

#### legal-request.offer-two-ways-to-ask.r.an-ask-that-says-what-it-needs-skips-the-options · An ask that already says what is needed goes straight to the reading
**When** the first message that asks Clavia to create a request already says what is needed, **the system shall** offer no options and go straight to the reading.
- Status: decided.
- Example legal-request.offer-two-ways-to-ask.x.omar-says-what-he-needs: Given Slack is connected. When Omar writes "@Clavia create a request to review the Globex MSA". Then no options are offered; Clavia replies with what it read, asking first for what a contract request still lacks (legal-request.ask-for-missing-details); read back: the thread holds Clavia's reply and no two options.

#### legal-request.offer-two-ways-to-ask.r.the-form-option-opens-the-form · The form option opens the Slack request form
**When** the person picks the form option, in Slack by following the form link in Clavia's sentence, **the system shall** open the Slack request form through legal-request.open-slack-form, carrying the thread the two options were offered in, so the request it makes answers in that thread and stays joined to it.
- Status: decided.
- Example legal-request.offer-two-ways-to-ask.x.priya-picks-the-form: Given Clavia offered Priya the two options in #deal-acme. When Priya follows the form link in Clavia's sentence. Then the Slack request form opens for Priya, asking what she needs; read back: the form shows the two choices, Ask legal a question and Get a contract drafted or reviewed; once she submits it, the request-created message is in the #deal-acme thread, not in her direct message with Clavia.

#### legal-request.offer-two-ways-to-ask.r.what-counts-as-asking-to-create · What counts as asking to create a request with no subject
**When** a message tags Clavia, **the system shall** treat it as an ask to create a request with no subject when it asks for a request and names no counterparty, document, kind of agreement or question, so "create a request" or "I need legal" gets the two options, and **shall** read anything else as an ask in the usual way, so "I want to create an NDA", which names a kind of agreement, is read as an agreement and asked for what is missing (legal-request.ask-for-missing-details.r.asks-for-what-is-missing); a tag with no other words gets no options and is asked what the person needs (legal-request.offer-two-ways-to-ask.r.a-bare-tag).
- Status: decided; answered: q.legal-request-channel-what-counts-as-asking-to-create.
- Example legal-request.offer-two-ways-to-ask.x.priya-asks-for-a-request: Given Slack is connected, and the app is in #deal-acme. When Priya writes "@Clavia create a request" in #deal-acme. Then Clavia replies in the thread with one plain message naming both ways, telling it here or filling in the form, with the form as a link in the sentence and no button; nothing is raised; read back: the Intake list shows no new request, and the thread holds one reply from Clavia.
- Example legal-request.offer-two-ways-to-ask.x.omar-says-what-he-needs: Given Slack is connected. When Omar writes "@Clavia create a request to review the Globex MSA". Then no options are offered; Clavia replies with what it read, asking first for what a contract request still lacks (legal-request.ask-for-missing-details); read back: the thread holds Clavia's reply and no two options.
- Example legal-request.offer-two-ways-to-ask.x.priya-wants-to-create-an-nda: Given Slack is connected, and the app is in #deal-acme. When Priya writes "@Clavia I want to create an NDA". Then no options are offered; Clavia asks who the NDA is with, whose paper it is on and whether there is a due date; read back: the thread holds that one ask and not the two options, and the Intake list shows no new request.

#### legal-request.offer-two-ways-to-ask.r.a-bare-tag · A tag of Clavia with no other words is asked what the person needs
**When** a bare tag of Clavia arrives with no other words, **the system shall not** offer the two options, and **shall** leave it to the reading's question of what the person needs from legal (legal-request.read-channel-ask.r.an-ask-with-no-words-is-asked-what-it-needs).
- Status: decided; answered: q.legal-request-channel-a-bare-tag-of-clavia.
- Example legal-request.offer-two-ways-to-ask.x.priya-only-tags-clavia: Given Slack is connected, and the app is in #deal-acme. When Priya writes only "@Clavia" in #deal-acme. Then Clavia replies in the thread asking what Priya needs from legal, with no options, and reads her next line as the ask; read back: the Intake list shows no new request, and the thread holds one reply from Clavia with no buttons.

#### legal-request.offer-two-ways-to-ask.r.whoever-picks-becomes-the-asker · Whoever picks one of the two options becomes the asker
**When** somebody other than the person who asked types details or picks the form under the two options, **the system shall** take their pick, and **shall** make them the asker from then on, so they are the one who may let the reading stand (legal-request.raise-from-channel.r.who-may-let-it-stand) and the form's submitter.
- Status: decided; answered: q.legal-request-channel-who-may-pick-an-option.
- Example legal-request.offer-two-ways-to-ask.x.ken-picks-for-priya: Given Clavia offered Priya the two options in #deal-acme. When Ken, who did not ask, replies "a DPA with Acme". Then Ken's line is read as the ask, and Ken is the asker from then on; read back: the thread shows Clavia's reading of Ken's words, waiting on Ken to let it stand.
- Example legal-request.offer-two-ways-to-ask.x.priya-types-the-details: Given Clavia offered Priya the two options in #deal-acme. When Priya replies "an NDA with Acme, mutual, by Friday". Then her message is handed to the reading as her ask; Clavia replies with what it read and asks whether to raise it; read back: the thread shows the reading, and the Intake list still shows no request until Priya confirms.

#### legal-request.offer-two-ways-to-ask.r.options-nobody-picks · Options nobody picks leave nothing raised
**While** nobody has picked one of the two options, **the system shall** raise nothing, and **shall** treat a pick after the seven days of legal-request.answer-channel-ask.r.a-few-days-then-cold as a fresh ask.
- Status: decided; answered: q.legal-request-channel-options-nobody-picks.
- Example legal-request.offer-two-ways-to-ask.x.priya-comes-back-later: Given Clavia offered Priya the two options on Monday, and nobody answered; the window is seven days. When Priya replies with the details twelve days later. Then her line is read as a fresh ask; read back: the Intake list shows nothing raised in the twelve days between.

#### legal-request.offer-two-ways-to-ask.r.the-same-two-ways-in-teams · In Teams, an ask to create a request with no subject gets the same two options
**When** somebody asks Clavia in Teams, in a channel or a chat, to create a request without saying what it is for, **the system shall** reply with one plain message, with no card and no button, offering the two ways, type the details in the conversation or open the request form, with the word form as the link that opens it; **shall** take their next message as the ask when they type; **shall** open the Teams request form (legal-request.open-teams-form) when they pick the form, carrying the post or chat the options were offered in, so the request it makes answers there and stays joined to it; and **shall** go straight to the reading when the first message already says what they need.
- Status: decided.
- Example legal-request.offer-two-ways-to-ask.x.omar-asks-in-teams: Given Teams is connected, and Omar is in the channel Partnerships. When Omar writes "@Clavia can you create a request for me?" in Partnerships, and then replies "Review the Halcyon NDA, it is theirs, no due date". Then Clavia replies to his post with one plain message naming the two ways, with the word form as the link and no button; his reply is taken as the ask and goes to the reading, which shows its plain confirm; read back: the Intake list shows no new request until Omar replies yes.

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
- **empty-input**: [legal-request.offer-two-ways-to-ask.r.what-counts-as-asking-to-create](../part-4-requests/legal-request/offer-two-ways-to-ask.md) · What counts as asking to create a request with no subject (decided; answered: q.legal-request-channel-what-counts-as-asking-to-create).
- **outside**: [legal-request.offer-two-ways-to-ask.r.offers-two-ways](../part-4-requests/legal-request/offer-two-ways-to-ask.md) · An ask to create a request with no subject gets two options (decided).
- **outside-must-not-hold**: [legal-request.read-channel-ask.r.what-a-reply-must-not-hold](../part-4-requests/legal-request/read-channel-ask.md) · What a reply Clavia posts must never hold (decided; answered: q.legal-request-channel-what-a-reply-must-not-hold).
- **outside-value**: [legal-request.offer-two-ways-to-ask.r.offers-two-ways](../part-4-requests/legal-request/offer-two-ways-to-ask.md) · An ask to create a request with no subject gets two options (decided).
- **read-cap**: n/a, it reads one message, never a list.
- **same-time**: [legal-request.notice-channel-ask.r.a-second-delivery-does-nothing](../part-4-requests/legal-request/notice-channel-ask.md) · The same message delivered twice is noticed once (unknown; open: q.legal-request-channel-a-second-delivery).
- **server-check**: n/a, started only by the reading inside the channel connection; nobody calls it from a browser.
- **time**: [legal-request.offer-two-ways-to-ask.r.options-nobody-picks](../part-4-requests/legal-request/offer-two-ways-to-ask.md) · Options nobody picks leave nothing raised (decided; answered: q.legal-request-channel-options-nobody-picks).
- **who-may**: [legal-request.offer-two-ways-to-ask.r.whoever-picks-becomes-the-asker](../part-4-requests/legal-request/offer-two-ways-to-ask.md) · Whoever picks one of the two options becomes the asker (decided; answered: q.legal-request-channel-who-may-pick-an-option).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [legal-intake-settings.connect-slack.r.listens-only-where-connected](../part-9-settings/legal-intake-settings/connect-slack.md) · It listens only on a connected workspace or mailbox, and says so on Settings when one is not (conflict; open: q.legal-intake-settings-where-channels-are-connected).
- [legal-request.read-channel-ask.r.what-a-reply-must-not-hold](../part-4-requests/legal-request/read-channel-ask.md) · What a reply Clavia posts must never hold (decided; answered: q.legal-request-channel-what-a-reply-must-not-hold).
- [legal-request.notice-channel-ask.r.a-second-delivery-does-nothing](../part-4-requests/legal-request/notice-channel-ask.md) · The same message delivered twice is noticed once (unknown; open: q.legal-request-channel-a-second-delivery).

## 10. Open questions on the way

- [q.legal-intake-settings-where-channels-are-connected](../part-9-settings/legal-intake-settings/connect-slack.md) (one-way door, open): Where does a legal admin connect Slack and Gmail now, and who sees it? On 2026-11-20 you chose a Channels tab of its own in Settings, gated to a Legal Admin. The design shared on 2026-11-21 puts it under Deployments in the account menu, beside Settings, and draws it for everyone. Underneath, connecting needs the right to deploy Clavia and to make connections on the platform. If no answer: wait.
- [q.legal-request-channel-a-bare-tag-of-clavia](../part-4-requests/legal-request/offer-two-ways-to-ask.md) (one-way door, answered): Two of your answers of 2026-11-21 meet on a message that only tags Clavia, with no other words. One says a bare tag of Clavia gets the two options (type the details, or fill in the form). The other says a tag with no words, only a file, or only the tag gets asked what the person needs from legal, and Clavia reads their next line. Which does a bare tag get? If no answer: wait.
- [q.legal-request-channel-what-a-reply-must-not-hold](../part-4-requests/legal-request/read-channel-ask.md) (one-way door, answered): Clavia's replies go into rooms with other people in them. Besides what the PM already allowed, what must a reply never hold? If no answer: wait.
- [q.legal-request-channel-a-second-delivery](../part-4-requests/legal-request/notice-channel-ask.md) (two-way door, open): A channel can deliver the same message twice, and nothing on the platform drops the second one. How is the second delivery known? If no answer: by the message's own id from the channel (Slack's event id, the Teams message id, the mail's message id), checked before anything is read or sent.
- [q.legal-request-channel-options-nobody-picks](../part-4-requests/legal-request/offer-two-ways-to-ask.md) (two-way door, answered): Clavia offers the two options and nobody picks one. How long do they stay open? If no answer: the same few days as an answered ask, after which a reply starts a fresh ask.
- [q.legal-request-channel-what-counts-as-asking-to-create](../part-4-requests/legal-request/offer-two-ways-to-ask.md) (two-way door, answered): Somebody tags Clavia asking for a request. When does that count as saying nothing about what it is for, so the two options are offered, rather than an ask to read? If no answer: it asks for a request and names no counterparty, document or question, so "create a request" or "I need legal" gets the options; a bare tag of Clavia with no other words gets the options too.
- [q.legal-request-channel-who-may-pick-an-option](../part-4-requests/legal-request/offer-two-ways-to-ask.md) (two-way door, answered): Clavia offers the two options in a channel thread, and somebody other than the person who asked types details or presses Fill in the request form. Is that taken? If no answer: no: only the person who asked may pick, as only they may confirm, and anybody else is told so.

See also: [the legal-request page](../part-4-requests/legal-request/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
