---
slice: slice.lb-2019-template-card-in-the-reply
kind: today
from: request
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb-2019
made_at: 2026-12-02T18:20:00Z
status: draft
slice_kind: bug
skill_version: git:082da3a2b files:d57ff6c2
---

# Today: a template chat's reply that made a template carries no template card

The code was read on origin/main a81ef8405.

## 1. The ask
> On QA, in a Describe chat, Clavia's reply that made the template ("Drafted Mutual NDA (Sri Lanka): 12 sections and 17 fields.") carries no template card. The template only opens by itself beside the chat; after pressing × on that panel nothing in the chat opens it again. Same in Upload and Extract chats. (Atlas LB-2019; the PM, Hitansh, asked to follow the design's layout: icon, name, a second line, Open.)

| gap id | kind | book id | code does |
|---|---|---|---|

Seeds given to find_touched.py: conv.template-drafting.r.one-card-per-template-and-the-first-opens-beside, screen.bot-turn.artifact-card, kind.chat-artifact.template.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| conv.template-drafting.r.one-card-per-template-and-the-first-opens-beside | conventions/template-drafting.md | changes | seed; the rule is decided and kept word for word; the code must follow it (one card per template made, the first beside the chat, a card opens its template); why: d.01, d.02, d.03 | t.01, t.02, t.03, t.04 |
| screen.bot-turn.artifact-card | screens/part-1-chat.md | changes | seed; the row's note "ours: the template card is not built" is true today and stops being true once the card is drawn; its where cell says where ours draws it; why: t.02 | t.02, t.05 |
| kind.chat-artifact.template | part-1-chat/kinds-chat-artifact.md | changes | seed; the kind's status is planned today and becomes built, with the code that draws it as its source; why: t.02 | t.02 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/templates/chat/TemplateServerThread.tsx | n/a | n/a | yes | added by reader: the server template chat (Describe, Upload, Extract, Edit with Chat); reads the conversation back, draws the card that waits over the box and opens a made template beside the chat |
| fe:clavia/templates/chat/serverCards.ts | n/a | n/a | yes | added by reader: turns the conversation's legal_template messages into cards; waitingOf names the newest template made |
| fe:clavia/chat/ThreadScreen.tsx | n/a | n/a | yes | added by reader: the artifact card (icon, name, line, Open) the app's own chat draws under a reply; the screen row cites it |
| fe:clavia/assistant/RequestChatCard.tsx | n/a | n/a | yes | added by reader: the request card drawn in a copilot chat, portalled into a slot of ours under the latest reply |
| fe:ask/clauseCard/AskClauseCards.tsx | n/a | n/a | yes | added by reader: the pattern for a card message the copilot cannot draw: a slot of ours in the message's own empty row |
| fe:clavia/templates/chat/marks.tsx | n/a | n/a | yes | added by reader: TEMPLATE_MARK, the template's own mark the card's icon uses |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The chat reads every template card of the conversation back, but keeps only the newest one, as the template the chat made last. | conv.template-drafting.r.one-card-per-template-and-the-first-opens-beside | fe:clavia/templates/chat/serverCards.ts "made: made[made.length - 1]" | no |
| t.02 | The server template chat draws no template card at all: its only cards are the one that waits over the box (blanks, grouping, or the folded line after Apply). A grep of the file for "Template · Draft" and "artifact-open" finds nothing. | conv.template-drafting.r.one-card-per-template-and-the-first-opens-beside | fe:clavia/templates/chat/TemplateServerThread.tsx "if (blanks.length) card = <BlanksCard" | no |
| t.03 | The newest template made opens beside the chat once per key: a second open of the same key is skipped, so after the panel is closed nothing in the chat opens it again. | conv.template-drafting.r.one-card-per-template-and-the-first-opens-beside | fe:clavia/templates/chat/TemplateServerThread.tsx "if (!key \|\| besideKey.current === key) return" | no |
| t.04 | Apply of several placeholders cards opens each template it made in turn, so the last one, not the first, stays beside the chat. | conv.template-drafting.r.one-card-per-template-and-the-first-opens-beside | fe:clavia/templates/chat/TemplateServerThread.tsx "if (made?.key) onMade(made.key)" | no |
| t.05 | The artifact card with icon, name, a line and Open is drawn by the app's own chat (ThreadScreen) under a reply, and in a copilot chat by RequestChatCard (the request card, portalled into the latest reply); the server template chat uses neither. | screen.bot-turn.artifact-card | fe:clavia/chat/ThreadScreen.tsx "<span className=\"artifact-open\">{active ? 'Close' : 'Open'}</span>" · fe:clavia/assistant/RequestChatCard.tsx "<span className=\"artifact-sub\">Request</span>" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | the card names its template by `pageInputs.templateKey` inside the message's previewDetails; inventory json_id_paths for legal_template chat messages: none; the book's kind row already says no link row holds that address | 1 |
| used-by | grep app/src for serverCardsOf and waitingOf: only TemplateServerThread and its tests read them | 0 |
| history | the card writes no history; the template card message is the conversation's own and stays after a reload | 0 |
| timer | no timer reads or writes template cards | 0 |
| shared-code | the `.artifact` card styles (clavia.css) and the empty-row pattern of AskClauseCards; grep "data-message-id" finds AskClauseCards, RequestChatCard and CopilotDock | 0 |
| copy | the prototype draws its own card (prototype/src/artifacts.js artifactCard, "Version N"); the book replaces its second line with "Template · Draft" | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | json | chat message | legal-template | `previewDetails.canvas.props.pageInputs.templateKey` | a card names a template that may be gone by the time it is pressed; the template page then reads as deleted (legal-template.r.a-deleted-templates-link-says-so) | kind.chat-artifact.template | fe:clavia/templates/chat/serverCards.ts "templateKey: str(pi.templateKey), templateId: str(pi.templateId)" |

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01 | conv.template-drafting.r.one-card-per-template-and-the-first-opens-beside | the reply carries one card for each template made | only the newest template card is kept | wrong-fact |
| d.02 | t.02 | conv.template-drafting.r.one-card-per-template-and-the-first-opens-beside | each card reads icon, name, "Template · Draft" and Open, and clicking it opens that template beside the chat | no card is drawn, so nothing opens the template again after × | wrong-fact |
| d.03 | t.03 | conv.template-drafting.r.one-card-per-template-and-the-first-opens-beside | clicking a card opens that template beside the chat | a template already opened once is never opened again | wrong-fact |
| d.04 | t.04 | conv.template-drafting.r.one-card-per-template-and-the-first-opens-beside | the first template made opens beside the chat; the others are a click away | the last template Apply made stays beside the chat | wrong-fact |

## 7. Already true?
Answer: no
- t.01, t.02: no template card is drawn in the thread. t.03: after × nothing opens the template again. t.04: with several templates the last, not the first, stays beside the chat.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | The second line's words: the book says "Template · Draft" (the PM's request replaced the prototype's "Template · Version N"); the PM said on LB-2019 the words are still to be confirmed. The build uses the book's words. | no | t.02 |
