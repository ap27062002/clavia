---
slice: slice.lb-2129-chat-header-outputs-only-for-two-or-more
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb-2129
made_at: 2026-12-03T12:00:00Z
status: draft
slice_kind: bug
---

# Today: a template chat about one template shows two header controls that open it

The code was read on origin/main (b45870532).

## 1. The ask
> Chat header: Outputs and files only when it lists two or more

(Atlas LB-2129, Vinay Khatri, 3 Dec 2026: fix it so the playbook chat and the template chat both show one control for
the one thing they are about; LB-2021 already removed the playbook chat's duplicate.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:screen.template-chat.outputs.lb-2129 | rule-differs | screen.template-chat.outputs | the header draws Outputs and files whenever outputs are given, so one template gets Open and Outputs and files, both opening it |

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| screen.template-chat.outputs | screens/part-3-templates.md | changes | now drawn only while the chat is about two or more templates | t.01 |
| canvas.open-template.r.the-template-chats-header-brings-it-back | part-1-chat/canvas/open-template.md | changes | its Outputs and files part now says only while it lists two or more | t.01 |
| canvas.open-template.t.template-chat-outputs | part-1-chat/canvas/open-template.md | changes | its "true" says shown only for two or more | t.01 |
| canvas.open-template.t.template-chat-shortcut | part-1-chat/canvas/open-template.md | reads | names the changed rule; its words stay true | n/a: unchanged |
| canvas.open-template.x.the-header-brings-the-template-back | part-1-chat/canvas/open-template.md | changes | a one-template chat now shows no Outputs and files | t.01 |
| proof.tec-the-template-chats-header-brings-its-template-back | data/proofs.json | changes | the draft proof row now expects no Outputs and files for one template, and the list for two | t.01 |
| dec.2026-12-02.the-template-chats-header-opens-its-template | decisions/dec.2026-12-02.the-template-chats-header-opens-its-template.md | reads | narrowed by dec.2026-12-03.outputs-and-files-only-when-it-lists-two-or-more | n/a: kept |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/chat/CaseChatHeader.tsx | n/a | n/a | yes | the shared header; draws Outputs and files when outputs is given |
| fe:clavia/templates/chat/TemplateServerThread.tsx | n/a | n/a | yes | the only caller left that passes outputs: one row per template the chat is about |
| fe:clavia/playbooks/PlaybookAgentThread.tsx | n/a | n/a | yes | passes no outputs since LB-2021 |

## 4. Claims
| id | claim | source |
|---|---|---|
| t.01 | The header draws Outputs and files for any outputs given, one item included | fe:clavia/chat/CaseChatHeader.tsx "{outputs ? (" |

## 5. Bug class
Book error, fixed in the book first: dec.2026-12-02 chose both controls for every template chat, copying the playbook
chat's header, whose duplicate LB-2021 has since removed. The new decision (Vinay Khatri, 3 Dec) keeps Outputs and
files only where it lists two or more. Should have been caught at S2 (decide-cases) of slice.lb-1993: the one-template
case of the chat was not checked against the shortcut.
