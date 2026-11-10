---
finder: code
slice: slice.playbook-details-page-loading
status: done
---
<!-- TEMPLATE for finders/code.md. One finder agent writes it, alone.
     id: code.<n>, counting from 1. evidence: a quote in the shape alias:path "quote",
     or a book id. Use alias "findings" for the findings file and an alias from `reference.aliases` for the reference docs.
     Write only what is true of THIS change. A word from the prompt list alone is not a hard part. -->

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | a playbook with a row and no seeded draft must not sit on Opening the playbook… for ever | the gone check now treats a read row as still opening, so the draft must always seed once the reads answer | fe:clavia/playbooks/usePlaybookEditor.ts "setDraft(server)" |
| code.2 | the ring needs a flex parent to centre; in a block parent it would sit at the top | the loader is now drawn in four places besides the request page | fe:clavia/clavia.css ".rqp-host { flex: 1; min-height: 0; display: flex;" |
| code.3 | drawing the plain chat while the draft is read would flash the wrong header, then remount the copilot | the wait must stay something that is not a chat | fe:clavia/home/HomeScreen.tsx "would flash" |
