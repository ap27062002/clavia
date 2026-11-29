---
id: dec.2026-11-26.part-b-lives-in-two-parts
kind: decision
title: How Clavia behaves with templates lives in Templates, and what every chat shares lives in Chat
status: agreed
---

# How Clavia behaves with templates lives in Templates, and what every chat shares lives in Chat

## 1. Question
Part B of the request says how Clavia behaves when it makes and changes templates. Some of it is about templates alone; some (the question card, working steps, suggestions under a reply, one message at a time) every chat shares. Where does it go?

## 2. Choice

```decision
id: dec.2026-11-26.part-b-lives-in-two-parts
question: Part B of the request says how Clavia behaves when it makes and changes templates. Some of it is about templates alone; some (the question card, working steps, suggestions under a reply, one message at a time) every chat shares. Where does it go?
options: [both: template rules in part-3-templates, shared chat rules in part-1-chat, each part pointing at the other; all of it in part-3-templates; all of it in part-1-chat]
chosen: both: template rules in part-3-templates, shared chat rules in part-1-chat, each part pointing at the other
reason: Hitansh Chandra answered in chat on 2026-11-26, pm:request-2026-11-26-templates.md "what is about templates lives in part-3-templates", with pm:request-2026-11-26-templates.md "and no rule is written twice."
door: two-way
decided_by: Hitansh Chandra
date: 2026-11-26
answers: []
changes: [chat-turn.r.a-failed-step-offers-try-again, chat-turn.r.question-card-answers-post-as-one-message, chat-turn.r.question-card-at-most-four-at-a-time, chat-turn.r.question-card-back-keeps-the-answer, chat-turn.r.question-card-fixed-choice-typed-words, chat-turn.r.question-card-footer, chat-turn.r.question-card-keys, chat-turn.r.question-card-one-question-at-a-time, chat-turn.r.question-card-option-rows, chat-turn.r.question-card-something-else, chat-turn.r.question-card-something-else-keeps-the-words, chat-turn.r.question-card-top-row, chat-turn.r.question-card-typed-skip-skips-only-skippable, chat-turn.r.question-card-typing-answers-the-current-question, kind.canvas.template, kind.chat-artifact.template, legal-template.start-describing.t.i-need-this-one]
may_change_if: another part needs the question card with words of its own, which would move the template words off part 1
```

## 3. Why
The part-1 rows it changes are the question card's rules, the failed-step rule, and the template card and canvas kinds. One typed message at a time (chat-thread.ask.r.a-template-chat-keeps-a-typed-message-in-the-box) and the canvas taking a template (canvas.r.it-takes-three-of-the-five-kinds-a-turn-can-card) moved under the same answer and stand on the request's own lines. Their template words, such as the count of questions and Draft It, stay on conv.template-drafting.
