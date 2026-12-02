---
id: chg.2026-12-01.chat-composer-repository-filter-window
kind: change
title: Add from Repository is the prototype's filter window, and Dictate comes back and works
slice: slice.chat-composer-repository-filter-window
status: done
---

# Add from Repository is the prototype's filter window, and Dictate comes back and works

## 1. Why
Harshal Kotti, 2026-12-01: "add from repository modal is completely different in the cloud artifact versus our versus our implementation please match them exactly", then "do this" (q.chat-composer-repository-picker-is-the-prototype-window), and "Make mic working" (q.chat-composer-dictate-comes-back). The book's own change note is prd/changes/done/chg.2026-12-01.repository-picker-filters-and-dictate.md.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| chat-thread.attach-context.r.the-repository-picker-narrows-by-filters-in-one-flat-list | added | part-1-chat/chat-thread/attach-context.md | five filter chips, one flat newest-first list, the count line, row meta, Clear filters; decided: dec.2026-12-01.the-repository-picker-is-the-prototypes-filter-window |
| chat-thread.attach-context.x.grace-narrows-the-repository-to-acme-and-ticks-from-one-list | added | part-1-chat/chat-thread/attach-context.md | example of the rule above |
| chat-thread.attach-context.r.a-group-heading-takes-the-whole-group | removed | part-1-chat/chat-thread/attach-context.md | tabs and group headings are gone |
| chat-thread.attach-context.r.every-menu-opens-downward-and-every-list-takes-the-keyboard | changed | part-1-chat/chat-thread/attach-context.md | "tabs rather than filters" now names only Add context |
| chat-thread.dictate-an-ask | added | part-1-chat/chat-thread/dictate-an-ask.md | the action, with three rules; decided: dec.2026-12-01.dictate-comes-back-and-works (one-way, privacy) |
| feat.chat-composer.scope.dictation | changed | part-1-chat/feature-chat-composer.md | out to in |
| feat.chat-composer.step.dictate | added | part-1-chat/feature-chat-composer.md | the step |
| screen.composer.dictate, screen.composer.dictate-cancel, screen.composer.dictate-accept | changed, added, added | screens/part-1-chat.md | the mic and its ✕ / ✓ |

```change
added: [chat-thread.attach-context.r.the-repository-picker-narrows-by-filters-in-one-flat-list, chat-thread.dictate-an-ask, feat.chat-composer.step.dictate]
changed: [chat-thread.attach-context.r.every-menu-opens-downward-and-every-list-takes-the-keyboard, feat.chat-composer.scope.dictation]
removed: [chat-thread.attach-context.r.a-group-heading-takes-the-whole-group]
```
