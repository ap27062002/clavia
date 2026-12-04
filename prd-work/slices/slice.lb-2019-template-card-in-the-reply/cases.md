---
id: cases.lb-2019-template-card-in-the-reply
kind: cases
slice: slice.lb-2019-template-card-in-the-reply
change: chg.2026-12-02.lb-2019-template-card-in-the-reply
status: draft
skill_version: git:082da3a2b files:d57ff6c2
---

# Cases: slice.lb-2019-template-card-in-the-reply

## 1. What changes
a template chat's reply drew no template card, so a template closed beside the chat could not be opened again; the decided rule is kept and the code follows it

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| canvas.open-template | canvas | domain | kind.chat-artifact.template calls it | yes |

## 3. Ripple rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| canvas.open-template~canvas.l.template | ripple | canvas.l.template | keep | keep | a card pressed opens its template in the canvas as today: a handle in the browser's memory, no record written; the change only adds the card that presses it (canvas.open-template.r.a-template-opens-beside-the-conversation) | none | two-way | see canvas.open-template~canvas.l.template |

## 4. Part-way rows
None: no touched action is on a thing that people part way through reach.

## 5. Step kind rows
None: no touched action edits a list of kinds that has an outside effect.

## 6. History rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| canvas.open-template~canvas.history.none | history | canvas.history.none | copies nothing; personal none | keep | drawing a card and opening a template beside the chat write no history, as the book says for every canvas action (canvas.history.none); the card is the conversation's own message | none | two-way | see canvas.history.none |

## 7. Other rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| canvas.open-template.k.page-says-not-built | other | canvas.open-template.t.card | none | keep | what the card does is unchanged (it puts its template beside the chat); chg.md also changes canvas.open-template.t.card, whose "navigates away in the code" stops being true for a server template chat; the page's ours line stays, since other rows of that page are still not built (hp.open-template-page-says-not-built) | none | two-way | see canvas.open-template.t.card |
| canvas.open-template.k.which-template-is-first | other | conv.template-drafting.r.one-card-per-template-and-the-first-opens-beside | none | unknown | the book says "open the first beside the chat" but not first in what order (findings:part-3-templates.md F-2026-11-29-622891); the build reads it as the first card, in message order, of the reply that made the templates in this visit, Apply of several groups opens only its first, and a later read never replaces it; that is the recommended option of q.template-which-is-first, awaiting the PM (screen behaviour, two-way) | q.template-which-is-first | two-way | see conv.template-drafting.r.one-card-per-template-and-the-first-opens-beside |
| canvas.open-template.k.chat-reopened-from-history | other | canvas.r.nothing-stores-it | none | unknown | no book rule says what a template flow chat reopened from History opens; canvas.r.nothing-stores-it says a reload leaves no canvas open, and today's code (LB-1679) opens the newest template its cards made; the build keeps today for a flow chat (the recommended option of q.template-reopened-chat-opens-which) and opens no history card in an Edit with Chat chat (slice.lb-1994-edit-with-chat-opens-the-pressed-template); two-way, awaiting the PM | q.template-reopened-chat-opens-which | two-way | see canvas.r.nothing-stores-it |
| canvas.open-template.k.card-older-than-the-read | other | conv.template-drafting.r.one-card-per-template-and-the-first-opens-beside | none | keep | the read stays one page of the newest 50 messages: a template card more than 50 messages back gets no card in this slice; a template chat that long is rare and the template stays reachable from the Templates list; the limit is named in hard-parts.md for a later slice (hp.card-older-than-the-read) | none | two-way | fe:data/copilotCase.ts "const PAGE = 50" |
| canvas.open-template.k.card-line-after-publish | other | kind.chat-artifact.template | none | keep | the card reads the book's "Template · Draft" on every card, also after publish, until the PM answers q.template-card-second-line (screen words, two-way); the recommended and default answer is the book's | q.template-card-second-line | two-way | see conv.template-drafting.x.three-cards-from-one-upload |

## 8. Questions
```question
id: q.template-card-second-line
blocks: [canvas.open-template.k.card-line-after-publish]
ask: A template card in a chat reply reads the template's name and, under it, "Template · Draft". The template can later be published, but the card is drawn from the chat message and does not change. What should the second line read?
options: [Template · Draft, as the book says, on every card, also after the template is published (recommended) | Template · Version N, the template's version as it is when the card is drawn | Template, with no state]
recommended: Template · Draft, as the book says, on every card, also after the template is published
default_if_no_answer: Template · Draft, as the book says, on every card, also after the template is published
level: main
door: two-way
who: product owner
status: open
```

```question
id: q.template-which-is-first
blocks: [canvas.open-template.k.which-template-is-first]
ask: When one reply of a template chat makes several templates (Upload or Extract with several files, or Apply on several blanks groups), which one opens beside the chat by itself? The others stay a click away on their cards.
options: [The first card of that reply, in the order the chat shows them; a later read of the chat never swaps it (recommended) | The template of the first file the person added in the dialog | The last one made]
recommended: The first card of that reply, in the order the chat shows them; a later read of the chat never swaps it
default_if_no_answer: The first card of that reply, in the order the chat shows them; a later read of the chat never swaps it
level: main
door: two-way
who: product owner
status: open
```

```question
id: q.template-reopened-chat-opens-which
blocks: [canvas.open-template.k.chat-reopened-from-history]
ask: A Describe, Upload or Extract chat that made templates is opened again later from History. Should a template open beside it by itself, and which? (A chat opened by Edit with Chat always opens with its own template beside it.)
options: [Keep today: the newest template the chat made opens beside it; the others are on their cards (recommended) | Nothing opens; every template is on its card in the thread | The first template of the chat's last reply that made templates]
recommended: Keep today: the newest template the chat made opens beside it; the others are on their cards
default_if_no_answer: Keep today: the newest template the chat made opens beside it; the others are on their cards
level: main
door: two-way
who: product owner
status: open
```
