---
slice: slice.lb-629-settings-general
round: 1
status: done
checked: [ai-agent-user-setting.save-profile-field.k.the-chat-reads-the-profile, ai-agent-user-setting.save-profile-field.k.keep-and-erase, ai-agent-user-setting.save-profile-field.k.length-limits, legal-intake-settings.save-company.k.length-limits, ai-agent-user-setting.save-profile-field.k.stored-shape, legal-intake-settings.save-company.k.who-is-a-legal-admin, ai-agent-user-setting.save-profile-field.k.direct-call, legal-intake-settings.save-company.k.direct-call, legal-intake-settings.save-company.k.name-reaches-envelopes-and-word, legal-intake-settings.save-company.k.same-time, ai-agent-user-setting.save-profile-field.k.same-time]
---

# Review of cases: slice.lb-629-settings-general, round 1

Reviewer: case-reviewer-lb629. I answered no row and judged nothing.

Rows checked: 11 (9 one-way, 1 sampled other row, 1 brother outside sample). One-way rows checked: 9 of 9.
Section 1 has no `no one is part way through` line, so no row is added by it.

Sample: the rows that are not one-way, in file order from section 3 to section 7, are 9 rows
(history 1, then section 7: same-box-while-saving x2, same-time x2, close-with-a-change x2,
read-failed, second-writer). Number 5 is `legal-intake-settings.save-company.k.same-time`.
There is no number 10.

What holds on the one-way rows: each is `unknown`, `one-way`, and names a question that exists
(4 in section 8; `q.ai-agent-user-setting-the-chat-reads-the-profile` and
`q.ai-agent-user-setting-keep-and-erase` in `part-9-settings/ai-agent-user-setting/00-about.md`;
`q.settings-app-length-limits` in `save-profile-field.md`). Every code quote they cite is found in
its file: the 8000/120 limit, `value('userId').toString()` with `skipSchemaValidation: true`,
"The run user's app roles, for the legal admin test" with no `legalAccess` read in Save Settings
while Update Field reads `legalAccess.applicationId`, `storage_by_unifyapps_update_record_by_id`,
and `org: them ? themOrg : usOrg`. Each touches privacy, law, stored shape, permissions or a send
to real signers, so one-way is right. The history row's claim also holds: Save Settings writes no
activity, audit or history row.

## Findings
| id | row id | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| r1.01 | legal-intake-settings.save-company.k.same-time | wrong-fact | fe:clavia/settings/SettingsTabs.tsx "save(field, draft).then(" · slice:hard-parts.md "Two saves of the same field can be in flight at once" · The reason says "one screen sends its next company save only after the earlier one answers". The code does not. `commit` has no busy check, and `useSaveSettingsField` does not queue. So a blur, a refocus, more typing and a second blur sends a second Save Settings run while the first runs. Each run sets the company with no order check, so the earlier value can land last. No book rule asks for one-save-at-a-time either: `x.two-admins` covers two admins, not one screen. Given Ana leaves the box with "Northwind Group", comes back, types "Northwind plc" and leaves before the first save answers. When the first run lands last, then the row keeps "Northwind Group" while her box shows "Northwind plc". Fix: say the order is a build fault with the proof hp.two-saves-of-one-box-land-out-of-order names, or add a book rule that one box sends one save at a time. | yes | open |
| r1.02 | ai-agent-user-setting.save-profile-field.k.same-time | wrong-fact | fe:clavia/settings/SettingsTabs.tsx "save(field, draft).then(" · outside sample, brother of r1.01 (same case, same hook) · The reason says "within one screen the next save of a box is sent only after the earlier one answers, so the stored value is the last one typed". `useSaveProfileField` shares the same `useSavedBox` with no busy check, so the fault is the same as r1.01. | yes | open |
| r1.03 | legal-intake-settings.save-company.k.same-box-while-saving | unclear | fe:clavia/settings/SettingsTabs.tsx "() => setDraft(null)," · outside sample · The reason says the Company name box "keeps the newer text when the first save answers" as if it does so now. The quoted line clears the draft when any save answers, so the newer text is lost today. The answer (keep, from `r.a-failed-save-says-so`) is right as a target. But unlike its profile brother, the reason does not say it is a code fault for the build. | no | open |
