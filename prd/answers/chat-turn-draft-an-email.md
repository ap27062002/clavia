---
id: book.answer-chat-turn-draft-an-email
kind: generated
title: What happens when someone does this: Draft the email a chat job asks for, as the platform's own email draft beside the chat
status: generated
---

# What happens when: Draft the email a chat job asks for, as the platform's own email draft beside the chat

Action `chat-turn.draft-an-email`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-1-chat/chat-turn/draft-an-email.md](../part-1-chat/chat-turn/draft-an-email.md).

## In short

- **Who may:** Clavia (`actor.clavia`).
- **Started from:** the An email to send the drafted document with kind on Every chat journey that can happen, one row each; the An email to send the redline with kind on Every chat journey that can happen, one row each; the An email written from the last three rounds kind on Every chat journey that can happen, one row each; the The map as an email to the deal team kind on Every chat journey that can happen, one row each; the an email to the other side, ready to edit kind on What the panel beside the chat can be; the action Build a deal review pack from a redline: issues table, deck, memo and email; the action Summarise a contract in a Word document; the action Send a message in a conversation, and get the turn it runs; the action Build the renewal calendar a chat job asks for, beside the chat.
- **Its own rules:** 4 (3 decided, 1 unknown).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Clavia drafts an email inside a chat reply, when a job asks for one. The deal review pack asks for
its email to the other side's contact, and the summary job for an email of the summary to a person the
lawyer names (chat-thread.summarise-a-contract). A follow-up in the chat may ask to email an issues list
(chat-thread.pull-an-issues-list). The email is the platform's own draft, shown beside the chat
(dec.2026-11-19.chat-outputs-are-platform-artifacts). Clavia never sends it.

What the whole pack does stays on chat-thread.build-a-deal-review-pack. Every claim in the email names its
clause, as canvas.open-the-clause-a-chip-cites.r.every-claim-names-the-clause-it-rests-on says for every output.

(from [part-1-chat/chat-turn/draft-an-email.md](../part-1-chat/chat-turn/draft-an-email.md))

## 2. Rules it follows

#### chat-turn.draft-an-email.r.the-packs-email-says-the-high-risk-points-plainly · The pack's email says the high-risk points in plain language and asks for the redline to be attached
**The system shall** write the pack's email with the high-risk points in plain language, saying that the rest are explained in the margin of the redline, and **shall** remind the person to attach the redline from Export, because the email carries no attachment of its own.
- Status: decided.
- Example chat-thread.build-a-deal-review-pack.x.a-pack-is-built-and-opened: Given a redline with nine changes, of which the lawyer has accepted six and rejected one. When she asks for the deal review pack. Then four things are built from the review as it stands: an issues table, a deck, a summary memo and an email to the other side's contact; the memo opens in the editor; the table, the deck and the email wait on their own cards and open in their own surfaces; the deck reads title, where we stand, high risk, medium and low, next steps; the deck's counts and the table's statuses both say six accepted and one rejected, because both were built from the same state; the email gives the high-risk points in plain words, says the rest are in the margin, and reminds her to attach the redline from Export; read back: opening each card afterwards shows the same four, with the same counts.
- Example chat-turn.draft-an-email.x.a-pack-gets-its-email: Given a redline with nine changes, two of them high risk. When she asks for the deal review pack. Then the agent's tool list holds the email tool, switched on, so the pack's email is drafted; the agent drafts an email to the other side's contact; the body gives the two high-risk points in plain words, and says the rest are explained in the margin; it reminds her to attach the redline from Export; read back: opening the email's card later shows the same draft.

#### chat-turn.draft-an-email.r.an-email-is-a-draft-the-person-sends · An email is a draft beside the chat, and only the person sends it
**When** an email is drafted, **the system shall** keep it as the platform's own email draft, which opens beside the chat when its card is pressed, addressed to the other side's contact, where the person edits To, Cc, the subject and the body, and **shall not** send it: it leaves only when the person presses Send.
- Status: unknown; open: q.chat-thread-a-job-email-is-really-sent, q.canvas-what-an-email-a-job-drafts-holds, q.canvas-what-a-reload-keeps, q.chat-turn-where-an-output-is-kept, q.chat-turn-which-chat-shows-the-outputs, q.chat-turn-draft-an-email-when-a-job-email-opens.
- Example chat-turn.draft-an-email.x.the-person-sends-the-email: Given the pack's email, open beside the chat, addressed to the other side's contact. When the lawyer adds a colleague in Cc, changes the subject, and presses Send. Then nothing was sent before she pressed Send; the email goes with her Cc and her subject; read back: the draft beside the chat shows her Cc and her subject.

#### chat-turn.draft-an-email.r.a-summary-is-emailed-to-the-person-named · A summary is emailed to the person the lawyer names
**When** a person asks for a summary to be emailed to a person they name, **the system shall** draft an email to that person with the summary.
- Status: decided; open: q.chat-turn-draft-an-email-what-a-summarys-email-holds.
- Example chat-turn.draft-an-email.x.a-summary-is-emailed: Given a summary of an NDA, written in this conversation. When the lawyer asks for it to be emailed to Priya Shah in Sales. Then the agent's tool list holds the email tool, switched on, so the email is drafted; a draft is made, addressed to Priya Shah, and it carries the summary; nothing is sent by the agent; read back: the draft is addressed to Priya Shah.

#### chat-turn.draft-an-email.r.an-issues-list-can-be-emailed · A follow-up in the chat may ask for an issues list to be emailed, and Clavia drafts the email
**When** a person asks in the chat to email an issues list, **the system shall** draft an email of that list.
- Status: decided; open: q.canvas-what-an-email-a-job-drafts-holds.
- Example chat-turn.draft-an-email.x.an-issues-list-is-emailed: Given an issues list pulled from an NDA, open beside the chat as a table. When the lawyer asks in the chat to email the issues list. Then Clavia drafts an email of the issues list; read back: opening the email's card later shows the same draft.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

Kinds that run this action:

- An email to send the drafted document with (kind.chat-flow.flow-31-an-email-to-send-the-drafted-document-with): the An email to send the drafted document with kind on Every chat journey that can happen, one row each. Home: [kind.chat-flow.flow-31-an-email-to-send-the-drafted-document-with](../part-1-chat/kinds-chat-flow.md).
- An email to send the redline with (kind.chat-flow.flow-51-an-email-to-send-the-redline-with): the An email to send the redline with kind on Every chat journey that can happen, one row each. Home: [kind.chat-flow.flow-51-an-email-to-send-the-redline-with](../part-1-chat/kinds-chat-flow.md).
- An email written from the last three rounds (kind.chat-flow.flow-53-an-email-written-from-the-last-three-rounds): the An email written from the last three rounds kind on Every chat journey that can happen, one row each. Home: [kind.chat-flow.flow-53-an-email-written-from-the-last-three-rounds](../part-1-chat/kinds-chat-flow.md).
- The map as an email to the deal team (kind.chat-flow.flow-54-the-map-as-an-email-to-the-deal-team): the The map as an email to the deal team kind on Every chat journey that can happen, one row each. Home: [kind.chat-flow.flow-54-the-map-as-an-email-to-the-deal-team](../part-1-chat/kinds-chat-flow.md).
- an email to the other side, ready to edit (kind.panel-surface.email): the an email to the other side, ready to edit kind on What the panel beside the chat can be. Home: [kind.panel-surface.email](../part-1-chat/kinds-panel-surface.md).

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **copy**: n/a, an email draft is never copied; a change is made in the same draft.
- **deleted-link**: n/a, it drafts from the review state the pack hands it at that moment (chat-turn.hand-the-review-state-to-the-agent.r.the-agent-is-handed-the-review-state), or from the issues list it is asked to email, and reads nothing later. A review changed or gone afterwards leaves the draft as it was (chat-thread.build-a-deal-review-pack.r.a-pack-stays-as-it-was-built-and-says-nothing-when-the-redline-moves). A summary's email carries the summary as it stands when the email is drafted.
- **empty-input**: n/a, each job that starts it answers its own empty input. The pack's is q.chat-thread-build-a-deal-review-pack-nothing-to-build-from. A summary's email is offered on a summary's reply (chat-thread.summarise-a-contract.r.a-summary-reply-carries-the-summary-and-its-source); one asked for in words with no summary in the conversation is q.chat-turn-draft-an-email-what-a-summarys-email-holds.
- **outside**: [q.chat-thread-a-job-email-is-really-sent](../part-1-chat/chat-thread/00-about.md). Open question: Three jobs end in an email: the deal review pack's to the other side's contact, a summary sent to a named person (R-7.4), and an issues list emailed on (R-8.2). The PRD keeps "Sending email" out of v1 and says the email surface's Send "opens the mail app", and also says "v1 needs real send, post and tag, or clear labels". The platform's own email draft, which the pack's email is (chat-turn.draft-an-email), never sends by itself: its Send goes out only through a mailbox connected to the agent, and it cannot open the person's own mail app. So the first option needs Copy, or a draft of our own. For v1, who sends, and to whom?
- **outside-must-not-hold**: [q.chat-thread-what-a-job-sends-out-must-not-hold](../part-1-chat/chat-thread/00-about.md). Open question: Some jobs can hand words to people outside the app: the deal review pack's email to the other side, a summary or an issues list emailed on, the calendar's deadline email to contract owners, and the inbox's reply posted where an ask came from. What must such an output never hold, and what shape must it keep?
- **outside-value**: [q.chat-thread-a-job-email-is-really-sent](../part-1-chat/chat-thread/00-about.md). Open question: Three jobs end in an email: the deal review pack's to the other side's contact, a summary sent to a named person (R-7.4), and an issues list emailed on (R-8.2). The PRD keeps "Sending email" out of v1 and says the email surface's Send "opens the mail app", and also says "v1 needs real send, post and tag, or clear labels". The platform's own email draft, which the pack's email is (chat-turn.draft-an-email), never sends by itself: its Send goes out only through a mailbox connected to the agent, and it cannot open the person's own mail app. So the first option needs Copy, or a draft of our own. For v1, who sends, and to whom?
- **same-time**: [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) · A chat's box refuses a typed message while the reply runs, and says so (decided).
- **server-check**: [q.chat-thread-a-job-checks-who-may-on-the-server](../part-1-chat/chat-thread/00-about.md). Open question: Each chat job runs for the person who pressed Send, and the PM's answer of 2026-11-18 is that the reads use "the signed-in person's own" permissions everywhere. Must the server check, on every call a job makes, that this person may write in the conversation and may open each thing the job reads, so a call made around the screen is refused too?
- **time**: n/a, nothing turns on a date or a timer; the draft waits until the person sends it.
- **who-may**: [q.chat-thread-who-may-run-a-job](../part-1-chat/chat-thread/00-about.md). Answered question: The PRD's user is "an in-house lawyer or legal ops lead", and the composer that starts every job is open to a requester as well as a lawyer (chat-thread.ask). Who may run the chat jobs — the redline, the pack, an edit, a summary, a memo, an issues list and a comparison?
- **who-receives**: [q.chat-thread-a-job-email-is-really-sent](../part-1-chat/chat-thread/00-about.md). Open question: Three jobs end in an email: the deal review pack's to the other side's contact, a summary sent to a named person (R-7.4), and an issues list emailed on (R-8.2). The PRD keeps "Sending email" out of v1 and says the email surface's Send "opens the mail app", and also says "v1 needs real send, post and tag, or clear labels". The platform's own email draft, which the pack's email is (chat-turn.draft-an-email), never sends by itself: its Send goes out only through a mailbox connected to the agent, and it cannot open the person's own mail app. So the first option needs Copy, or a draft of our own. For v1, who sends, and to whom?

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [chat-turn.hand-the-review-state-to-the-agent.r.the-agent-is-handed-the-review-state](../part-1-chat/chat-turn/hand-the-review-state-to-the-agent.md) · The agent is handed the review state, so all four are built from it (decided).
- [chat-thread.build-a-deal-review-pack.r.a-pack-stays-as-it-was-built-and-says-nothing-when-the-redline-moves](../part-1-chat/chat-thread/build-a-deal-review-pack.md) · A pack is a snapshot: the redline may move afterwards and none of the four changes or warns (decided).
- [chat-thread.summarise-a-contract.r.a-summary-reply-carries-the-summary-and-its-source](../part-1-chat/chat-thread/summarise-a-contract.md) · A summary's reply carries two cards, the summary and the contract it was made from (decided; open: q.chat-thread-summarise-a-contract-the-follow-ups).
- [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) · A chat's box refuses a typed message while the reply runs, and says so (decided).

## 10. Open questions on the way

- [q.canvas-what-a-reload-keeps](../part-1-chat/kinds-panel-surface.md) (one-way door, open): In the shared Chat prototype a reload keeps nothing: accepted and rejected changes, applied proposals, added table columns and done ticks on the inbox all live only in the page, and are gone. What is kept is the shape of stored data, so it waits for you. The six surfaces cannot be built without knowing what they save, which is why this is main. What does a reload keep? If no answer: wait.
- [q.chat-thread-a-job-checks-who-may-on-the-server](../part-1-chat/chat-thread/00-about.md) (one-way door, open): Each chat job runs for the person who pressed Send, and the PM's answer of 2026-11-18 is that the reads use "the signed-in person's own" permissions everywhere. Must the server check, on every call a job makes, that this person may write in the conversation and may open each thing the job reads, so a call made around the screen is refused too? If no answer: wait.
- [q.chat-thread-a-job-email-is-really-sent](../part-1-chat/chat-thread/00-about.md) (one-way door, open): Three jobs end in an email: the deal review pack's to the other side's contact, a summary sent to a named person (R-7.4), and an issues list emailed on (R-8.2). The PRD keeps "Sending email" out of v1 and says the email surface's Send "opens the mail app", and also says "v1 needs real send, post and tag, or clear labels". The platform's own email draft, which the pack's email is (chat-turn.draft-an-email), never sends by itself: its Send goes out only through a mailbox connected to the agent, and it cannot open the person's own mail app. So the first option needs Copy, or a draft of our own. For v1, who sends, and to whom? If no answer: wait.
- [q.chat-thread-what-a-job-sends-out-must-not-hold](../part-1-chat/chat-thread/00-about.md) (one-way door, open): Some jobs can hand words to people outside the app: the deal review pack's email to the other side, a summary or an issues list emailed on, the calendar's deadline email to contract owners, and the inbox's reply posted where an ask came from. What must such an output never hold, and what shape must it keep? If no answer: wait.
- [q.chat-thread-who-may-run-a-job](../part-1-chat/chat-thread/00-about.md) (one-way door, answered): The PRD's user is "an in-house lawyer or legal ops lead", and the composer that starts every job is open to a requester as well as a lawyer (chat-thread.ask). Who may run the chat jobs — the redline, the pack, an edit, a summary, a memo, an issues list and a comparison? If no answer: wait.
- [q.chat-turn-draft-an-email-when-a-job-email-opens](../part-1-chat/chat-turn/draft-an-email.md) (one-way door, open): The PRD says the pack's email waits on its card (R-2.2). It says nothing for the email of a summary or of an issues list, which a follow-up asks for. Does every job's email wait on its card, or does a follow-up's email open by itself beside the chat? (Left open by the book review, finding r3.01.) If no answer: wait.
- [q.chat-turn-where-an-output-is-kept](../part-1-chat/chat-turn/write-a-document.md) (one-way door, open): The platform keeps each output as a record of its own, with a new version each time one is shown beside the chat. These outputs hold a contract's review: its issues, its positions and what was accepted. A reply holds one card today, and a pack makes four, so each reply must also keep the four cards and the record behind each. Who may open an output's record, how long is it kept, and does deleting the conversation erase it? A marked-up document holds more: the contract the person sent in the chat, with every change on it (chat-turn.show-tracked-changes-on-a-document), so the same answer must say where that document is kept. What a reload keeps of the person's own work in a panel is q.canvas-what-a-reload-keeps. The same holds for the renewal calendar and the actionables inbox, whatever they are built as, and the inbox keeps the words of other people's messages. If no answer: wait.
- [q.canvas-what-an-email-a-job-drafts-holds](../part-1-chat/canvas/00-about.md) (two-way door, open): In the shared Chat prototype each email a job drafts has its own subject and a short body: the high-risk points, or the first three when there are none (the pack); up to six issues and "…and N more" (an issues list); four points (a memo); dates in the next 120 days (the calendar). Each ends with the person's first name. When the job does not know the person it is for, To reads "Business owner" with no address, and it starts "Hi there,". Is that what a drafted email holds? If no answer: as the shared Chat prototype does.
- [q.chat-thread-build-a-deal-review-pack-nothing-to-build-from](../part-1-chat/chat-thread/build-a-deal-review-pack.md) (two-way door, answered): In the shared Chat prototype asking for a pack, a deck, a table or a memo when the conversation has no review, or a review with no changes, builds nothing. Each says so in its own words and names what to run first: "There's nothing to build a pack from yet. Run a review or comparison first.", "There's nothing to present yet.", "There's nothing to put in a table yet." and "There's nothing to build from yet." Is that what happens? If no answer: it says there is nothing to build from and names the job to run first, as the shared Chat prototype does.
- [q.chat-thread-summarise-a-contract-the-follow-ups](../part-1-chat/chat-thread/summarise-a-contract.md) (two-way door, open): In the shared Chat prototype the summary's reply offers three questions (when confidentiality ends, whether the other side can assign it, the biggest risks) and emailing it to a named person. Are those the follow-ups? If no answer: as the shared Chat prototype does.
- [q.chat-turn-draft-an-email-what-a-summarys-email-holds](../part-1-chat/chat-turn/draft-an-email.md) (two-way door, open): The PRD says a summary can be emailed to a named person (R-7.4), and says nothing of how. The platform's email draft has To, Cc, Bcc, a subject, a body, and attachments, where an attachment is a file the platform's other tools made. How does the summary go, where does the named person's address come from, and what if the person asks for it with no summary in the conversation? If no answer: the summary's document is attached and the body says what it is; To holds the person's address when the app knows them, and only their name when it does not, for the lawyer to fill in; with no summary, the reply says there is no summary to send yet.
- [q.chat-turn-which-chat-shows-the-outputs](../part-1-chat/chat-turn/show-an-output-beside-the-chat.md) (two-way door, open): The platform's outputs can be shown two ways. Clavia keeps its own chat and shows each output beside it with the platform's one-output viewer, which the app has wrapped and no screen uses yet (fe:components/artifacts.tsx "export function Artifacts({ artifactId, title, onClose, className }"). Or Clavia's chat becomes the platform's own chat, which has its canvas beside it. Which do we build? If no answer: keep Clavia's own chat, and show each output beside it with the platform's one-output viewer.

See also: [the chat-turn page](../part-1-chat/chat-turn/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
