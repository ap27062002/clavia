---
id: chg.2026-11-15.lb-768-sharing-from-settings
kind: change
title: The screens read the playbook-sharing switch from Settings, as the agent does
slice: slice.lb-768-sharing-from-settings
status: open
---

# The screens read the playbook-sharing switch from Settings, as the agent does

## 1. Why
Atlas LB-768: Pranshu Lakhotia's backend change (QA, 15 Nov) made `Clavia | Read playbooks` and
`Ask Clavia | Get playbook by name` read `legal_intake_settings.playbookSharing` instead of a
fixed value, so the agent's own tools now honour whatever Settings says. He asked that the
screens follow the same switch, in his words to Sujal Aggarwal: "The app should read the sharing
switch from Settings (`playbookSharing`) instead of its own copy in
`app/src/data/sharingConfig.ts`, so one switch turns sharing off for the screens and the agent
together. Both are on today, so nothing differs yet." The condition's text and source described
only the code copy; this change updates it to say the setting is read live from Settings, by the
screens and by the agent's own tools alike, with `sharingConfig.ts`'s own defaults standing in
for a key Settings does not hold, and while the read has not landed or failed.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| obj-lb-playbook.c.sharing-is-on | changed | part-2-playbooks/obj-lb-playbook/00-about.md | fixes d.01, d.02, d.03: the setting is read live from `legal_intake_settings.playbookSharing`, by the screens (`useSharingConfig`) and by the agent's own tools; a key it does not hold counts as on, the same defaults `sharingConfig.ts` always named, and those same defaults stand in while the read is loading or has failed; why: rule-differs:obj-lb-playbook.c.sharing-is-on.screens-read-only-code, t.01, t.02, t.03 |

## 3. New and changed rows in full

```change
id: chg.2026-11-15.lb-768-sharing-from-settings
why: LB-768 (Pranshu Lakhotia): one sharing switch, in Settings, for the screens and the agent together
decisions: []
added: []
changed: [obj-lb-playbook.c.sharing-is-on]
removed: []
```

### part-2-playbooks/obj-lb-playbook/00-about.md, 8. Conditions

| id | name | test, in plain words | source |
|---|---|---|---|
| obj-lb-playbook.c.sharing-is-on | sharing is on | the app's sharing setting is not turned off. It is read live from Settings, `legal_intake_settings.playbookSharing` (the row's one `default` key), by the screens and, since Atlas LB-768 (Pranshu Lakhotia, QA, 15 Nov), by the agent's own tools too (`Clavia \| Read playbooks`, `Ask Clavia \| Get playbook by name`), so one switch governs both. A key the stored row does not hold counts as on, the same defaults `sharingConfig.ts` names (`SHARING`); those same defaults stand in while the Settings read is loading or has failed, so sharing never flickers off for a read that has not landed. While it is off, nobody publishes, the list shows only your own, and "Everyone at …" is offered only when a workspace group is set | fe:data/intakeRecords.ts "export function mergeSharingConfig(" · fe:data/intakeRecords.ts "playbookSharing?: SharingConfig" · fe:data/sharingConfig.ts "export const sharingOn = (config: SharingConfig = SHARING) => config.enableArtifactSharing !== false" · fe:data/sharingConfig.ts "export const SHARING: SharingConfig = {" |
