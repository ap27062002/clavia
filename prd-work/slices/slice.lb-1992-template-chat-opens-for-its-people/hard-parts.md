---
id: hard-parts.slice.lb-1992-template-chat-opens-for-its-people
kind: hard-parts
slice: slice.lb-1992-template-chat-opens-for-its-people
change: chg.2026-12-02.lb-1992-template-chat-opens-for-its-people
status: done
skill_version: git:082da3a2b files:d57ff6c2
---

# Hard parts: slice.lb-1992-template-chat-opens-for-its-people

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | the book pages of the touched things and actions | finders/book.md | 5 |
| code | the code of the touched actions, at the newest version | finders/code.md | 7 |
| reference | the reference product docs (the docs of the product this app copies, if any) | finders/reference.md | 2 |
| findings | the findings file of bugs already written down | finders/findings.md | 4 |
| scale | read limits and sizes in the code (limits.md) | finders/scale.md | 0 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.the-kept-chat-from-history-has-no-gate | History reopens a kept chat made in Upload, Extract or Describe at /chat/tpl-ses-<flow>?case=<id>, and a typed /chat/c/<id> goes through ClaviaCopilot.tsx; neither address names the template, so neither gives the grant or the box line | the book rule holds however the chat is opened, and an archived template is read only from History; this change gates only the Edit with Chat address, so those other doors still send a Legal Admin Home (they stay shut, not open: no privacy leak) | code.3, code.4, reference.1, book.2 | fe:clavia/templates/chat/TemplateServerThread.tsx "if (editKey && mounted) return <KeptChatGate" · `app/src/clavia/assistant/ClaviaCopilot.tsx` | out of slice: slice.lb-1992-template-chat-from-history | kept |
| hp.the-sibling-header-on-the-template-chat-agrees | the sibling `app/src/clavia/templates/chat/TemplateServerThread.tsx` passes the grant only through KeptChatGate, for the chat the template keeps | it is the changed file itself; the grant is never given to another ?case=, so it agrees with the change on the same stored chat id | code.5 | fe:clavia/templates/chat/keptChatAccess.ts "shut: t.status === 'archived' ? ARCHIVED_BOX" | proof: the grant is for the template's kept chat only, never another ?case= (TemplateServerThread.dom.test.ts) | kept |
| hp.a-deleted-template-keeps-its-people | after a delete the template reads as gone, so the grant goes; the book says the people who had the chat keep it, from a list kept on the conversation at the delete, and see "This template was deleted." | no list of those people is kept anywhere the client can read; it needs a backend list first | book.1, code.2 | chat-thread.r.a-templates-conversation-is-read-by-its-templates-people | out of slice: slice.lb-1992-deleted-template-chat-keeps-its-people | kept |
| hp.the-chat-share-drifts-from-the-template-share | Editors and Commenters are on the template share but not on the chat share, although the book makes them one list | the client grant covers the drift on screen; the lists themselves still differ, and a person on the chat share but not the template one reads the chat while the draft beside it is refused | book.3, reference.2, findings.4 | legal-template.r.list-share-and-chat-share-are-one-list | out of slice: slice.lb-1992-chat-share-follows-template-share | kept |
| hp.one-chat-several-templates-different-status | one chat kept by several templates gets its box from the template on the address, so the same person sees the archived line from one and a working box from another | the book does not say which template decides the box for the chat itself | book.4 | chat-thread.template-thread.x.one-chat-three-templates | out of slice: slice.lb-1992-chat-of-several-templates-box | kept |
| hp.commenter-on-an-archived-template-two-lines | a Commenter on an archived template matches both the commenter line and the archived line; the code shows the archived line | the book orders neither line, so a proof written from either can fail a right build | book.5 | legal-template.start-editing-with-chat.t.commenter-box | legal-template.start-editing-with-chat.k.commenter-on-an-archived-template; q.lb-1992-which-box-line-first | kept |
| hp.the-template-read-fails | when Read get fails, the person gets no grant and the chat's own share decides, so a Legal Admin is sent Home with no word | the PM answer opens a stored chat whose read fails; the template read is a different read, and opening the chat on a failed read would let in someone the template may refuse | code.1 | fe:clavia/templates/chat/keptChatAccess.ts "not read, refused, gone, or a template" | chat-thread.template-thread.k.the-template-read-fails; q.lb-1992-template-read-fails | kept |
| hp.removed-while-the-chat-is-open | a person taken off the template share while its chat is open keeps the grant until the template is read again, then is sent Home with no word | the book does not say what an open chat does when its person is removed; the timing is the refetch's | code.6, findings.3 | fe:clavia/templates/chat/TemplateServerThread.tsx "if (now.settled) last.current = now" | chat-thread.template-thread.k.removed-while-open; q.lb-1992-removed-while-the-chat-is-open | kept |
| hp.the-panel-wording-is-refused | Legal Template / Doc checks the template rights, then calls /api/doc with a session as the person, and the doc service refuses a Legal Admin or Editor it was never shared with (403 NO_ACCESS) | the chat now opens for them, but the template beside it still says "Couldn't load the wording"; the client sends only the doc path, so the fix is the automation's | code.7 | fe:clavia/templates/api/editorDoc.ts "throw new TemplateError('not-allowed', why)" | out of slice: slice.lb-1992-template-doc-reads-for-its-people | kept |
| hp.chat-access-is-held-on-screen | who may send in a chat is held on screen; the platform role lets every signed-in person write to every chat, so a Commenter can send by a direct call | this change adds screen-only limits (a Commenter's shut box, the kept chat only) on top of that, as the playbook grant (LB-997) did | findings.1, findings.2 | findings:part-1-chat.md "the same chat is still readable, in full" | out of slice: slice.lb-1992-chat-rights-on-the-server | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| How the data is stored | does not apply: the change stores nothing; it reads the kept chat id and the rights Read get already answers |
| Scale and read limits | does not apply: one template read by its key and one chat's grants, no page size (finders/scale.md, 0 rows) |
| Abuse | hp.chat-access-is-held-on-screen |
| Who may do it | hp.the-chat-share-drifts-from-the-template-share; hp.the-template-read-fails; hp.chat-access-is-held-on-screen |
| How it reaches people | hp.the-kept-chat-from-history-has-no-gate; hp.the-panel-wording-is-refused |
| Links to other things | hp.the-sibling-header-on-the-template-chat-agrees; hp.one-chat-several-templates-different-status |
| History that must survive a delete | hp.a-deleted-template-keeps-its-people |
| People part way through | hp.removed-while-the-chat-is-open |
| Different behaviour per kind | hp.commenter-on-an-archived-template-two-lines |
| Two things at the same time | hp.removed-while-the-chat-is-open |
| A trigger or timer that runs twice | does not apply: the change adds no trigger and no timer; it only reads when a chat opens |
| Old data and the move to the new rule | hp.the-chat-share-drifts-from-the-template-share |
