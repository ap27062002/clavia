# Documentation

| Document | Area | Summary | Entities | Plans |
|---|---|---|---|---|
| [Clavia Legal App](features/clavia-legal-app.md) | features | React Code Builder app reproducing Clavia's Playbooks, Templates, Requests, Review and Settings areas. | Clavia Legal App | e_6ad80bac14919005cd488e23 |
| [LB \| playbook.archive](automations/lb-playbook-archive.md) | automations | Callable automation that archives, unarchives, or deletes a playbook, refusing a delete that would orphan a contract and downgrading it to an archive. | LB \| playbook.archive, LB Playbook, LB Playbook Clause, LB Playbook Version, LB Contract |  |
| [LB \| playbook.duplicate](automations/lb-playbook-duplicate.md) | automations | Callable automation that copies a playbook and its clauses into a new draft at version 1, from the live rows or from a saved version snapshot. | LB \| playbook.duplicate, LB Playbook, LB Playbook Clause, LB Playbook Version, LB Member |  |
| [LB \| playbook.on_clause_change](automations/lb-playbook-on-clause-change.md) | automations | Record-triggered automation that stamps a playbook's updated_at whenever one of its clauses is created, updated or deleted, so the app can show unpublished changes. | LB \| playbook.on_clause_change, LB Playbook, LB Playbook Clause |  |
| [LB \| playbook.publish](automations/lb-playbook-publish.md) | automations | Callable automation that validates a playbook, snapshots its clauses into a new LB Playbook Version and sets the playbook live at that version. | LB \| playbook.publish, LB Playbook, LB Playbook Clause, LB Playbook Version, LB Member |  |
| [LB \| playbook.restore_version](automations/lb-playbook-restore-version.md) | automations | Callable automation that restores a playbook's clauses in place from a saved version snapshot, keeping clauses a contract review cites, without republishing. | LB \| playbook.restore_version, LB Playbook, LB Playbook Clause, LB Playbook Version, LB Contract Review Clause |  |
