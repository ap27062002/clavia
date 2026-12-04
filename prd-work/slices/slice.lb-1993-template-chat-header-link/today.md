---
slice: slice.lb-1993-template-chat-header-link
kind: today
from: request
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb-1993
made_at: 2026-12-02T19:40:00Z
status: draft
slice_kind: bug
---

# Today: once the template beside its chat is closed, the template chat has no way back

The code was read on fix/lb-1587-templates-batch-2 (a36b87d65), before this slice's change.

## 1. The ask
> Once the template beside its chat is closed, the chat has no way back. (Atlas LB-1993.) Decision (Vinay Khatri, 2 Dec, option 1): "Yes, the ticket's way: the template chat's header gets an Open <the template's name> control, and its Outputs and files list holds the template; both open it beside the chat at its latest version, the same words and the same control a playbook's chat already has."

| gap id | kind | book id | code does |
|---|---|---|---|

Seeds given to find_touched.py: canvas.open-template.r.a-template-opens-beside-the-conversation, canvas.open-template.r.it-opens-on-the-latest-draft-or-the-published-version.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| canvas | part-1-chat/canvas/00-about.md | not touched | named by a seed rule; nothing about it changes when the header opens the template | n/a: not touched |
| canvas.f.id | part-1-chat/canvas/00-about.md | reads | the open writes the template key; unchanged | t.02 |
| canvas.f.kind | part-1-chat/canvas/00-about.md | reads | the open writes kind Template; unchanged | t.02 |
| canvas.f.route | part-1-chat/canvas/00-about.md | reads | the open records the chat's page; unchanged | t.02 |
| canvas.f.vi | part-1-chat/canvas/00-about.md | not touched | named by a seed rule; nothing about it changes when the header opens the template | n/a: not touched |
| canvas.open-template | part-1-chat/canvas/open-template.md | reads | the action both header controls start; its rules hold as written | t.02 |
| canvas.open-template.k.numeric-range | part-1-chat/canvas/open-template.md | not touched | named by a seed rule; nothing about it changes when the header opens the template | n/a: not touched |
| canvas.open-template.r.a-template-opens-beside-the-conversation | part-1-chat/canvas/open-template.md | reads | seed; the header controls open the template beside the chat the way a card does | t.02 |
| canvas.open-template.r.it-opens-on-the-latest-draft-or-the-published-version | part-1-chat/canvas/open-template.md | reads | seed; "at its latest version" in the decision is this rule | t.02 |
| canvas.open-template.t.card | part-1-chat/canvas/open-template.md | not touched | named by a seed rule; nothing about it changes when the header opens the template | n/a: not touched |
| canvas.open-template.x.a-card-opens-the-template-beside | part-1-chat/canvas/open-template.md | reads | the example of an open beside the chat; the new rule names it | t.02 |
| canvas.open-template.x.a-second-card-replaces-the-first | part-1-chat/canvas/open-template.md | not touched | named by a seed rule; nothing about it changes when the header opens the template | n/a: not touched |
| canvas.open-template.x.someone-else-opens-on-the-published-version | part-1-chat/canvas/open-template.md | not touched | named by a seed rule; nothing about it changes when the header opens the template | n/a: not touched |
| canvas.open-template~canvas.l.template | part-1-chat/canvas/open-template.md | not touched | named by a seed rule; nothing about it changes when the header opens the template | n/a: not touched |
| canvas.r.it-takes-four-of-the-six-kinds-a-turn-can-card | part-1-chat/canvas/00-about.md | not touched | named by a seed rule; nothing about it changes when the header opens the template | n/a: not touched |
| canvas.s.beside | part-1-chat/canvas/00-about.md | reads | the canvas is beside the chat after the open; unchanged | t.02 |
| dec.2026-10-27.pm-is-the-reference | decisions/dec.2026-10-27.pm-is-the-reference.md | not touched | named by a seed rule; nothing about it changes when the header opens the template | n/a: not touched |
| legal-template-version.c.is-the-last-published | part-3-templates/legal-template-version/00-about.md | not touched | named by a seed rule; nothing about it changes when the header opens the template | n/a: not touched |
| legal-template.c.may-see | part-3-templates/legal-template/00-about.md | not touched | named by a seed rule; nothing about it changes when the header opens the template | n/a: not touched |
| legal-template.c.may-see-the-draft | part-3-templates/legal-template/00-about.md | not touched | named by a seed rule; nothing about it changes when the header opens the template | n/a: not touched |
| legal-template.f.key | part-3-templates/legal-template/00-about.md | reads | the header names the template by its key; unchanged | t.02 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| pm:request-2026-11-26-templates.md | n/a | n/a | no | skipped: the PM request, not code; the seed rule's source |
| fe:clavia/templates/chat/TemplateServerThread.tsx | n/a | n/a | yes | added by reader: the template chat; its header is CaseChatHeader with no quick link and no outputs |
| fe:clavia/chat/CaseChatHeader.tsx | n/a | n/a | yes | added by reader: draws Open <name> and Outputs and files only when the caller passes them |
| fe:clavia/playbooks/PlaybookAgentThread.tsx | n/a | n/a | yes | added by reader: the playbook's chat passes both (LB-1152, LB-229) |
| fe:clavia/templates/chat/TemplateCards.tsx | n/a | n/a | yes | added by reader: a reply's template card, the only way back today |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The template chat's header draws the title, Share and Comments only: it passes no quick link and no outputs, so the header has no way to the template. | none | fe:clavia/templates/chat/TemplateServerThread.tsx "onGone={() => navigate('/templates')}" | not-in-book |
| t.02 | A template's card under a reply puts that template beside the chat again, also after the panel was closed, on its draft. | canvas.open-template.r.a-template-opens-beside-the-conversation | fe:clavia/templates/chat/TemplateServerThread.tsx "const openCard = useCallback((key: string) => openBeside(key, true), [openBeside])" | yes |
| t.03 | The header draws Open <name> and Outputs and files only for a caller that passes them; a playbook's chat does. | none | fe:clavia/chat/CaseChatHeader.tsx "aria-label={`Open ${quickLink.name}`}" | not-in-book |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | touched.json lists no json path; the header names templates by the key the chat's cards and route carry | 0 |
| used-by | grep app/src for quickLink and outputs props: PlaybookAgentThread and ThreadScreen pass them; the template chat did not | 0 |
| history | the header writes nothing: no history row | 0 |
| timer | none | 0 |
| shared-code | CaseChatHeader is shared by every case chat; its props are unchanged, only the template chat passes two more | 0 |
| copy | none | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01 | none | nothing: the book has no template chat screen and no header way back to the template | no header control to the template | missing-in-book |
| d.02 | t.03 | none | nothing: the playbook chat's controls are booked (screen.playbook-chat.open-playbook), the template chat's are not | the header can draw them for any chat | missing-in-book |

## 7. Already true?
Answer: no
- t.01: no header control. t.02: only a reply's card brings the template back.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | Which template the shortcut names in a flow chat that made several: the one beside the chat, else the first made; Outputs and files lists all. Vinay Khatri's answer covers the edit chat; this follows the playbook's chat (one name) and LB-2019's first-opens rule. | no | t.01 |
