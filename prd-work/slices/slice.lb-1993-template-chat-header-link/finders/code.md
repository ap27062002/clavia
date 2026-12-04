---
finder: code
slice: slice.lb-1993-template-chat-header-link
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | In an Edit with Chat chat that is the conversation of several templates, Outputs and files lists the edited template plus every sibling a reply made, not only the template it edits as the rule says | chatTemplatesOf starts from the edit key and then adds every template card read back from the chat's history, so a shared Upload chat opened by Edit with Chat on one template lists all of them | fe:clavia/templates/chat/serverCards.ts "editKey ? [{ key: editKey }] : []"; fe:clavia/templates/chat/serverCards.ts "for (const c of made) {" |
| code.2 | Picking a sibling in an Edit with Chat chat puts it beside the chat, but Clavia's next change still goes to the edited template, and the end of the reply lights "what changed" on the sibling that did not change | the chat's runtime context is fixed once to the route's template key, while the header's Open and Outputs set the template beside the chat; the reply-end highlight reads whatever template is beside | fe:clavia/templates/chat/serverChat.ts "{ templateKey: route.templateKey }"; fe:clavia/templates/chat/TemplateServerThread.tsx "if (key) (on ? claviaReplyStarted : claviaReplyEnded)(key)" |
| code.3 | The header's name comes from the browser's template store, else the card title saved when the template was made, else Untitled template: a renamed template shows its old name, a deleted one still shows its name from the card, and an Edit with Chat chat whose template the store has not read yet reads Open Untitled template | nameOf skips deleted store rows and falls back to the card title, which is frozen in the chat message; the edit key carries no title at all | fe:clavia/templates/chat/TemplateServerThread.tsx "!x.deleted && x.serverKey === key"; fe:clavia/templates/chat/TemplateServerThread.tsx "|| fallback || 'Untitled template'" |
| code.4 | A person who reads the chat but may not see a template still sees its name in the header, taken from the card title in the chat's messages | the name fallback needs no read of the template, so no who-may check stands between the chat's messages and the aria-label | fe:clavia/templates/chat/serverCards.ts "...(c.title ? { name: c.title } : {})"; canvas.open-template.r.who-may-not-see-it-sees-nothing-of-it |
