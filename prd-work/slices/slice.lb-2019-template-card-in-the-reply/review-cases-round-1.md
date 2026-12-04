---
slice: slice.lb-2019-template-card-in-the-reply
round: 1
status: done
checked: [canvas.open-template.k.chat-reopened-from-history]
---

# Review of cases: slice.lb-2019-template-card-in-the-reply

Rows checked: 1 in the sample (no 5 of 7 rows not one-way, sections 3 to 7), plus 1 outside the sample. One-way rows checked: 0 of 0 (cases.md has no one-way row, and no "no one is part way through" line).

| id | row id | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| r1.01 | canvas.open-template.k.chat-reopened-from-history | should-be-unknown | The change reaches this row: hp.first-of-a-reply says the auto-open line must be replaced, and that same effect is what opens a template when a flow chat is reopened (fe:clavia/templates/chat/TemplateServerThread.tsx "if (madeKey) onMade(madeKey)", which runs on every read, and fe:clavia/templates/chat/serverCards.ts "made: made[made.length - 1]"). So "keeps today's LB-1679 behaviour" only describes today's code. The book has no rule that opens a template when a chat is reopened. The only reload rule says the opposite (book:part-1-chat/canvas/00-about.md "so a reload leaves no canvas open"). LB-1679's test has one made card (fe:clavia/templates/chat/TemplateServerThread.dom.test.ts "opens the template it made beside it"), so it does not settle the case with several cards. Given a flow chat whose reply made three templates, closed with x and reopened from History, when it loads: today the third (newest) opens; the decided rule says "the first opens beside the chat"; canvas.r.nothing-stores-it says none opens; and k.which-template-is-first ("in this visit") points to none. The finding the reason names is about New Chat proposed edits and playbook addresses, not template chats (findings:part-1-chat.md "a reload of a New Chat conversation that holds a proposed edit opens the document again"). The answer needs a question on which template, if any, a reopened flow chat opens (a screen choice, two-way). | yes | open |
| r1.02 | canvas.open-template.k.which-template-is-first | should-be-unknown | outside sample. The reason says "this is the book's rule, made precise in code, with no new behaviour", but an open gap says the book does not say which template is the first (findings:part-3-templates.md "does not say which template is 'the first'"). "The first card in message order of the reply that made the templates in this visit", and "a later read never replaces it", are new choices with no book source. "In this visit" also disagrees with r1.01's row: on a reopen no reply is made in the visit, but that row opens the newest. The row needs a question, or a decision page that cites the gap F-2026-11-29-622891 (a screen choice, two-way). | yes | open |
