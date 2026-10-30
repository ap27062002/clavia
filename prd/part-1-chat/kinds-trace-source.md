---
id: kind.trace-source
kind: kinds
title: Where a step, a result row or a citation says it went
of: chat-turn.f.steps, in `source` on each step and on each of its result rows, and chat-turn.f.cites, in `source` on each citation
closed: yes
status: draft
---

# Where a step, a result row or a citation says it went

## 1. What the list is
Three fields hold this one value, all of them on a turn: the system a trace step says it went to, the
system each result row under that step says it came from, and the system a citation says its source
lives in. A row with no value of its own takes its step's
(`fe:clavia/chat/Trace.tsx:47 "<Row key={i} row={{ ...r, source: r.source ?? step.source }} />"`).

The list is closed, and it is closed by the declared type rather than by a table: there are
twenty-two values and nothing in the app can produce a twenty-third
(`fe:clavia/chat/types.ts:6 "export type SourceKey ="`). Each value carries a label and a verb,
which together make the one line a folded trace shows, and most of the outside systems carry their
own logo as well, so a step naming one of them looks like a connector that answered.

**Not one of the twenty-two is reached.** Every value is a word written into a step beside the answer
it belongs to (chat-thread.ask.r.the-trace-is-written-into-the-code), so a step saying it searched
iManage, with iManage's logo and three documents under it, is a sentence somebody typed. That is why
every row below has no outside effect and calls no action: a trace source is a label on a claim, not
a connection. `built` in the status column means the value is produced by a written turn somewhere in
the app and drawn; `planned` means it is declared and labelled and nothing produces it.

## 2. Kinds
| id | value stored | label | status | calls actions | stores links | outside effect | listens to | source |
|---|---|---|---|---|---|---|---|---|
| kind.trace-source.internal | `internal` | internal knowledge, searched | built | n/a: a trace source names where a step says it went, and calls nothing | n/a: the value is a word, not an id | no | n/a: a trace source is not a trigger kind | fe:clavia/chat/sources.tsx:32 "internal: { label: 'internal knowledge'" |
| kind.trace-source.web | `web` | the web, searched | built | n/a: a trace source names where a step says it went, and calls nothing | n/a: the value is a word, not an id | no | n/a: a trace source is not a trigger kind | fe:clavia/chat/sources.tsx:34 "label: 'the web'," |
| kind.trace-source.read | `read` | a page, read | planned | n/a: a trace source names where a step says it went, and calls nothing | n/a: the value is a word, not an id | no | n/a: a trace source is not a trigger kind | fe:clavia/chat/sources.tsx:39 "label: 'a page'," |
| kind.trace-source.think | `think` | the results, reasoned over | built | n/a: a trace source names where a step says it went, and calls nothing | n/a: the value is a word, not an id | no | n/a: a trace source is not a trigger kind | fe:clavia/chat/sources.tsx:43 "think: { label: 'the results', verb: 'Reasoned over'" |
| kind.trace-source.skill | `skill` | a skill, applied | built | n/a: a trace source names where a step says it went, and calls nothing | n/a: the value is a word, not an id | no | n/a: a trace source is not a trigger kind | fe:clavia/chat/sources.tsx:44 "skill: { label: 'a skill', verb: 'Applied'" |
| kind.trace-source.playbook | `playbook` | the playbook, checked | built | n/a: a trace source names where a step says it went, and calls nothing | n/a: the value is a word, not an id | no | n/a: a trace source is not a trigger kind | fe:clavia/chat/sources.tsx:47 "label: 'the playbook'," |
| kind.trace-source.project | `project` | the project, read | built | n/a: a trace source names where a step says it went, and calls nothing | n/a: the value is a word, not an id | no | n/a: a trace source is not a trigger kind | fe:clavia/chat/sources.tsx:51 "project: { label: 'the project', verb: 'Read'" |
| kind.trace-source.registry | `registry` | the company register, looked up | built | n/a: a trace source names where a step says it went, and calls nothing | n/a: the value is a word, not an id | no | n/a: a trace source is not a trigger kind | fe:clavia/chat/sources.tsx:52 "registry: { label: 'the company register', verb: 'Looked up'" |
| kind.trace-source.request | `request` | the request, read | built | n/a: a trace source names where a step says it went, and calls nothing | n/a: the value is a word, not an id | no | n/a: a trace source is not a trigger kind | fe:clavia/chat/sources.tsx:53 "request: { label: 'the request', verb: 'Read'" |
| kind.trace-source.template | `template` | the template, used | built | n/a: a trace source names where a step says it went, and calls nothing | n/a: the value is a word, not an id | no | n/a: a trace source is not a trigger kind | fe:clavia/chat/sources.tsx:55 "label: 'the template'," |
| kind.trace-source.doc | `doc` | a document, wrote | built | n/a: a trace source names where a step says it went, and calls nothing | n/a: the value is a word, not an id | no | n/a: a trace source is not a trigger kind | fe:clavia/chat/sources.tsx:59 "doc: { label: 'a document', verb: 'Wrote'" |
| kind.trace-source.edit | `edit` | the text, edited | planned | n/a: a trace source names where a step says it went, and calls nothing | n/a: the value is a word, not an id | no | n/a: a trace source is not a trigger kind | fe:clavia/chat/sources.tsx:60 "edit: { label: 'the text', verb: 'Edited'" |
| kind.trace-source.imanage | `imanage` | iManage, searched | built | n/a: a trace source names where a step says it went, and calls nothing | n/a: the value is a word, not an id | no | n/a: a trace source is not a trigger kind | fe:clavia/chat/sources.tsx:61 "imanage: { label: 'iManage', verb: 'Searched'" |
| kind.trace-source.sharepoint | `sharepoint` | SharePoint, searched | built | n/a: a trace source names where a step says it went, and calls nothing | n/a: the value is a word, not an id | no | n/a: a trace source is not a trigger kind | fe:clavia/chat/sources.tsx:62 "sharepoint: { label: 'SharePoint', verb: 'Searched'" |
| kind.trace-source.box | `box` | Box, searched | built | n/a: a trace source names where a step says it went, and calls nothing | n/a: the value is a word, not an id | no | n/a: a trace source is not a trigger kind | fe:clavia/chat/sources.tsx:63 "box: { label: 'Box', verb: 'Searched'" |
| kind.trace-source.drive | `drive` | Google Drive, searched | planned | n/a: a trace source names where a step says it went, and calls nothing | n/a: the value is a word, not an id | no | n/a: a trace source is not a trigger kind | fe:clavia/chat/sources.tsx:64 "drive: { label: 'Google Drive', verb: 'Searched'" |
| kind.trace-source.word | `word` | Word, drafted in | built | n/a: a trace source names where a step says it went, and calls nothing | n/a: the value is a word, not an id | no | n/a: a trace source is not a trigger kind | fe:clavia/chat/sources.tsx:65 "word: { label: 'Word', verb: 'Drafted in'" |
| kind.trace-source.outlook | `outlook` | Outlook, drafted in | built | n/a: a trace source names where a step says it went, and calls nothing | n/a: the value is a word, not an id | no | n/a: a trace source is not a trigger kind | fe:clavia/chat/sources.tsx:67 "label: 'Outlook'," |
| kind.trace-source.gmail | `gmail` | Gmail, drafted in | planned | n/a: a trace source names where a step says it went, and calls nothing | n/a: the value is a word, not an id | no | n/a: a trace source is not a trigger kind | fe:clavia/chat/sources.tsx:72 "gmail: { label: 'Gmail', verb: 'Drafted in'" |
| kind.trace-source.slack | `slack` | Slack, searched | planned | n/a: a trace source names where a step says it went, and calls nothing | n/a: the value is a word, not an id | no | n/a: a trace source is not a trigger kind | fe:clavia/chat/sources.tsx:73 "slack: { label: 'Slack', verb: 'Searched'" |
| kind.trace-source.teams | `teams` | Teams, searched | planned | n/a: a trace source names where a step says it went, and calls nothing | n/a: the value is a word, not an id | no | n/a: a trace source is not a trigger kind | fe:clavia/chat/sources.tsx:74 "teams: { label: 'Teams', verb: 'Searched'" |
| kind.trace-source.salesforce | `salesforce` | Salesforce, pulled from | built | n/a: a trace source names where a step says it went, and calls nothing | n/a: the value is a word, not an id | no | n/a: a trace source is not a trigger kind | fe:clavia/chat/sources.tsx:75 "salesforce: { label: 'Salesforce', verb: 'Pulled from'" |

Six of the values above are marked planned because nothing in the app produces them: a page read, an
edit of text, Google Drive, Gmail, Slack and Teams are declared, labelled and given an icon, and no
written turn anywhere names one. The other sixteen are produced by a written plan, a written seeded
conversation or one of the two flows, and Word, the playbook and the reasoning step are the three
most used.

While a step is running its verb is shown in the present tense, from a second written list, so a
step that will read *Searched iManage* reads *Searching iManage* while it waits
(`fe:clavia/chat/sources.tsx:80 "Searched: 'Searching',"`). The folded line over a trace names at
most two of these labels and then counts the rest
(`fe:clavia/chat/Trace.tsx:64 "return seen.length <= 2 ? seen.join"`).

## 3. Open questions
None of its own, and the reason is worth stating rather than leaving blank. There is nothing to
settle about the list: the twenty-two values are declared in one place, no field can hold anything
else, and no value calls anything or needs to. What is open is not the list but what sits behind it,
which q.chat-is-not-stored and the written planner's own rules carry
(chat-thread.ask.r.the-trace-is-written-into-the-code).
