---
finder: findings
slice: slice.lb-637-playbook-chat-editors
status: done
---
<!-- TEMPLATE for finders/findings.md. One finder agent writes it, alone.
     id: findings.<n>, counting from 1. evidence: a quote in the shape alias:path "quote",
     or a book id. Use alias "findings" for the findings file and an alias from `reference.aliases` for the reference docs.
     Write only what is true of THIS change. A word from the prompt list alone is not a hard part. -->

# Hard parts found by reading: findings

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| findings.1 | Anyone a playbook's chat is shared with, a Commenter included, can open every older version, with clause text the owner never published or took out | the chat share adds a new group of non-owner readers, and the switcher is drawn for non-owners beside the chat; the PM never decided whether non-owners see older versions | findings:findings.md "Anyone a playbook is shared with can now open every older version of it" |
| findings.2 | A Commenter, or anyone signed in, still reads every playbook and can write its rows straight through the store, around the chat-role check in `LB playbook.edit` | the change adds the chat role only to the screens and to QA's automations; the app role still grants ALL on the playbook objects, so the Commenter limit holds only in the browser | findings:findings.md "Who may see a playbook is checked only in the browser." · findings:findings.md "the app role gives every user ALL on" |
| findings.3 | A chat Admin or Contributor who sends the first message of a playbook's chat has the chat id refused, so the playbook keeps no `chat_id` and the shares give no rights | rights now come only from the kept chat id, and `LB playbook.save_chat_id` still lets the owner alone store it | findings:findings.md "an editor who is not the owner and sends the first message would have the id refused" |
| findings.4 | Import, archive and restore skip anyone but the owner, so the new chat editors cannot bring the agent's work in or restore a version on UAT | only QA's import and restore were changed for LB-637; the finding names the same three automations as owner-only | findings:findings.md "import, archive and restore v2 skip anyone but the owner" |
| findings.5 | An Admin on the chat may delete the chat, which clears the playbook's `chat_id` and takes edit away from the owner's other editors | the chat's Admin role holds DELETE, and no rule says who may delete a shared conversation or what it does to the people it was shared with; now that also decides who edits the playbook | findings:findings.md "no rule says who may rename or delete a shared conversation" |
| findings.6 | The share dialog's controls that now decide who edits a playbook have no screen rows in the book | the role picker and the link level were chat controls; with LB-637 they grant playbook edit, a permissions door, with no book row for their states | findings:findings.md "the share dialog writes real permission grants" |
