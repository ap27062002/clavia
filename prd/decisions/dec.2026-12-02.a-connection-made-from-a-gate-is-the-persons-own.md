---
id: dec.2026-12-02.a-connection-made-from-a-gate-is-the-persons-own
kind: decision
title: A connection made from a gate is the person's own, and every later read goes through their own
status: agreed
---

# A connection made from a gate is the person's own, and every later read goes through their own

## 1. Question
The connector gate in the chat asks for a provider to be connected, and her section 2 says that once
it is, the connection holds for the whole workspace and every later chat. Who may make one — anybody
who hits the gate, or only an administrator — and whose account are the reads made with afterwards?

## 2. Choice

```decision
id: dec.2026-12-02.a-connection-made-from-a-gate-is-the-persons-own
question: Who may connect a provider from a gate, and whose account is read with afterwards?
options: [anybody who hits the gate may connect, and reads go through the account that connected | only an administrator may connect, and everybody else is told to ask one | anybody may connect, but each person connects their own account and reads go through their own (recommended)]
chosen: anybody may connect, but each person connects their own account and reads go through their own
reason: Apoorva Ankit answered on 2026-12-02, the option the book recommended: pm:answers.md "that is a user level connection and should be done by user only". It agrees with what Settings had already settled on 2026-11-16, in Harshal Kotti's answer: pm:answers.md "each signed-in person connects only their own SharePoint from Connectors"
door: one-way
decided_by: Apoorva Ankit
date: 2026-12-02
answers: [q.chat-asks-gate-who-may-connect-a-provider]
changes: [chat-turn.gate-a-source.r.a-connection-made-from-a-gate-is-the-persons-own, chat-turn.gate-a-source.r.a-connection-holds-for-the-whole-workspace-and-every-later-chat, chat-turn.gate-a-source.k.who-may]
may_change_if: a provider turns out to allow only one connection per organisation
```

## 3. Why

**This one went with what the book recommended**, so nothing had to be weighed against a
recommendation. What it does do is narrow her own PRD, and that is written where a reader will meet
it.

**What it narrows, in her words.** Her section 2 says a connection
`pm:request-2026-12-02-chat-flows.md "once connected, the connection holds for the whole workspace and every later chat, so a second link on the same provider is read straight away with no message"`.
Her answer keeps the second half of that and drops the first. A person who has connected meets no
further gate for that provider, in that conversation or any later one of their own; but the
connection is theirs, so the next colleague to hit a gate for the same provider gets their own gate
and connects their own account. chat-turn.gate-a-source.r.a-connection-holds-for-the-whole-workspace-and-every-later-chat
now says exactly that, with both quotes on it, so the narrowing is visible on the rule rather than
only here.

**What it costs, and why that is the point.** Where one administrator's connection would have served
everybody, each person now has to connect once for each provider they read through, which is a gate
more often. In exchange nobody's reads run on somebody else's access, which is the thing a
workspace-wide connection quietly gives away.

**It agrees with Settings, which had already decided it for a person-level provider.** On 2026-11-16
Harshal Kotti settled the Connectors tab: each signed-in person connects only their own SharePoint,
and nobody connects the organisation's connectors there
(q.settings-app-who-may-connect, q.settings-app-connectors-what-each-row-shows). So the gate in the
chat and the tab in Settings now say one thing about a provider that belongs to a person.

**One-way, because it decides whose access a read runs on.** A connection made once for everybody,
and read with for months, cannot be unpicked by a later rule: the reads it made have already
happened. So it is hers and not an agent's.

**What this decision does not settle.** Which record holds the connection, for each provider these
flows read, is still q.chat-asks-gate-where-a-connection-is-stored, a two-way door for engineering,
and its recommended option says one record per provider per workspace, which this answer now argues
against: whoever answers it should read this decision first. What happens when the person presses the
gate's button, and whether the flow resumes by itself, is q.chat-asks-gate-connect-opens-a-sign-in.
And this decision speaks only about a connection made from a gate in the chat: which providers belong
to the organisation rather than to a person is Settings' own answer on the Connectors tab, and is
untouched here.
