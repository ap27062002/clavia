---
id: cases.chat-thread-attach-context
kind: cases
slice: slice.chat-thread-attach-context
change: chg.2026-11-29.chat-thread-attach-context
status: draft
skill_version: git:37cdd11a5 files:882d9a07
---

# Cases: slice.chat-thread-attach-context

## 1. What changes
target text kept; the code must follow it (gap rows missing-action:chat-thread.attach-context, rule-differs:chat-thread.attach-context.r.every-menu-opens-downward-and-every-list-takes-the-keyboard, rule-differs:chat-thread.attach-context.r.the-bar-keeps-its-order-and-send-never-moves)

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| chat-thread.attach-context | chat-thread | domain | chg names chat-thread.attach-context | yes |

## 3. Ripple rows
None: no touched action has a link to answer.

## 4. Part-way rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| chat-thread.attach-context~chat-turn.s.running | part-way | chat-turn.s.running | keep | keep | after the change Add, the Repository picker and the cloud rows stay usable while a reply is still running and reach no turn: the plus button is off only while files go up or a Repository document is fetched, and Send turns into Stop as before, so a running reply goes on drawing untouched | none | two-way | fe:clavia/chat/Composer.tsx "disabled={cp && (files.isUploading" |

## 5. Step kind rows
None: no touched action edits a list of kinds that has an outside effect.

## 6. History rows
None: no history rule names a touched action, and no trigger listens to what it writes.

## 7. Other rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| chat-thread.attach-context.k.who-may-the-bar | other | chat-thread.attach-context.k.who-may | none | unknown | r1.01: the action's front matter lets only a lawyer and a legal admin attach, while chat-thread.attach-context.k.who-may says anybody who may write in the box, and the whole Add menu is drawn in Submit with AI's box where a requester types; which people get Add is a permission the PM confirms | q.chat-composer-who-may-use-the-bar-controls | one-way | see chat-thread.attach-context.k.who-may |
| chat-thread.attach-context.k.upload-on-pick | other | chat-thread.attach-context.k.outside-value | none | unknown | o.02, hp.upload-on-pick: a picked file goes up the moment it is picked, before Send, and the workspace stores it for 15 days, while chat-thread.attach-context.k.outside-value says nothing leaves the box until the message is sent and chat-thread.keep.until-the-page-reloads keeps nothing; whether a file is stored before the send, and what happens to one taken off or never sent, is stored data the PM decides | q.chat-thread-attach-context-upload-on-pick | one-way | fe:clavia/chat/useComposerAttachments.ts "if (take.length) void uppy.addFiles(take.map(renamed))" |
| chat-thread.attach-context.k.attachment-readers | other | chat-thread.attach-context.k.outside-value | none | unknown | found in S3 by the decision maker: every file attached from a disk, a folder or SharePoint goes up under the chat's ALL_USERS scope, so any signed-in user of the app may fetch it, not only the readers of the conversation; who may read an attached file is a privacy and access call the PM makes | q.chat-thread-attach-context-attachment-readers | one-way | fe:data/composerAttachments.ts "export const ATTACHMENT_SCOPE = 'ALL_USERS' as const" |
| chat-thread.attach-context.k.repository-copy-readers | other | legal-repository-document.r.access-by-source-and-share | none | unknown | hp.repository-copy-readers: Add from Repository downloads the document and uploads it again under the chat's ALL_USERS scope, so a contract only its owner, its Viewers and Legal Admin may read becomes a file every user of the app may fetch, and every reader of the conversation sees it; who may read a Repository document after it is attached is a privacy and access call for the PM | q.chat-thread-attach-context-repository-copy-readers | one-way | fe:data/composerAttachments.ts "export const ATTACHMENT_SCOPE = 'ALL_USERS' as const" |
| chat-thread.attach-context.k.repository-row-for-non-legal | other | legal-repository-document.r.only-legal-roles-use-the-repository | none | unknown | hp.repository-row-for-non-legal: the Add from Repository row is drawn in every box an agent answers, Submit with AI included, where a Non-Legal requester types, while legal-repository-document.r.only-legal-roles-use-the-repository keeps the Repository from the Non-Legal side everywhere; who sees the row is a permission the PM confirms | q.chat-thread-attach-context-repository-row-for-non-legal | one-way | fe:clavia/chat/Composer.tsx "{row('repo', 'Add from Repository', null, {" |
| chat-thread.attach-context.k.cloud-pickers | other | chat-thread.attach-context.k.outside | none | unknown | o.03, hp.cloud-pickers: the SharePoint row reads the organization's real SharePoint on its connection, and Google Drive, OneDrive and Dropbox have no row at all, while chat-thread.attach-context.k.outside says every cloud picker shows a written-out list and reads no account; keeping a real read of an outside system, or drawing lists that look real and are not, is the PM's call | q.chat-thread-attach-context-cloud-pickers | one-way | fe:clavia/chat/Composer.tsx "const sp = useSharePoint(cp && plusOpen)" |
| chat-thread.attach-context.k.size-ceiling | other | chat-thread.attach-context.k.read-cap | none | unknown | o.04, hp.size-ceiling: the build keeps 50 MB a file, 7 MB a picture and 30 files a message, figures the book never chose; dec.2026-11-28.an-upload-takes-any-type-under-a-size-ceiling decided a ceiling with no figure and sent the number to engineering, so the figures wait on that answer | q.chat-composer-load-in-numbers | one-way | fe:data/composerAttachments.ts "export const MAX_FILES = 30" |
| chat-thread.attach-context.k.repository-read-cap | other | chat-thread.attach-context.r.a-group-heading-takes-the-whole-group | none | unknown | hp.repository-read-cap: the Repository picker reads 25 rows a page and stops at 200, so past 200 a group heading ticks only the documents read and its count is short, and a server search reads one page of 25; the figure waits on the load numbers | q.chat-composer-load-in-numbers | one-way | fe:clavia/chat/repositoryPickerModel.ts "export const READ_CAP = 200" |
| chat-thread.attach-context.k.any-type | other | chat-thread.attach-context.k.wrong-file | none | keep | hp.any-type: after the change the upload takes a file of any type, as chat-thread.attach-context.k.wrong-file and dec.2026-11-28.an-upload-takes-any-type-under-a-size-ceiling say; the 35-type list in the build goes, and a Repository document is no longer turned away after it was fetched | none | two-way | see dec.2026-11-28.an-upload-takes-any-type-under-a-size-ceiling |
| chat-thread.attach-context.k.picker-read-fails | other | chat-thread.attach-context.r.a-group-heading-takes-the-whole-group | none | keep | hp.picker-read-fails: after the change a Repository read that fails draws a line in the picker that says the Repository could not be read, the confirm stays dead, and the box still sends; an empty Repository and a search that matches nothing keep their own words, as chat-thread.attach-context.r.a-group-heading-takes-the-whole-group says | none | two-way | fe:clavia/chat/RepositoryPicker.tsx "const failed = !!base && !base.data" |
| chat-thread.attach-context.k.fetch-after-box-gone | other | chat-thread.attach-context.k.outside-value | none | block | hp.fetch-after-box-gone: after the change a Repository add still being fetched when its box goes away (a switch to another conversation) stops, and none of its documents go up with no message to carry them | none | two-way | fe:clavia/chat/Composer.tsx "const addFromRepository = async (rows: RepositoryRow[]) => {" |
| chat-thread.attach-context.k.which-chip-is-last | other | chat-thread.attach-context.r.every-attachment-is-the-same-chip | none | keep | hp.which-chip-is-last: Backspace at the start reads only the pills, so an attached file is never taken off by it, and with pills and files both in the box the book does not say which one is last. Decided: dec.2026-11-29.backspace-takes-off-the-chip-added-last. | q.chat-thread-attach-context-which-chip-is-last | two-way | fe:clavia/chat/Composer.tsx "if (e.key === 'Backspace' && sorted.length" |
| chat-thread.attach-context.k.tag-in-the-docked-bar | other | chat-thread.attach-context.r.the-bar-keeps-its-order-and-send-never-moves | none | keep | hp.tag-in-the-docked-bar: the docked bar moves Add, Improve Prompt and the library to a line underneath and says nothing of Tag; the build hides Tag in the docked box, so a control of the decided six goes. Decided: dec.2026-11-29.tag-moves-to-the-docked-line-with-add. | q.chat-thread-attach-context-tag-in-the-docked-bar | two-way | fe:clavia/chat/composer-plus.css ".ask.ask-mini .ask-tag { display: none; }" |
| chat-thread.attach-context.k.docked-menu-placement | other | chat-thread.attach-context.r.every-menu-opens-downward-and-every-list-takes-the-keyboard | none | keep | hp.docked-menu-placement: in a conversation Add sits on the line at the foot of the window, so a menu can never open downward with room; the build pins it so it fits, over the box, which a person cannot tell from a menu that flipped up. Decided: dec.2026-11-29.a-docked-menu-sits-just-above-its-line. | q.chat-thread-attach-context-docked-menu-placement | two-way | fe:clavia/chat/Composer.tsx "return Math.max(12, Math.min(anchorTop, innerHeight - 12" |
| chat-thread.attach-context.k.which-boxes | other | chat-thread.attach-context.r.the-bar-keeps-its-order-and-send-never-moves | none | keep | o.01, hp.which-boxes: one Composer draws five boxes (New Chat, a conversation, the Projects ask box, Build with AI, Submit with AI); the page names no box, so whether the decided bar and the Add menu's origins reach the Projects box and the AI flows is open. Decided: dec.2026-11-29.the-decided-bar-reaches-every-box. | q.chat-thread-attach-context-which-boxes | two-way | fe:clavia/projects/ProjectPage.tsx "Ask about this project" |

## 8. Questions

```question
id: q.chat-thread-attach-context-attachment-readers
blocks: [chat-thread.attach-context.k.attachment-readers]
ask: Every file a person attaches from their disk, a folder or SharePoint goes up under the scope every chat attachment uses, which any signed-in user of the app may fetch, not only the people who may read the conversation. Who may read an attached file?
options: [only the person who attached it, Clavia's agent and the people the conversation is shared with (recommended) | any signed-in user of the app, as built]
recommended: only the person who attached it, Clavia's agent and the people the conversation is shared with
default_if_no_answer: wait
level: main
door: one-way
who: product owner
status: open
```

```question
id: q.chat-composer-who-may-use-the-bar-controls
blocks: [chat-thread.attach-context.k.who-may-the-bar, chat-thread.improve-an-ask.k.who-may-the-bar, chat-thread.tag-in-an-ask.k.who-may-the-bar]
ask: Who gets Add, Improve Prompt and Tag in the box? Their action pages let only a lawyer and a legal admin use them, but the same pages' case rows and the screens page say anybody who may write in the box, and a Non-Legal requester writes in Submit with AI's box, where the whole Add menu is drawn today.
options: [anybody who may write in the box gets every control of the bar, requesters included, and the action pages' who_may is widened to say so; the Repository row alone follows its own question (recommended) | only lawyers and legal admins get Add, Improve Prompt and Tag, and a requester's box draws none of them]
recommended: anybody who may write in the box gets every control of the bar, requesters included, and the action pages' who_may is widened to say so; the Repository row alone follows its own question
default_if_no_answer: wait
level: main
door: one-way
who: product owner
status: open
```

```question
id: q.chat-thread-attach-context-upload-on-pick
blocks: [chat-thread.attach-context.k.upload-on-pick]
ask: When a person picks a file in the Add menu, the build sends it up at once, before they press Send, and the workspace keeps it for 15 days, whether or not the message is ever sent. The book says nothing leaves the box until the send. Should a file go up when it is picked, or only when the message is sent? And what happens to a file taken off, or left in a box that is never sent?
options: [keep upload on pick as built, and the book's row says a picked file is stored by the workspace for 15 days from the pick, sent or not (recommended) | hold every file in the browser and upload it only on Send, so a file taken off or never sent is never stored | upload on pick, and take a file off the workspace when it is removed from the box or the box is left unsent]
recommended: keep upload on pick as built, and the book's row says a picked file is stored by the workspace for 15 days from the pick, sent or not
default_if_no_answer: wait
level: main
door: one-way
who: product owner
status: open
```

```question
id: q.chat-thread-attach-context-repository-copy-readers
blocks: [chat-thread.attach-context.k.repository-copy-readers]
ask: Add from Repository downloads the contract and uploads a copy into the chat under the scope every chat attachment uses today, which any user of the app may fetch, and every reader of the conversation sees it. In the Repository the same contract is seen only by its owner, its Viewers and Legal Admin. Who may read the copy once it is attached?
options: [the copy is readable only by the person who attached it and Clavia's agent, and a shared conversation shows the chip without opening the file to others (recommended) | the copy follows the chat: whoever may read the conversation may read the file, as built | only Repository documents the conversation's readers may already see can be attached]
recommended: the copy is readable only by the person who attached it and Clavia's agent, and a shared conversation shows the chip without opening the file to others
default_if_no_answer: wait
level: main
door: one-way
who: product owner
status: open
```

```question
id: q.chat-thread-attach-context-repository-row-for-non-legal
blocks: [chat-thread.attach-context.k.repository-row-for-non-legal]
ask: The Add menu shows Add from Repository in every box Clavia answers, Submit with AI included, where a Non-Legal requester types. The Repository's own rule says the Non-Legal side never sees the Repository. Should the Repository row be drawn only for people with a Legal role?
options: [draw the Repository row only for people with a Legal role, everywhere the Add menu is drawn (recommended) | draw it for everyone and let the Repository's own read refuse a Non-Legal person, as built]
recommended: draw the Repository row only for people with a Legal role, everywhere the Add menu is drawn
default_if_no_answer: wait
level: main
door: one-way
who: product owner
status: open
```

```question
id: q.chat-thread-attach-context-cloud-pickers
blocks: [chat-thread.attach-context.k.cloud-pickers]
ask: The book says every cloud picker in the Add menu shows a written-out list and reads no account, and lists six origins. The build reads the organization's real SharePoint on its connection, and has no Google Drive, OneDrive or Dropbox row. Which should the menu offer now?
options: [keep the real SharePoint picker as built, and leave Google Drive, OneDrive and Dropbox out of the menu until the cloud pickers are written in detail (feat.chat-composer.scope.cloud-pickers-in-detail), with the book saying so (recommended) | keep the real SharePoint picker and add Google Drive, OneDrive and Dropbox rows that show written-out lists | turn SharePoint into a written-out list too, so no picker reads an account]
recommended: keep the real SharePoint picker as built, and leave Google Drive, OneDrive and Dropbox out of the menu until the cloud pickers are written in detail (feat.chat-composer.scope.cloud-pickers-in-detail), with the book saying so
default_if_no_answer: wait
level: main
door: one-way
who: product owner
status: open
```

```question
id: q.chat-thread-attach-context-which-chip-is-last
blocks: [chat-thread.attach-context.k.which-chip-is-last]
ask: Backspace at the start of the box takes off the last chip. The box can hold pills (a skill, a tag, a source) and attached files at once. Which one is last?
options: [the one added last, whatever its kind, so Backspace undoes the newest addition (recommended) | the last attached file first, then the pills | the last pill first, then the files, as built for pills]
recommended: the one added last, whatever its kind, so Backspace undoes the newest addition
default_if_no_answer: the one added last, whatever its kind, so Backspace undoes the newest addition
level: main
door: two-way
who: make-decisions agent
status: answered
answer: the one added last, whatever its kind, so Backspace undoes the newest addition (dec.2026-11-29.backspace-takes-off-the-chip-added-last)
```

```question
id: q.chat-thread-attach-context-tag-in-the-docked-bar
blocks: [chat-thread.attach-context.k.tag-in-the-docked-bar]
ask: Once a conversation starts the bar docks: Add, Improve Prompt and the prompt library move to a line underneath, and the box keeps the text, the mic and Send. The rule does not say where Tag goes. The build hides it. Where does Tag go?
options: [Tag moves to the line underneath with Add, Improve Prompt and the library, so none of the six controls goes (recommended) | Tag stays hidden in the docked box and typing @ still opens the menu, as built | Tag stays in the box beside the mic]
recommended: Tag moves to the line underneath with Add, Improve Prompt and the library, so none of the six controls goes
default_if_no_answer: Tag moves to the line underneath with Add, Improve Prompt and the library, so none of the six controls goes
level: main
door: two-way
who: make-decisions agent
status: answered
answer: Tag moves to the line underneath with Add, Improve Prompt and the library, so none of the six controls goes (dec.2026-11-29.tag-moves-to-the-docked-line-with-add)
```

```question
id: q.chat-thread-attach-context-docked-menu-placement
blocks: [chat-thread.attach-context.k.docked-menu-placement]
ask: Menus open downward and pin when space is short. In a conversation, Add sits on the line at the foot of the window, so there is never room below it. Where does its menu go?
options: [pin it so its foot sits just above the line it opened from, over the box, and scroll inside itself when it is taller than the room, as built (recommended) | open it as a sheet from the foot of the window]
recommended: pin it so its foot sits just above the line it opened from, over the box, and scroll inside itself when it is taller than the room, as built
default_if_no_answer: pin it so its foot sits just above the line it opened from, over the box, and scroll inside itself when it is taller than the room, as built
level: main
door: two-way
who: make-decisions agent
status: answered
answer: pin it so its foot sits just above the line it opened from, over the box, and scroll inside itself when it is taller than the room (dec.2026-11-29.a-docked-menu-sits-just-above-its-line)
```

```question
id: q.chat-thread-attach-context-which-boxes
blocks: [chat-thread.attach-context.k.which-boxes]
ask: One composer draws five boxes: New Chat, a conversation, the Projects ask box, Build with AI and Submit with AI. The attach page names no box. Do the decided bar and the Add menu reach all five?
options: [the bar's order and its six controls reach every box the composer draws, since the new composer replaced the old one everywhere; the Add menu's origins reach every box where Clavia answers, and the Projects box's Add is left for its own slice (recommended) | only New Chat and a conversation get the new bar and Add menu, and the other boxes keep the old one]
recommended: the bar's order and its six controls reach every box the composer draws, since the new composer replaced the old one everywhere; the Add menu's origins reach every box where Clavia answers, and the Projects box's Add is left for its own slice
default_if_no_answer: the bar's order and its six controls reach every box the composer draws, since the new composer replaced the old one everywhere; the Add menu's origins reach every box where Clavia answers, and the Projects box's Add is left for its own slice
level: main
door: two-way
who: make-decisions agent
status: answered
answer: the decided bar and the Add menu's origins reach New Chat, a conversation and Build with AI, the boxes a lawyer or legal admin writes in; Dictate is drawn in no box until dictation is decided; whether a requester's box (Submit with AI, a request's Ask Clavia) draws Add, Tag and Improve Prompt waits on q.chat-composer-who-may-use-the-bar-controls, and the Projects ask box waits on q.chat-thread-attach-context-projects-box (dec.2026-11-29.the-decided-bar-reaches-every-box)
```
