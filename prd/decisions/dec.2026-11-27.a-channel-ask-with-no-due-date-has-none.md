---
id: dec.2026-11-27.a-channel-ask-with-no-due-date-has-none
kind: decision
title: A person asked for a due date who says there is none gets a request with no due date, and legal sets one later
status: agreed
---

# A person asked for a due date who says there is none gets a request with no due date, and legal sets one later

## 1. Question
Clavia asks whether there is a due date, and the person says there is none. Does the request have no due date, as a form with none does, or the create run's working-days date?

## 2. Choice

```decision
id: dec.2026-11-27.a-channel-ask-with-no-due-date-has-none
question: Clavia asks whether there is a due date, and the person says there is none. Does the request have no due date, as a form with none does, or the create run's working-days date?
options: [no due date, and legal sets one later, as for a form with none (dec.2026-11-21.a-form-with-no-due-date-has-none) | the create run stamps its working-days date, as for every other request | the create run's date is kept for legal's list, and the person is shown none]
chosen: no due date, and legal sets one later, as for a form with none (dec.2026-11-21.a-form-with-no-due-date-has-none)
reason: pm:answers.md "no due date, and legal sets one later, as for a form with none"
door: one-way
decided_by: Nishtha Sharma
date: 2026-11-27
answers: [q.legal-request-channel-missing-details-no-due-date]
changes: [legal-request.ask-for-missing-details.r.no-due-date-given]
may_change_if: the PM wants every request to carry a due date from the start
```

## 3. Why
Nishtha Sharma picked the recommended option on a card on 2026-11-27. A Slack, Teams or mail agreement ask whose person says there is no due date is raised with none, as a form with no due date is (dec.2026-11-21.a-form-with-no-due-date-has-none), and legal sets one later. It replaces no page: the form's decision still holds for the form. How a request with no due date shows on legal's list is still q.legal-request-channel-a-request-with-no-due-date-on-the-list. A mail that gives no due date and is not asked, a general question, is still q.legal-request-mail-a-mail-with-no-due-date.
