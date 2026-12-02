---
id: dec.2026-11-21.the-thread-map-holds-a-list-of-threads
kind: decision
title: A request's thread map holds a list of threads, and legal's reply goes to the one the asker last wrote in
status: agreed
---

# A request's thread map holds a list of threads, and legal's reply goes to the one the asker last wrote in

## 1. Question
A request keeps one thread map. When a second ask from another thread joins it, where is the second thread kept, and where does legal's reply go?

## 2. Choice

```decision
id: dec.2026-11-21.the-thread-map-holds-a-list-of-threads
question: A request keeps one thread map. When a second ask from another thread joins it, where is the second thread kept, and where does legal's reply go?
options: [the thread map holds a list of threads; the asker's answer from any of them comes in; legal's reply goes to the one the asker last wrote in | only the first thread is kept, and the second thread is told it was joined and nothing more | every reply goes to every joined thread]
chosen: the thread map holds a list of threads; the asker's answer from any of them comes in; legal's reply goes to the one the asker last wrote in
reason: pm:answers.md "the thread map holds a list of threads; the asker's answer from any of them comes in; legal's reply goes to the one the asker last wrote in"
door: one-way
decided_by: Nishtha Sharma
date: 2026-11-21
answers: [q.legal-request-channel-where-a-second-thread-is-kept]
changes: [legal-request.save-channel-thread.r.a-joined-second-thread-is-kept-too]
may_change_if: a request should keep one thread only
row_answer: keep
```

## 3. Why
Nishtha Sharma answered this on a card on 2026-11-21. It changes the stored shape of the thread map from one thread to a list of them; how that list is written is the open engineering q.legal-request-channel-what-the-thread-link-holds.
