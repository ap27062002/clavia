---
id: cases.lb-629-settings-general
kind: cases
slice: slice.lb-629-settings-general
change: chg.2026-11-16.lb-629-settings-general-today
status: draft
skill_version: git:c887d863 files:882d9a07
---

# Cases: slice.lb-629-settings-general

## 1. What changes
LB-629 follow-up, the rows Settings › General builds, with the four book fixes the code read found

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| ai-agent-user-setting.save-profile-field | ai-agent-user-setting | update | chg names ai-agent-user-setting.save-profile-field | yes |
| legal-intake-settings.save-company | legal-intake-settings | update | chg names legal-intake-settings.save-company | yes |

## 3. Ripple rows
None: no touched action has a link to answer.

## 4. Part-way rows
None: no touched action is on a thing that people part way through reach.

## 5. Step kind rows
None: no touched action edits a list of kinds that has an outside effect.

## 6. History rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| ai-agent-user-setting.save-profile-field~ai-agent-user-setting.history.none | history | ai-agent-user-setting.history.none | copies nothing; personal none | keep | after the change Save Settings still writes only the profile row and the settings row and no activity or audit row, so a profile save copies no field anywhere, as ai-agent-user-setting.history.none says | none | two-way | be:entities/WORKFLOW_DEFINITION/6afa18a6e8190f4d6232ac95_1.json "Make or update the person's own profile row" |

## 7. Other rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| ai-agent-user-setting.save-profile-field.k.the-chat-reads-the-profile | other | ai-agent-user-setting.save-profile-field | none | unknown | o.01: whether Clavia's chat reads the alias and instructions, and whether instructions may bend a playbook or reach a shared chat, is open; until it is answered the Instructions box line is not true (hp.the-instructions-box-promises-what-no-chat-does) | q.ai-agent-user-setting-the-chat-reads-the-profile | one-way | see ai-agent-user-setting.r.the-chat-reads-the-profile |
| ai-agent-user-setting.save-profile-field.k.keep-and-erase | other | ai-agent-user-setting.save-profile-field | none | unknown | o.02: the profile row holds personal names and free-text instructions, and nothing in Legal Brain erases it when a person leaves or asks to be erased (hp.personal-instructions-have-no-keep-or-erase-rule) | q.ai-agent-user-setting-keep-and-erase | one-way | see ai-agent-user-setting.keep.until-the-pm-says |
| ai-agent-user-setting.save-profile-field.k.length-limits | other | ai-agent-user-setting.save-profile-field | none | unknown | o.03: the 120 and 8000 character limits were set by the developer and nobody decided them; a value the enterprise chat app saved past them cannot be fixed here (hp.length-limits-are-undecided-and-the-other-app-is-not-held-to-them) | q.settings-app-length-limits | one-way | be:entities/WORKFLOW_DEFINITION/6afa18a6e8190f4d6232ac95_1.json "int limit = field == 'instructions' ? 8000 : 120" |
| legal-intake-settings.save-company.k.length-limits | other | legal-intake-settings.save-company | none | unknown | o.03: the 120 character limit on the company name was set by the developer and nobody decided it (hp.length-limits-are-undecided-and-the-other-app-is-not-held-to-them) | q.settings-app-length-limits | one-way | see legal-intake-settings.save-company.r.trimmed-and-at-most-120 |
| ai-agent-user-setting.save-profile-field.k.stored-shape | other | ai-agent-user-setting.save-profile-field | none | unknown | o.04: Save Settings writes the shared ai_agent_user_setting row with userId as text and schema validation skipped; whether that matches the type and fields the enterprise chat app writes is a stored-data-shape check no one has made (hp.the-profile-row-shape-is-the-enterprise-chat-apps) | q.ai-agent-user-setting-stored-shape-matches-the-chat-app | one-way | be:entities/WORKFLOW_DEFINITION/6afa18a6e8190f4d6232ac95_1.json "value('userId').toString()" |
| legal-intake-settings.save-company.k.who-is-a-legal-admin | other | legal-intake-settings.save-company | none | unknown | the screen and Save Settings take the Legal team and Admin role ids from code while Update Field reads legalAccess first, so on an environment with its own legalAccess the two can disagree (finding F-2026-11-16-104861, hp.who-counts-as-a-legal-admin) | q.legal-intake-settings-who-is-a-legal-admin | one-way | be:entities/WORKFLOW_DEFINITION/6afa18a6e8190f4d6232ac95_1.json "The run user's app roles, for the legal admin test" |
| ai-agent-user-setting.save-profile-field.k.direct-call | other | ai-agent-user-setting.save-profile-field | none | unknown | the generic storage data sources let any signed-in person write another person's profile row or read every person's instructions by hand, around the own-row check of ai-agent-user-setting.save-profile-field.r.only-your-own-row (hp.direct-calls-skip-the-server-checks) | q.settings-general-direct-calls-skip-the-checks | one-way | fe:data/bindings.ts "storage_by_unifyapps_update_record_by_id" |
| legal-intake-settings.save-company.k.direct-call | other | legal-intake-settings.save-company | none | unknown | the generic UPDATE data source lets any signed-in person write the settings row's company by hand, around legal-intake-settings.save-company.r.only-a-legal-admin (hp.direct-calls-skip-the-server-checks) | q.settings-general-direct-calls-skip-the-checks | one-way | fe:data/bindings.ts "storage_by_unifyapps_update_record_by_id" |
| ai-agent-user-setting.save-profile-field.k.same-box-while-saving | other | ai-agent-user-setting.save-profile-field | none | keep | a box typed in again while its first save runs keeps the newer text when that save answers, and the newer text saves on the next leave, so the save keeps what was typed as ai-agent-user-setting.save-profile-field.r.a-failed-save-says-so asks (hp.typing-again-while-a-save-runs); a code fault for the build | none | two-way | fe:clavia/settings/SettingsTabs.tsx "() => setDraft(null)," |
| legal-intake-settings.save-company.k.same-box-while-saving | other | legal-intake-settings.save-company | none | keep | the Company name box uses the same hook, so it too keeps the newer text when the first save answers and saves it on the next leave, as legal-intake-settings.save-company.r.a-failed-save-says-so asks (hp.typing-again-while-a-save-runs); a code fault for the build, like its profile brother | none | two-way | fe:clavia/settings/SettingsTabs.tsx "() => setDraft(null)," |
| ai-agent-user-setting.save-profile-field.k.same-time | other | ai-agent-user-setting.save-profile-field | none | keep | the later save stands, as ai-agent-user-setting.save-profile-field.x.two-tabs says; today each save is its own run with no order check, so an earlier save can land last, and the build must not let it; a code fault for the build, proved by two quick saves of one box leaving the stored value equal to the last value typed, read back after both answer (hp.two-saves-of-one-box-land-out-of-order) | none | two-way | see ai-agent-user-setting.save-profile-field.x.two-tabs |
| legal-intake-settings.save-company.k.same-time | other | legal-intake-settings.save-company | none | keep | the later save stands, as legal-intake-settings.save-company.x.two-admins says; today each save is its own run with no order check, so an earlier company save can land last, and the build must not let it; a code fault for the build, proved by two quick saves of one box leaving the stored value equal to the last value typed, read back after both answer (hp.two-saves-of-one-box-land-out-of-order) | none | two-way | see legal-intake-settings.save-company.x.two-admins |
| ai-agent-user-setting.save-profile-field.k.close-with-a-change | other | ai-agent-user-setting.save-profile-field | none | keep | o.05 is two-way: closing the modal by Escape, the close button or the backdrop saves a changed profile box first, as a tab click does under screen.settings.tab, and when that save fails the modal stays open with the sentence under the box, as ai-agent-user-setting.save-profile-field.r.a-failed-save-says-so asks (hp.closing-the-modal-drops-a-change) | none | two-way | see screen.settings.tab |
| legal-intake-settings.save-company.k.close-with-a-change | other | legal-intake-settings.save-company | none | keep | o.05 is two-way: closing the modal saves a legal admin's changed Company name box first, as screen.settings.tab does, and a failed save keeps the modal open with the sentence under the box, as legal-intake-settings.save-company.r.a-failed-save-says-so asks (hp.closing-the-modal-drops-a-change) | none | two-way | see screen.settings.tab |
| legal-intake-settings.save-company.k.name-reaches-envelopes-and-word | other | legal-intake-settings.save-company | none | unknown | after the change one leave of the box by a legal admin changes our side's name in the signature block of the next DocuSign envelope sent to real signers and in the Word add-in's ourCompany, and a blank save under legal-intake-settings.save-company.r.a-blank-name-is-saved-blank leaves our side empty in both, with no row saying who changed it; whether a blank is refused and whether the change is recorded is for the PM (hp.the-company-name-reaches-signers-and-the-word-add-in) | q.legal-intake-settings-blank-or-renamed-company-reaches-signers | one-way | be:entities/WORKFLOW_DEFINITION/6af2bb475a29e6a9be4f9408_7.json "org: them ? themOrg : usOrg" |
| ai-agent-user-setting.save-profile-field.k.read-failed | other | ai-agent-user-setting.save-profile-field | none | block | when the profile read fails the boxes stay off and no save is sent, since screen.settings.k.loads-in-pieces keeps the profile boxes off until their read answers and a failed read never answers with the row, so no edit lands over text the person was not shown (hp.a-failed-profile-read-lets-an-edit-overwrite-unseen-text) | none | two-way | see screen.settings.k.loads-in-pieces |
| ai-agent-user-setting.save-profile-field.k.second-writer | other | ai-agent-user-setting.save-profile-field | none | block | o.06 is two-way: a person takes Legal Intake Save Profile (6afab75de73a62468def1807) out of service, so a hand-made call to it is refused and Save Settings stays the one writer of the profile row with one copy of its checks (hp.a-second-live-writer-of-the-profile-row) | none | two-way | findings:part-9-settings.md "Either link it to a use or retire it" |

## 8. Questions
```question
id: q.ai-agent-user-setting-stored-shape-matches-the-chat-app
blocks: [ai-agent-user-setting.save-profile-field.k.stored-shape]
ask: Settings › General saves each person's profile on the enterprise chat app's own record, ai_agent_user_setting (one row per person, its id the person's user id). Legal Brain's Save Settings writes userId as text and skips the platform's schema check when it saves. Nobody has checked that this is the same type and the same fields the enterprise chat app writes and reads; if it differs, that app may not read the row, or a person may get two rows. Before this ships, how is the stored shape settled?
options: [check the enterprise chat app's own writer and object schema, and make Save Settings write the same field names and types with the schema check on, before the build ships | ship as it is and check the enterprise chat app later | stop writing the shared record and keep the profile on a Legal Brain object of its own]
recommended: check the enterprise chat app's own writer and object schema, and make Save Settings write the same field names and types with the schema check on, before the build ships
default_if_no_answer: wait
door: one-way
who: the PM team (Harshal Kotti), with the owner of the enterprise chat app
status: open
answer: none
```

```question
id: q.legal-intake-settings-who-is-a-legal-admin
blocks: [legal-intake-settings.save-company.k.who-is-a-legal-admin]
ask: Only a legal admin may change the company name (dec.2026-11-16.who-may-change-settings-general). The Company name box and Save Settings decide who is a legal admin from the Legal team and Admin role ids written into the code. Update Field, which changes requests, reads the settings row's legalAccess first, and QA sets its own legalAccess. On such an environment the box can be on for someone the server refuses, or nobody can save the name. Which source defines a legal admin for the company name?
options: [the settings row's legalAccess first, then the ids in code, the same as Update Field, for the screen and for Save Settings | the ids in code only, and legalAccess stays for Update Field alone | legalAccess only, and each environment must set it]
recommended: the settings row's legalAccess first, then the ids in code, the same as Update Field, for the screen and for Save Settings
default_if_no_answer: wait
door: one-way
who: the PM team (Harshal Kotti)
status: open
answer: none
```

```question
id: q.settings-general-direct-calls-skip-the-checks
blocks: [ai-agent-user-setting.save-profile-field.k.direct-call, legal-intake-settings.save-company.k.direct-call]
ask: Save Settings refuses a company name from anyone who is not a legal admin and writes a profile only on the caller's own row. But the app's general storage data sources let any signed-in person name an object and a record id from the browser, so a hand-made call can write the company name or another person's profile, and a read without the screen's filter returns every person's instructions. The answered read-boundary question covers the legal request objects, not the settings row or the enterprise chat app's profile record. What closes this for Settings › General?
options: [take direct write of legal_intake_settings and direct read and write of ai_agent_user_setting away from the general data sources through object permissions, and read the profile through a gated automation that returns only the caller's row | read the profile through a gated automation but leave the general data sources open, accepting that a hand-made call still writes | keep things as they are and rely on the screen and the server checks]
recommended: take direct write of legal_intake_settings and direct read and write of ai_agent_user_setting away from the general data sources through object permissions, and read the profile through a gated automation that returns only the caller's row
default_if_no_answer: wait
door: one-way
who: the PM team (Harshal Kotti), with whoever owns the tenant's roles
status: open
answer: none
```

```question
id: q.legal-intake-settings-blank-or-renamed-company-reaches-signers
blocks: [legal-intake-settings.save-company.k.name-reaches-envelopes-and-word]
ask: A legal admin now changes the company name on Settings › General. The next DocuSign envelope then names our side by the new name in its signature block, and the Word add-in uses it to tell our side from theirs. Today an emptied box is saved blank, so the next envelope and the add-in get an empty name for our side, and nothing records who changed the name or when. Should a blank name be refused, and should a change be recorded?
options: [refuse a blank save, with a sentence under the box, so the name can be changed but never emptied; record nothing, as today | save blank as today, and the next envelope and the add-in get an empty name for our side | refuse a blank save, and also keep a history row of who changed the name and when]
recommended: refuse a blank save, with a sentence under the box, so the name can be changed but never emptied; record nothing, as today
default_if_no_answer: wait
door: one-way
who: the PM team, Harshal Kotti
status: open
answer: none
```
