---
id: dec.2026-11-30.home-adds-the-review-table-paths
kind: decision
title: Home adds the review-table paths and keeps its own chat jobs
status: agreed
---

# Home adds the review-table paths and keeps its own chat jobs

## 1. Question
A message on Home: does B2.1 replace part-1’s Home routing?

## 2. Choice

```decision
id: dec.2026-11-30.home-adds-the-review-table-paths
question: A message on Home: does B2.1 replace part-1’s Home routing?
options: [B2.1’s rows join Home’s routing for Legal people; part-1’s own chat jobs still match before row 12; row 12’s words replace today’s fallback | B2.1 is all of Home for Legal people | B2.1 holds only in chats that start from New Review Table]
chosen: B2.1’s rows join Home’s routing for Legal people; part-1’s own chat jobs still match before row 12; row 12’s words replace today’s fallback
reason: Hitansh Chandra at the plan check, 2026-11-30: pm:request-2026-11-30-review-tables.md "Add, don't replace (Recommended)": Home keeps its other jobs; B2.1 adds the review-table paths; the can’t-help line is said only when nothing else fits.
door: two-way
decided_by: Hitansh Chandra
date: 2026-11-30
answers: []
changes: [legal-review-chat.draft.r.draft-non-renewal-notice-kestrel-freight, legal-review-chat.home-small-talk.r.a-greeting-says-what-clavia-does, legal-review-chat.home-small-talk.r.an-open-ask-is-the-greeting-without-hi, legal-review-chat.home-small-talk.r.thanks-and-ok-on-home, legal-review-chat.home-small-talk.r.cant-help-only-when-nothing-else-fits, legal-review-chat.ask-for-documents.r.a-company-with-no-documents-is-said, legal-review-chat.ask-for-documents.r.asks-which-documents-and-highlights-the-plus, legal-review-chat.ask-for-documents.r.the-next-documents-carry-on-the-request, legal-review-chat.answer-on-home.r.a-one-document-question-is-answered-from-that-document, legal-review-chat.answer-on-home.r.document-counterparty-family-counterparty-documents-several, legal-review-chat.answer-on-home.r.summary-documents-name-few-sentences-type, legal-review-chat.answer-on-home.r.compare-more-counterparties-topic-compare-topic, legal-review-chat.answer-on-home.r.counterparty-named-but-not-found-said, legal-review-chat.answer-on-home.r.several-documents-question-across-more-family, chat-thread.ask.r.review-table-paths-join-home-for-legal-people, conv.review-table-chat.r.the-renewal-calendar-and-issues-list-stay-their-own-jobs, kind.chat-job.renewal-calendar, kind.chat-job.issues-list, feat.review-table-start.scope.home-messages, feat.review-table-start.scope.home-answers, feat.review-table-start.scope.other-chat-jobs, legal-review-chat.answer-on-home.t.and-n-more, legal-review-chat.answer-on-home.t.couldnt-find-name, legal-review-chat.answer-on-home.t.has-n-documents, legal-review-chat.answer-on-home.t.how-they-compare, legal-review-chat.answer-on-home.t.summary, legal-review-chat.ask-for-documents.t.no-documents-with-that-company, legal-review-chat.ask-for-documents.t.which-documents, legal-review-chat.home-small-talk.t.cant-help-with-that-one, legal-review-chat.home-small-talk.t.greeting, legal-review-chat.home-small-talk.t.ok, legal-review-chat.home-small-talk.t.open-ask, legal-review-chat.home-small-talk.t.thanks]
may_change_if: Home gets one routing table for every job
```

## 3. Why
chat-thread.ask.r.the-fallback-says-it-found-nothing and chat-thread.ask.r.one-typed-message-at-a-time are not changed: row 12’s words are said instead of the fallback only for a Legal person on Home when no job fits. The choice is about Legal people; what Home says to a Non-legal person's greeting, thanks or unmatched message was not part of it. Hitansh Chandra answered that on its own, the same day: pm:request-2026-11-30-review-tables.md "As Home does today (Recommended)", their greeting gets Home's normal reply, with nothing about review tables (legal-review-chat.home-small-talk.r.a-non-legal-persons-home-messages, decided under dec.2026-10-27.pm-is-the-reference). It agrees with this choice: Home keeps its own jobs, and B2.1's replies are added for Legal people only.
