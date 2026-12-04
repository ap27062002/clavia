---
finder: findings
slice: slice.lb-1992-template-chat-opens-for-its-people
status: done
---

# Hard parts found by reading: findings

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| findings.1 | Who reads or sends in a chat is held only on screen. The platform's app-wide role gives every signed-in person VIEW and EDIT on every chat, so a Commenter's shut box and the "kept chat only" limit can be skipped by a direct call. | The change adds one more screen-only rule (a Commenter may not send, a grant only in the kept chat). The server never checks it, so a Commenter can send by calling the platform directly. | findings:part-1-chat.md "the same chat is still readable, in full" |
| findings.2 | The change copies the playbook's Legal Admin grant (LB-997), whose privacy reach is still an open finding: a Legal Admin reads privileged drafting talk in a chat they were never shared on, held only on screen. | The template rule is decided (dec.2026-11-27.a-templates-people-read-its-conversation), but the same screen-only limit now covers every template's conversation, and the open playbook finding names the same risk. | findings:part-2-playbooks.md "are held only on screen; a direct call" · findings:part-2-playbooks.md "Needs a PM confirmation of the reach" |
| findings.3 | The book does not say what happens to a chat page that is already open when its person is removed from the template's share list. | The change's grant is read once and kept until the template is read again, so the behaviour for that person is whatever the refetch timing gives (a silent redirect Home later), not a decided rule. | findings:part-3-templates.md "closes or changes a chat page they already have open" |
| findings.4 | A book example has a template's conversation shared with Priya while the template's draft is not. Under the one-list rule that state cannot be reached, but the data can still hold it (a chat shared from its own Share dialog). | With no grant, the change lets the chat's own sharing decide. Such a person reads the template's conversation while Read get refuses them the draft beside it, against canvas.open-template. | findings:part-3-templates.md "so that state cannot be reached" |
