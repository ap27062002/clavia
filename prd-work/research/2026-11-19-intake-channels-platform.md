---
who: an agent for Saumya Pandey (engineering lead), read only
date: 2026-11-19
kind: research
feature: feat.intake-channels
---

# What the platform gives for Slack, Teams, Outlook and Gmail

**Read:** the platform's backend repo (the connector folders for Slack, Microsoft Teams, Microsoft
Outlook, Gmail and Azure Bot, and the AI agent trigger templates) and the platform's frontend repo
(the agent deployment drawer). Read only. Nothing was run.

**Not a source for the book.** These repos are not in this one, so the book never quotes them. Each
fact a rule needs is a question on the action page, with the platform's way as the recommended
option. The question ids are in the last column.

## Slack

| fact | question |
|---|---|
| A connection is an OAuth app that sets up a bot. A token connection needs a bot token and a user token. | q.legal-request-channel-where-each-channel-is-connected |
| There is one message trigger: a webhook for every new message in a channel. There is no trigger for a mention, a direct message or one channel. Those are filters on the event's fields. | q.legal-request-channel-how-a-mention-is-noticed |
| The event gives the team id, the channel, the message time (`ts`), the thread time (`thread_ts`), the sender's Slack id, the channel type and an event id. | q.legal-request-channel-what-the-thread-link-holds |
| Nothing handles Slack's redelivery of an event, and nothing checks Slack's request signature. A second delivery would most likely start a second run. | q.legal-request-channel-a-second-delivery |
| A reply in a thread is a post with the thread time. Channel members can be listed. A Slack user id can be looked up for its email. | q.legal-request-channel-how-the-sender-is-matched |
| An AI agent can be deployed to Slack. Its trigger answers every new message from a person, finds the sender's email, and replies in the thread. It does not check for a mention. | q.legal-request-channel-which-agent-reads-and-answers |

## Microsoft Teams

| fact | question |
|---|---|
| A connection is an app for the whole organization (client id and secret), or each person's own (delegated). | q.legal-request-channel-where-each-channel-is-connected |
| Triggers are Graph webhooks for a new channel or chat message, or polling every 30 (unit not stated). There is no trigger for a mention of the app. A webhook event holds only ids, so the message must be fetched. | q.legal-request-channel-how-a-mention-is-noticed |
| A reply to a channel message exists. Channel members can be listed, with their email. | q.legal-request-channel-how-the-sender-is-matched |
| An agent deployed to Teams goes through a separate Azure Bot connection. Its send takes a conversation and has no reply-to-message input. | q.legal-request-channel-which-agent-reads-and-answers |

## Outlook

| fact | question |
|---|---|
| A connection is one person's own (`/me`) or an app that can read any mailbox (`/users/<mailbox>`). | q.legal-request-channel-which-mailbox-listens |
| A new-mail webhook exists, with a renewal of its subscription and a "missed" event. Polling exists too. | q.legal-request-channel-how-mail-arrives |
| Reply and reply-all keep the mail in its conversation. Each mail has a conversation id. | q.legal-request-channel-what-the-thread-link-holds |
| An AI agent can be deployed on a new-mail trigger. Its saved send makes a new mail, not a reply. | q.legal-request-channel-which-agent-reads-and-answers |

## Gmail

| fact | question |
|---|---|
| A connection is OAuth (one person) or a service account. | q.legal-request-channel-which-mailbox-listens |
| New mail is polled (default 5, unit not stated), or pushed through Pub/Sub with only an address and a history id. | q.legal-request-channel-how-mail-arrives |
| Reply in thread exists, and keeps the thread id. | q.legal-request-channel-what-the-thread-link-holds |
| An AI agent can be deployed on a new-mail look, and replies in the thread. | q.legal-request-channel-which-agent-reads-and-answers |

## Not found

- No rate limits, retries or dedup keys in any of the four connector folders.
- No list of "who is in this mail thread" beyond its To and Cc lines.
