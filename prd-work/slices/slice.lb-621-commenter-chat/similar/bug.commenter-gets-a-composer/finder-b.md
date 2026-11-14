---
slice: slice.lb-621-commenter-chat
bug: bug.commenter-gets-a-composer
finder: finder-b-lb621
angle: by screen
kind_of_miss: a who-may rule takes a control away from a role, but the screen reads the merged platform rights every user holds, so the role keeps the control
---

| place | why it may be the same miss |
|---|---|
| screen.playbook-chat.composer | the bug itself: the playbook's chat box is hidden only when `canSend` is false, and `canSend` comes from the record's merged rights: fe:clavia/chat/CaseChatHeader.tsx "const canSend = chatCase?.can.canSend ?? true" fed by fe:data/chatShare.ts "canSend: may('CREATE')" |
| screen.composer.box | a saved conversation's box in ThreadScreen hides on the same merged `canSend`: fe:clavia/chat/ThreadScreen.tsx "<div className=\"askwrap\" hidden={!!chatCase && !chatCase.can.canSend}>"; dec.2026-10-31.chat-sharing-follows-the-enterprise-chat says a Commenter sees no composer |
| screen.composer.send | the Send that reaches chat-thread.ask sits in that same box; with merged CREATE a Commenter on any shared saved chat (not only a playbook's) can send |
| screen.composer.enter | Enter in the box also starts chat-thread.ask, behind the same merged `canSend` |
| screen.bot-turn.suggestion | a suggestion starts chat-thread.ask from under a reply, outside the box; no row says it is hidden for a role without CREATE, so a Commenter may still send a turn even once the box is hidden |
| screen.thread-screen.share | Share shows "only to someone the chat gives SHARE", and the button reads useCaseAccess, the merged rights: fe:clavia/chat/ShareChat.tsx "const { canShare, ownerId } = useCaseAccess(caseId)"; if the app-wide role carries SHARE, a Commenter or Contributor keeps Share |
| screen.thread-screen.comment | the Comments box is "shut for anyone the chat gives no COMMENT", read from merged rights (fe:clavia/chat/ThreadScreen.tsx "canComment={chatCase.can.canComment}"); the server side does the same: be:docs/automations/lb-chat-comments.md "`add` also needs `COMMENT` (or `ALL`)" in `currentUserPermissions`, the merged list |
| screen.title.rename | Rename shows only for EDIT, and EDIT is in the app-wide role every user holds (fe:data/chatShare.ts "Not the record's merged rights: those add the app-wide role every user has (CREATE and EDIT on chats"), so a Commenter keeps Rename: fe:clavia/chat/CaseChatHeader.tsx "...(chatCase.can.canEdit ? [{ label: 'Rename'" |
| screen.title.delete | Delete shows on merged DELETE: fe:clavia/chat/CaseChatHeader.tsx "...(chatCase.can.canDelete"; the role table keeps Delete for Admin alone |
| screen.rename-chat.update | the save behind Rename renames the platform case; no row says it checks the person's own grant rather than the merged rights |
| screen.rename-chat.enter | the same save as screen.rename-chat.update |
| screen.delete-chat.confirm | deletes the platform case for good; the dialog is reached from row menus that draw Delete for everyone (actor.lawyer, actor.legal-admin, actor.requester) with no role check named |
| screen.rail.row-rename | the rail's row menu offers Rename on every row with no right named; a chat shared with a Commenter that shows in their list keeps Rename |
| screen.rail.row-delete | the rail's row menu offers Delete on every row: fe:clavia/history/chatRowActions.tsx "{ label: 'Delete', icon: 'trash' as const, danger: true" with no DELETE check |
| screen.rail.row-pin | Pin acts on the platform case from the row menu with no right named |
| screen.history-screen.row-rename | the History page uses the same chatRowActions menu, no role check |
| screen.history-screen.row-delete | the same chatRowActions Delete, no role check |
| screen.title.pin | in an agent-answered conversation Pin acts on the platform case (fe:clavia/chat/CaseChatHeader.tsx "run: chatCase.togglePin") and is not hidden by any right |
| screen.thread-screen.more-archive | Archive acts on the platform case of an agent-answered conversation; the role table gives no Commenter an archive, yet nothing hides it by role |
| chat-thread.r.only-the-starter-may-read-it | if the app-wide role also carries VIEW on chats, the merged rights let a person nobody shared the chat with read it; LB | chat.comments lets anyone with merged VIEW read the comments (be:docs/automations/lb-chat-comments.md "no `VIEW` (or `ALL`) in `currentUserPermissions`") |
| obj-lb-playbook.r.editors-are-the-owner-and-chat-openers | the seed: LB-637 moved the playbook's own edit rights to chatRightsOf, but the playbook page's chat controls (composer, Rename, Delete, Comments) still come from useCaseControls on the merged rights |
| obj-lb-playbook.c.may-edit | may-edit takes `chat.canSend`; any screen that passes a merged-rights `canSend` instead of chatRightsOf's would make a Commenter an editor again (fe:data/playbookAccess.ts "return isOwner(row, me) \|\| !!chat?.canSend") |
| screen.playbook-artifact.rename | decided for every editor; editor means chat Admin or Contributor, so the control must read the chat's role rows, not the merged rights |
| screen.playbooks-list-screen.edit-with-chat | "only for an editor of the playbook"; if the list ever reads the chat's rights it must be chatRightsOf, not useCaseAccess |
| screen.canvas.edit-with-chat | "Only the owner sees it"; decided editors are owner, chat Admin and Contributor, so whichever rights it reads decides whether a Commenter gets it |
| screen.request-page.ask-clavia | a request's Ask chat is a platform case too; if it is shared, the box follows the same merged rights |
| screen.request-doc-ask.send | target, no code yet: a document's Ask Clavia tab; legal-document.ask-in-pane.r.who-may-ask names who may ask, and a build reusing the chat's box would inherit the merged-rights composer |
