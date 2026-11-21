---
id: dec.2026-11-21.a-form-with-no-due-date-has-none
kind: decision
title: A request from the Slack form with no due date has no due date, and legal sets one later
status: agreed
---

# A request from the Slack form with no due date has no due date, and legal sets one later

## 1. Question
Does a Slack form submitted with no due date make a request with no due date, when every other request gets one stamped when it is made?

## 2. Choice

```decision
id: dec.2026-11-21.a-form-with-no-due-date-has-none
question: Does a Slack form submitted with no due date make a request with no due date, when every other request gets one stamped when it is made?
options: [a form with no due date makes a request with no due date, and legal sets one later (Nishtha Sharma's words of 2026-11-21) | the create run stamps the working-days due date as it does for every request, and legal may change it (today's rule) | the request shows no due date to the person, and the create run's date is still kept for legal's list]
chosen: a form with no due date makes a request with no due date, and legal sets one later (Nishtha Sharma's words of 2026-11-21)
reason: pm:answers.md "a form with no due date makes a request with no due date, and legal sets one later"
door: one-way
decided_by: Nishtha Sharma
date: 2026-11-21
answers: [q.legal-request-channel-a-form-with-no-due-date]
changes: [legal-request.submit-slack-form.r.no-due-date-means-none, feat.intake-channels.scope.an-ordinary-request, feat.intake-triage.scope.due-date]
may_change_if: the PM wants every request to carry a due date from the start
```

## 3. Why
Nishtha Sharma answered this on a card on 2026-11-21. It makes the form's request with no date the one kind of request with no due date. Today the create run stamps a due date on every request and Route Request floors it (legal-request.f.due, feat.intake-triage.scope.due-date, settled on 2026-10-28 by pm:answers.md "the matched routing rule's working days are a floor"); that rule was a scope row and never a decision page, so this page replaces no page, and it still holds for every other request and for a form that gives a date. How the no-date request is shown and sorted on legal's list is q.legal-request-channel-a-request-with-no-due-date-on-the-list.
