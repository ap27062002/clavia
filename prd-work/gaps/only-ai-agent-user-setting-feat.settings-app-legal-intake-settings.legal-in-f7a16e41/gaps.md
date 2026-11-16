# Gaps between the code and the target book

Made by `join.py`. Do not edit by hand: change `done/<part>.json` and run it again.

- Target book: `/Users/harshalkotti/Desktop/Legal brain/lb-629-settings/prd`
- As-built book: `none`
- Inventory: `/Users/harshalkotti/Desktop/Legal brain/lb-629-settings/prd-work/inventory.json`
- Made: 2026-11-16T10:06:59Z

**1 confirmed, 0 still to check, 10 dropped.**

## Counts

| severity | rows |
|---|---|
| normal | 1 |

| kind | rows |
|---|---|
| rule-differs | 1 |

| slice | rows |
|---|---|
| slice.lb-629-settings-general | 1 |

| part | rows |
|---|---|
| part-9-settings | 1 |

## Confirmed: normal (1)

| id | kind | book id | target says | code does | source | slice |
|---|---|---|---|---|---|---|
| rule-differs:ai-agent-user-setting.save-profile-field.r.a-failed-save-says-so | rule-differs | ai-agent-user-setting.save-profile-field.r.a-failed-save-says-so | If a profile save is refused or fails, then the system shall keep what the person typed in the box, and show the refusal's own sentence | A box has no pending state while its save runs: leaving it again sends a second save, and the first save's answer clears the draft with setDraft(null), so a change typed while the first save ran is wiped from the box; if that second save then fails, what the person typed is gone and the box shows the first value. Two saves in flight have no order, so the older one can land last. The Company name box uses the same useSavedBox hook and has the same fault. | fe:clavia/settings/SettingsTabs.tsx "() => setDraft(null)," | slice.lb-629-settings-general |

## Dropped (10)

| id | reason |
|---|---|
| missing-action:ai-agent-user-setting.save-profile-field | shifted id, not missing code: code does what the target says at fe:data/userProfile.ts "export function useSaveProfileField() {", which calls Legal Intake \| Save Settings v1 with field fullName, alias or instructions; the automation upserts the row whose id is the run's signed-in user id (be:entities/WORKFLOW_DEFINITION/6afa18a6e8190f4d6232ac95_1.json "Make or update the person's own profile row"), started from the three boxes by fe:clavia/settings/SettingsTabs.tsx "const fullName = useSavedBox('fullName', profile.fullName, save)". The inventory names this action legal-intake-settings.legal-intake-save-settings, which the book splits in two |
| missing-action:legal-intake-settings.save-company | shifted id, not missing code: code does what the target says at fe:clavia/settings/SettingsTabs.tsx "disabled={!admin} {...companyBox}": the box saves through fe:data/saveSettings.ts "export function useSaveSettingsField() {" with field company, then reads the settings row again; the automation checks the Legal team and Admin role on the server (be:entities/WORKFLOW_DEFINITION/6afa18a6e8190f4d6232ac95_1.json "Only a legal admin can change the company name. Nothing was saved.") and writes properties.company on the row keyed default. The inventory names this action legal-intake-settings.legal-intake-save-settings, which the book splits in two |
| rule-differs:ai-agent-user-setting.f.id.decided-differently | the two tests answer two different questions about other things, not the profile row id: ChatComments.tsx builds the member list of a chat from its owner and grants, and PublishPlaybookDialog.tsx tests a playbook's owner; neither reads ai_agent_user_setting, whose only reader is fe:data/userProfile.ts "/** The person's own row: its id is their platform user id. */" |
| rule-differs:ai-agent-user-setting.f.user-id.decided-differently | the two tests answer two different questions, neither about the profile row: ChatComments.tsx asks who the signed-in person is in a chat, and draftCardEdit.ts asks whether the signed-in person submitted a draft request (fe:data/draftCardEdit.ts "me.userId === row.submitter_user_id"); the profile's userId is written only by the save, from the run's signed-in user, and read by no screen |
| rule-differs:ai-agent-user-setting.r.a-blank-name-shows-the-platform-name | code does what the target says at fe:data/userProfile.ts "fullName: text(row?.fullName).trim() \|\| platformName," and the next line for alias: a missing row or a blank name falls back to the signed-in person's platform name in the Settings boxes, and the rail reads that same profile (fe:clavia/Shell.tsx "const signedInName = profile.fullName \|\| me.name?.trim() \|\| 'Signed in'") |
| rule-differs:ai-agent-user-setting.r.one-row-per-person | code does what the target says: the save upserts with id set to the run's signed-in user id, never a caller value (be:entities/WORKFLOW_DEFINITION/6afa18a6e8190f4d6232ac95_1.json "Make or update the person's own profile row"; the id is {{ n_k8m0k.outputs.result.userId }}, fed from __RUN__.outputs.userId), and a guest or missing user is refused first ("Refuse a guest or a run with no real signed-in user"); the setup input takes only field and value |
| rule-differs:ai-agent-user-setting.r.the-chat-reads-the-profile | the rule is unknown, waiting on the open PM question q.ai-agent-user-setting-the-chat-reads-the-profile (default wait), so it is not a gap to build yet; the book already marks the chat side ours: no-code-yet |
| missing-screen-control:screen.settings.general-language | code does what the target says: the row is gone, and General draws only Profile and Workspace at fe:clavia/settings/SettingsTabs.tsx "<h2 className="sm-sec-t">Profile</h2>"; a wording-only lead, since the control the book marks gone is not drawn |
| missing-screen-control:screen.settings.general-workspace-name | code does what the target says: the box is gone, and Workspace holds the one Company name row at fe:clavia/settings/SettingsTabs.tsx "<Row label="Company name" htmlFor="sm-company">"; a wording-only lead, since the control the book marks gone is not drawn |
| rule-differs:screen.settings.where-actions-sit | code does what the target says for every control the book keeps: side list at fe:clavia/settings/SettingsModal.tsx "{SETTINGS_TABS.map((key) => (", Close in the tab header at fe:clavia/settings/SettingsModal.tsx "<button className="sm-x" type="button" aria-label="Close" onClick={fade}>", opens on General at fe:clavia/settings/settingsStore.ts "open: (tab = 'general') => set({ tab })", profile boxes off while read at fe:clavia/settings/SettingsTabs.tsx "disabled={loading} {...fullName}", company box at fe:clavia/settings/SettingsTabs.tsx "disabled={!admin} {...companyBox}", one Add-In card at fe:clavia/settings/SettingsTabs.tsx "name: 'Add-In',"; the App language, Workspace name, Usage, Memory, Chrome and Desktop places in the text are rows the book marks gone, and the code draws none of them |
