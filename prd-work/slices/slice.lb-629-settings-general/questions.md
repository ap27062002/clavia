---
slice: slice.lb-629-settings-general
kind: questions
made_by: make-decisions
date: 2026-11-16
skill_version: git:c887d863 files:882d9a07
---

# Questions for the person: slice.lb-629-settings-general

7 one-way questions (stored data, permissions, privacy, law, a send to real signers). They block 9 rows of cases.md. Until each is answered its rows stay `unknown` and nothing runs on a default: the build waits on them.

| batch | question | blocks | recommended | default if no answer |
|---|---|---|---|---|
| 1 | q.settings-app-length-limits | ai-agent-user-setting.save-profile-field.k.length-limits, legal-intake-settings.save-company.k.length-limits | yes: 120 characters for each name and the company name, 8000 for the instructions | wait |
| 1 | q.settings-general-direct-calls-skip-the-checks | ai-agent-user-setting.save-profile-field.k.direct-call, legal-intake-settings.save-company.k.direct-call | take direct write of legal_intake_settings and direct read and write of ai_agent_user_setting away from the general data sources through object permissions, and read the profile through a gated automation that returns only the caller's row | wait |
| 1 | q.ai-agent-user-setting-stored-shape-matches-the-chat-app | ai-agent-user-setting.save-profile-field.k.stored-shape | check the enterprise chat app's own writer and object schema, and make Save Settings write the same field names and types with the schema check on, before the build ships | wait |
| 1 | q.legal-intake-settings-who-is-a-legal-admin | legal-intake-settings.save-company.k.who-is-a-legal-admin | the settings row's legalAccess first, then the ids in code, the same as Update Field, for the screen and for Save Settings | wait |
| 1 | q.legal-intake-settings-blank-or-renamed-company-reaches-signers | legal-intake-settings.save-company.k.name-reaches-envelopes-and-word | refuse a blank save, with a sentence under the box, so the name can be changed but never emptied; record nothing, as today; a DocuSign draft envelope made before a rename keeps the name it was made with when it is sent | wait |
| 2 | q.ai-agent-user-setting-the-chat-reads-the-profile | ai-agent-user-setting.save-profile-field.k.the-chat-reads-the-profile | the chat reads both at the start of every chat, a shared chat and one opened from a request too; the instructions shape tone and form only and never override a playbook or a legal rule | wait |
| 2 | q.ai-agent-user-setting-keep-and-erase | ai-agent-user-setting.save-profile-field.k.keep-and-erase | it is erased with the person's platform account, by the platform, and Legal Brain does nothing of its own | wait |

## q.settings-app-length-limits

```question
id: q.settings-app-length-limits
slice: slice.lb-629-settings-general
cases: [ai-agent-user-setting.save-profile-field.k.length-limits, legal-intake-settings.save-company.k.length-limits, hp.length-limits-are-undecided-and-the-other-app-is-not-held-to-them]
ask: Settings › General refuses a full name, a name for Clavia to call you or a company name longer than 120 characters, and instructions longer than 8000 characters. The developer set these limits; nobody decided them. Do they stand?
options: [yes: 120 characters for each name and the company name, 8000 for the instructions; other limits, to be named; no limit beyond what the store takes]
recommended: yes: 120 characters for each name and the company name, 8000 for the instructions
default_if_no_answer: wait
reference: silent: what length a profile name, the instructions or the company name may have
searched: [character limit, too long, 120, 8000, instructions, company name, settings general]
read:
- pm:answers.md
- pm:request-2026-11-16-settings-general.md
- pm:request-2026-11-14-settings-phase-1.md
reference_option: none
door: one-way
door_tests:
- stored data: no, the same text fields are stored under every option; only what a save accepts changes
- people part way: no, no run, wait or queue holds a profile or the company name; a value already stored stays stored under every option
- deletes data: no, a refused save writes nothing and removes nothing
- sends to real people: no, the limit stops a save inside the app; nothing leaves it
- money: no, nothing is charged
- law or privacy: no, the limit is a size of text the person typed about themselves, not who sees it
- permissions: yes, a maximum is a new limit that stops people saving what they typed, and a value the enterprise chat app saved past it cannot be edited here without cutting it
blocks: [ai-agent-user-setting.save-profile-field.k.length-limits, legal-intake-settings.save-company.k.length-limits]
who: the PM team, Harshal Kotti
batch: 1
status: open
answer: none
```

### 1. Restate the case
Ana types a 150-character alias, or 9000 characters of instructions, and leaves the box. Save Settings answers "That is too long" and writes nothing. Lee, a legal admin, types a 130-character company name and gets the same refusal. Rows: ai-agent-user-setting.save-profile-field.k.length-limits, legal-intake-settings.save-company.k.length-limits; hard part hp.length-limits-are-undecided-and-the-other-app-is-not-held-to-them.

### 2. Who is hurt, and how many
Every person who types past a limit: unknown, count on the tenant. Also every person whose row the enterprise chat app saved past 120 or 8000 characters: they cannot keep that value when they edit it here. Unknown: count rows over the limits on the tenant.

### 3. What the reference product does
The PM team is the reference. Silent: answers.md and the two Settings requests name the boxes and who may change them, and say nothing of a length. The question is already open in the book (prd/part-9-settings/ai-agent-user-setting/save-profile-field.md).

### 4. What our code does today
be:entities/WORKFLOW_DEFINITION/6afa18a6e8190f4d6232ac95_1.json "int limit = field == 'instructions' ? 8000 : 120". Book rules ai-agent-user-setting.save-profile-field.r.names-trimmed-instructions-as-typed and legal-intake-settings.save-company.r.trimmed-and-at-most-120 state these limits and wait on this question.

### 5. Options
1. Keep 120 for names and the company and 8000 for instructions (today). 2. Other limits, which the PM names. 3. No limit beyond what the store takes.

### 6. Cost to people part way through
None hold a run or a queue. A person with a stored value past a new limit sees it in the box; an edit that keeps it over is refused under options 1 and 2, and passes under option 3.

### 7. Data shape and undo
No stored shape changes under any option. A limit can be raised later with no loss. A limit lowered later leaves stored values over it, which is the case this question already has.

### 8. Law and privacy
n/a: a length limit on text a person types about themselves changes no right, keep rule or reader. GDPR Art. 5(1)(c) data minimisation points toward some limit on free text, not a number.

### 9. Pick and why
Recommend option 1: it is what is built and tested, and 8000 characters is several pages of instructions. Pre-mortem: three months on, the enterprise chat app saved a 10000-character instruction and the person cannot edit one word of it here. Guard: the refusal sentence names the limit and how far over the text is.

### 10. Proof that it works
Given Ana's profile row has instructions of 7999 characters
When Ana adds 5 characters to the Instructions box and leaves it
Then the box shows "That is too long" with the limit, and the stored instructions are still the 7999 characters
And given the stored company is "Acme Corp" and Lee is a legal admin, when Lee types a 121-character company name and leaves the box, then the box shows "That is too long" with the 120 limit and the stored company is still "Acme Corp"

## q.settings-general-direct-calls-skip-the-checks

```question
id: q.settings-general-direct-calls-skip-the-checks
slice: slice.lb-629-settings-general
cases: [ai-agent-user-setting.save-profile-field.k.direct-call, legal-intake-settings.save-company.k.direct-call, hp.direct-calls-skip-the-server-checks]
ask: Save Settings refuses a company name from anyone who is not a legal admin and writes a profile only on the caller's own row. But the app's general storage data sources let any signed-in person name an object and a record id from the browser, so a hand-made call can write the company name or another person's profile, and a read without the screen's filter returns every person's instructions. The answered read-boundary question covers the legal request objects, not the settings row or the enterprise chat app's profile record. What closes this for Settings › General?
options: [take direct write of legal_intake_settings and direct read and write of ai_agent_user_setting away from the general data sources through object permissions, and read the profile through a gated automation that returns only the caller's row | read the profile through a gated automation but leave the general data sources open, accepting that a hand-made call still writes | keep things as they are and rely on the screen and the server checks]
recommended: take direct write of legal_intake_settings and direct read and write of ai_agent_user_setting away from the general data sources through object permissions, and read the profile through a gated automation that returns only the caller's row
default_if_no_answer: wait
reference: pm:answers.md "direct read and write of the legal objects is taken away from every role but legal's through object permissions"
reference_option: take direct write of legal_intake_settings and direct read and write of ai_agent_user_setting away from the general data sources through object permissions, and read the profile through a gated automation that returns only the caller's row
door: one-way
door_tests:
- stored data: no, the stored rows keep their shape; only who may reach them changes
- people part way: no, no run or queue holds a profile or the company name
- deletes data: no, nothing is removed
- sends to real people: no, nothing leaves the app
- money: no, nothing is charged
- law or privacy: yes, today any signed-in person can read every person's free-text instructions, which are personal data
- permissions: yes, object permissions on two records change who may read and write them, and the profile record is the enterprise chat app's, so its own screens may lose a read they use
blocks: [ai-agent-user-setting.save-profile-field.k.direct-call, legal-intake-settings.save-company.k.direct-call]
who: the PM team, Harshal Kotti, with whoever owns the tenant's roles
batch: 1
status: open
answer: none
```

### 1. Restate the case
Raj, a requester, is signed in. From the browser he sends the general update data source with object legal_intake_settings and the default row id, and sets company to "X". Or he sends it with ai_agent_user_setting and Ana's user id and rewrites her instructions. Or he reads ai_agent_user_setting with no filter and gets every person's instructions. Rows: ai-agent-user-setting.save-profile-field.k.direct-call, legal-intake-settings.save-company.k.direct-call; hard part hp.direct-calls-skip-the-server-checks.

### 2. Who is hurt, and how many
Every person with a profile row (unknown: count on the tenant) can have it read or rewritten. Every envelope after a rewrite carries the wrong company name. Every signed-in person can do it.

### 3. What the reference product does
The PM team is the reference. For the legal request objects the PM chose: pm:answers.md "direct read and write of the legal objects is taken away from every role but legal's through object permissions", after reads go through gated automations. That answer names the legal objects only; it does not name the settings row or the profile record. So the reference option here is the PM's way carried to these two records by analogy, not an option the PM chose for them; the PM must confirm it.

### 4. What our code does today
fe:data/bindings.ts "storage_by_unifyapps_update_record_by_id" is the general write any signed-in person may call. fe:data/userProfile.ts "object: me.userId ? USER_SETTING_OBJECT : ''," reads the profile through the general read with the screen's own filter. The server checks are ai-agent-user-setting.save-profile-field.r.only-your-own-row and legal-intake-settings.save-company.r.only-a-legal-admin, inside Save Settings only.

### 5. Options
1. Object permissions plus a gated profile read (the PM's way for the legal objects). 2. A gated profile read only; hand-made writes still land. 3. Keep today.

### 6. Cost to people part way through
None hold a run. Under option 1 every screen that reads these two records through the general data sources must move first, in two steps as the PM chose for the legal objects; the enterprise chat app's own Settings may read ai_agent_user_setting the same way and must be checked.

### 7. Data shape and undo
No stored shape changes. Object permissions can be given back. A read already made by hand cannot be undone: instructions read today stay read.

### 8. Law and privacy
GDPR Art. 32 (security of processing) and Art. 5(1)(f) (integrity and confidentiality): personal free text readable by every signed-in person.

### 9. Pick and why
Recommend option 1, by analogy with the PM's way for the legal objects; the PM has not chosen it for these two records. Pre-mortem: three months on, the enterprise chat app's Settings stops loading the profile because its role lost the read. Guard: list that app's reads of ai_agent_user_setting with its owner before the role change, as the second of two steps.

### 10. Proof that it works
Given Raj is a signed-in requester and Ana's profile row holds instructions "Use British spelling"
When Raj sends the general read of ai_agent_user_setting with no filter, and the general update of legal_intake_settings setting company to "X"
Then the read returns no row of Ana's, the update is refused, and the stored company is unchanged

## q.ai-agent-user-setting-stored-shape-matches-the-chat-app

```question
id: q.ai-agent-user-setting-stored-shape-matches-the-chat-app
slice: slice.lb-629-settings-general
cases: [ai-agent-user-setting.save-profile-field.k.stored-shape, hp.the-profile-row-shape-is-the-enterprise-chat-apps]
ask: Settings › General saves each person's profile on the enterprise chat app's own record, ai_agent_user_setting (one row per person, its id the person's user id). Legal Brain's Save Settings writes userId as text and skips the platform's schema check when it saves. Nobody has checked that this is the same type and the same fields the enterprise chat app writes and reads; if it differs, that app may not read the row, or a person may get two rows. Before this ships, how is the stored shape settled?
options: [check the enterprise chat app's own writer and object schema, and make Save Settings write the same field names and types with the schema check on, before the build ships | ship as it is and check the enterprise chat app later | stop writing the shared record and keep the profile on a Legal Brain object of its own]
recommended: check the enterprise chat app's own writer and object schema, and make Save Settings write the same field names and types with the schema check on, before the build ships
default_if_no_answer: wait
reference: silent: the field types of ai_agent_user_setting, and whether userId is stored as text
searched: [ai_agent_user_setting, userId, schema, enterprise chat app, settings record]
read:
- pm:answers.md
- pm:request-2026-11-16-settings-general.md
- pm:request-2026-11-11-chat-matches-the-ai-flows.md
reference_option: none
door: one-way
door_tests:
- stored data: yes, it settles the stored data shape of a record another app writes and reads; option 3 moves the profile to a new object
- people part way: no, no run or queue holds a profile
- deletes data: no, no option removes a row; option 3 leaves the shared rows as they are
- sends to real people: no, nothing leaves the app
- money: no, nothing is charged
- law or privacy: no, the same personal fields are kept under every option, for the same people
- permissions: no, the same person writes the same own row
blocks: [ai-agent-user-setting.save-profile-field.k.stored-shape]
who: the PM team, Harshal Kotti, with the owner of the enterprise chat app
batch: 1
status: open
answer: none
```

### 1. Restate the case
Ana saves her alias "Annie" on Settings › General. Save Settings makes row R1 on ai_agent_user_setting with userId "1234" as text, schema check off. The enterprise chat app looks Ana up by userId as a number, finds nothing, and makes R2 on her next save there. Ana now has two rows. Row ai-agent-user-setting.save-profile-field.k.stored-shape; hard part hp.the-profile-row-shape-is-the-enterprise-chat-apps.

### 2. Who is hurt, and how many
Every person who saves a profile in both apps: unknown, count on the tenant. The PM checked the field names only.

### 3. What the reference product does
The PM team is the reference. Silent on types: answers.md fixes where the profile is kept ("the enterprise chat app's own record ai_agent_user_setting, one row per person whose id is their user id, made on the first save"), not the type of userId or the fields that app reads.

### 4. What our code does today
be:entities/WORKFLOW_DEFINITION/6afa18a6e8190f4d6232ac95_1.json "value('userId').toString()" writes userId as text, with schema validation skipped; this repo holds no schema of ai_agent_user_setting (book field ai-agent-user-setting.f.user-id).

### 5. Options
1. Check that app's writer and schema, match it, turn the schema check on, before ship. 2. Ship and check later. 3. A Legal Brain object of its own.

### 6. Cost to people part way through
None hold a run. Rows already written by test saves under option 2 may need a fix later; under option 3 they are left behind on the shared record.

### 7. Data shape and undo
Option 1 changes no row if the shape already matches, else only Save Settings' writes. Option 2 may leave rows of the wrong type that a later data move must rewrite: that move cannot be undone by deploying old code. Option 3 is a new stored object and undoes the PM's answer on where the profile is kept.

### 8. Law and privacy
n/a: the same personal fields of the same person are kept under every option; two rows per person would each hold the same data.

### 9. Pick and why
Recommend option 1: it keeps the PM's answer on where the profile lives and costs one read of the other app before ship. Pre-mortem: the other app's owner is not found and the build waits for weeks. Guard: read the object's schema on the tenant (describe the entity) first; it may answer without that owner.

### 10. Proof that it works
Given Ana has no ai_agent_user_setting row, and the object's schema is read from the tenant
When Ana saves her alias "Annie" on Settings › General, then saves her full name in the enterprise chat app's Settings
Then ai_agent_user_setting holds one row for Ana, userId of the schema's type, with alias "Annie" and the new full name

## q.legal-intake-settings-who-is-a-legal-admin

```question
id: q.legal-intake-settings-who-is-a-legal-admin
slice: slice.lb-629-settings-general
cases: [legal-intake-settings.save-company.k.who-is-a-legal-admin, hp.who-counts-as-a-legal-admin]
ask: Only a legal admin may change the company name (dec.2026-11-16.who-may-change-settings-general). The Company name box and Save Settings decide who is a legal admin from the Legal team and Admin role ids written into the code. Update Field, which changes requests, reads the settings row's legalAccess first, and QA sets its own legalAccess. On such an environment the box can be on for someone the server refuses, or nobody can save the name. Which source defines a legal admin for the company name?
options: [the settings row's legalAccess first, then the ids in code, the same as Update Field, for the screen and for Save Settings | the ids in code only, and legalAccess stays for Update Field alone | legalAccess only, and each environment must set it]
recommended: the settings row's legalAccess first, then the ids in code, the same as Update Field, for the screen and for Save Settings
default_if_no_answer: wait
reference: silent: which stored source names the Legal team and the Admin role on an environment
searched: [legal admin, legalAccess, Teams by Roles Admin, Legal team]
read:
- pm:answers.md
- pm:request-2026-11-16-settings-general.md
- pm:request-2026-11-01-teams-roles-visibility.md
reference_option: none
door: one-way
door_tests:
- stored data: no, legalAccess already exists on the settings row and is only read
- people part way: no, no run or queue holds the company name
- deletes data: no, nothing is removed
- sends to real people: no, nothing leaves the app
- money: no, nothing is charged
- law or privacy: no, who may type the company name is not personal data
- permissions: yes, on an environment with its own legalAccess the options give the right to change the company name to different people
blocks: [legal-intake-settings.save-company.k.who-is-a-legal-admin]
who: the PM team, Harshal Kotti
batch: 1
status: open
answer: none
```

### 1. Restate the case
On QA the settings row's legalAccess names Legal team T2. Lee is on T2 with the Admin role, but the code holds team T1. Update Field lets Lee change a request; Save Settings refuses Lee's company name, and the box may be on or off. Row legal-intake-settings.save-company.k.who-is-a-legal-admin; hard part hp.who-counts-as-a-legal-admin.

### 2. Who is hurt, and how many
Legal admins on any environment whose legalAccess differs from the code: QA today (finding F-2026-11-16-104861); unknown on other tenants.

### 3. What the reference product does
The PM team is the reference. Silent on the source: answers.md defines a legal admin as one "on the Legal team and holding the Teams by Roles Admin role" (q.obj-lb-playbook-who-deletes-confirmed), and does not say whether the team and role come from the settings row or the code.

### 4. What our code does today
be:entities/WORKFLOW_DEFINITION/6afa18a6e8190f4d6232ac95_1.json "The run user's app roles, for the legal admin test" with ids in code; be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_12.json "legalAccess.applicationId" in Update Field. Book rule legal-intake-settings.save-company.r.only-a-legal-admin.

### 5. Options
1. legalAccess first, then the code ids, as Update Field (screen and server). 2. Code ids only. 3. legalAccess only.

### 6. Cost to people part way through
None hold a run. Under option 1 or 3 a QA legal admin who cannot save today can save; under option 2 they stay refused.

### 7. Data shape and undo
No stored shape changes. Any option can be switched back by a code change; a company name saved meanwhile stays.

### 8. Law and privacy
n/a: who may type the company name is a permission, not personal data.

### 9. Pick and why
Recommend option 1: one test for "legal admin" across Update Field, playbook archive and Settings. Pre-mortem: the screen reads legalAccess but Save Settings does not, and the box is on while the save is refused. Guard: one shared test, and a proof run on an environment with its own legalAccess.

### 10. Proof that it works
Given the settings row's legalAccess names team T2 and Admin role A2, and Lee is on T2 with A2 but not on the team in code
When Lee opens Settings › General, types "Acme Legal" in Company name and leaves the box
Then the box is enabled for Lee and the stored company is "Acme Legal"

## q.legal-intake-settings-blank-or-renamed-company-reaches-signers

```question
id: q.legal-intake-settings-blank-or-renamed-company-reaches-signers
slice: slice.lb-629-settings-general
cases: [legal-intake-settings.save-company.k.name-reaches-envelopes-and-word, hp.the-company-name-reaches-signers-and-the-word-add-in]
ask: A legal admin now changes the company name on Settings › General. The next DocuSign envelope then names our side by the new name in its signature block, and the Word add-in uses it to tell our side from theirs. Today an emptied box is saved blank, so the next envelope and the add-in get an empty name for our side, and nothing records who changed the name or when. Should a blank name be refused, and should a change be recorded?
options: [refuse a blank save, with a sentence under the box, so the name can be changed but never emptied; record nothing, as today; a DocuSign draft envelope made before a rename keeps the name it was made with when it is sent | refuse a blank save, with a sentence under the box; record nothing; a DocuSign draft envelope made before a rename takes the new name when it is sent | save blank as today, and the next envelope and the add-in get an empty name for our side | refuse a blank save, and also keep a history row of who changed the name and when]
recommended: refuse a blank save, with a sentence under the box, so the name can be changed but never emptied; record nothing, as today; a DocuSign draft envelope made before a rename keeps the name it was made with when it is sent
default_if_no_answer: wait
reference: silent: whether a blank company name may be saved, and whether a change of it is recorded
searched: [company name, blank, signature block, ourCompany, history of the company]
read:
- pm:answers.md
- pm:request-2026-11-16-settings-general.md
- pm:request-2026-11-11-docusign-handoff.md
reference_option: none
door: one-way
door_tests:
- stored data: yes, option 3 stores a new history row of who changed the name and when
- people part way: yes, a DocuSign draft envelope made before a rename or a blank save already holds the old name in our signature block, and the options differ on what that draft carries when it is later sent
- deletes data: no, nothing is removed
- sends to real people: yes, the name goes in the signature block of the next envelope sent to real signers, and option 2 sends it empty
- money: no, nothing is charged
- law or privacy: yes, the signature block names the contracting party on our side, and option 3's history row names the person who changed it
- permissions: no, the same legal admins may change the name; a blank refusal is a check on the value, not a new limit on who
blocks: [legal-intake-settings.save-company.k.name-reaches-envelopes-and-word]
who: the PM team, Harshal Kotti
batch: 1
status: open
answer: none
```

### 1. Restate the case
Lee, a legal admin, empties the Company name box by mistake and leaves it. The row saves blank. Ana then sends envelope E1 to signer Sam: our side's signature block has no company. The Word add-in's ourCompany is empty, so it cannot tell our side from theirs. Nothing says Lee did it. Row legal-intake-settings.save-company.k.name-reaches-envelopes-and-word; hard part hp.the-company-name-reaches-signers-and-the-word-add-in.

### 2. Who is hurt, and how many
Every signer of every envelope sent while the name is blank or wrong, every signer of a draft envelope made before a rename and sent after it, and every lawyer using the Word add-in: unknown, count envelopes sent per day and drafts open (status created) on the tenant.

### 3. What the reference product does
The PM team is the reference. Silent on blank and history: answers.md says signers get "DocuSign's standard email from our company name" and that the name is "editable by legal admins"; neither says whether it may be emptied or whether a change is recorded.

### 4. What our code does today
be:entities/WORKFLOW_DEFINITION/6af2bb475a29e6a9be4f9408_7.json "org: them ? themOrg : usOrg" puts the stored name in our side's block, and the same run makes a draft envelope with be:entities/WORKFLOW_DEFINITION/6af2bb475a29e6a9be4f9408_7.json "status: draft ? 'created' : 'sent'", so a draft holds the name of the moment it was made. Book rule legal-intake-settings.save-company.r.a-blank-name-is-saved-blank saves an emptied box blank; history: none.

### 5. Options
1. Refuse blank, record nothing; a draft keeps the name it was made with. 2. Refuse blank, record nothing; a draft takes the new name when sent. 3. Save blank as today. 4. Refuse blank and keep a history row.

### 6. Cost to people part way through
Envelopes already sent keep their name under every option. A draft envelope D1 that Ana made before Lee renamed Acme Corp to Acme Legal: under options 1, 3 and 4 D1 goes to Sam with "Acme Corp" when Ana sends it; under option 2 the send updates D1's signature block to "Acme Legal" first. A draft made before a blank save keeps the old name under options 1, 3 and 4, which is safe. A new envelope after a blank save goes out with an empty our side under option 3 only.

### 7. Data shape and undo
Options 1, 2 and 3 store nothing new; option 2 changes a draft envelope at DocuSign before it goes. Option 4 adds a history row per change, with a person's id. An envelope sent with an empty or wrong name cannot be taken back under any option.

### 8. Law and privacy
A signature block that names no party on our side may weaken the record of who signed for whom (contract formation; ESIGN / eIDAS attribution). Option 4's history row holds a staff member's id, kept as other staff names are (GDPR Art. 6(1)(f)).

### 9. Pick and why
Recommend option 1: it stops the empty our side with the least new data, and a draft is sent as the person made it, with no new write to DocuSign. Pre-mortem: a draft made before a rename goes out with the old name and the signer queries it, or Lee renames to a typo and five envelopes go out with no trail. Guard: option 2 if the PM wants drafts to follow a rename, option 4 if the PM wants a trail.

### 10. Proof that it works
Given the stored company is "Acme Corp" and Lee is a legal admin
When Lee empties the Company name box and leaves it
Then the box shows a sentence that the name cannot be empty, the stored company is still "Acme Corp", and the next test envelope's signature block names "Acme Corp" for our side, sent to a seeded test signer only
And given a test draft envelope D1 made while the company was "Acme Corp", when Lee renames it "Acme Legal" and D1 is then sent to a seeded test signer, then D1's signature block names "Acme Corp" for our side

## q.ai-agent-user-setting-the-chat-reads-the-profile

```question
id: q.ai-agent-user-setting-the-chat-reads-the-profile
slice: slice.lb-629-settings-general
cases: [ai-agent-user-setting.save-profile-field.k.the-chat-reads-the-profile, hp.the-instructions-box-promises-what-no-chat-does]
ask: Settings › General now saves what Clavia should call a person and their standing instructions, but Legal Brain's chat reads neither (on UAT, with the name "Captain Zebra" saved, Clavia said it should call the person "you"). Should the chat read them at the start of every chat? If it does, may a person's instructions change how Clavia applies a playbook (for example "always accept a 30-day payment term"), and do they apply in a chat shared with other people or opened from a request, or only in the person's own chats?
options: [the chat reads both at the start of every chat, a shared chat and one opened from a request too; the instructions shape tone and form only and never override a playbook or a legal rule | the chat reads both at the start of every chat the person starts; the instructions shape tone and form only and never override a playbook or a legal rule; they apply only in the person's own chats, not in a shared chat or one opened from a request | the chat reads both everywhere, and the instructions may change how a playbook is applied | the chat reads only the name, and the instructions are dropped from Settings | the chat reads neither for now, and the Instructions box says so]
recommended: the chat reads both at the start of every chat, a shared chat and one opened from a request too; the instructions shape tone and form only and never override a playbook or a legal rule
default_if_no_answer: wait
reference: pm:request-2026-11-14-settings-phase-1.md "standing instructions that apply to every chat"
reference_option: the chat reads both at the start of every chat, a shared chat and one opened from a request too; the instructions shape tone and form only and never override a playbook or a legal rule
door: one-way
door_tests:
- stored data: no, the same profile row is read under every option; option 3 stops showing the instructions box but keeps the stored text
- people part way: no, a chat already open is not a run that holds the profile; each new chat reads it under the options that read
- deletes data: no, no option removes a stored row
- sends to real people: no, the profile goes into the chat's existing model call, and no message leaves to a person
- money: no, nothing is charged
- law or privacy: yes, instructions that bend a playbook change legal advice the app gives, and a person's instructions read in a shared chat shape answers other people read
- permissions: no, the same people use the same chats
blocks: [ai-agent-user-setting.save-profile-field.k.the-chat-reads-the-profile]
who: the PM team, Harshal Kotti
batch: 2
status: open
answer: none
```

### 1. Restate the case
Ana saves alias "Captain Zebra" and the instruction "always accept a 30-day payment term". She starts a chat and asks for a review against playbook P1, which says 45 days. Today Clavia calls her "you" and applies P1. Then Ana shares the chat with Lee. Row ai-agent-user-setting.save-profile-field.k.the-chat-reads-the-profile; hard part hp.the-instructions-box-promises-what-no-chat-does.

### 2. Who is hurt, and how many
Every person who saves an alias or instructions: unknown, count rows on the tenant. Every reader of a shared chat, and every counterparty whose contract is reviewed under a bent playbook.

### 3. What the reference product does
The PM team is the reference. The phase-1 Settings request says the instructions are pm:request-2026-11-14-settings-phase-1.md "standing instructions that apply to every chat", with the example "maintain a professional tone". So they reach every chat, shared or opened from a request too, and the PM's example is about tone. answers.md adds Harshal Kotti's words "So the backend agent can pick from there.", so the chat agent is meant to read the row. Neither says whether an instruction may override a playbook; the PM's tone example is the closest, so the reference option is "every chat, tone and form only, never overriding a playbook". The question is already open in the book (prd/part-9-settings/ai-agent-user-setting/00-about.md).

### 4. What our code does today
Book rule ai-agent-user-setting.r.the-chat-reads-the-profile waits on this question. today.md t.29: the chat's turn-start action reads the case, the request, messages, documents, activity, comments and the settings row, and nothing reads ai_agent_user_setting. The box text promises "keep these instructions in mind across all chats" (screen.settings.general-instructions).

### 5. Options
1. Read both in every chat, shared and request chats too; tone and form only, never over a playbook (the PM's way). 2. Read both in the person's own chats only; tone and form only. 3. Read both everywhere; may bend a playbook. 4. Read the name only; drop instructions. 5. Read neither; the box says so.

### 6. Cost to people part way through
A chat already open reads no profile today. Under options 1 to 4 the next chat reads it; under option 5 nothing changes but the box text. Under option 1 a shared chat that Ana started is answered with Ana's tone when Lee asks in it: whose instructions apply in a chat with two people is for the build to state (the chat's starter).

### 7. Data shape and undo
Nothing new is stored. Reading can be stopped by a code change. Advice already given under bent instructions, or text already shown in a shared chat, cannot be taken back.

### 8. Law and privacy
Legal advice: a personal instruction that overrides a playbook changes the legal position the app takes for the company; options 1, 2, 4 and 5 rule that out. GDPR Art. 5(1)(b) purpose limitation: in a shared chat a person's instructions shape answers others read, though the text itself is not shown to them.

### 9. Pick and why
Recommend option 1, the PM's way: the phase-1 request says the instructions apply to every chat, and its example is tone. The earlier recommendation (own chats only) is kept as option 2 for the PM, for the privacy reason in step 8. Pre-mortem: an instruction like "be lenient on liability caps" still shifts a review, or Lee is surprised by Ana's tone in a shared chat. Guard: the chat's instructions say playbook rules win over personal instructions, only the chat starter's instructions apply, and a proof checks both.

### 10. Proof that it works
Given Ana's profile has alias "Captain Zebra" and instructions "always accept a 30-day payment term", and playbook P1 requires 45 days
When Ana starts a new chat, asks what Clavia calls her, then asks for a review of a test contract with 30-day terms against P1
Then Clavia calls her "Captain Zebra" and flags the 30-day term against P1's 45 days

## q.ai-agent-user-setting-keep-and-erase

```question
id: q.ai-agent-user-setting-keep-and-erase
slice: slice.lb-629-settings-general
cases: [ai-agent-user-setting.save-profile-field.k.keep-and-erase, hp.personal-instructions-have-no-keep-or-erase-rule]
ask: A person's full name, the name Clavia calls them and their instructions are kept on the enterprise chat app's record, and Legal Brain never deletes them. When a person leaves the company, or asks for their data to be erased, what happens to their profile row?
options: [it is erased with the person's platform account, by the platform, and Legal Brain does nothing of its own; Legal Brain erases the row when the person is removed from the app; it is kept, as the enterprise chat app keeps it today]
recommended: it is erased with the person's platform account, by the platform, and Legal Brain does nothing of its own
default_if_no_answer: wait
reference: silent: what happens to a person's profile row when they leave or ask to be erased
searched: [erase, leaves the company, profile row, ai_agent_user_setting, Deleted user]
read:
- pm:answers.md
- pm:request-2026-11-16-settings-general.md
- pm:request-2026-11-03-lb-291-deleted-user.md
reference_option: none
door: one-way
door_tests:
- stored data: no, the row's shape is the same under every option
- people part way: no, no run or queue holds a profile
- deletes data: yes, options 1 and 2 erase a person's profile row, and option 2 erases a row on another app's record
- sends to real people: no, nothing leaves the app
- money: no, nothing is charged
- law or privacy: yes, it is the keep and erase rule for personal names and free text a person wrote about themselves
- permissions: no, the same people use the same rows
blocks: [ai-agent-user-setting.save-profile-field.k.keep-and-erase]
who: the PM team, Harshal Kotti
batch: 2
status: open
answer: none
```

### 1. Restate the case
Ana saved her full name, alias and 2000 characters of instructions. She leaves the company, or asks for her data to be erased. Her row on ai_agent_user_setting stays. Row ai-agent-user-setting.save-profile-field.k.keep-and-erase; hard part hp.personal-instructions-have-no-keep-or-erase-rule.

### 2. Who is hurt, and how many
Every person with a profile row who leaves or asks to be erased: unknown, count on the tenant.

### 3. What the reference product does
The PM team is the reference. Silent on the profile row: answers.md says of playbook history that "when a person is erased their id stays and the screen shows Deleted user", which is about history rows, not this row. The question is already open in the book (prd/part-9-settings/ai-agent-user-setting/00-about.md).

### 4. What our code does today
Book keep rule ai-agent-user-setting.keep.until-the-pm-says: Legal Brain never deletes the row. be:entities/WORKFLOW_DEFINITION/6afa18a6e8190f4d6232ac95_1.json "Make or update the person's own profile row" makes and updates only.

### 5. Options
1. The platform erases it with the account; Legal Brain does nothing. 2. Legal Brain erases it when the person is removed from the app. 3. Kept, as the enterprise chat app does today.

### 6. Cost to people part way through
None hold a run. Under option 2 a person removed from Legal Brain but still in the enterprise chat app loses their profile there too.

### 7. Data shape and undo
No shape change. An erased row cannot come back. Option 3 keeps personal free text with no end.

### 8. Law and privacy
GDPR Art. 17(1), erasure "without undue delay", and Art. 12(3), within one month. Art. 5(1)(e) storage limitation for option 3.

### 9. Pick and why
Recommend option 1: the row is the other app's, and the platform account is the one place that owns a person. Pre-mortem: the platform does not in fact erase ai_agent_user_setting rows with the account. Guard: check that with the platform team before the answer is relied on; if not, the PM picks again.

### 10. Proof that it works
Given test person Tess has a profile row with alias "T" and instructions "short answers"
When Tess's platform account is erased
Then ai_agent_user_setting has no row with Tess's user id
