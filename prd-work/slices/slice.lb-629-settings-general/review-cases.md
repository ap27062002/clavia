---
slice: slice.lb-629-settings-general
round: 2
status: done
checked: [ai-agent-user-setting.save-profile-field.k.the-chat-reads-the-profile, ai-agent-user-setting.save-profile-field.k.keep-and-erase, ai-agent-user-setting.save-profile-field.k.length-limits, legal-intake-settings.save-company.k.length-limits, ai-agent-user-setting.save-profile-field.k.stored-shape, legal-intake-settings.save-company.k.who-is-a-legal-admin, ai-agent-user-setting.save-profile-field.k.direct-call, legal-intake-settings.save-company.k.direct-call, legal-intake-settings.save-company.k.name-reaches-envelopes-and-word, legal-intake-settings.save-company.k.same-time, ai-agent-user-setting.save-profile-field.k.same-time, legal-intake-settings.save-company.k.same-box-while-saving]
skill_version: git:c887d863 files:882d9a07
---

# Review of cases: slice.lb-629-settings-general, round 2

Reviewer: case-reviewer-lb629-r2. I answered no row, judged nothing, and did not do round 1.

Rows checked: 12 (9 one-way, the 2 same-time rows from round 1's `checked:`, and 1 row the decider changed). One-way rows checked: 9 of 9.
The sample is round 1's `checked:` list, not numbered again (C14). Every row in it is still in `cases.md`.
Section 1 still has no `no one is part way through` line.

The one-way rows did not change. Each is still `unknown`, `one-way`, and names an open question that exists.
Their code quotes are still found: `int limit = field == 'instructions' ? 8000 : 120` and `value('userId').toString()` in
`be:entities/WORKFLOW_DEFINITION/6afa18a6e8190f4d6232ac95_1.json`, the legal admin test from team and role ids in code in the same file,
`org: them ? themOrg : usOrg` in `6af2bb475a29e6a9be4f9408_7.json`, and `storage_by_unifyapps_update_record_by_id` in `fe:data/bindings.ts`.

Re-check of the round 1 findings:
- r1.01 and r1.02: the decider took out the false claim that one screen waits for the earlier save. Both reasons now say
  "today each save is its own run with no order check, so an earlier save can land last, and the build must not let it; a code fault for the build",
  and name the proof of `hp.two-saves-of-one-box-land-out-of-order`. That hard part is kept with
  `becomes: ... proof: two quick saves of one box leave the stored value equal to the last value typed`. This is the first fix round 1 offered.
  The code still sends a second save with no busy check (`fe:clavia/settings/SettingsTabs.tsx "save(field, draft).then("`), which the reason now says.
  Given/When/Then tried: one person, blur, refocus, type, blur before the first answer. After the change the proof makes the last typed value stand. Covered.
- r1.03: the company reason now ends "a code fault for the build, like its profile brother", the same as the profile row. Holds.

No new finding.

## Findings
| id | row id | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| r1.01 | legal-intake-settings.save-company.k.same-time | wrong-fact | slice:cases.md "today each save is its own run with no order check, so an earlier company save can land last, and the build must not let it" · slice:hard-parts.md "proof: two quick saves of one box leave the stored value equal to the last value typed" · fe:clavia/settings/SettingsTabs.tsx "save(field, draft).then(" | yes | fixed |
| r1.02 | ai-agent-user-setting.save-profile-field.k.same-time | wrong-fact | slice:cases.md "today each save is its own run with no order check, so an earlier save can land last, and the build must not let it" · slice:hard-parts.md "Two saves of the same field can be in flight at once" | yes | fixed |
| r1.03 | legal-intake-settings.save-company.k.same-box-while-saving | unclear | slice:cases.md "a code fault for the build, like its profile brother" · fe:clavia/settings/SettingsTabs.tsx "() => setDraft(null)," | no | fixed |
