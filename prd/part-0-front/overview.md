---
id: book.overview
kind: front
title: What Legal Brain is
status: draft
---

# What Legal Brain is

## In one paragraph
Legal Brain is the legal team's front door and workbench. Anyone in the company asks legal for something from wherever they already work — Slack, Teams, Outlook, Salesforce, or Legal Brain itself — and every ask becomes one tracked **request** with an owner, a due date and a status. Clavia, the product's AI, does the first pass on each one: it reads the ask, fills in the details, chases the ones still missing, routes it to the right person and often drafts the first document. Legal works the request on its own page, and the person who asked follows it on a page of their own that needs no seat.

Two lines of that paragraph are promises the code has still to keep: an ask raised in the conversation is not stored anywhere yet, and the drafts on a request wait on file storage. Both are written where they belong, on the feature pages of part-4-requests, rather than smoothed over here.

## The main flow
An ask arrives on a **channel** and becomes a **request**; a **routing rule** decides who owns it, how much Clavia does alone and the soonest it may be due; legal works it through its **activity** thread and its **documents**; and the person who asked watches it on the **requester view**.

```mermaid
flowchart LR
  ask[Ask on a channel] --> request[Request]
  rule[Routing rule] --> request
  request --> activity[Activity thread]
  request --> doc[Request document]
  doc --> version[Document version]
  request --> portal[Requester view]
```

## Features
| feature | one line | depth | in or out |
|---|---|---|---|
| feat.intake-list | find the request you need among all of them | medium | in |
| feat.intake-submit | turn an ask into a tracked request, in a conversation or on a form | full | in |
| feat.intake-triage | decide who owns a request and chase what is missing | full | in |
| feat.intake-work | move a request along and keep everyone told | full | in |
| feat.intake-requester-view | show the person who asked where their request stands | medium | in |
| feat.intake-documents | keep the request's drafts and their versions | small | out |

The full list, with the parts left out, is on [features.md](features.md).

## What it is not
| not doing | reason |
|---|---|
| a request's documents and their versions | out of scope this run: upload, Email with Outlook and Open in Word are all messages with nothing behind them |
| routing rules and intake channels | they are Settings, and part-9-settings writes them; this run writes only the action that routes a request |
| side-by-side version compare | out of scope: the compare dialog and its redline are in the code and nothing imports either one |
| Chat, Playbooks, Templates, Agents, Vault, Contracts and Projects | out of scope: this run wrote part-4-requests only |
