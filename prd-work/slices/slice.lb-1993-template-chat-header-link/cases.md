---
id: cases.lb-1993-template-chat-header-link
kind: cases
slice: slice.lb-1993-template-chat-header-link
change: chg.2026-12-02.lb-1993-template-chat-header-link
status: draft
skill_version: git:082da3a2b files:d57ff6c2
---

# Cases: slice.lb-1993-template-chat-header-link

## 1. What changes
Vinay Khatri decided on LB-1993 that a template chat's header brings its template back, as a playbook chat's header does

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| canvas.open-template | canvas | domain | chg names canvas.open-template.r.the-template-chats-header-brings-it-back | yes |

## 3. Ripple rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| canvas.open-template~canvas.l.template | ripple | canvas.l.template | keep | keep | the header shortcut and Outputs and files only start the same open a card starts, naming the template by its key, so the template record is left as it is; a deleted one leaves the header (canvas.open-template.k.header-gone-or-renamed) and its reply card still opens the frame that reads its own line; see canvas.open-template.r.a-gone-template-keeps-the-frame-open | none | two-way | see legal-template.r.a-deleted-templates-link-says-so |

## 4. Part-way rows
None: no touched action is on a thing that people part way through reach.

## 5. Step kind rows
None: no touched action edits a list of kinds that has an outside effect.

## 6. History rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| canvas.open-template~canvas.history.none | history | canvas.history.none | copies nothing; personal none | keep | the two header controls add a new way to start the open but no history row, so nothing is copied and the canvas still records only the frame's own values; see canvas.open-template.r.the-template-chats-header-brings-it-back | none | two-way | fe:clavia/artifact/artifactStore.ts "create<ArtifactStore>((set) => ({" |

## 7. Other rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| canvas.open-template.k.edit-chat-with-siblings | other | canvas.open-template.r.the-template-chats-header-brings-it-back | none | keep | hp.edit-chat-with-siblings: after the change an Edit with Chat chat names only the template it edits, in the shortcut and in Outputs and files, also when the chat made sibling templates, because the new rule names the chat by how it was opened and chat-thread.template-thread.r.opens-the-templates-conversation-with-it-beside keeps that template beside it and its changes on it; a sibling stays a click away on its own reply card, and the build's list of the edited template plus every sibling changes to the edited one alone; a brand-new Edit with Chat chat with no id yet names the route's template too, since the header reads it as the reader whether or not the chat has an id, and shows the shortcut once that read answers | none | two-way | see chat-thread.template-thread.r.opens-the-templates-conversation-with-it-beside |
| canvas.open-template.k.beside-and-target-differ | other | chat-thread.template-thread.r.opens-the-templates-conversation-with-it-beside | none | keep | hp.beside-and-target-differ: after the change the header of an Edit with Chat chat offers only the template it edits (canvas.open-template.k.edit-chat-with-siblings), so the header never puts a sibling beside it and Clavia's changes stay on that template, as chat-thread.template-thread.r.opens-the-templates-conversation-with-it-beside says; a sibling put beside by its reply card is today's card open (canvas.open-template.r.a-template-opens-beside-the-conversation), which this change does not touch | none | two-way | see chat-thread.template-thread.r.opens-the-templates-conversation-with-it-beside |
| canvas.open-template.k.header-name-for-unseen-template | other | canvas.open-template.r.who-may-not-see-it-sees-nothing-of-it | none | unknown | hp.header-name-for-unseen-template: the chat's card titles carry a template's name to every reader of the chat, while canvas.open-template.r.who-may-not-see-it-sees-nothing-of-it shows a person who may not see the template nothing of it, its name included; whether such a reader reads the name in the header is a privacy call the person makes; the build holds the recommended option: the header reads each of the chat's templates as the reader, with the template page's own read, and names a template only when that read answers, never from a card title, so only what the reader may see is named; it stays unknown until the question is answered | q.template-chat-header-name-for-unseen-template | one-way | fe:clavia/templates/chat/serverCards.ts "...(c.title ? { name: c.title } : {})" |
| canvas.open-template.k.header-gone-or-renamed | other | canvas.open-template.r.a-gone-template-keeps-the-frame-open | none | clear | hp.gone-or-renamed-in-header: after the change the header reads each of the chat's templates as the reader, with the template page's own read of it, and names it by the current name that read answers, so a renamed one shows its new name; an archived one is still named, read only, to the people whose read of it answers, because offered nowhere is about use, Intake and Use Template (legal-template.archive.r.an-archived-template-is-read-only-and-offered-nowhere, legal-template.c.is-offered), and its conversation is still read from History (legal-template.edit-with-chat-land-the-change.r.an-archived-template-takes-no-change); a deleted one leaves the header, since its read answers not found and there is nothing to bring back, and its reply card still opens the frame that says This template has been deleted. (canvas.open-template.r.a-gone-template-keeps-the-frame-open); while a read is loading, and when it is refused or fails, the header shows nothing for that template rather than Untitled template, which stays only for a template with no name | none | two-way | fe:clavia/templates/chat/TemplateServerThread.tsx "queries: templates.map((x) => templateReadQuery(x.key))," |
| canvas.open-template.k.new-ways-in | other | screen.template-chat.open-template | none | keep | hp.new-ways-in-not-listed: after the change canvas.open-template is started from three controls, the reply card, screen.template-chat.open-template and screen.template-chat.outputs, so its started_from lists all three at write-back, as canvas.open-playbook lists screen.playbook-chat.open-playbook; the open itself is the one a card starts | none | two-way | see canvas.open-playbook |
| canvas.open-template.k.header-reads-50-messages | other | canvas.open-template.r.the-template-chats-header-brings-it-back | none | keep | hp.header-reads-50-messages: after the change Outputs and files lists the templates the chat's replies made that the reader may see, among the chat's latest 1,050 messages (the latest page and at most 20 older pages of 50), and the shortcut's first is the first of those; each found template is read as the reader with the template page's own read, so one never opened in this browser, or opened before a reload, is listed once that read answers; a failed read of the older pages keeps what it read and is read again at most 3 times, 10 seconds apart; it stores nothing | q.template-chat-header-older-reads | two-way | fe:data/copilotCase.ts "const PAGE = 50" |

## 8. Questions
```question
id: q.template-chat-header-name-for-unseen-template
blocks: [canvas.open-template.k.header-name-for-unseen-template]
ask: A template chat's header now shows Open <the template's name> and <the template's name> · Template. The name comes from the chat's own messages, so a person who may read the chat but may not see one of its templates (for example a template of a multi-template chat whose share was changed, or a reader the template's rights leave out) would read that template's name in the header, while the template itself shows them "You don't have access to this template" and nothing of it, its name included. Who may see a template's name in a chat's header?
options: [only a person who may see the template (legal-template.c.may-see): for anybody else the header leaves that template out, and shows neither control when no template is left (recommended) | anybody who may read the chat, as built, since the name is already in the chat's own messages | anybody who may read the chat sees the controls, but with a neutral label (Open template) and no name for a template they may not see]
recommended: only a person who may see the template (legal-template.c.may-see): for anybody else the header leaves that template out, and shows neither control when no template is left
default_if_no_answer: wait
level: main
door: one-way
who: product owner
status: open
```

```question
id: q.template-chat-header-older-reads
blocks: [canvas.open-template.k.header-reads-50-messages]
ask: A template chat's header reads the chat's older pages to list every template its replies made. A very long chat, and an older page whose read fails, leave limits. How far back must Outputs and files reach, and what happens when an older read fails?
options: [the latest 1,050 messages (the latest page and 20 older pages of 50), and a failed older read is read again at most 3 times, 10 seconds apart, as built (recommended) | the whole chat, however long, reading every older page | only the latest page of 50 messages, with no older read]
recommended: the latest 1,050 messages (the latest page and 20 older pages of 50), and a failed older read is read again at most 3 times, 10 seconds apart, as built
default_if_no_answer: keep today
level: edge
door: two-way
who: product owner
status: open
```
