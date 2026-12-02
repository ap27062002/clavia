---
id: dec.2026-11-29.one-named-research-service
kind: decision
title: Clavia uses one named service for web and legal search, sent only the allowed search words
status: agreed
---

# Clavia uses one named service for web and legal search, sent only the allowed search words

## 1. Question
Which web and legal search does Clavia use (actor.legal-research), and what may leave the app in a search? The request sets what search words may hold and offers "Deep web research as well (takes a few minutes)" on the Where should I look? card, but names no service.

## 2. Choice

```decision
id: dec.2026-11-29.one-named-research-service
question: Which web and legal search does Clavia use (actor.legal-research), and what may leave the app in a search? The request sets what search words may hold and offers "Deep web research as well (takes a few minutes)" on the Where should I look? card, but names no service.
options: [one named service for web and legal search; a search holds only words allowed by conv.template-drafting.r.search-words-hold-no-client-data; Deep web research is offered only while that service is on | two services, a web search and a licensed legal database, each with the same limit on search words | no outside search in this version; Clavia reads only the company's templates, its signed contracts and the files given, and the web options are not offered]
chosen: one named service for web and legal search; a search holds only words allowed by conv.template-drafting.r.search-words-hold-no-client-data; Deep web research is offered only while that service is on
reason: Vinay Khatri on a card, 2026-11-29, pm:answers.md "one named service for web and legal search; a search holds only words allowed by" · pm:answers.md "Deep web research is offered only while that service is on"
door: one-way
decided_by: Vinay Khatri
date: 2026-11-29
answers: [q.legal-template-which-research-service]
changes: [conv.template-drafting.r.which-research-service-is-used, actor.legal-research]
may_change_if: one service cannot answer both web and legal searches well enough
```

## 3. Why
Vinay Khatri answered q.legal-template-which-research-service on a card on 2026-11-29, taking the recommended option. It is one-way: it is privacy and cost, since it sets which outside party receives Clavia's searches. One service answers both web and legal searches; a search sends it only words allowed by conv.template-drafting.r.search-words-hold-no-client-data, never a client name, a deal value or template text; and "Deep web research as well" is offered on the Where should I look? card only while that service is on. The answer names no service, so which one it is stays open as q.legal-template-which-service-is-the-research-service.
