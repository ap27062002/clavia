---
finder: findings
slice: slice.send-to-clavia-open-chat
status: done
---
<!-- One finder agent writes it, alone.
     id: findings.<n>, counting from 1. evidence: a quote in the shape alias:path "quote",
     or a book id. Use alias "findings" for the findings file and an alias from `reference.aliases` for the reference docs.
     Write only what is true of THIS change. A word from the prompt list alone is not a hard part. -->

# Hard parts found by reading: findings

Grepped `prd-work/findings/` for "clavia", "send to clavia", "chat" and "playbook", and read
`prd-work/findings/part-2-playbooks.md` and `prd-work/findings/before-2026-11-15.md` directly for
anything bearing on this change (not copied from the slice's own `similar/` listing, which already
cites these same lines for the *sibling* "no book row" bug, a different question from this slice's
own new rule).

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| findings.1 | **No server-side check refuses a Commenter (or anyone) who calls the send path directly**, bypassing the hidden UI control — a finding already written down independently of this slice, by a proof reviewer reading this exact new rule. This is the strongest form of the "abuse / caller who skips the screen" hard part: it was not guessed from the prompt list, it was found by someone trying to write the rule's own proof and discovering the rule cites only frontend files. | findings:part-2-playbooks.md "obj-lb-playbook.r.send-to-clavia-sends-the-thread-into-the-open-chat names who may use Send to Clavia (the owner, or an Admin/Contributor share role), but every source the rule cites is a frontend file ... nothing in the book names a server-side check that refuses a Commenter who calls the send path directly, bypassing the hidden UI control" |
| findings.2 | **The comments automation that the Send to Clavia control is drawn inside already refuses a Legal Admin**, a person the new rule's who-may answer never excludes (the answer only excludes a Commenter). If `Legal Playbook \| Comments` lets in only the owner and, once live, the audience, a Legal Admin who may see the playbook (`obj-lb-playbook.c.may-see` names every Legal Admin) cannot open the comments panel at all — so for that person Send to Clavia is unreachable regardless of what its own who-may rule says, a dependency the new rule does not mention. | findings:part-2-playbooks.md "Legal Playbook \| Comments (6ae85901f6f76639f80ab5ec v3) lets in only a playbook's owner and, once live, its audience, but obj-lb-playbook.c.may-see also names editors, people the playbook's chat is shared with, and every Legal Admin, so a Legal Admin who can see a playbook is refused its comments" |
| findings.3 | **The very bug this slice fixes was itself a "book error" with no book row at all** until this change note, which is why `check-today`/`decide-cases` are now being run on it for the first time; the finding names the exact code line (the route-state drop) that made the control appear to do nothing, confirming today.md's reading of the mechanism rather than adding a new hard part — kept here only as the anchor these other findings sit beside, not counted as its own row. | findings:part-2-playbooks.md "Send to Clavia ... has no book row ... the route-state drop (brief={chatId?undefined:brief} in PlaybookAgentThread.tsx) that made the button appear to do nothing was never checked against a book rule because none existed" |
