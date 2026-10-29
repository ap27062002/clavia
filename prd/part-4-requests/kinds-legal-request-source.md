---
id: kind.legal-request-source
kind: kinds
title: Where a legal request arrived from
of: legal_request.source
closed: yes
status: draft
---

# Where a legal request arrived from

## 1. What the list is
The closed list of channels an ask can arrive on. The value is stored on a request in `source`, with the one channel or mailbox inside it in `where`. A request made in the app with no source says manual, and a request the assistant drafts in a chat says chat. The store declares these ten values as the field's pick list.

## 2. Kinds
| id | value stored | label | status | calls actions | stores links | outside effect | listens to | source |
|---|---|---|---|---|---|---|---|---|
| kind.legal-request-source.slack | `slack` | Slack | built | n/a: a stored value calls nothing; legal-intake-settings.legal-intake-create-request and legal-activity.legal-intake-update-field read and write it | n/a: it is a value on the record, and stores no id | no | n/a: it is not a trigger | be:entities/ENTITY_TYPE/legal_request_1.json:260 "slack" |
| kind.legal-request-source.teams | `teams` | Teams | built | n/a: a stored value calls nothing; legal-intake-settings.legal-intake-create-request and legal-activity.legal-intake-update-field read and write it | n/a: it is a value on the record, and stores no id | no | n/a: it is not a trigger | be:entities/ENTITY_TYPE/legal_request_1.json:264 "teams" |
| kind.legal-request-source.outlook | `outlook` | Outlook | built | n/a: a stored value calls nothing; legal-intake-settings.legal-intake-create-request and legal-activity.legal-intake-update-field read and write it | n/a: it is a value on the record, and stores no id | no | n/a: it is not a trigger | be:entities/ENTITY_TYPE/legal_request_1.json:268 "outlook" |
| kind.legal-request-source.gmail | `gmail` | Gmail | built | n/a: a stored value calls nothing; legal-intake-settings.legal-intake-create-request and legal-activity.legal-intake-update-field read and write it | n/a: it is a value on the record, and stores no id | no | n/a: it is not a trigger | be:entities/ENTITY_TYPE/legal_request_1.json:272 "gmail" |
| kind.legal-request-source.jira | `jira` | Jira | built | n/a: a stored value calls nothing; legal-intake-settings.legal-intake-create-request and legal-activity.legal-intake-update-field read and write it | n/a: it is a value on the record, and stores no id | no | n/a: it is not a trigger | be:entities/ENTITY_TYPE/legal_request_1.json:276 "jira" |
| kind.legal-request-source.servicenow | `servicenow` | ServiceNow | built | n/a: a stored value calls nothing; legal-intake-settings.legal-intake-create-request and legal-activity.legal-intake-update-field read and write it | n/a: it is a value on the record, and stores no id | no | n/a: it is not a trigger | be:entities/ENTITY_TYPE/legal_request_1.json:280 "servicenow" |
| kind.legal-request-source.salesforce | `salesforce` | Salesforce | built | n/a: a stored value calls nothing; legal-intake-settings.legal-intake-create-request and legal-activity.legal-intake-update-field read and write it | n/a: it is a value on the record, and stores no id | no | n/a: it is not a trigger | be:entities/ENTITY_TYPE/legal_request_1.json:284 "salesforce" |
| kind.legal-request-source.form | `form` | Form | built | n/a: a stored value calls nothing; legal-intake-settings.legal-intake-create-request and legal-activity.legal-intake-update-field read and write it | n/a: it is a value on the record, and stores no id | no | n/a: it is not a trigger | be:entities/ENTITY_TYPE/legal_request_1.json:288 "form" |
| kind.legal-request-source.manual | `manual` | Manual | built | n/a: a stored value calls nothing; legal-intake-settings.legal-intake-create-request and legal-activity.legal-intake-update-field read and write it | n/a: it is a value on the record, and stores no id | no | n/a: it is not a trigger | be:entities/ENTITY_TYPE/legal_request_1.json:292 "manual" |
| kind.legal-request-source.chat | `chat` | Chat | built | n/a: a stored value calls nothing; legal-intake-settings.legal-intake-create-request and legal-activity.legal-intake-update-field read and write it | n/a: it is a value on the record, and stores no id | no | n/a: it is not a trigger | be:entities/ENTITY_TYPE/legal_request_1.json:296 "chat" |

## 3. Open questions
None: the list is closed: the store declares every value in its pick list.
