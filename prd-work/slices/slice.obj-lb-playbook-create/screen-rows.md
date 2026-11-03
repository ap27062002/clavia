# Screen rows: slice.obj-lb-playbook-create (LB-300)

Run on a QA playbook made by this row ("QA writes <run>"), never an existing one.

| id | rule | address | input | expected | message | branch |
|---|---|---|---|---|---|---|
| sr.create.01 | obj-lb-playbook.create.r.build-manually-makes-a-blank-draft | /playbooks | New Playbook, then Build manually, as a Legal person | the page /playbooks/playbook-<six> opens with an empty title "Untitled playbook", status Draft, and one clause under "General"; the network shows one call to the CREATE_PLAYBOOK data source and no direct OBJ_lb_playbook create | | |
| sr.create.02 | obj-lb-playbook.create.r.only-the-legal-team-creates | /playbooks | Build manually as a person with no Legal role (or the automation answering success false) | a toast reads "Only the Legal team can create a playbook. Nothing was written." and no playbook page opens | | |
| sr.create.03 | obj-lb-playbook.create.r.a-second-press-does-nothing | /playbooks | press Build manually twice quickly | one create call is sent and one new playbook opens | | |
