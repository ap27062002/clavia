# Gap review, round 1

Reviewer: gap-reviewer-lb629-r1 (confirmed and dropped no row of this scan).

- Rows in the sample: 1
- Rows checked: 1
- Rows upheld: 1
- Rows refuted: 0

| id | gap row id | kind | evidence (alias:path "quote") | refuted |
|---|---|---|---|---|
| g1.01 | rule-differs:ai-agent-user-setting.save-profile-field.r.a-failed-save-says-so | upheld | Source is current (a frontend file, no older version). fe:clavia/settings/SettingsTabs.tsx "() => setDraft(null)," runs on any save's success, with no pending flag and no check that the draft is still the one sent; fe:data/userProfile.ts "await queryClient.invalidateQueries({ predicate: (q) => isProfileRead(q.queryKey) })" means stored is the first save's value when it resolves. So: leave box with "A" (save 1), come back, type "AB", leave (save 2), save 1 lands and clears the draft, save 2 fails: the box shows "A" and the error, and "AB" is gone, against prd/part-9-settings/ai-agent-user-setting/save-profile-field.md "keep what the person typed in the box" (rule status today, as target_says quotes). No second path guards it: onBlur is fe:clavia/settings/SettingsTabs.tsx "return { value, failed, onChange: setDraft, onBlur: commit }". Company box shares it: fe:clavia/settings/SettingsTabs.tsx "const companyBox = useSavedBox('company', company, useSaveSettingsField())". The book's own k.input-while-busy covers only another box ("typing in another box while a save runs"), not the same box. Labels: kind rule-differs fits; severity normal is right (the stored value is untouched, only unsaved typing is lost and can be retyped; not one-way, money, privacy, law or part-way); slice.lb-629-settings-general holds this action (prd-work/slices/slice.lb-629-settings-general/touched.json names save-profile-field). | no |

Notes read after my pass: notes/confirmer-lb629-settings.md "useSavedBox has no pending" agrees; nothing it flagged changes the verdict.
