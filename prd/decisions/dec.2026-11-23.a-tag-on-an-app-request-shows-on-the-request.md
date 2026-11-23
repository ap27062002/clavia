---
id: dec.2026-11-23.a-tag-on-an-app-request-shows-on-the-request
kind: decision
title: A tag of the requester shows as an update on the request in the app when it was made there, and goes back to the source it came from otherwise
status: agreed
---

# A tag of the requester shows as an update on the request in the app when it was made there, and goes back to the source it came from otherwise

## 1. Question
What does a tag of the requester do on a request with no outside thread, such as one made with New Request in the app?

## 2. Choice

```decision
id: dec.2026-11-23.a-tag-on-an-app-request-shows-on-the-request
question: What does a tag of the requester do on a request with no outside thread, such as one made with New Request in the app?
options: [it shows on the requester view only, and nothing goes outside the app; the other three sources stay out | for a request made in the app, it is also emailed to the requester's login address | the other three sources are brought in, each with its own way out]
chosen: it shows as an update on the request in the app when the request was made there, and goes back to whatever source it came from otherwise
reason: pm:answers.md "show as update on the app ticket or whatever source it cam from"
door: one-way
decided_by: Nishtha Sharma
date: 2026-11-23
answers: [q.legal-activity-channel-a-request-with-no-outside-thread]
changes: [legal-activity.send-reply-to-channel.r.a-request-with-no-outside-thread, feat.intake-channels.scope.tagging-the-requester-goes-out-through-the-source]
may_change_if: the PM wants a request made in the app reached outside it, or brings in Jira, ServiceNow or Salesforce
```

## 3. Why
Nishtha Sharma answered this on a card on 2026-11-23 in her own words. A tag of the requester on a request made in the app shows as an update on that request in the app, on its requester view, and nothing goes outside the app; on any other request it goes back to the source it came from (legal-activity.send-reply-to-channel.r.a-tag-of-the-requester-goes-out-through-the-source). Her words name no other source, so Jira, ServiceNow and Salesforce stay out (feat.intake-channels.scope.the-other-three) and no scope row changes.
