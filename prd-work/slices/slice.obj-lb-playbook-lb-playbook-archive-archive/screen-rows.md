---
slice: slice.obj-lb-playbook-lb-playbook-archive-archive
kind: screen-rows
written_by: test writer (LB-303), before the build
---

# Screen rows: the owner archives a playbook from its title menu

Rules: obj-lb-playbook.lb-playbook-archive-archive.r.the-archive-item-sits-in-the-title-menu,
obj-lb-playbook.lb-playbook-archive-archive.r.archiving-an-archived-playbook,
obj-lb-playbook.lb-playbook-archive-archive.r.only-the-owner-archives.
No message here is built from per-item outcomes: Archive acts on one playbook.

| id | rule | address | input | expected | message | branch |
|---|---|---|---|---|---|---|
| sr.archive-item-owner | obj-lb-playbook.lb-playbook-archive-archive.r.the-archive-item-sits-in-the-title-menu | /playbooks/<key of a draft you own> | open the title menu (the name with its caret) | the menu holds Archive, above the rule and Delete | | |
| sr.archive-press | obj-lb-playbook.lb-playbook-archive-archive.r.the-archive-item-sits-in-the-title-menu | /playbooks/<key of a draft you own> | type a word into a clause, then at once open the title menu and press Archive | the toast says “<name>” was archived.; the band says Archived · read-only; reopened, the clause holds the typed word | | |
| sr.archive-once | obj-lb-playbook.lb-playbook-archive-archive.r.the-archive-item-sits-in-the-title-menu | /playbooks/<key of a draft you own> | press Archive, and open the title menu again while the call is out | the item reads Archiving… and is greyed; one archive call is made | | |
| sr.archive-hidden-archived | obj-lb-playbook.lb-playbook-archive-archive.r.archiving-an-archived-playbook | /playbooks/<key of an archived playbook you own> | open the title menu | no Archive item; Restore is there instead | | |
| sr.archive-hidden-not-owner | obj-lb-playbook.lb-playbook-archive-archive.r.only-the-owner-archives | /playbooks/<link name>/details?isArtifactPreview=true (someone else's published playbook) | open the title menu | no Archive item | | |
| sr.archive-refused | obj-lb-playbook.lb-playbook-archive-archive.r.archiving-an-archived-playbook | /playbooks/<key of a draft you own> | archive it from a second tab first, then press Archive in the first tab before it re-reads | the toast shows the automation's words: Playbook <key> is already archived. Nothing was written. | | |
