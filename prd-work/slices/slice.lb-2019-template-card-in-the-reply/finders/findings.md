---
finder: findings
slice: slice.lb-2019-template-card-in-the-reply
status: done
---

# Hard parts found by reading: findings

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| findings.1 | Which template is "the first" that opens beside the chat, and when and how long each is highlighted, is already written down as not said; the fix picks an order on its own | the fix's "only the first opens beside the chat by itself" rests on an order the book leaves open (F-2026-11-29-622891) | findings:part-3-templates.md "does not say which template is 'the first'" |
| findings.2 | The PM already disliked the app's card toggle that reads Close while its thing is open; a template card built from that card brings the same wording back | the fix copies the ThreadScreen card look (icon, name, line, Open) | findings:part-1-chat.md "An open card's button reads Close" |
| findings.3 | Whether a reload puts a canvas back is a known open mismatch (canvas.r.nothing-stores-it against reloads that reopen it); a reopened template chat opens a template beside it today, and the fix's auto-open must pick a side | the fix changes when a template opens by itself, and a reload is the case most likely to reopen one the person closed | findings:part-1-chat.md "says a reload leaves no canvas open" |
| findings.4 | The book's only example of a card pressed by someone the template is not shared with cannot happen, because a chat share is a template share; so the card-shows-the-name-to-a-non-viewer case has no reachable proof | a proof for the card's who-may case will be written from that example and fail to set up | findings:part-3-templates.md "so that state cannot be reached" |
| findings.5 | The stored legal_template object is open to every signed-in person, so "a person who may not see it sees nothing" beside the chat holds only if the page the card opens reads through the gated read | the card opens the template by its key beside the chat; a key-read through the open view would show a draft the person may not see | findings:part-3-templates.md "lets every signed-in person view every row" |
