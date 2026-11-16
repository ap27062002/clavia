---
slice: slice.lb-629-settings-general
kind: today-check
checker: today-checker-lb629
made_at: 2026-11-16T12:00:00Z
status: done
---

# Today check: Settings › General saves each person's profile, and a legal admin names the company

Sample from `check.py --sample`: t.02, t.03, t.06, t.07, t.15, t.25, t.28, t.30, t.31, t.32, t.38 (11 claims).

Every automation cited is the only version on disk: Save Settings `6afa18a6…_1`, Read playbooks `6ae66c7b…_9`, Save Profile `6afab75d…_0`, Update Field `6adca409…_12`.

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.02 | yes | yes | yes | settingsStore.ts line 5 is the tab list; grep -i usage over clavia/settings hits only the line 3 comment "Usage and Memory were dropped" |
| t.03 | yes | yes | yes | same list; SettingsModal maps SETTINGS_TABS through TABS, which has only general, connectors, skills, get-app; "memory" is only in the settingsStore comment |
| t.06 | yes | yes | yes | APPS holds one entry, Add-In; GetAppTab's Install `<button>` has no onClick |
| t.07 | yes | yes | yes | APPS (SettingsTabs.tsx line 257) holds the Add-In alone; no Chrome or Desktop text left in the file except the line 256 comment |
| t.15 | yes | yes | yes | n_pmojo Upsert Record on ai_agent_user_setting, id = run userId, updateFields only properties.<field> and properties.userId, unsetIfNull false; the 22 nodes have no other write and no history object |
| t.25 | yes | yes | yes | n_e77nv updates only properties.company on the row n_5bxyt read (key default); no other write in that branch; saveSettings.ts invalidates the legal_intake_settings reads after the save |
| t.28 | yes | yes | yes | RequesterPortal line 463, in the header beside ClaviaQuill; companyName() trims and returns '' when blank, so nothing shows |
| t.30 | yes | yes | yes | round 2: claim now names the limit. Re-read v9's code node: ourCompany is returned only by the `shape == 'word'` list return; the word one-playbook return (fetch true, built.found true) and every non-word return lack it. Edge, not blocking: a word one-playbook read whose published version cannot be read falls to the list return and does carry ourCompany |
| t.31 | yes | yes | yes | the tab buttons and Close are plain buttons with onClick; a mousedown on them takes focus off the input, firing onBlur=commit, which calls save before open(key)/fade runs; the save is a react-query mutateAsync, which an unmount does not cancel. Book now says this too (d.03) |
| t.32 | yes | yes | yes | quote in 6afab75d…_0; grep of app/src for 6afab75de73a62468def1807 and "Save Profile" finds nothing; callables.ts binds only 6afa18a6 as SAVE_SETTINGS, and both profile and company saves go through it |
| t.38 | yes | yes | yes | n_qx2u4 code tests team 6ae6e719… and role 6ae6e7c1… held in code, roles from n_ca3bg with applicationId app-7d0745e1e831 (fallback CONTINUE); "legalAccess" appears 0 times in Save Settings v1; Update Field v12 reads it first. Book now says this (d.04) |
