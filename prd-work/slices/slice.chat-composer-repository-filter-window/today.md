---
slice: slice.chat-composer-repository-filter-window
kind: today
made_by: check-today
date: 2026-12-01
---

# Today: the composer's Add from Repository window, and Dictate

What the code on main did before this slice, each claim with a code quote.

## 1. Add from Repository
- The window opened on three tabs, All, Counterparty and Type: fe:clavia/chat/RepositoryPicker.tsx "const TABS: PickerTab[] = ['all', 'counterparty', 'type']".
- Counterparty and Type listed the documents under group headings, and a heading ticked its whole group: fe:clavia/chat/RepositoryPicker.tsx "Type tabs, and the documents under their headings", book row chat-thread.attach-context.r.a-group-heading-takes-the-whole-group.
- Each tab was read the first time it opened and kept while the window stayed open: fe:clavia/chat/RepositoryPicker.tsx "a tab is read the first time it is opened, and kept while the picker is open".
- The server (`Legal Repository | Groups`, 6b0d2bb1…, v1 on QA) took a search and a tab and answered groups and totals. It took no filter and answered no owner, format or modified date per document.

The prototype draws something else (proto:chat-input-v1/chat-input.html "Add from Repository", openRepo): one flat list, newest first, with five filter chips (Counterparty, Type, Format, Owner, Modified), a count line, a grey line per row (counterparty · type · owner · day) and a "Clear filters" link.

## 2. Dictate
- Dictate was switched off in every box: fe:clavia/chat/Composer.tsx "const DICTATION = false", waiting on feat.chat-composer.scope.dictation.
- When it was on, the grey draft was drawn by a plain-text copy laid over the box. In the rich box (pills, New Chat) that copy drew every word twice, out of line (seen on localhost 2026-12-01, Harshal's screenshot).

## 3. Kind
Book error, not code error: the book said tabs (from the PM PRD), while the prototype and Harshal Kotti's 2026-12-01 ask say filters ("add from repository modal is completely different in the cloud artifact versus our versus our implementation please match them exactly", then "do this"). The book is fixed first in this slice. Dictate: a PM answer arrived ("Make mic working"), so the scope question closes.
