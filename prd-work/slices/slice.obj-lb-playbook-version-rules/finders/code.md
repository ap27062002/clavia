---
finder: code
slice: slice.obj-lb-playbook-version-rules
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence | status |
|---|---|---|---|---|
| hp.01 | A version this app cannot look up has no name to draw: `toVersion` reads the stored `by_label` instead, and that is "Unknown user" for rows the publish automation wrote, or empty while the users lookup is still loading | the row must not print a stray middle dot or a blank after the time when the name is not there yet, so the separator goes with the name | fe:clavia/playbooks/playbookModel.ts "const by = person(row.ownerUserId, row.by_label)" · conv.deleted-link.r.a-person-with-no-name-reads-unknown-user | done |
| hp.02 | The newest row draws "Latest" in place of its time, so the author must follow "Latest" and not the missing time | a plain `at?.time` would leave the newest row's author glued to the day with no words between them | fe:clavia/artifact/viewers/PlaybookArtifact.tsx "{i === last ? <span className=\"ver-row-latest\">Latest</span> : at?.time}" | done |
| hp.03 | A version row with no `created_at` draws no day at all, and its author must still show | `at` is undefined on such a row, so hard-coding the separators before the time would print a leading middle dot | fe:clavia/artifact/viewers/PlaybookArtifact.tsx "const at = v.createdAt ? versionTimestamp(v.createdAt) : undefined" | done |
| hp.04 | `VersionRows` is drawn by both the header switcher's menu and the owner's name menu, from one component | the change lands in both lists at once, which is what the book asks; a second component would drift | fe:clavia/artifact/viewers/PlaybookArtifact.tsx "function VersionRows({ versions, current, onPick, role }" | done |