---
id: hard-parts.slice.chat-thread-attach-context
kind: hard-parts
slice: slice.chat-thread-attach-context
change: chg.2026-11-29.chat-thread-attach-context
status: done
skill_version: git:37cdd11a5 files:882d9a07
---
<!-- TEMPLATE for <book>-work/slices/slice.chat-thread-attach-context/hard-parts.md. The hard-part judge writes it.
     Section 1: one row per finder file. rows: how many rows the file has.
     Section 2: id hp.<slug>. found by: finder row ids (book.1, scale.2). Every finder row appears here once.
     becomes: one or more targets split by "; ". Each is a row id in cases.md, a q. id, "proof: <what to prove>", or "out of slice: <slice id>" (a risk left for later: the slice that will take it).
     Example: "label.delete~task.l.labels; proof: a label on task 501 is gone after the delete". check.py H05 checks each target.
     status: kept, or dropped (reason in becomes). Two finder rows of one fault go in one kept row's found by.
     (Older files may have a merged row, "same as hp.<id>" in becomes; H02 counts it with its kept row.)
     Section 3: every prompt, with the hard parts it led to, or "does not apply: <reason>". -->

# Hard parts: slice.chat-thread-attach-context

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | the book pages of the touched things and actions | finders/book.md | 10 |
| code | the code of the touched actions, at the newest version | finders/code.md | 12 |
| reference | the reference product docs (the docs of the product this app copies, if any) | finders/reference.md | 0 |
| findings | the findings file of bugs already written down | finders/findings.md | 7 |
| scale | read limits and sizes in the code (limits.md) | finders/scale.md | 6 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.upload-on-pick | A picked file is stored by the workspace from the pick, sent or not | the book's outside-value and keep rows say nothing in the box is written down, and the build uploads at pick and keeps the file 15 days | book.4 | chat-thread.keep.until-the-page-reloads | chat-thread.attach-context.k.upload-on-pick; q.chat-thread-attach-context-upload-on-pick | kept |
| hp.repository-copy-readers | A Repository contract attached to a chat becomes a file every app user may fetch | the Repository limits a document to its owner, Viewers and Legal Admin; the attach copies it under the chat's ALL_USERS upload scope | code.1, book.2, findings.6 | fe:data/composerAttachments.ts "export const ATTACHMENT_SCOPE = 'ALL_USERS' as const" | chat-thread.attach-context.k.repository-copy-readers; q.chat-thread-attach-context-repository-copy-readers; chat-thread.attach-context.k.attachment-readers | kept |
| hp.repository-row-for-non-legal | A Non-Legal requester in Submit with AI is offered Add from Repository | the row is drawn wherever an agent answers, and the Repository is Legal-only by a decided rule | book.1, code.2, findings.7 | legal-repository-document.r.only-legal-roles-use-the-repository | chat-thread.attach-context.k.repository-row-for-non-legal; q.chat-thread-attach-context-repository-row-for-non-legal; chat-thread.attach-context.k.who-may-the-bar | kept |
| hp.cloud-pickers | SharePoint reads a real account while three cloud origins are missing | k.outside says every picker list is written out; the build keeps the org SharePoint read and draws no Google Drive, OneDrive or Dropbox row; the SharePoint row's no-token words are still the developers' | code.7, code.6, findings.4, findings.5 | chat-thread.attach-context.k.outside | chat-thread.attach-context.k.cloud-pickers; q.chat-thread-attach-context-cloud-pickers | kept |
| hp.size-ceiling | The 50 MB, 7 MB and 30-file figures are the code's own | a ceiling is decided with no figure, and q.chat-composer-load-in-numbers is open; a group bigger than the slots left is refused whole, and a document past the size is refused only after its fetch | book.5, scale.6, scale.4, scale.5, book.6 | dec.2026-11-28.an-upload-takes-any-type-under-a-size-ceiling | chat-thread.attach-context.k.size-ceiling; q.chat-composer-load-in-numbers | kept |
| hp.repository-read-cap | The Repository picker stops at 200 documents and a server search at 25 | a group heading past the cap ticks only what was read and its count is short | scale.1, scale.2, findings.1 | fe:clavia/chat/repositoryPickerModel.ts "export const READ_CAP = 200" | chat-thread.attach-context.k.repository-read-cap; q.chat-composer-load-in-numbers | kept |
| hp.search-before-pages-land | A search typed while the picker is still reading says nothing matches | pages are read one after another and the search stays local to what arrived | scale.3 | fe:clavia/chat/repositoryPickerModel.ts "Nothing in the Repository matches" | proof: a search typed while the Repository pages are still being read waits for them and then finds a document on a later page, never showing the no-match words first | kept |
| hp.any-type | The 35-type list still refuses files | the PM decided any type with only a size ceiling | code.5 | dec.2026-11-28.an-upload-takes-any-type-under-a-size-ceiling | chat-thread.attach-context.k.any-type | kept |
| hp.picker-read-fails | The Repository picker really reads, so its read can fail | the case rows assume written-out lists and have no failed read | book.3 | chat-thread.attach-context.k.read-cap | chat-thread.attach-context.k.picker-read-fails | kept |
| hp.fetch-after-box-gone | A Repository add keeps fetching after its box is gone | its files go up and are stored with no message to carry them | code.3 | fe:clavia/chat/ThreadScreen.tsx "key={thread.id}" | chat-thread.attach-context.k.fetch-after-box-gone | kept |
| hp.which-chip-is-last | Backspace never takes a file off, and the book does not order pills and files | the chip rule promises Backspace takes the last chip | code.4, book.7 | chat-thread.attach-context.r.every-attachment-is-the-same-chip | chat-thread.attach-context.k.which-chip-is-last; q.chat-thread-attach-context-which-chip-is-last | kept |
| hp.escape-steps-back | Escape in the Repository picker closes it outright | the menu rule says Escape steps back before it closes | code.8 | chat-thread.attach-context.r.every-menu-opens-downward-and-every-list-takes-the-keyboard | proof: Escape in the Repository picker with no search typed goes back to the Add menu, and a second Escape closes the menu | kept |
| hp.docked-menu-placement | In a conversation every menu is pinned over the box | Add sits at the foot of the window once docked, so downward never has room | code.9, book.9, findings.2 | chat-thread.attach-context.x.a-short-window-pins-the-menu-and-scrolls-it | chat-thread.attach-context.k.docked-menu-placement; q.chat-thread-attach-context-docked-menu-placement | kept |
| hp.tag-in-the-docked-bar | Once a conversation starts the docked box draws five of the six controls, with no Tag button anywhere | the docked layout names Add, Improve Prompt and the library, not Tag | code.10, book.8 | chat-thread.attach-context.x.the-bar-docks-once-a-conversation-starts | chat-thread.attach-context.k.tag-in-the-docked-bar; q.chat-thread-attach-context-tag-in-the-docked-bar | kept |
| hp.which-boxes | One Composer draws five boxes and the page names none | the bar, the mic and the Add menu land unevenly in Projects and the AI flows | code.11, book.10, findings.3 | screen.composer.add | chat-thread.attach-context.k.which-boxes; q.chat-thread-attach-context-which-boxes | kept |
| hp.paste-a-link | The picker's search offers a pasted link nothing reads | the search rule matches name, counterparty and type only | code.12 | fe:clavia/chat/repositoryPickerModel.ts "search: 'Search the repository or paste a link'," | proof: the Repository picker's search line names no link, and a search matches only a document's name, counterparty and type | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| How the data is stored | hp.upload-on-pick; hp.fetch-after-box-gone |
| Scale and read limits | hp.size-ceiling; hp.repository-read-cap; hp.search-before-pages-land |
| Abuse | does not apply: a person can attach only what their own reads let them fetch; a caller who skips the screen meets the Repository's own server checks, unchanged by this slice |
| Who may do it | hp.repository-row-for-non-legal |
| How it reaches people | hp.which-boxes; hp.docked-menu-placement; hp.tag-in-the-docked-bar |
| Links to other things | hp.repository-copy-readers; hp.cloud-pickers |
| History that must survive a delete | does not apply: attaching writes no history row (chat-thread.history.none) |
| People part way through | does not apply: a running reply is untouched, answered in cases.md row chat-thread.attach-context~chat-turn.s.running |
| Different behaviour per kind | hp.which-chip-is-last; hp.any-type; hp.picker-read-fails |
| Two things at the same time | hp.fetch-after-box-gone |
| A trigger or timer that runs twice | does not apply: attaching starts no trigger and no timer; the cascade close is drawing only |
| Old data and the move to the new rule | does not apply: nothing stored before the change is rewritten; old attachments age out on their own 15 days |
