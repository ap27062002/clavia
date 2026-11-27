---
who: Nishtha Sharma
date: 2026-11-25
kind: request
part: part-4-requests
feature: feat.intake-channels
source: a document she shared in chat, "teams-functional-prd.md" (Clavia in Microsoft Teams — Functional PRD), with its prototype https://claude.ai/artifact/G1Vx4rn4kBWB7QaQ1zdPKY (saved as prototype/teams-v1/teams.html)
authority: Nishtha Sharma is a PM for Intake part 2 (said in chat 2026-11-21, "consider me as PM"). Her words decide what is new here. **Where this document contradicts what she decided before (2026-11-21 to 2026-11-23, for Slack and for every channel), the earlier decision wins and this document's line is not taken** (said in chat 2026-11-25: "in case of contradictions use previous version which I gave before and not the teams one"). Where the Teams prototype disagrees with what she typed, what she typed wins; the prototype is the reference only for how forms, cards and messages look
---

# Request: Clavia in Microsoft Teams

The document, word for word, as she shared it:

# Clavia in Microsoft Teams — Functional PRD

Prototype: https://claude.ai/artifact/G1Vx4rn4kBWB7QaQ1zdPKY

**This document is in addition to the Teams PRD uploaded earlier.** It doesn't repeat what's already there: tagging @Clavia in a channel or chat, the same reading and confirming flow as Slack, matching the sender by email, and connecting Teams. Everything below adds to that.

It describes the other ways people reach Clavia in Teams, and the intake flows. In the examples, [Requester] is the person who raised the request, [Lawyer] is the person it's assigned to, and RQ-#### is the request number.

---

## 1. Scope

**In this version**
- Intake from Teams: questions and requests to legal.
- Updates to the requester in Teams for everything on their requester view.
- Replies from the requester going back to the request.
- Tagging the requester and others from a request's Activity.

**Not in this version**
- Editing a request from Teams after it's submitted.
- Per-person notification settings in Teams.

---

## 2. Ways in

In addition to tagging @Clavia (in the PRD uploaded earlier), people can reach Clavia in Teams in two more ways:

1. **A 1:1 chat with Clavia.** When the chat opens, Teams shows Clavia's prompt starters instead of a welcome message. Each one fills in a first message the person can send:
   - Ask a legal question
   - Get a contract reviewed
   - Check on my requests
2. **The Request legal tab** in the Legal requests channel. It opens the request form. A post pinned in that channel also links to the form.

---

## 3. Asking Clavia to create a request

- When someone asks Clavia to create a request without saying what it's for, Clavia replies with two options:
  - type the details in the conversation;
  - open the request form.
- If they type the details, Clavia takes their next message as the request.
- If the first message already says what they need, Clavia goes straight to reading it.

---

## 4. Request form

- The form opens inside Teams.
- It starts by asking what the person needs. There are two choices.

**Ask legal a question**
- Details: required.
- Due date: optional.
- Attachment: optional.
- The title is generated from the details.
- The full details become the request's details and its AI summary.

**Get a contract drafted or reviewed**
- Required:
  - title;
  - start from our template (choose one) or their paper (upload it);
  - counterparty name.
- Optional: due date, counterparty address, details.
- These are the same fields as New Request in the app.

**Uploading files**
- The person can attach files.

**Submitting**
- Submitting raises the request straight away. The form doesn't need the confirm card in section 5.
- Uploaded files become the request's documents.
- A chosen template becomes the request's first draft.
- If no due date is given, the request has none, and legal sets it later.

---

## 5. The confirm card

- **When it appears:** only when the person gives the details in a message, in a channel or a chat.
- **When it doesn't:** when the person fills in the request form. Submitting the form raises the request straight away.
- The confirmation is a card with:
  - what it will raise: the title, the type and the details it read;
  - two actions: **Raise request** and **Not now**.
- **Not now:** nothing is raised.
- A question Clavia can't answer is also raised only after the person confirms.

---

## 6. Request created

- Clavia posts a standard "request created" card:
  - in a channel, as a reply to the post;
  - in a 1:1 chat, in the chat itself;
  - from the form, in the person's 1:1 chat with Clavia.
- The card shows the request number and its key details, and links to the request's requester view in Clavia.
- It's the only card in the conversation with an action on it.
- In a 1:1 chat, the card and any reply to it stay joined to the request.

**No editing after submission**
- A request can't be edited from Teams once it's submitted.
- If the person edits their original post, the request doesn't change. Clavia sends them a private note saying the request is already with legal, and to reply with anything new.

---

## 7. Updates to the requester

- Every update that appears on the request's requester view in Clavia is sent to the requester in Teams:
  - in a channel, as a reply to the request's post;
  - in a 1:1 chat, in the chat itself, naming the request.
- Nothing that isn't on the requester view is sent. Internal notes and internal steps stay in the app.
- Examples of updates. This list isn't complete: anything else that appears on the requester view, now or later, is sent too.
  - the request being picked up;
  - the request moving forward;
  - messages and questions from legal;
  - documents and new versions legal shares, with the file attached;
  - the request being completed or cancelled.
- Each update is one line saying what happened, plus at most one plain sentence.

**Activity feed**
- Anything Clavia sends a person directly also appears in their Teams Activity feed, with a badge.
- When someone @-mentions a person in a conversation, it also appears in that person's Activity feed.

---

## 8. The requester answers

- The requester answers by replying to the request's post.
- In a 1:1 chat there are no threads, so the requester uses Teams' Reply on one of Clavia's messages about the request. The reply goes to that message's request.
- The reply lands on the request's Activity, marked as from Teams. Clavia confirms in the conversation that it was passed on.
- **Files in a reply:** added to the request. If a file is a new version of one of the request's documents, it's added as the next version of that document.
- **Asking for an update:** Clavia replies with who has the request and its status. Nothing is added to the request.
- **Someone other than the requester replies:** it goes to the request as coming from them, and Clavia's note to them is a message only they can see.

---

## 9. Tagging in a request's Activity

Anyone on the legal or deal team can tag people in a comment on a request's Activity.

**Tagging the requester**
- Every request has an **@Requester** tag.
- @Requester works even when the requester has no account in the app.
- When the requester does have an account, tagging them by name works exactly the same as @Requester.
- Either way, the message goes to the request's Teams conversation:
  - the replies to the request's post;
  - or, for a 1:1 chat, the requester's chat with Clavia.
- The message also appears on the requester view.
- Attachments on the comment go with it.
- Legal can tag the requester at any stage of the request.
- The request's **Message [Requester]** action does the same as tagging the requester.

**Tagging other people in the same comment**
- Only people who use the app can be tagged.
- Everyone tagged in a comment that also tags the requester is tagged in the same Teams message.
- Each person is matched in Teams by the email they log in to the app with.
- Someone tagged who isn't in the conversation is tagged anyway.
- If a tagged person can't be found in Teams, their name is written in the message without a tag.

**Comments that don't tag the requester**
- These stay entirely in the app. Nothing goes to Teams, even if the comment tags other people.

---

## 10. What Clavia shares in Teams

- Confidential information never leaves the app. This applies in channels and in 1:1 chats with Clavia.
- In Teams, Clavia replies only with information everyone can see:
  - what's on the request's requester view;
  - answers from publicly available sources.
- If an answer needs information that's restricted to certain roles, or isn't public, Clavia doesn't share it in Teams. Instead, it replies: "This includes information that not everyone has permission to see. Open it in Clavia." with a link to the answer in Clavia.
- In Clavia, the person sees only what their permissions allow.

---

## Where this document contradicts an earlier decision (the earlier decision wins)

By her ruling of 2026-11-25 these lines of the document are **not taken**; the book keeps what it
already says, for Teams as for every channel:

| this document says | what stands instead |
|---|---|
| §7: updates include "documents and new versions legal shares, with the file attached" | a shared document posts no update, and no file leaves the app (dec.2026-11-23.a-shared-document-posts-no-update) |
| §8: "Files in a reply: added to the request", and a new version is added as the next version | Clavia asks the person who posted it whether to add it, and asks before making it a next version (dec.2026-11-21.clavia-asks-before-adding-a-thread-file, dec.2026-11-21.clavia-asks-before-filing-a-next-version, dec.2026-11-21.whoever-posts-a-thread-file-is-asked-about-it) |
| §8: someone other than the requester "goes to the request as coming from them" | their words do not count unless legal adds them to the deal team (dec.2026-11-21.another-writer-is-offered-to-the-deal-team, dec.2026-11-21.only-legal-acts-on-the-deal-team-pop-up) |
| §9: "Anyone on the legal or deal team can tag people" | only legal comments; a non-legal deal-team member sends no comment from Clavia (dec.2026-11-23.a-deal-team-member-who-is-not-legal-writes-no-comment) |
| §9: "Attachments on the comment go with it." | a comment carries no document, and Attach is gone (dec.2026-11-23.a-comment-carries-no-document) |
| §10: "answers from publicly available sources", and anything restricted or not public is held back | about an intake request, only what the requester view shows; legal's internal comments and documents never reach the asker; general questions (playbooks, signed contracts) are answered with nothing checked; the rule covers Teams (dec.2026-11-23.internal-notes-and-documents-never-reach-the-asker, dec.2026-11-23.the-sharing-rule-covers-every-channel-and-mailbox; request-2026-11-23-what-clavia-shares-in-slack.md, revised) |

The decision ids above are checked against prd/decisions/ when the book is written; any that is
named differently there is the same decision under its book id.

Its other lines repeat what the book already holds for every channel (the two options, the form's
fields, the confirm card, the request-created card, updates, the requester answering, asking for an
update, tagging the requester), now said for Teams, and are taken.

## Taken out the same day: the Request legal tab

The PM's words, as given:

maybe just remove the teams tab workflow for creating request. It is getting confusing.

### The plain reading

The "Request legal" tab, and the pinned post that links to the form (§2, item 2), are no longer a
Teams way in. The request form in Teams stays; it opens from Clavia's two options. Before this, she
had said the channel is the organisation's to choose and the tab, post and pin are the Teams admin's
to add (prd-work/pm/answers.md, q.legal-intake-settings-how-many-teams-channels-and-the-pinned-post);
with the tab gone, none of that is the product's.

Asked in chat the same day what becomes of her earlier answer that every message in legal's own
Teams channel gets a "was this for legal?" reply (q.legal-request-teams-a-message-in-the-legal-requests-channel),
she chose "Drop it, tag only": in Teams a channel message is an ask only when it tags Clavia. The
Teams ways in are the mention and the 1:1 chat with Clavia; Teams has no channel of legal's own.

## Put back the same day: legal's own channel in Teams, on Slack's rules

The PM's words, as given:

okay then keep the same legal reuest thing in teams too with slack rules applied for how many can be created and all of that

### The plain reading

This takes back "Drop it, tag only" above. Teams has a channel of legal's own exactly as Slack does:
exactly one channel, named by a Legal Admin when Teams is connected
(as pm:answers.md q.legal-request-channel-which-is-legals-own for Slack); no tag is needed there;
every message there starts a reply from Clavia asking only whether it was for legal, and nothing is
raised until somebody says yes (as Slack's feat.intake-channels.scope.legals-own-channel-is-asked-about).
Slack has no tab, pinned post or bookmark for it, so neither does Teams: the Request legal tab and
the pinned post stay out. The Teams ways in are a mention of Clavia, legal's own Teams channel, and
the 1:1 chat with Clavia.
