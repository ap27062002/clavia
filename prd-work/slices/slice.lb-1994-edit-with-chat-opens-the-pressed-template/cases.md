---
id: cases.lb-1994-edit-with-chat-opens-the-pressed-template
kind: cases
slice: slice.lb-1994-edit-with-chat-opens-the-pressed-template
change: chg.2026-12-02.lb-1994-edit-with-chat-opens-the-pressed-template
status: draft
skill_version: git:082da3a2b files:d57ff6c2
---

# Cases: slice.lb-1994-edit-with-chat-opens-the-pressed-template

## 1. What changes
the cards read back from a shared chat's history swapped the pressed template for the last one the chat built; the decided rule is kept and the code follows it

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| chat-thread.template-thread | chat-thread | domain | chg names chat-thread.template-thread.r.opens-the-templates-conversation-with-it-beside | yes |

## 3. Ripple rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| chat-thread.template-thread~legal-template.l.conversation | ripple | legal-template.l.conversation | keep | keep | the chat id each template keeps is read as today and never changed: only which template the browser shows beside the chat changes (chat-thread.template-thread.r.opens-the-templates-conversation-with-it-beside) | none | two-way | see chat-thread.template-thread~legal-template.l.conversation |

## 4. Part-way rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| chat-thread.template-thread~chat-turn.s.running | part-way | chat-turn.s.running | keep | keep | a reply still running in the kept chat goes on; when it ends and the chat is read again, its old cards no longer switch the panel, and a template that reply makes opens beside the chat (the first of them) when its card lands after the chat's first read; a card already there on the first read counts as history and stays a click away on its card (hp.running-reply-card) | none | two-way | see chat-thread.template-thread~chat-turn.s.running |

## 5. Step kind rows
None: no touched action edits a list of kinds that has an outside effect.

## 6. History rows
None: no history rule names a touched action, and no trigger listens to what it writes.

## 7. Other rows
None: no other rows yet. The hard-part judge adds them.

## 8. Questions
None: no questions yet.
