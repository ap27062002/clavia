---
id: legal-intake-settings
kind: thing
title: Intake settings
part: part-9-settings
features: []
stored_as: legal_intake_settings
parent: none
held_by: []
runs: no
status: draft
old_ids: []
---

# Intake settings

## 1. What it is
The one settings record Intake reads: whether an ask is acknowledged and in what words, what Clavia does with an ask, working days and holidays, the default due date, what each request type must say, signing, and the counter that numbers requests. The Clavia Settings window reads and saves it through `Legal Intake | Settings`; the Settings screens in the app only read it today (`fe:clavia/settings/ChannelsPage.tsx:5 "READ-ONLY for now"`).

`Legal Intake | Create Request` takes each new request's number from this row's counter and moves the counter on, which is why its page, legal-intake-settings.legal-intake-create-request, is under this thing. `Legal Intake | Settings`, the other writer, has no caller in the app and is listed as not written.

## 2. Fields
The store declares 22 fields, every one optional.

| id | name | stored as | type | required | personal | holds ids of | meaning | source |
|---|---|---|---|---|---|---|---|---|
| legal-intake-settings.f.automation-ids | automation ids | `automationIds` | json | no | no | q.legal-intake-settings-free-json | the automations Intake calls, by id; the store declares no keys | be:entities/ENTITY_TYPE/legal_intake_settings_0.json:52 "automationIds" |
| legal-intake-settings.f.key | key | `key` | text | no | no | n/a: the row's own handle, not a pointer | the handle the one row is found by | be:entities/ENTITY_TYPE/legal_intake_settings_0.json:57 "key" |
| legal-intake-settings.f.ack | acknowledge | `ack` | bool | no | no | n/a: not an id | true sends the person who asked an acknowledgement | be:entities/ENTITY_TYPE/legal_intake_settings_0.json:65 "ack" |
| legal-intake-settings.f.ack-text | acknowledgement text | `ackText` | text | no | no | n/a: not an id | the words of the acknowledgement | be:entities/ENTITY_TYPE/legal_intake_settings_0.json:71 "ackText" |
| legal-intake-settings.f.split | split asks | `split` | bool | no | no | n/a: not an id | true lets Clavia make two requests from one message that asks two things | be:entities/ENTITY_TYPE/legal_intake_settings_0.json:77 "split" |
| legal-intake-settings.f.ignore | ignore non-asks | `ignore` | bool | no | no | n/a: not an id | true lets Clavia leave a message that asks nothing | be:entities/ENTITY_TYPE/legal_intake_settings_0.json:83 "ignore" |
| legal-intake-settings.f.ask | ask for missing details | `ask` | bool | no | no | n/a: not an id | true lets Clavia ask the person who asked for what is missing | be:entities/ENTITY_TYPE/legal_intake_settings_0.json:89 "ask" |
| legal-intake-settings.f.updates | status updates | `updates` | json | no | no | n/a: keys are picked, waiting and done, three switches, none an id | which status moves the person who asked is told about | be:entities/ENTITY_TYPE/legal_intake_settings_0.json:95 "updates" |
| legal-intake-settings.f.who-may-ask | who may ask | `whoMayAsk` | text | no | no | n/a: not an id | who may send legal an ask | be:entities/ENTITY_TYPE/legal_intake_settings_0.json:111 "whoMayAsk" |
| legal-intake-settings.f.cutoff | cutoff | `cutoff` | text | no | no | n/a: not an id | the cutoff time of day, as HH:MM, that due dates are counted against | be:entities/ENTITY_TYPE/legal_intake_settings_0.json:118 "cutoff" |
| legal-intake-settings.f.timezone | timezone | `timezone` | text | no | no | n/a: not an id | the time zone the cutoff and working days are read in | be:entities/ENTITY_TYPE/legal_intake_settings_0.json:125 "timezone" |
| legal-intake-settings.f.working-days | working days | `workingDays` | list | no | no | n/a: day names, not ids | the days legal works | be:entities/ENTITY_TYPE/legal_intake_settings_0.json:132 "workingDays" |
| legal-intake-settings.f.holidays | holidays | `holidays` | list | no | no | n/a: dates, not ids | the days legal does not work | be:entities/ENTITY_TYPE/legal_intake_settings_0.json:139 "holidays" |
| legal-intake-settings.f.currency | currency | `currency` | text | no | no | n/a: not an id | the currency amounts are shown in | be:entities/ENTITY_TYPE/legal_intake_settings_0.json:146 "currency" |
| legal-intake-settings.f.next-number | next request number | `nextNumber` | number | no | no | n/a: a counter, not an id | the number the next request is given; submitting a request moves it on by one | be:entities/ENTITY_TYPE/legal_intake_settings_0.json:153 "nextNumber" · be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_0.json:1129 "INCREMENT" |
| legal-intake-settings.f.default-due-in | default due in working days | `defaultDueIn` | number | no | no | n/a: not an id | how many working days a request gets when nothing else sets its due date | be:entities/ENTITY_TYPE/legal_intake_settings_0.json:159 "defaultDueIn" |
| legal-intake-settings.f.details-by-type | details per type | `detailsByType` | json | no | no | n/a: keys are type and fields, a request type and a list of field names, none an id | what each request type must say before it can go to legal | be:entities/ENTITY_TYPE/legal_intake_settings_0.json:165 "detailsByType" |
| legal-intake-settings.f.signing | signing | `signing` | json | no | no | q.legal-intake-settings-free-json | how signing is set up; the store declares no keys. See legal-intake-settings.conflict.signing-name | be:entities/ENTITY_TYPE/legal_intake_settings_0.json:185 "signing" |
| legal-intake-settings.f.channels | channels | `channels` | json | no | no | q.legal-intake-settings-free-json | which channels asks arrive on; the store declares no keys | be:entities/ENTITY_TYPE/legal_intake_settings_0.json:190 "channels" |
| legal-intake-settings.f.company | company name | `company` | text | no | no | n/a: not an id | the company's own name, as documents and messages use it | be:entities/ENTITY_TYPE/legal_intake_settings_0.json:195 "company" |
| legal-intake-settings.f.portal-base-url | portal base URL | `portalBaseUrl` | text | no | no | n/a: an address, not an id | the address the page for the person who asked is reached at | be:entities/ENTITY_TYPE/legal_intake_settings_0.json:202 "portalBaseUrl" |
| legal-intake-settings.f.design | settings window | `design` | json | no | no | q.legal-intake-settings-free-json | what the Clavia Settings window shows; the store declares no keys | be:entities/ENTITY_TYPE/legal_intake_settings_0.json:209 "design" |

## 3. States
None: the one row has no status field.

## 4. Part-way states
None: the settings row holds nobody part way through anything.

## 5. Part-way things that reach it
None: no link carries a wait into the settings row.

## 6. Links it stores
None: the store declares no key on this row. Whether `automationIds`, `signing`, `channels` or `design` hold ids of other records is q.legal-intake-settings-free-json.

## 7. Points at me
Made by the script into [generated/points-at-me.md](../../generated/points-at-me.md). Not written here.

<!-- made by build.py: start. Do not edit by hand. -->
**What happens when someone acts on it:** [Submit a request to legal](../../answers/legal-intake-settings-legal-intake-create-request.md).

**Everything that reaches me.** Every action on another thing that changes this thing. The answer and its rule live on the page in the last column.

Nothing on another thing reaches it.

**Its own actions that other things start:**

| started by | runs | full answer |
|---|---|---|
| the Comparison kind on Legal document kinds (`kind.legal-document-kind.comparison`) | legal-intake-settings.legal-intake-create-request | [open](../../answers/legal-intake-settings-legal-intake-create-request.md) |
| the Document kind on Legal document kinds (`kind.legal-document-kind.document`) | legal-intake-settings.legal-intake-create-request | [open](../../answers/legal-intake-settings-legal-intake-create-request.md) |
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
| the Chat kind on Where a legal request arrived from (`kind.legal-request-source.chat`) | legal-intake-settings.legal-intake-create-request | [open](../../answers/legal-intake-settings-legal-intake-create-request.md) |
| the Form kind on Where a legal request arrived from (`kind.legal-request-source.form`) | legal-intake-settings.legal-intake-create-request | [open](../../answers/legal-intake-settings-legal-intake-create-request.md) |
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
| the Addendum kind on Legal template kinds (`kind.legal-template-kind.addendum`) | legal-intake-settings.legal-intake-create-request | [open](../../answers/legal-intake-settings-legal-intake-create-request.md) |
| the Agreement kind on Legal template kinds (`kind.legal-template-kind.agreement`) | legal-intake-settings.legal-intake-create-request | [open](../../answers/legal-intake-settings-legal-intake-create-request.md) |
| the Letter kind on Legal template kinds (`kind.legal-template-kind.letter`) | legal-intake-settings.legal-intake-create-request | [open](../../answers/legal-intake-settings-legal-intake-create-request.md) |
| the Order form kind on Legal template kinds (`kind.legal-template-kind.order-form`) | legal-intake-settings.legal-intake-create-request | [open](../../answers/legal-intake-settings-legal-intake-create-request.md) |
| Clavia (agent) (`actor.clavia`) | legal-intake-settings.legal-intake-create-request | [open](../../answers/legal-intake-settings-legal-intake-create-request.md) |

<!-- made by build.py: end -->

## 8. Conditions
None: no rule about the settings row shares a test.

## 9. Always-true rules
None: the rules about the settings row are on legal-intake-settings.legal-intake-create-request, the one action that writes it.

## 10. Actions
| verb | action | source |
|---|---|---|
| create | n/a: there is one settings row, and the seed writes it; `Legal Intake \| Settings` refuses when it is missing | be:entities/WORKFLOW_DEFINITION/6adde3a9fabd1f57db8a6177_0.json:247 "no settings record (legal_seed.py writes it)" |
| update | n/a: not written: `Legal Intake \| Settings` saves one part of `design`, and nothing in the app calls it; see the Not written table on part-0-front/features.md | fe:clavia/settings/ChannelsPage.tsx:5 "READ-ONLY for now" |
| delete | n/a: no automation in the export deletes the settings row | be:entities/ENTITY_TYPE/legal_intake_settings_0.json:17 "The one settings record" |
| archive | n/a: the settings row has no archived state | be:entities/ENTITY_TYPE/legal_intake_settings_0.json:17 "The one settings record" |
| restore | n/a: nothing takes the row away, so nothing puts it back | be:entities/ENTITY_TYPE/legal_intake_settings_0.json:17 "The one settings record" |
| move | n/a: there is one row and nowhere to move it | be:entities/ENTITY_TYPE/legal_intake_settings_0.json:17 "The one settings record" |
| copy | n/a: there is one row, never copied | be:entities/ENTITY_TYPE/legal_intake_settings_0.json:17 "The one settings record" |
| merge | n/a: there is one row, so nothing to merge | be:entities/ENTITY_TYPE/legal_intake_settings_0.json:17 "The one settings record" |
| submit a request | legal-intake-settings.legal-intake-create-request | be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_0.json:369 "Legal Intake \| Create Request" |

## 11. History rule
| id | action | record written | copies fields | name readable after target delete | kept for | source |
|---|---|---|---|---|---|---|
| legal-intake-settings.history.none | legal-intake-settings.legal-intake-create-request | none about the settings row: moving the counter on writes no line of its own, and the lines a submission writes are the request's (legal-request.history.thread). The store marks the object auditable, and what the platform's own audit keeps is not read here | none | n/a: nothing is copied | n/a: nothing is written | be:entities/ENTITY_TYPE/legal_intake_settings_0.json:224 "auditable" |

## 12. Keep and erase rule
| id | rule | duty | source |
|---|---|---|---|
| legal-intake-settings.keep.one-row | The one settings row stays for as long as the app does; no automation in the export deletes it. It holds no personal value. | n/a: no duty names the settings row | be:entities/ENTITY_TYPE/legal_intake_settings_0.json:17 "The one settings record" |

## 13. Conflicts
| id | source a says | source b says | question | source |
|---|---|---|---|---|
| legal-intake-settings.conflict.signing-name | a document's `signing` is a map with a state and an envelope id | the settings row's `signing` declares no keys, so the same stored name may hold a different shape on the two records | q.legal-intake-settings-free-json | be:entities/ENTITY_TYPE/legal_document_4.json:110 "signing" · be:entities/ENTITY_TYPE/legal_intake_settings_0.json:185 "signing" |

## 14. Open questions

```question
id: q.legal-intake-settings-free-json
blocks: [legal-intake-settings.f.automation-ids, legal-intake-settings.f.signing, legal-intake-settings.f.channels, legal-intake-settings.f.design, legal-intake-settings.conflict.signing-name]
ask: Four maps on the settings row declare no keys: `automationIds`, `signing`, `channels` and `design`. Which hold ids of other records, and is the settings row's `signing` the same shape as a document's?
options: [read `Legal Intake | Settings` once LB-103 re-exports it, write a link row for each id it stores, and give the settings `signing` its own name if its shape is not a document's (recommended); none of them holds an id of a record of this app, and `automationIds` holds platform automation ids only; leave them unread until the Settings part is written]
recommended: read `Legal Intake | Settings` once LB-103 re-exports it, write a link row for each id it stores, and give the settings `signing` its own name if its shape is not a document's
default_if_no_answer: read `Legal Intake | Settings` once LB-103 re-exports it, write a link row for each id it stores, and give the settings `signing` its own name if its shape is not a document's
door: two-way
who: the agent team that owns the Legal Intake automations (LB-68)
status: open
answer: none
```
