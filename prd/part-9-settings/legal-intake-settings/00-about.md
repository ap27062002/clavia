---
id: legal-intake-settings
kind: thing
title: Intake settings
part: part-9-settings
features: [feat.settings-intake]
stored_as: legal_intake_settings
parent: none
held_by: []
runs: no
status: draft
old_ids: []
---

# Intake settings

## 1. What it is
One row that holds how Intake behaves for the whole workspace: what Clavia does with an ask, which days count as working days, how long a request is due in, what each request type must carry before it goes to legal, and the number the next request will be given.

It is one record, not a list: every reader asks for the row keyed `default` and takes the first one. Twenty-two columns are declared on it, and they fall into three groups. Six are read by the automations and really decide what Intake does — the working-day arithmetic, the default due days, the details per type, the currency, the counter and the settings window. Three more are read by one read-only screen and by no automation. The remaining nine are read by nothing at all, and two of those are free-shape objects whose contents cannot be read off the code; section 13 and section 14 are where that is set down.

This page opens `part-9-settings`. [feature-settings-intake.md](../feature-settings-intake.md) is the part's one feature, at a depth nobody has settled yet under q.settings-depth on [features.md](../../part-0-front/features.md); there is no screens page, and there cannot honestly be one until a run reads the Settings screens off the files, because the inventory holds no control for any of them. So this page, that feature and the two action pages beside it are the whole of the part so far.

**Settings › Templates is later.** The Templates request puts two settings of its own here, and neither is written
yet: the approval flow, by which an owner who is not a Legal Admin sends a template for approval before it is
published, and the contract types managed in Settings (add, rename, remove). Both are later rows of Templates,
feat.templates-library.scope.approval-flow and feat.templates-library.scope.contract-types-in-settings; until then
the contract types are the Repository's list, kind.legal-repository-type
(pm:request-2026-11-26-templates.md "owners who are not Legal Admins send a template for approval before it is published"). Two
Templates columns were planned on this row, legal-intake-settings.f.template-library-folder and
legal-intake-settings.f.template-edit-mode, with a Settings › Templates tab to set the second
(legal-intake-settings.set-template-edit-mode). Both are removed since 2026-12-03, with the tab: templates
have no Open in Word, so no Word file is kept in SharePoint and there is no mode to pick
(dec.2026-12-03.templates-have-no-open-in-word).

## 2. Fields
The store declares 22 fields, every one of them optional. The Clavia Settings window reads and saves the row through `Legal Intake | Settings`; the Settings screens in the app only read it today.

| id | name | stored as | type | required | personal | holds ids of | meaning | source |
|---|---|---|---|---|---|---|---|---|
| legal-intake-settings.f.automation-ids | automation ids | `automationIds` | json | no | no | n/a: keys are a short name for each automation another automation needs to call, and every value is an automation id, which is a platform entity and not a thing of this book | a map from a short name to the id of another automation, so one automation can call another without the id being written into it. `add_doc` is the automation `Legal Intake \| Create Request` calls once per attachment and once per template picked; `doc_api` is the one every document automation calls to make or change the editable doc | be:entities/ENTITY_TYPE/legal_intake_settings_31.json "automationIds" · be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json "automationIds.add_doc" · be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_55.json "automationIds.doc_api" |
| legal-intake-settings.f.key | key | `key` | text | no | no | n/a: it is this record's own key, not a pointer | the row's own unique key. There is meant to be one row and it is keyed `default`, which is what every reader filters on; see legal-intake-settings.r.one-row-keyed-default | be:entities/ENTITY_TYPE/legal_intake_settings_31.json "key" · be:entities/ENTITY_TYPE/legal_intake_settings_31.json "uniqueKey" |
| legal-intake-settings.f.ack | acknowledge | `ack` | bool | no | no | n/a: not an id | true means Clavia answers an ask in the thread or the email it arrived in, to say it has been seen. No screen shows it since Atlas LB-780 took the Channels screen out, which showed it until then; no automation reads it, so switching it has no effect on anything that runs. legal-intake-settings.conflict.switches-reach-nothing names that | be:entities/ENTITY_TYPE/legal_intake_settings_31.json "ack" |
| legal-intake-settings.f.ack-text | acknowledgement text | `ackText` | text | no | no | n/a: not an id | the words of that acknowledgement, kept as a text area. Three placeholders may stand in it and are carried through as written: the requester's first name, the request's number and the link to their own view of it. The Channels screen shows it; no automation reads it | be:entities/ENTITY_TYPE/legal_intake_settings_31.json "ackText" · fe:data/intakeRecords.ts "export const ACK_PLACEHOLDERS: [string, string][] = [" |
| legal-intake-settings.f.split | split asks | `split` | bool | no | no | n/a: not an id | declared to say whether one message holding several asks becomes several requests. Nothing reads it, and nothing will: dec.2026-10-27.pm-is-the-reference carries the PM's answer that three asks in one message go into one request and that splitting is not a thing the product does. legal-intake-settings.conflict.the-split-switch-was-decided-away names it | be:entities/ENTITY_TYPE/legal_intake_settings_31.json "split" · pm:answers.md "splitting is not a thing the product does" |
| legal-intake-settings.f.ignore | ignore non-asks | `ignore` | bool | no | no | n/a: not an id | declared to say whether a message that is not an ask is left alone rather than turned into a request. Nothing reads it and nothing writes it | be:entities/ENTITY_TYPE/legal_intake_settings_31.json "ignore" · be:entities/ENTITY_TYPE/legal_intake_settings_31.json "Ignore non-asks" |
| legal-intake-settings.f.ask | ask for missing details | `ask` | bool | no | no | n/a: not an id | declared to say whether Clavia asks in the thread for what a request is still missing. Nothing reads it, and it is not made harmless by the run doing the asking itself: the measuring happens in one branch only, which the note under this table sets out | be:entities/ENTITY_TYPE/legal_intake_settings_31.json "ask" · be:entities/ENTITY_TYPE/legal_intake_settings_31.json "Ask for missing details" |
| legal-intake-settings.f.updates | status updates | `updates` | json | no | no | n/a: keys are picked, waiting and done, and all three hold a true or a false, not an id | three switches for which status changes the person who asked hears about: picked up, waiting on them, and done. The Channels screen shows all three; no automation reads any of them | be:entities/ENTITY_TYPE/legal_intake_settings_31.json "updates" · be:entities/ENTITY_TYPE/legal_intake_settings_31.json "picked" |
| legal-intake-settings.f.who-may-ask | who may ask | `whoMayAsk` | text | no | yes | n/a: not an id | declared to say who in the business may ask legal, as one text value. Nothing reads it and nothing writes it, so what it holds cannot be read off the code: it could be a single policy word or it could name the people allowed to ask. It is marked personal on the cautious side, because the mark is cheap to carry and expensive to have missed. What belongs in it went to the developers with the other eight unread columns on 2026-10-30 (q.legal-intake-settings-unread-columns), so this page says what the column holds — one text value, written by nothing, read by nothing — and nothing about what it ought to hold | be:entities/ENTITY_TYPE/legal_intake_settings_31.json "whoMayAsk" · be:entities/ENTITY_TYPE/legal_intake_settings_31.json "Who may ask" |
| legal-intake-settings.f.cutoff | cutoff | `cutoff` | text | no | no | n/a: not an id | the time of day, as hours and minutes, after which an ask is treated as having arrived on the next working day. The working-day arithmetic reads it and falls back to 17:00 when the column is empty or cannot be read as a time | be:entities/ENTITY_TYPE/legal_intake_settings_31.json "cutoff" · be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json "String cutoff = str(st.cutoff) ?: '17:00'" |
| legal-intake-settings.f.timezone | timezone | `timezone` | text | no | no | n/a: not an id | which timezone the cutoff, the working days and the end-of-day due time are all read in. The arithmetic falls back to Asia/Kolkata when the column is empty, and to UTC when the value is not a timezone it knows | be:entities/ENTITY_TYPE/legal_intake_settings_31.json "timezone" · be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json "ZoneId z = zoneOf(str(st.timezone) ?: 'Asia/Kolkata')" |
| legal-intake-settings.f.working-days | working days | `workingDays` | list | no | no | n/a: not an id | which days of the week count as working days, each as a day name whose first three letters are read. The arithmetic falls back to Monday through Friday when the list is empty | be:entities/ENTITY_TYPE/legal_intake_settings_31.json "workingDays" · be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json "List wd = asList(st.workingDays).collect { str(it).toLowerCase().take(3) }" |
| legal-intake-settings.f.holidays | holidays | `holidays` | list | no | no | n/a: not an id | dates that are not working days, each as a plain date. A date in this list is skipped when a due date is counted out, the same as a day of the week that is not a working day | be:entities/ENTITY_TYPE/legal_intake_settings_31.json "holidays" · be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json "Set hol = asList(st.holidays).collect { str(it) } as Set" |
| legal-intake-settings.f.currency | currency | `currency` | text | no | no | n/a: not an id | which currency a deal's value is read in when the ask itself names none. The create run falls back to this column, and then to GBP when it is empty too | be:entities/ENTITY_TYPE/legal_intake_settings_31.json "currency" · be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json "str(deal.currency) ?: str(st.currency) ?: 'GBP'" |
| legal-intake-settings.f.next-number | next request number | `nextNumber` | number | no | no | n/a: not an id | the number the next request will be given: a request's handle is `RQ-` and this number. **It is a stored counter, not a count of what exists.** Before a request is written, the create run raises this column by one with a compare-and-set guarded on the value it had just read, retries up to three times if another run got there first, and gives the request the number its own claim returned. So the number is never worked out from the highest number still stored, and a request being deleted never puts its number back in the pool | be:entities/ENTITY_TYPE/legal_intake_settings_31.json "nextNumber" · be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json "properties.nextNumber" · be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json "String number = 'RQ-' + next" |
| legal-intake-settings.f.default-due-in | default due in working days | `defaultDueIn` | number | no | no | n/a: not an id | how many working days a request is due in when the routing rule that fitted names no number of its own. The create run falls back to this column, and then to five working days when it is empty | be:entities/ENTITY_TYPE/legal_intake_settings_31.json "defaultDueIn" · be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_7.json "(st.defaultDueIn instanceof Number) ? st.defaultDueIn as int : 5" |
| legal-intake-settings.f.details-by-type | details per type | `detailsByType` | list | no | no | n/a: a row names a request type by its label, not a record by its id | one row per request type, each naming that type's label and the labels of the details a request of that type must carry. The create run reads the row whose type matches, and falls back to a list written into the automation when the workspace has written none for that type. Three of the labels block a submission outright rather than only being listed as missing. It reads this column in one branch only — see the note under this table | be:entities/ENTITY_TYPE/legal_intake_settings_31.json "detailsByType" · be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json "Map hit = asList(st.detailsByType).collect { asMap(it) }.find { str(it.type) == type }" |
| legal-intake-settings.f.signing | signing | `signing` | json | no | no | q.legal-intake-settings-free-shape-objects: no key is declared inside the column and nothing reads or writes it, so whether anything in it is an id cannot be read | declared as a free-shape object titled Signing, with no keys declared inside it. Nothing in the app and nothing in any automation reads it or writes it, so what belongs in it is not readable. What it is meant to hold was deferred to the Settings chapter on 2026-10-30 (q.legal-intake-settings-free-shape-objects), and until that chapter settles it this meaning says only that the column cannot be read | be:entities/ENTITY_TYPE/legal_intake_settings_31.json "signing" · be:entities/ENTITY_TYPE/legal_intake_settings_31.json "additionalProperties" |
| legal-intake-settings.f.channels | channels | `channels` | json | no | no | q.legal-intake-settings-free-shape-objects: no key is declared inside the column and nothing reads or writes it, so whether anything in it is an id cannot be read | declared as a free-shape object titled Channels, with no keys declared inside it. Nothing reads it or writes it. The Channels screen's own name is no guide: that screen reads the acknowledgement and the update switches off the row's top-level columns and the connectors from their own record, and never opens this column | be:entities/ENTITY_TYPE/legal_intake_settings_31.json "channels" · fe:data/intakeRecords.ts "which this screen does not touch and" |
| legal-intake-settings.f.legal-access | legal access | `legalAccess` | json | no | no | n/a: keys are applicationId, legalSideRoleIds, nonLegalSideRoleIds, adminRoleIds, seniorRoleIds and juniorRoleIds; every value is a platform app role id or the Clavia app's id, which are platform entities and not things of this book | who counts as Legal or Non-Legal, and at which level, on this tenant. Its shape is decided (dec.2026-11-19.side-and-level-roles-given-by-six-teams): `applicationId`, the Clavia app the roles belong to; `legalSideRoleIds` and `nonLegalSideRoleIds`, the side roles Legal access and Non-Legal access; and `adminRoleIds`, `seniorRoleIds` and `juniorRoleIds`, the level roles. Each is a list of this tenant's own role ids, because the platform gives each tenant its own ids and cannot carry roles across. Every gate reads a person's side and level through these ids (legal-request.r.a-person-is-one-team-and-one-role). There is no fallback id: an empty or unreadable setting refuses, so nobody gets in by default. **Today the column holds the old shape and falls back:** `applicationId`, `legalRoleIds`, `adminRoleIds`, `legalTeamId` and `teamAdminRoleId`, with unset fields falling back to ids written into the automations. The app's screens read only the five new keys, with no fallback, so they refuse every gate until the row holds them | be:entities/ENTITY_TYPE/legal_intake_settings_31.json "Who counts as legal on this tenant. Unset fields fall back to Orbit's ids." · be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_56.json "ISBLANK({{ n_lgAcc.outputs.objects[0].properties.legalAccess.applicationId }})" · fe:data/signedInUser.ts "export function useLegalAccess()" · pm:request-2026-11-19-side-and-level-access.md "I am now satisfied with the roles and teams uh, that we have currently" |
| legal-intake-settings.f.company | company name | `company` | text | no | no | n/a: not an id | the workspace's own company name, and the one home of it in the app. A legal admin changes it in Settings › General, trimmed and at most 120 characters (legal-intake-settings.save-company, under dec.2026-11-16.who-may-change-settings-general); everyone else sees it there disabled. Until that editor (the Atlas LB-629 follow-up of 2026-11-16) each environment set it by hand on its own row (q.intake-requester-view-company-name). The requester view shows it at its top left (feat.intake-requester-view.scope.branding), and `Legal Intake \| DocuSign actions` names our side by it. Until Atlas LB-629 the requester view showed "Lumen Legal" written into the screen instead. Since then every requester's and stakeholder's browser receives this whole row on each open (dec.2026-11-14.the-requester-view-reads-the-whole-settings-row), so a column added to the row is checked against the requester view before it ships, and moves to a narrow read if a requester must not see it | be:entities/ENTITY_TYPE/legal_intake_settings_31.json "company" · fe:data/intakeRecords.ts "export function useCompanyName(): string {" · be:entities/WORKFLOW_DEFINITION/6af2bb475a29e6a9be4f9408_49.json "String usOrg = str(st.company)" |
| legal-intake-settings.f.portal-base-url | portal base URL | `portalBaseUrl` | text | no | no | n/a: not an id | declared for the address a requester's own view of their request is reached at, which is what a link sent to them would be built from. Nothing reads it and nothing writes it, so nothing builds such a link | be:entities/ENTITY_TYPE/legal_intake_settings_31.json "portalBaseUrl" · be:entities/ENTITY_TYPE/legal_intake_settings_31.json "Portal base URL" |
| legal-intake-settings.f.design | settings window | `design` | json | no | no | n/a: keys are settings, signRules and apRules, and none of them is an id; a routing rule inside the settings part is a shape held in this column and names a member by name, not a row of another record by id | what the settings window keeps, in three named parts: `settings`, `signRules` and `apRules`. It is the only column anything writes, and the title undersells it badly: the create run reads the ordered routing rules, the fallback rule and the member list out of the `settings` part and routes every request with them, falling back to lists written into the automation when the part is empty. So the rules that decide who owns a request are read out of a settings-window blob by the create run, while a routing rule record of its own exists, is what the Routing rules screen reads, and is what the newer `Legal Intake \| Route Request` reads when the gated create calls it after the create run; legal-intake-settings.conflict.routing-rules-live-in-two-places names that. **The record won.** dec.2026-10-30.the-routing-rule-record-is-the-rules settled on 2026-10-30 that the routing-rule record is the rules and this column's copy of them comes out, so the `settings` part's routing half is owed a removal and the create run is owed a read of the record. The other two parts, `signRules` and `apRules`, are not covered by that decision and nothing reads either of them | be:entities/ENTITY_TYPE/legal_intake_settings_31.json "design" · be:entities/ENTITY_TYPE/legal_intake_settings_31.json "Settings window" · be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json "Map w = asMap(asMap(st.design).settings)" |
| legal-intake-settings.f.features | feature switches | `features` | json | no | no | n/a: keys are deployments, which holds a true or a false and is not an id | release switches for screens that are not finished, set by hand on each tenant's own row and never by a screen. Its one key today is `deployments`: true shows Deployments in the account menu (screen.rail.account-deployments) to a legal admin on that tenant; missing, false, anything else, a row still being read or a read that failed hides it. The app reads it as an object or as JSON text of one. The settings row's data does not travel in a changeset, so each tenant keeps its own switch: on for QA, off everywhere else until the deploy flow is finished (since 2026-12-02 read by nothing, as Deployments gives way to Settings › Plugins: dec.2026-12-02.plugins-under-connections). The column is declared on the store, optional, since 2026-11-24 (QA object version 27, orbit UAT version 8), and QA's row holds `deployments: true` | fe:data/featureSwitches.ts "export function deploymentsSwitchOn(" |
| legal-intake-settings.f.template-library-folder | template library folder (removed) | `templateLibraryFolder` | json | no | no | n/a: keys are provider, siteOrDriveId, folderId and createdAt, and none of them is an id this book's store holds a page for | removed under dec.2026-12-03.templates-have-no-open-in-word: templates have no Open in Word, so no Word file of a template is made in SharePoint and no library folder is needed. Before: not built yet (`ours: no-code-yet`). Where the template library's one shared SharePoint folder lives, through the company's one SharePoint connection (SharePoint only: kind.legal-template-editor): the provider, the site or drive id, the folder id, and when it was created. One per workspace, not per template, made the first time any template is opened in Word (legal-template.open-in-editor), and every template's one Word file is made in it once and reused. The one shared folder is kept by [dec.2026-11-26.word-edits-go-into-the-draft](../../decisions/dec.2026-11-26.word-edits-go-into-the-draft.md), which also says that a Word session's changes go into the template's draft and that only Publish makes a version (legal-template.r.every-change-goes-into-the-draft). There is no dedicated Templates-settings page yet, so this field is recorded here rather than left floating | pm:request-2026-10-31-sharepoint.md "templates need to be stored in SharePoint, and objects, and then used to open them in Word and draft" · pm:request-2026-11-26-templates.md "through the company's one SharePoint connection, the template's Word file is made once and reused" · pm:request-2026-11-26-templates.md "the shared library folder for the Word files stays." |
| legal-intake-settings.f.template-edit-mode | template edit mode (removed) | planned `templateEditMode` | choice: word, clavia (kind.template-edit-mode) | no | no | n/a: a choice, not an id | removed under dec.2026-12-03.templates-have-no-open-in-word: a template is edited only in Clavia, so there is no mode to set, and Settings › Templates is gone. Before: not built yet (`ours: no-code-yet`). Where every template's wording is edited, one setting for the whole company: `word`, the template's content is read only in Clavia and changed in Word or by asking Clavia in the chat (dec.2026-11-27.in-word-mode-the-content-is-read-only-in-clavia); `clavia`, the template is edited in Clavia's own .docx editor or through the chat, and there is no Open in Word button at all; in both, the template's Word file is kept in Clavia, and while SharePoint is down in `word` the content stays read only in Clavia (dec.2026-11-30.the-word-file-is-kept-in-clavia-and-editing-follows-the-toggle). In both, the owner, Legal Admins and Editors change the draft directly (dec.2026-11-27.editors-edit-the-draft-directly). In both, the changes Clavia makes on an ask still land, with live sync into an open Word file. Set by a Legal Admin in Settings › Templates (legal-intake-settings.set-template-edit-mode, dec.2026-11-27.templates-are-edited-in-word-or-in-clavia); which value holds before anyone sets it is legal-intake-settings.set-template-edit-mode.r.the-mode-before-anyone-sets-it | pm:request-2026-11-26-templates.md "in settings we would have the option to either edit in word or in Clavia. Both can never be done, so that solves a few problem." · pm:request-2026-11-26-templates.md "Settings › Templates, set by a Legal Admin, for every template." |
| legal-intake-settings.f.sharepoint | SharePoint | `sharepoint` | json | no | no | n/a: keys are connectionId, host, site, library and wordAddin; connectionId is a platform connection id and wordAddin the Word add-in's own id, neither a thing of this book | the organization's one SharePoint connection for the whole app, which an admin sets by hand on the platform: `connectionId`, with `host`, `site` and `library` for where Open in Word keeps a request's documents. Settings › Connectors shows Connected when that connection exists and is active (dec.2026-11-16.connector-levels); Add from SharePoint in the chat and the Repository picks through it. Recorded here on 2026-12-01: the book had no row for it, though `LB \| Organization connection status` read it since 2026-11-17 | fe:data/connectors.ts "sharepoint?: boolean" |
| legal-intake-settings.f.google-drive | Google Drive | `googleDrive` | json | no | no | n/a: keys are connectionId, a platform connection id and not a thing of this book | the organization's one Google Drive connection, as `{connectionId}`, set by an admin by hand on the platform as SharePoint's is (dec.2026-12-01.the-drives-are-the-organizations-connections). Settings › Connectors shows Connected when it exists and is active; New Chat's + menu lists its recent files, browses it and copies a picked file through it, for every signed-in person; the browser never names it. Declared on QA's store on 2026-12-01 (Atlas LB-1562); empty on QA, so Google Drive reads Not connected there | fe:data/connectors.ts "googleDrive?: boolean" |
| legal-intake-settings.f.one-drive | OneDrive | `oneDrive` | json | no | no | n/a: keys are connectionId, a platform connection id and not a thing of this book | the organization's one OneDrive connection, as `{connectionId}`, set and read as legal-intake-settings.f.google-drive is (dec.2026-12-01.the-drives-are-the-organizations-connections). Declared on QA's store on 2026-12-01; empty on QA | fe:data/connectors.ts "oneDrive?: boolean" |
| legal-intake-settings.f.dropbox | Dropbox | `dropbox` | json | no | no | n/a: keys are connectionId, a platform connection id and not a thing of this book | the organization's one Dropbox connection, as `{connectionId}`, set and read as legal-intake-settings.f.google-drive is (dec.2026-12-01.the-drives-are-the-organizations-connections). Declared on QA's store on 2026-12-01; empty on QA | fe:data/connectors.ts "dropbox?: boolean" |
| legal-intake-settings.f.email-team-name | team name for emails | planned `emailTeamName` | text | no | no | n/a: not an id | not built yet (`ours: no-code-yet`). The legal team's name that every email Clavia sends from legal's mailbox signs off with, after Kind regards, such as UnifyApps Legal (legal-request.post-request-created-message.r.the-shape-of-an-email). One value for legal's mailboxes, set by a legal admin as Team name for emails on the Outlook or Gmail mailbox connection in Settings (legal-intake-settings.connect-outlook-mailbox.r.the-team-name-for-emails, legal-intake-settings.connect-gmail-mailbox.r.the-team-name-for-emails); while it is empty, the sign-off is the company name (legal-intake-settings.f.company) plus Legal (dec.2026-12-01.legal-sets-the-email-team-name) | pm:request-2026-12-01-plain-email-format.md "field on the mailbox connection in Settings; until it is set, the company name plus" |

**A correction about the checklist, because an earlier reading of this page overstated it.** It said
the create run works out what a request is still missing from the details per type every time. It
does not. The reading of this column, and the writing of the two columns that hold the answer, sit
inside the branch for a draft being sent to legal
(`be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json "Submitting a draft?"`), and
that branch is taken only when the caller named an existing draft or the chat one was built in
(`be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json "{{ n_id.outputs.result.asked }}"`).
A request that arrives any other way — typed into the form, entered by hand, or carried in from a
channel such as email or Slack — is built by the other branch
(`be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json "Map req = [number: number, title: title ?: 'Untitled request'"`),
which since version 7 works the missing list out as well and stores it
(`be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json "req.missing = needs(st, req + [draftFiles: files]).missing"`), but never sets ready and is
never stopped by a blocking label.

**And the draft branch stores the measurement and a fixed verdict.** Since version 7 it stores what
is still missing once the draft is sent, measured again over the draft and the fields the plan built
(`be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json "set.missing = needs(st, d + set).missing"`), and marks the request ready whatever that list holds
(`be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json "set.ready = true"`). By then the blocking labels have already stopped the run, so only labels
that do not block can be left on the list. `f.a-request-is-only-measured-when-it-was-a-draft` in
`prd-work/findings.md` is the row for the developers; it is a gap in the code and not a thing the PM
has ruled on, so no rule here claims otherwise.

**The nine columns nothing reads, and who holds the choice about them.** On 2026-10-30 the PM handed
this to the developers rather than answering it: `pm:answers.md "the developers' call, whether each of the nine is built or taken off the screen"`.
So the whole of what this book says about the nine is what each one holds and that nothing reads it —
the meaning cells above, one per column — and **no rule here asserts an outcome.** There is no rule to
find: a rule would say what the system shall do, the PM declined to choose, and minting one would be
a guess wearing a rule's clothes. The PM's own words for that are
`pm:answers.md "The PM delegated with that in front of them, so the book says what each column holds and that nothing reads it, and asserts no outcome"`.

The choice space is theirs, in their words: whether each of the nine **is built** — an automation
starts reading it — **or is taken off the screen**. The two are not symmetrical, which is the one
fact to carry into that choice. Five of the nine are on display:
`pm:answers.md "five of the nine are drawn on the Channels screen as though they govern what Clavia does with every ask"`
— `pm:answers.md "the acknowledgement, its words and the three update switches"` — and
`pm:answers.md "no automation reads any of them, so an admin can set them, believe them, and be wrong about what the product does"`.
The other four are not on display at all:
`pm:answers.md "The remaining four (ignore non-asks, ask for missing details, who may ask, and the rest) are read by nothing and shown nowhere"`.

That distinction was put to the PM before they delegated, and it is written here so that the
delegation cannot later be read as the distinction never having been put:
`pm:answers.md "Recorded with what was put to the PM first, because this is a one-way door"`.
legal-intake-settings.conflict.switches-reach-nothing is the row that holds the display half, and
q.legal-intake-settings-unread-columns carries the record of the handover.

## 3. States
None: the settings row holds no state. Nothing switches it on or off, nothing archives it and nothing deletes it; it exists or the automation that reads it refuses, which is legal-intake-settings.r.one-row-keyed-default.

## 4. Part-way states
None: the settings row holds nobody part way through anything. The one thing on it that moves, the request-number counter, is raised and read inside a single run.

## 5. Part-way things that reach it
None: no link carries a wait from another thing into the settings row.

## 6. Links it stores
None: the settings row stores no id of another record of this book. Two columns hold values that look like ids and are not. `automationIds` holds the ids of other automations, which are platform entities and not things of this book. A row of `detailsByType` names a request type by its label, so it points at a kind and not at a row; the labels it uses are the stored values on [kinds-legal-request-type.md](../../part-4-requests/kinds-legal-request-type.md).

## 7. Points at me
Made by the script into [generated/points-at-me.md](../../generated/points-at-me.md). Not written here.

<!-- made by build.py: start. Do not edit by hand. -->
**What happens when someone acts on it:** [Set up a Gmail plugin so Clavia hears its intake mailbox](../../answers/legal-intake-settings-connect-gmail-mailbox.md), [Set up an Outlook plugin so Clavia hears its intake mailbox](../../answers/legal-intake-settings-connect-outlook-mailbox.md), [Set up a Slack plugin so Clavia can hear asks there](../../answers/legal-intake-settings-connect-slack.md), [Set up a Teams plugin so Clavia can hear asks there](../../answers/legal-intake-settings-connect-teams.md), [Disconnect a plugin so Clavia stops working there](../../answers/legal-intake-settings-disconnect-channel.md), [Submit a request](../../answers/legal-intake-settings-legal-intake-create-request.md), [Let a channel make a request though it is not a signed-in person](../../answers/legal-intake-settings-let-a-channel-caller-create.md), [Change the company name in Settings › General](../../answers/legal-intake-settings-save-company.md), [Choose in Settings › Templates whether templates are edited in Word or in Clavia](../../answers/legal-intake-settings-set-template-edit-mode.md).

**Everything that reaches me.** Every action on another thing that changes this thing. The answer and its rule live on the page in the last column.

Nothing on another thing reaches it.

**Its own actions that other things start:**

| started by | runs | full answer |
|---|---|---|
| Legal admin (side × level: Legal access, Admin (the Legal Admins team)) (`actor.legal-admin`) | legal-intake-settings.connect-gmail-mailbox | [open](../../answers/legal-intake-settings-connect-gmail-mailbox.md) |
| Legal admin (side × level: Legal access, Admin (the Legal Admins team)) (`actor.legal-admin`) | legal-intake-settings.connect-outlook-mailbox | [open](../../answers/legal-intake-settings-connect-outlook-mailbox.md) |
| Legal admin (side × level: Legal access, Admin (the Legal Admins team)) (`actor.legal-admin`) | legal-intake-settings.connect-slack | [open](../../answers/legal-intake-settings-connect-slack.md) |
| Legal admin (side × level: Legal access, Admin (the Legal Admins team)) (`actor.legal-admin`) | legal-intake-settings.connect-teams | [open](../../answers/legal-intake-settings-connect-teams.md) |
| the Clavia, end to end kind on Who handles a legal request (`kind.legal-request-handling.ai`) | legal-intake-settings.legal-intake-create-request | [open](../../answers/legal-intake-settings-legal-intake-create-request.md) |
| the Clavia first, then a lawyer kind on Who handles a legal request (`kind.legal-request-handling.ai-then-lawyer`) | legal-intake-settings.legal-intake-create-request | [open](../../answers/legal-intake-settings-legal-intake-create-request.md) |
| the A lawyer kind on Who handles a legal request (`kind.legal-request-handling.lawyer`) | legal-intake-settings.legal-intake-create-request | [open](../../answers/legal-intake-settings-legal-intake-create-request.md) |
| the Ours kind on Whose paper a legal request is on (`kind.legal-request-paper.ours`) | legal-intake-settings.legal-intake-create-request | [open](../../answers/legal-intake-settings-legal-intake-create-request.md) |
| the Theirs kind on Whose paper a legal request is on (`kind.legal-request-paper.theirs`) | legal-intake-settings.legal-intake-create-request | [open](../../answers/legal-intake-settings-legal-intake-create-request.md) |
| the Advice kind on Legal request paths (`kind.legal-request-pipe.advice`) | legal-intake-settings.legal-intake-create-request | [open](../../answers/legal-intake-settings-legal-intake-create-request.md) |
| the Draft kind on Legal request paths (`kind.legal-request-pipe.draft`) | legal-intake-settings.legal-intake-create-request | [open](../../answers/legal-intake-settings-legal-intake-create-request.md) |
| the Notice kind on Legal request paths (`kind.legal-request-pipe.notice`) | legal-intake-settings.legal-intake-create-request | [open](../../answers/legal-intake-settings-legal-intake-create-request.md) |
| the Review kind on Legal request paths (`kind.legal-request-pipe.review`) | legal-intake-settings.legal-intake-create-request | [open](../../answers/legal-intake-settings-legal-intake-create-request.md) |
| the Sign kind on Legal request paths (`kind.legal-request-pipe.sign`) | legal-intake-settings.legal-intake-create-request | [open](../../answers/legal-intake-settings-legal-intake-create-request.md) |
| the Manual kind on Where a legal request arrived from (`kind.legal-request-source.chat`) | legal-intake-settings.legal-intake-create-request | [open](../../answers/legal-intake-settings-legal-intake-create-request.md) |
| the Manual kind on Where a legal request arrived from (`kind.legal-request-source.form`) | legal-intake-settings.legal-intake-create-request | [open](../../answers/legal-intake-settings-legal-intake-create-request.md) |
| the Gmail kind on Where a legal request arrived from (`kind.legal-request-source.gmail`) | legal-intake-settings.legal-intake-create-request | [open](../../answers/legal-intake-settings-legal-intake-create-request.md) |
| the Jira kind on Where a legal request arrived from (`kind.legal-request-source.jira`) | legal-intake-settings.legal-intake-create-request | [open](../../answers/legal-intake-settings-legal-intake-create-request.md) |
| the Manual kind on Where a legal request arrived from (`kind.legal-request-source.manual`) | legal-intake-settings.legal-intake-create-request | [open](../../answers/legal-intake-settings-legal-intake-create-request.md) |
| the Outlook kind on Where a legal request arrived from (`kind.legal-request-source.outlook`) | legal-intake-settings.legal-intake-create-request | [open](../../answers/legal-intake-settings-legal-intake-create-request.md) |
| the Salesforce kind on Where a legal request arrived from (`kind.legal-request-source.salesforce`) | legal-intake-settings.legal-intake-create-request | [open](../../answers/legal-intake-settings-legal-intake-create-request.md) |
| the ServiceNow kind on Where a legal request arrived from (`kind.legal-request-source.servicenow`) | legal-intake-settings.legal-intake-create-request | [open](../../answers/legal-intake-settings-legal-intake-create-request.md) |
| the Slack kind on Where a legal request arrived from (`kind.legal-request-source.slack`) | legal-intake-settings.legal-intake-create-request | [open](../../answers/legal-intake-settings-legal-intake-create-request.md) |
| the Teams kind on Where a legal request arrived from (`kind.legal-request-source.teams`) | legal-intake-settings.legal-intake-create-request | [open](../../answers/legal-intake-settings-legal-intake-create-request.md) |
| the Advice kind on Legal request types (`kind.legal-request-type.advice`) | legal-intake-settings.legal-intake-create-request | [open](../../answers/legal-intake-settings-legal-intake-create-request.md) |
| the Contract review kind on Legal request types (`kind.legal-request-type.contract-review`) | legal-intake-settings.legal-intake-create-request | [open](../../answers/legal-intake-settings-legal-intake-create-request.md) |
| the Drafting kind on Legal request types (`kind.legal-request-type.drafting`) | legal-intake-settings.legal-intake-create-request | [open](../../answers/legal-intake-settings-legal-intake-create-request.md) |
| the NDA kind on Legal request types (`kind.legal-request-type.nda`) | legal-intake-settings.legal-intake-create-request | [open](../../answers/legal-intake-settings-legal-intake-create-request.md) |
| the Privacy kind on Legal request types (`kind.legal-request-type.privacy`) | legal-intake-settings.legal-intake-create-request | [open](../../answers/legal-intake-settings-legal-intake-create-request.md) |
| the Signature kind on Legal request types (`kind.legal-request-type.signature`) | legal-intake-settings.legal-intake-create-request | [open](../../answers/legal-intake-settings-legal-intake-create-request.md) |
| the Termination kind on Legal request types (`kind.legal-request-type.termination`) | legal-intake-settings.legal-intake-create-request | [open](../../answers/legal-intake-settings-legal-intake-create-request.md) |
| the Counterparty kind on Who a legal request waits on (`kind.legal-request-waiting-on.counterparty`) | legal-intake-settings.legal-intake-create-request | [open](../../answers/legal-intake-settings-legal-intake-create-request.md) |
| the Legal kind on Who a legal request waits on (`kind.legal-request-waiting-on.legal`) | legal-intake-settings.legal-intake-create-request | [open](../../answers/legal-intake-settings-legal-intake-create-request.md) |
| the Requester kind on Who a legal request waits on (`kind.legal-request-waiting-on.requester`) | legal-intake-settings.legal-intake-create-request | [open](../../answers/legal-intake-settings-legal-intake-create-request.md) |
| Clavia (agent) (`actor.clavia`) | legal-intake-settings.legal-intake-create-request | [open](../../answers/legal-intake-settings-legal-intake-create-request.md) |
| the action Let a channel make a request though it is not a signed-in person (`legal-intake-settings.let-a-channel-caller-create`) | legal-intake-settings.legal-intake-create-request | [open](../../answers/legal-intake-settings-legal-intake-create-request.md) |
| the action Raise a request from a channel ask, and reply in the thread with its number and link (`legal-request.raise-from-channel`) | legal-intake-settings.let-a-channel-caller-create | [open](../../answers/legal-intake-settings-let-a-channel-caller-create.md) |
| the action Lift a wrongly joined ask out into a request of its own (`legal-request.lift-out-joined-ask`) | legal-intake-settings.let-a-channel-caller-create | [open](../../answers/legal-intake-settings-let-a-channel-caller-create.md) |
| the action Submit the Slack or Teams request form and raise the request from it (`legal-request.submit-slack-form`) | legal-intake-settings.let-a-channel-caller-create | [open](../../answers/legal-intake-settings-let-a-channel-caller-create.md) |
| the Edit in Clavia kind on Where templates are edited (`kind.template-edit-mode.clavia`) | legal-intake-settings.set-template-edit-mode | [open](../../answers/legal-intake-settings-set-template-edit-mode.md) |
| the Edit in Word kind on Where templates are edited (`kind.template-edit-mode.word`) | legal-intake-settings.set-template-edit-mode | [open](../../answers/legal-intake-settings-set-template-edit-mode.md) |

<!-- made by build.py: end -->

## 8. Conditions
None: no test on this row is shared by two or more rules. The one rule below carries its own test in its sentence.

## 9. Always-true rules

#### legal-intake-settings.r.one-row-keyed-default · There is one settings row, keyed default, and a run with no row refuses
**The system shall** keep the workspace's Intake settings as one record keyed `default`, **shall** have every reader ask for that one row, and **shall** refuse a settings run outright, writing nothing, when no such record exists.

```rule
id: legal-intake-settings.r.one-row-keyed-default
ears: ubiquitous
feature: feat.intake-submit.scope.key-and-draft
uses: [legal-intake-settings.f.key]
cases: []
states: []
status: today
decision: none
questions: []
examples: [legal-intake-settings.x.no-settings-row]
proofs: []
sources:
  - be:entities/ENTITY_TYPE/legal_intake_settings_31.json "The one settings record"
  - be:entities/ENTITY_TYPE/legal_intake_settings_31.json "uniqueKey"
  - be:entities/WORKFLOW_DEFINITION/6adde3a9fabd1f57db8a6177_14.json "no settings record (legal_seed.py writes it)"
  - fe:data/intakeRecords.ts "value: 'default'"
```

```example
id: legal-intake-settings.x.no-settings-row
rules: [legal-intake-settings.r.one-row-keyed-default]
case: outside
states: []
given:
  - a workspace whose settings record has never been written
when: somebody opens the settings window and asks it to save a part
then:
  - the run refuses and writes nothing, and its own words say there is no settings record
  - the window is given an empty set of parts back rather than a half-made one
  - a create run in the same workspace falls back on every default written into it: five working days, Monday through Friday, a cutoff of 17:00, Asia/Kolkata, GBP, and a first request number of 1001
proof: none
```

#### legal-intake-settings.r.deployments-shows-only-where-switched-on · Removed: Deployments showed only where the tenant's settings switch was on
**While** this tenant's settings row does not hold `features.deployments` as true, **the system shall** leave Deployments out of the account menu, even for a legal admin.

```rule
id: legal-intake-settings.r.deployments-shows-only-where-switched-on
ears: state
feature: feat.intake-channels.scope.four-channels
uses: [legal-intake-settings.f.features]
cases: [state]
states: []
status: removed
decision: dec.2026-12-02.plugins-under-connections
questions: []
examples: []
proofs: []
sources:
  - fe:data/featureSwitches.ts "return (value as Record<string, unknown>).deployments === true"
  - fe:clavia/RailUser.tsx "const deployments = admin && switchOn"
```

Removed on 2026-12-02: channels are plugins on Settings › Plugins, and the Deployments screen and its
menu row go (dec.2026-12-02.plugins-under-connections). The code still shows it; `features.deployments`
is then read by nothing.

## 10. Actions
| verb | action | source |
|---|---|---|
| create | n/a: there is one settings row, and the seed writes it; `Legal Intake \| Settings` refuses when it is missing | be:entities/WORKFLOW_DEFINITION/6adde3a9fabd1f57db8a6177_14.json "no settings record (legal_seed.py writes it)" |
| save a part of the settings window | n/a: not written: `Legal Intake \| Settings` saves one part of `design`, and nothing in the app calls it; see the Not written table on part-0-front/features.md | be:entities/WORKFLOW_DEFINITION/6adde3a9fabd1f57db8a6177_14.json "design[part] = p.value" |
| update | legal-intake-settings.save-company | be:entities/WORKFLOW_DEFINITION/6afa18a6e8190f4d6232ac95_6.json "properties.company" |
| update | legal-intake-settings.set-template-edit-mode | pm:request-2026-11-26-templates.md "Settings › Templates, set by a Legal Admin, for every template." |
| delete | n/a: no automation in the export deletes the settings row | be:entities/ENTITY_TYPE/legal_intake_settings_31.json "The one settings record" |
| archive | n/a: the settings row has no archived state | be:entities/ENTITY_TYPE/legal_intake_settings_31.json "The one settings record" |
| restore | n/a: nothing takes the row away, so nothing puts it back | be:entities/ENTITY_TYPE/legal_intake_settings_31.json "The one settings record" |
| move | n/a: there is one row and nowhere to move it | be:entities/ENTITY_TYPE/legal_intake_settings_31.json "The one settings record" |
| copy | n/a: there is one row, never copied | be:entities/ENTITY_TYPE/legal_intake_settings_31.json "The one settings record" |
| merge | n/a: there is one row, so nothing to merge | be:entities/ENTITY_TYPE/legal_intake_settings_31.json "The one settings record" |
| submit a request | legal-intake-settings.legal-intake-create-request | be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json "Legal Intake \| Create Request" |
| connect Slack for Intake part 2 | legal-intake-settings.connect-slack | pm:answers.md "Slack has three doorways" |
| connect Teams for Intake part 2 | legal-intake-settings.connect-teams | pm:answers.md "a message becomes an ask when legal is mentioned in it or the app is tagged" |
| connect legal's Outlook mailbox | legal-intake-settings.connect-outlook-mailbox | pm:answers.md "Email is the same shape" |
| connect legal's Gmail mailbox | legal-intake-settings.connect-gmail-mailbox | pm:answers.md "Email is the same shape" |
| disconnect Slack or Gmail | legal-intake-settings.disconnect-channel | pm:request-2026-11-21-channel-deploy.md "To disconnect, the app updates the record with isDeployed: false" |
| let a channel make a request though it is not a signed-in person | legal-intake-settings.let-a-channel-caller-create | pm:answers.md "accept an ask from an address the workspace has no user for, keeping the sender as a name and an address only" |

**Why this action's page sits in this folder.** `Legal Intake | Create Request` never inserts a settings row — it searches for the row keyed `default` and updates it — so the create verb above is the seed's and not its. It is filed here because it is the only automation that ever raises the request-number counter.

**Claiming the next number is not a verb of its own.** An earlier draft of this table gave it a row, and that was wrong: the number is something the run touches on the way through, which belongs with the fields it writes and the rows it ripples, not with its name. What the allocation actually does — claim the stored counter, raise it, and never work the number out from the requests that exist — is legal-intake-settings.legal-intake-create-request.r.the-number-comes-from-a-stored-counter, and that rule is its one home.

**The save has no row at all.** The settings window's own save writes the `design` column and nothing else, and nothing calls it, so the screens that read the acknowledgement, the update switches and the details per type are read-only in both senses: no control on them writes, and a save through that automation would look saved and change nothing those readers read.

## 11. History rule
| id | action | record written | copies fields | name readable after target delete | kept for | source |
|---|---|---|---|---|---|---|
| legal-intake-settings.history.none | legal-intake-settings.legal-intake-create-request | n/a: neither write to this row leaves a record of itself. The create run writes one activity row, and that row is about the request it made and never names the counter it raised; the uncalled save writes the design column and writes nothing beside it. The object is marked auditable, so the platform keeps its own trail of writes to it, and this book defines no history record for the settings row | n/a: nothing is copied off this row onto any record, because no record of a change to it is written | n/a: nothing on this row names a person whose name could become unreadable, and the one column that might name people, legal-intake-settings.f.who-may-ask, is written by nothing | n/a: whatever the platform's own trail keeps is kept on the platform's terms, which this book does not set | be:entities/ENTITY_TYPE/legal_intake_settings_31.json "auditable" · be:entities/WORKFLOW_DEFINITION/6adde3a9fabd1f57db8a6177_14.json "design[part] = p.value" |

## 12. Keep and erase rule
| id | rule | duty | source |
|---|---|---|---|
| legal-intake-settings.keep.with-the-workspace | The settings row is kept for as long as the workspace: nothing sweeps it away on a timer, nothing deletes it, and no column on it is cleared once it has been written. Nothing on it is masked, under dec.2026-10-29.nothing-is-masked-access-is-the-protection, and almost nothing on it is about a person at all: twenty-one of its twenty-two columns hold how Intake behaves, not who anybody is. The exception is legal-intake-settings.f.who-may-ask, which is written by nothing today, so what it would hold cannot be read off the code: it could be a policy word or it could name people. That went to the developers on 2026-10-30 with the other unread columns (q.legal-intake-settings-unread-columns). This row therefore keeps the cautious personal mark and states the consequence rather than a plan: if what they build names people, an erase for that column is owed and this row is rewritten with it. The request-number counter is the one value a reader should not expect to be able to walk back: it only ever goes up, so what numbers were handed out before cannot be recovered from it. | n/a: no duty on the goals page names the settings row; duty.intake-keep-request names a request and its activity thread | pm:answers.md "nothing is masked at all: masking is the wrong tool and it is dropped" · be:entities/ENTITY_TYPE/legal_intake_settings_31.json "The one settings record" |

## 13. Conflicts
| id | source a says | source b says | question | source |
|---|---|---|---|---|
| legal-intake-settings.conflict.switches-reach-nothing | until Atlas LB-780 took it out with the old Settings pages, the Channels screen showed an acknowledgement switch, the words it sends, and three switches for which status changes the requester hears about, laid out as the five steps every ask goes through, so a reader takes them for what governs Clavia's behaviour | no automation reads any of the five. The create run acknowledges, works out what is missing and routes without ever opening them, and the row also carries three more switches and a who-may-ask column that nothing reads at all. The screen itself says it is read-only and why, so nobody can even change them to find out | handed to the developers on 2026-10-30, with this gap in front of them: q.legal-intake-settings-unread-columns records the handover and what was put first, pm:answers.md "no automation reads any of them, so an admin can set them, believe them, and be wrong about what the product does". The book asserts no outcome, so this row stands as read and the choice — build each one or take it off the screen — is theirs. Since LB-780 no screen shows the five, so nobody is misled by them now, and nothing reads them still | fe:App.tsx "Settings is a modal since LB-780: an old /settings link opens it over Home" · be:entities/ENTITY_TYPE/legal_intake_settings_31.json "ack" |
| legal-intake-settings.conflict.routing-rules-live-in-two-places | there is a routing rule record of its own, and the Routing rules screen reads it in the order the rules are tried, so that record is where the rules a workspace maintains appear to live | the create run routes every request from the ordered rules, the fallback rule and the member list it reads out of the settings row's `design.settings` part, so the rules a person edits and the rules that decide who owns a request are two different stores, and the ones that run first sit inside a column titled Settings window. The split is now half closed rather than whole: `Legal Intake \| Route Request` is deployed and the gated create calls it straight after the create run, and it does read the routing-rule record (`be:entities/WORKFLOW_DEFINITION/6ae3110f56c6807dc1e6dbdf_34.json "OBJ_lb_routing_rule"`), so a request is routed inline from the settings blob and then routed again from the record | settled: the senior lead ruled on 2026-10-30 that the routing-rule record is the rules, under dec.2026-10-30.the-routing-rule-record-is-the-rules, which overrides the deferral Apoorva had made to the Settings chapter. **Source a wins.** The record is where a workspace's rules live, the copy inside the settings window comes out, and the create run is owed a read of the record in rule order. The row stays because the create run still routes inline from the settings blob, so the split is live code until that half is taken out; the consequence Apoorva had accepted meanwhile, pm:answers.md "an admin can edit the Routing rules screen and change nothing that routing does", is true today and is now an owed fix rather than an accepted cost. The free-shape half of her deferral was not put to him and is untouched, on legal-intake-settings.conflict.free-shape-objects | be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json "Map w = asMap(asMap(st.design).settings)" · fe:data/intakeRecords.ts "object: ENTITY.routingRule," |
| legal-intake-settings.conflict.the-split-switch-was-decided-away | the settings row declares a Split asks switch, which says splitting one message into several requests is something the workspace turns on or off | dec.2026-10-27.pm-is-the-reference carries the PM's answer of 2026-10-29 that three asks in one message go into one request and that splitting is not a thing the product does, so there is nothing for the switch to turn on. Nothing reads it either | q.legal-intake-settings-split-switch | be:entities/ENTITY_TYPE/legal_intake_settings_31.json "Split asks" · pm:answers.md "splitting is not a thing the product does" |
| legal-intake-settings.conflict.free-shape-objects | the row declares legal-intake-settings.f.signing and legal-intake-settings.f.channels as free-shape objects, each with no keys inside it, which says there is a shape the product meant to keep in each | nothing in the app and nothing in any automation reads or writes either one, so neither has a shape that can be read off the code. Writing a meaning for either would be inventing one. The `signing` name is not even its own: a document declares a `signing` of its own that is a map with a state and an envelope id in it, so one stored name carries two shapes across two records and only one of them is readable | deferred to the Settings chapter on 2026-10-30, paired with the routing-rules question so the two would be settled together there; q.legal-intake-settings-free-shape-objects carries the deferral. **The pair has since come apart.** The routing half was escalated and settled the same day by dec.2026-10-30.the-routing-rule-record-is-the-rules; this half was not put to the senior lead, so it stays with the chapter on its own and pm:answers.md "The book guesses at neither" still holds. The deferral was then confirmed as it stands, with the break in front of the PM: pm:answers.md "the deferral is confirmed as it stands on 2026-10-30" | be:entities/ENTITY_TYPE/legal_intake_settings_31.json "Signing" · be:entities/ENTITY_TYPE/legal_intake_settings_31.json "Channels" · be:entities/ENTITY_TYPE/legal_document_14.json "signing" |

## 14. Open questions

```question
id: q.legal-intake-settings-unread-columns
blocks: [legal-intake-settings.conflict.switches-reach-nothing, legal-intake-settings.f.ack, legal-intake-settings.f.ack-text, legal-intake-settings.f.updates, legal-intake-settings.f.ignore, legal-intake-settings.f.ask, legal-intake-settings.f.who-may-ask, legal-intake-settings.f.company, legal-intake-settings.f.portal-base-url, legal-intake-settings.keep.with-the-workspace]
ask: Nine columns on the settings row are read by no automation. Five of them are shown on the Channels screen as though they govern what Clavia does with every ask — the acknowledgement, its words, and the three update switches — and four more are read by nothing at all: ignore non-asks, ask for missing details, who may ask, the company name and the portal address. Which of them does Intake have to honour, and what does who-may-ask hold? That last half matters beyond tidiness: it decides whether the column is marked personal.
options: [all of them are honoured: the automations read each one, the acknowledgement and the updates stop being promises, and who-may-ask holds a role word such as anyone or only named requesters; the five on the Channels screen are honoured and the other four come off the row, so the screen stops showing what nothing reads; none are honoured for now: all nine come off the row, and the behaviour they describe is written into the automations where it already is]
recommended: all of them are honoured: the automations read each one, the acknowledgement and the updates stop being promises, and who-may-ask holds a role word such as anyone or only named requesters
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: the developers hold this — pm:answers.md "the developers' call, whether each of the nine is built or taken off the screen". None of the three options was taken and this book asserts no outcome; there is no rule, because a rule would say what the system shall do and the PM declined to choose. What the book does instead is what the answer asked of it, pm:answers.md "the book says what each column holds and that nothing reads it" — the nine meaning cells in the Fields table, and the note beneath it. What was put to the PM before they delegated is carried onto this row, so the delegation cannot be read as the distinction never having been put: pm:answers.md "Recorded with what was put to the PM first, because this is a one-way door". The distinction is that the nine are not alike. Five are on display — pm:answers.md "five of the nine are drawn on the Channels screen as though they govern what Clavia does with every ask", namely pm:answers.md "the acknowledgement, its words and the three update switches" — and pm:answers.md "no automation reads any of them, so an admin can set them, believe them, and be wrong about what the product does". The other four are invisible: pm:answers.md "The remaining four (ignore non-asks, ask for missing details, who may ask, and the rest) are read by nothing and shown nowhere". The who-may-ask half, which decides whether that column is personal, went with the rest; the column keeps its cautious personal mark and legal-intake-settings.keep.with-the-workspace says what is owed if the developers build it as a list of people
```

```question
id: q.legal-intake-settings-routing-rules-live-in-two-places
blocks: [legal-intake-settings.conflict.routing-rules-live-in-two-places, legal-intake-settings.f.design]
ask: The routing rules that decide who owns a request, how far Clavia goes on its own and when it is due are read out of the settings row's design.settings part. A routing rule record of its own also exists, and it is what the Routing rules screen reads. Which of the two is the rules?
options: [the routing rule record is the rules: the create run reads it in order, and the copy inside the settings window goes; the settings window part is the rules, and the routing rule record goes, with the screen reading and writing the window part instead; the record is the rules and the window part becomes a cache the save keeps in step, so a reader of either sees the same rules]
recommended: the routing rule record is the rules: the create run reads it in order, and the copy inside the settings window goes
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit, then the senior lead, Abhishek Singh
status: answered
answer: the first option, and answered twice over. Apoorva deferred it on 2026-10-30 — pm:answers.md "deferred to the Settings chapter, to be settled there with its own evidence rather than from the Intake side" — and that deferral held for part of one day. The new Intake spec then specified a Routing rules screen that drives routing, which is a position on this very question, so it was escalated rather than taken from the spec. The senior lead answered the eighth of fifteen conflicts with pm:ruling-2026-10-30-abhishek.md "Yes for Routing rules", taking the recommended option he had been given: the routing-rule record is the rules and the copy inside the settings window comes out. His answer is final where it differs from hers, under dec.2026-10-30.the-senior-lead-is-the-final-word, and dec.2026-10-30.the-routing-rule-record-is-the-rules carries it. legal-intake-settings.f.design and legal-intake-settings.conflict.routing-rules-live-in-two-places both say which store won. What Apoorva had accepted meanwhile, pm:answers.md "an admin can edit the Routing rules screen and change nothing that routing does", is still true of the deployed code and is now an owed change, not an accepted cost. Her deferral had paired this with the free-shape columns so the two would be settled together; only this half was put to him, so the pair has come apart and q.legal-intake-settings-free-shape-objects still belongs to the Settings chapter
```

```question
id: q.legal-intake-settings-split-switch
blocks: [legal-intake-settings.conflict.the-split-switch-was-decided-away, legal-intake-settings.f.split]
ask: The settings row declares a Split asks switch. The PM settled on 2026-10-29, under dec.2026-10-27.pm-is-the-reference, that three asks in one message go into one request and that splitting is not something the product does, so the switch has nothing to turn on. This is not reopening that: it asks only what happens to the column.
options: [the column comes off the row, so nothing in the store suggests splitting is a thing a workspace can ask for; the column stays and is documented as never read, so a workspace upgrading from the reference product does not lose a value it had set; the column stays and is read, which would reopen a settled answer and is named here only so the option is not hidden]
recommended: the column comes off the row, so nothing in the store suggests splitting is a thing a workspace can ask for
default_if_no_answer: the column stays and is documented as never read, so a workspace upgrading from the reference product does not lose a value it had set
door: two-way
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.legal-intake-settings-free-shape-objects
blocks: [legal-intake-settings.conflict.free-shape-objects, legal-intake-settings.f.signing, legal-intake-settings.f.channels]
ask: Two columns on the settings row are free-shape objects with no keys declared and no reader or writer anywhere: Signing and Channels. What is each meant to hold? The book will not guess, so until this is answered their meanings say only that they cannot be read.
options: [Signing holds the workspace's signing defaults — the provider, whether signers sign in turn, the reminder days — and Channels holds nothing, because the connectors already have a record of their own and the column comes off; both come off the row: signing defaults belong on the signing rules part of the settings window, and the channels belong on the connector record; both stay and are given declared keys, so the shape is readable from the object rather than from whatever first writes them]
recommended: Signing holds the workspace's signing defaults — the provider, whether signers sign in turn, the reminder days — and Channels holds nothing, because the connectors already have a record of their own and the column comes off
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: deferred to the same place as the routing-rules question, and deliberately with it — pm:answers.md "deferred to the Settings chapter, with the routing-rules question, so the two are settled together there". The Settings chapter is part-9-settings. **The pairing did not survive the day:** the routing half was escalated to the senior lead when the new Intake spec took a position on it and he settled it under dec.2026-10-30.the-routing-rule-record-is-the-rules, while this half was never put to him. So it is now deferred on its own, which is less than Apoorva arranged and is said here rather than left to be noticed. **She has since looked at the break and left the deferral where it is**, on 2026-10-30: pm:answers.md "leave it deferred: the answer is unchanged and the Settings chapter still settles Signing and Channels", having been shown that the routing half went up and was settled without this one — pm:answers.md "I have looked at the pairing coming apart". So the answer above is not altered by that confirmation and nothing new is decided by it; what it adds is that the broken pairing was examined and the deferral held, pm:answers.md "the break is examined rather than unnoticed and nothing about the two columns is guessed meanwhile". None of the three options was taken, and until the chapter settles it the two meanings stay exactly as narrow as the evidence: pm:answers.md "the meanings of Signing and Channels say only that they cannot be read", because pm:answers.md "both are free-shape objects on the settings row with no keys declared, no reader and no writer anywhere". pm:answers.md "The book guesses at neither", which is why legal-intake-settings.f.signing and legal-intake-settings.f.channels still name this question in their 'holds ids of' cells: whether anything in either column is an id is not readable either
```
