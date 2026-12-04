---
id: cases.lb-1992-template-chat-opens-for-its-people
kind: cases
slice: slice.lb-1992-template-chat-opens-for-its-people
change: chg.2026-12-02.lb-1992-template-chat-opens-for-its-people
status: draft
skill_version: git:082da3a2b files:d57ff6c2
---

# Cases: slice.lb-1992-template-chat-opens-for-its-people

## 1. What changes
the template's server chat gave no grant from the template's rights, so its people were sent Home, and a Commenter saw no box line; the book is right and the code follows it

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| legal-template.start-editing-with-chat | legal-template | domain | its page points at chat-thread.r.a-templates-conversation-is-read-by-its-templates-people | yes |
| chat-thread.template-thread | chat-thread | domain | chg names chat-thread.template-thread.r.opens-the-templates-conversation-with-it-beside | yes |

## 3. Ripple rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-template.start-editing-with-chat.k.json-legal-request-templateids | json-id | legal-request | legal-request keeps legal-template ids inside JSON at templateIds[]; the book has no link row | keep | the change only reads the template's kept chat id and the viewer's standing on the template when its chat opens; it writes no template and no request, so the template ids a request keeps are left as they are | none | two-way | fe:clavia/templates/chat/keptChatAccess.ts "t.chatId !== chatId) return { settled: true }" |
| chat-thread.template-thread~legal-template.l.conversation | ripple | legal-template.l.conversation | keep | keep | the kept chat id is read to decide whom the app lets into that one chat, and is never written by this change; a template that keeps another chat or none gives nothing extra, as chat-thread.template-thread.r.a-template-with-no-conversation-gets-one has it | none | two-way | fe:clavia/templates/chat/keptChatAccess.ts "t.chatId !== chatId) return { settled: true }" |

## 4. Part-way rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| chat-thread.template-thread~chat-turn.s.running | part-way | chat-turn.s.running | keep | keep | a reply still running is not stopped: the chat opens on it once the template is read, and a chat started on this page is never held back by that read, so a reply streaming in is not dropped | none | two-way | fe:clavia/templates/chat/TemplateServerThread.tsx "if (editKey && mounted) return <KeptChatGate" |

## 5. Step kind rows
None: no touched action edits a list of kinds that has an outside effect.

## 6. History rows
None: no history rule names a touched action, and no trigger listens to what it writes.

## 7. Other rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-template.start-editing-with-chat.k.commenter-on-an-archived-template | other | legal-template.start-editing-with-chat.t.commenter-box | n/a: the book gives a Commenter's line and an archived template's line, and does not order them | keep | the box shows the archived line, which also tells a Commenter why nothing can be sent; make-decisions may pick the other order (hp.commenter-on-an-archived-template-two-lines) | q.lb-1992-which-box-line-first | two-way | fe:clavia/templates/chat/keptChatAccess.ts "shut: t.status === 'archived' ? ARCHIVED_BOX" |
| chat-thread.template-thread.k.the-template-read-fails | other | chat-thread.template-thread.r.opens-the-templates-conversation-with-it-beside | n/a: the PM answer opens a stored chat whose own read fails; it does not say what a failed read of the template does | keep | a failed or refused template read gives nothing extra, so the chat's own share decides, as before this change; the chat is never opened to someone on a read nobody has (hp.the-template-read-fails) | q.lb-1992-template-read-fails | one-way | fe:clavia/templates/chat/keptChatAccess.ts "not read, refused, gone, or a template" |
| chat-thread.template-thread.k.removed-while-open | other | legal-template.r.list-share-and-chat-share-are-one-list | n/a: the book does not say what a chat page already open does when its person is taken off the template's share | keep | the page keeps what it read until the template is read again; then the chat closes for that person (hp.removed-while-the-chat-is-open) | q.lb-1992-removed-while-the-chat-is-open | one-way | fe:clavia/templates/chat/TemplateServerThread.tsx "if (now.settled) last.current = now" |

## 8. Questions
```question
id: q.lb-1992-which-box-line-first
blocks: [legal-template.start-editing-with-chat.k.commenter-on-an-archived-template]
ask: A Commenter opens the conversation of an archived template. Which line does the box show?
options: [the archived line, "This template is archived. Restore it to a draft to change it." | the Commenter line, "You can comment on this template but not change it."]
recommended: the archived line, "This template is archived. Restore it to a draft to change it."
default_if_no_answer: the archived line, "This template is archived. Restore it to a draft to change it."
door: two-way
who: make-decisions
status: open
```

```question
id: q.lb-1992-template-read-fails
blocks: [chat-thread.template-thread.k.the-template-read-fails]
ask: Edit with Chat opens a template's kept chat, and the read of the template's rights fails or is refused. What does a person the chat's own share does not name get?
options: [the chat's own share decides, as before: they are kept out of the chat (recommended) | a line in the chat's place says the chat could not be opened, with Retry, and nothing of the chat shows | the chat opens anyway, as for a stored chat whose own read fails]
recommended: the chat's own share decides, as before: they are kept out of the chat
default_if_no_answer: wait
door: one-way
who: the PM team
status: open
```

```question
id: q.lb-1992-removed-while-the-chat-is-open
blocks: [chat-thread.template-thread.k.removed-while-open]
ask: A person has a template's conversation open and is taken off the template's share list (or an Editor is made a Commenter, or the template is archived). What happens to the open page?
options: [it keeps what it read until the template is read again, then the chat closes for them (recommended) | the chat closes for them at once, with a line saying their access was removed | the open page stays until they leave it]
recommended: it keeps what it read until the template is read again, then the chat closes for them
default_if_no_answer: wait
door: one-way
who: the PM team
status: open
```
