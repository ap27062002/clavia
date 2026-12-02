---
id: dec.2026-11-26.ask-clavia-in-the-google-docs-sidebar-is-the-agent-reading-the-open-doc
kind: decision
title: Ask Clavia in the Google Docs sidebar is the real Clavia agent, reading only the open Google Doc with the Word pane's document tools
status: agreed
---

# Ask Clavia in the Google Docs sidebar is the real Clavia agent, reading only the open Google Doc with the Word pane's document tools

## 1. Question
What does the Ask Clavia tab in the Google Docs sidebar talk to, and what may it read: the real agent reading only the open Google Doc, the agent reading other Drive files too, or written-out replies? (q.google-docs-add-on-ask-clavia-which-tools, asked on Atlas LB-1077.)

## 2. Choice

```decision
id: dec.2026-11-26.ask-clavia-in-the-google-docs-sidebar-is-the-agent-reading-the-open-doc
question: Is the sidebar's Ask Clavia tab the real Clavia agent (clavia_agent) with the Word pane's document tools, each answered by the add-on from the open Google Doc through Google, and nothing else of the person's Google account, as the Word pane's Ask tab and the request document's Ask tab are (dec.2026-11-10.ask-clavia-in-the-pane-is-the-agent)?
options: [yes: the real clavia_agent with the Word pane's document tools, read from the open Google Doc only; the real agent, with tools that also read the person's other Google Drive files; the prototype's written-out replies, with no agent behind them]
chosen: yes: the real clavia_agent with the Word pane's document tools, read from the open Google Doc only
reason: the PM's answer on a card, pm:answers.md "yes: the real clavia_agent with the Word pane's document tools, read from the open Google Doc only"
door: one-way
decided_by: Vinay Khatri
date: 2026-11-26
answers: [q.google-docs-add-on-ask-clavia-which-tools]
changes: [google-docs-add-on.ask-clavia.r.clavia-answers-from-the-google-doc]
may_change_if: the PM wants Clavia in the sidebar to read other Google Drive files
```

## 3. Why
Vinay Khatri picked the recommended option on 2026-11-26, from his words that night to take the decisions from the Word add-in (pm:request-2026-11-26-google-docs-add-in.md "take decisions based on previous messages and microsoft word add in reference"). This is a privacy and permissions door: it sets what of a person's Google account the agent may read. It is the request document's choice (dec.2026-11-10.ask-clavia-in-the-pane-is-the-agent), with the document read through Google.
