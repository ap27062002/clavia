---
id: kind.legal-request-source
kind: kinds
title: Where an ask reached legal from
of: legal_request.source
closed: no
status: draft
---

# Where an ask reached legal from

## 1. What the list is
The ten places an ask can reach legal from, on the request record Intake reads and writes today. The
value is stored in `source`, beside `where`, which names the one channel, mailbox, issue or deal it
came through. The list's Source filter reads it, the routing rules may test it as a condition, and
the create automation turns it into the channel name it writes into the request's own story line.

Two of the ten are values the superseded list on kinds-request-source.md did not declare at all:
`form`, which the Submit Request form sends (`fe:clavia/intake/RequestForm.tsx:153 "source: 'form',"`),
and `chat`, which the create automation writes when the ask came out of a conversation with Clavia.
So the gap that page recorded — a screen sending a value the object did not have — is closed on this
object.

**The list is not held closed by anything in the code.** The object declares the ten and the screens
pick from them, but the create automation stores whatever string it is given and falls back to
`manual` when it is given none
(`be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_0.json:1613 "String source = str(p.source) ?: 'manual'"`).
There is no list to check against and no refusal, unlike the type, whose path, waiting side and
paper lists each have one. That is why the front matter says the list is not closed.

Which of the seven outside channels is switched on is the PM's statement of the channel work, not a
fact of this object: Slack, Teams, Outlook and Salesforce are listening, and Gmail, Jira and
ServiceNow are not ready (`pm:request-2026-10-28.md:121 "Gmail needs setting up"`). Nothing saved in
this repo writes any of the seven; a connector in the Channels part of Settings would.

## 2. Kinds
| id | value stored | label | status | calls actions | stores links | outside effect | listens to | source |
|---|---|---|---|---|---|---|---|---|
| kind.legal-request-source.slack | `slack` | Slack | built | n/a: a stored value starts no action; the create automation that writes it gets its page in this same pass | n/a: the channel and message are kept in the request's own `where` and `thread` fields, not as a stored id | yes | n/a: the connector that listens is a Channels record in Settings, not written this run | be:entities/ENTITY_TYPE/legal_request_1.json:260 "slack" · pm:request-2026-10-28.md:120 "Listening: Slack" |
| kind.legal-request-source.teams | `teams` | Teams | built | n/a: a stored value starts no action; the create automation that writes it gets its page in this same pass | n/a: the channel and message are kept in the request's own `where` and `thread` fields, not as a stored id | yes | n/a: the connector that listens is a Channels record in Settings, not written this run | be:entities/ENTITY_TYPE/legal_request_1.json:264 "teams" · be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_0.json:1613 "teams: 'Microsoft Teams'" |
| kind.legal-request-source.outlook | `outlook` | Outlook | built | n/a: a stored value starts no action; the create automation that writes it gets its page in this same pass | n/a: the mailbox and thread are kept in the request's own `where` and `thread` fields, not as a stored id | yes | n/a: the connector that listens is a Channels record in Settings, not written this run | be:entities/ENTITY_TYPE/legal_request_1.json:268 "outlook" · be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_0.json:1613 "outlook: 'Email'" |
| kind.legal-request-source.gmail | `gmail` | Gmail | gated | n/a: a stored value starts no action; the create automation that writes it gets its page in this same pass | n/a: the mailbox and thread are kept in the request's own `where` and `thread` fields, not as a stored id | yes | n/a: the connector that listens is a Channels record in Settings, not written this run | be:entities/ENTITY_TYPE/legal_request_1.json:272 "gmail" · pm:request-2026-10-28.md:121 "Gmail needs setting up" |
| kind.legal-request-source.jira | `jira` | Jira | gated | n/a: a stored value starts no action; the create automation that writes it gets its page in this same pass | n/a: the issue is kept in the request's own `where` field, not as a stored id | yes | n/a: the connector that listens is a Channels record in Settings, not written this run | be:entities/ENTITY_TYPE/legal_request_1.json:276 "jira" · pm:request-2026-10-28.md:121 "Jira needs reconnecting" |
| kind.legal-request-source.servicenow | `servicenow` | ServiceNow | gated | n/a: a stored value starts no action; the create automation that writes it gets its page in this same pass | n/a: the ticket is kept in the request's own `where` field, not as a stored id | yes | n/a: the connector that listens is a Channels record in Settings, not written this run | be:entities/ENTITY_TYPE/legal_request_1.json:280 "servicenow" · pm:request-2026-10-28.md:121 "ServiceNow is waiting on IT" |
| kind.legal-request-source.salesforce | `salesforce` | Salesforce | built | n/a: a stored value starts no action; the create automation that writes it gets its page in this same pass | n/a: the deal the ask came from is an embedded `deal` object on the request, with its own crm id | yes | n/a: the connector that listens is a Channels record in Settings, not written this run | be:entities/ENTITY_TYPE/legal_request_1.json:284 "salesforce" · be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_0.json:1613 "String channel = [salesforce: 'Salesforce'" |
| kind.legal-request-source.form | `form` | Form | built | n/a: a stored value starts no action; the create automation that writes it gets its page in this same pass | n/a: nothing outside is named, so no handle is kept | no | n/a: a person pressing Submit is not a trigger kind | be:entities/ENTITY_TYPE/legal_request_1.json:288 "form" · fe:clavia/intake/RequestForm.tsx:153 "source: 'form'," |
| kind.legal-request-source.manual | `manual` | Manual | built | n/a: a stored value starts no action; the create automation that writes it gets its page in this same pass | n/a: nothing outside is named, so no handle is kept | no | n/a: a person raising a request inside the app is not a trigger kind | be:entities/ENTITY_TYPE/legal_request_1.json:292 "manual" · be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_0.json:1613 "String source = str(p.source) ?: 'manual'" |
| kind.legal-request-source.chat | `chat` | Chat | built | n/a: a stored value starts no action; the create automation that writes it gets its page in this same pass | n/a: nothing outside is named; the conversation it came from is held by the agent, not by this field | no | n/a: a conversation with Clavia is not a trigger kind | be:entities/ENTITY_TYPE/legal_request_1.json:296 "chat" · be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_0.json:963 "source: 'chat'" |

A value with no entry in the channel map is written into the story line as the app's own name rather
than as a channel, which is what `form`, `manual` and `chat` get
(`be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_0.json:1613 "?: 'Clavia app'"`).

## 3. Open questions
None that belong here. Which outside channel is on, and what each one listens to, is the Channels
page in Settings. That the automation checks nothing against this list is a code defect for the
developers, not a product question: the seven channel values can only arrive from a connector that
is not built, so no stored request has an undeclared source today.
