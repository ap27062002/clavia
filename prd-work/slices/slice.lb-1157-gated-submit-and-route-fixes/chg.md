---
id: chg.2026-11-30.lb-1157-gated-submit-and-route-fixes
kind: change
title: The gated submit and Route Request match the book on the Clavia line, who is legal, whose name, the count and the default due date (LB-1157 and nine more)
slice: slice.lb-1157-gated-submit-and-route-fixes
status: open
---

# The gated submit and Route Request match the book on the Clavia line, who is legal, whose name, the count and the default due date (LB-1157 and nine more)

## 1. Why
Engineering (Harshal Kotti) decided ten Dev Blocked tickets on 2026-11-30 and built them on QA the same
day in Legal Intake | Create Request (gated) v74 and Legal Intake | Route Request v31. This change writes
those decisions in the book, adds the three rules the book did not have, and asks the PM about the one
place the build now differs from a PM rule.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-intake-settings.legal-intake-create-request.r.writes-two-lines | changed | part-9-settings/legal-intake-settings/legal-intake-create-request.md | today to decided; gated and Route sources; why: t.01, t.02, gap rule-differs:legal-intake-settings.legal-intake-create-request.r.writes-two-lines.lb-1157; decided: dec.2026-11-30.clavia-opens-every-thread: the gated run stops deleting Clavia's opening line and writes Route Request's outcome into that line's words and rule, and Route Request's own line is always recorded as Clavia with no user id and the asker in onBehalfOf |
| legal-intake-settings.legal-intake-create-request.r.a-request-legal-raises-is-theirs-at-once | changed | part-9-settings/legal-intake-settings/legal-intake-create-request.md | built: side roles; why: t.03, gap access:legal-intake-settings.legal-intake-create-request.r.a-request-legal-raises-is-theirs-at-once.lb-1154; decided: dec.2026-11-30.legal-on-create-is-the-legal-side-role: read the caller's app roles and count them as legal when one of them is in the settings row's legalAccess.legalSideRoleIds, as Route Request does, with no team id and no fixed fallback, and treat a failed roles read or an empty setting as not legal |
| legal-intake-settings.legal-intake-create-request.r.a-browser-call-files-as-the-signed-in-person | added | part-9-settings/legal-intake-settings/legal-intake-create-request.md | new rule; why: t.04; decided: dec.2026-11-30.a-browser-files-as-the-signed-in-person: the caller's words only when the run resolved the caller as a channel call, else the signed-in person's own name and contact email |
| legal-intake-settings.legal-intake-create-request.x.a-browser-names-somebody-else | added | part-9-settings/legal-intake-settings/legal-intake-create-request.md | its example; why: t.04 |
| legal-intake-settings.legal-intake-create-request.r.the-count-is-the-documents-the-request-holds | added | part-9-settings/legal-intake-settings/legal-intake-create-request.md | new rule; why: t.05; decided: dec.2026-11-30.the-count-is-the-documents-the-request-holds: the gated run reads the documents the request holds after its papers step, writes that number on the request row and answers it, and a failed read keeps Create Request's own count |
| legal-intake-settings.legal-intake-create-request.x.one-paper-counts-one | added | part-9-settings/legal-intake-settings/legal-intake-create-request.md | its example; why: t.05 |
| legal-intake-settings.legal-intake-create-request.r.no-rule-and-no-date-is-due-in-three-working-days | added | part-9-settings/legal-intake-settings/legal-intake-create-request.md | new rule; why: t.06; decided: dec.2026-11-30.no-rule-and-no-date-is-due-in-three-working-days: 17:00 in the team's time zone on the third working day after it arrived, counted as rule days are, with the due source default |
| legal-intake-settings.legal-intake-create-request.x.rules-off-is-due-in-three-working-days | added | part-9-settings/legal-intake-settings/legal-intake-create-request.md | its example; why: t.06 |
| q.legal-intake-settings-create-request-a-legal-raised-request-gets-clavias-opening-line | added | part-9-settings/legal-intake-settings/legal-intake-create-request.md | asked of the PM; why: d.01, t.07 |
| dec.2026-11-30.clavia-opens-every-thread | added | decisions | engineering; why: t.01, t.02 |
| dec.2026-11-30.legal-on-create-is-the-legal-side-role | added | decisions | engineering; why: t.03 |
| dec.2026-11-30.a-browser-files-as-the-signed-in-person | added | decisions | engineering; why: t.04 |
| dec.2026-11-30.the-count-is-the-documents-the-request-holds | added | decisions | engineering; why: t.05 |
| dec.2026-11-30.no-rule-and-no-date-is-due-in-three-working-days | added | decisions | engineering; why: t.06 |
| legal-intake-settings.legal-intake-create-request~legal-activity.l.who | changed | part-9-settings/legal-intake-settings/legal-intake-create-request.md | decided: dec.2026-11-30.clavia-opens-every-thread: the gated run stops deleting Clavia's opening line and writes Route Request's outcome into that line's words and rule, and Route Request's own line is always recorded as Clavia with no user id and the asker in onBehalfOf |

## 3. New and changed rows in full

```change
id: chg.2026-11-30.lb-1157-gated-submit-and-route-fixes
why: engineering decided and built ten tickets on QA on 2026-11-30; the book records the decisions, the three new rules and the one open point
decisions: [dec.2026-11-30.a-browser-files-as-the-signed-in-person, dec.2026-11-30.clavia-opens-every-thread, dec.2026-11-30.legal-on-create-is-the-legal-side-role, dec.2026-11-30.no-rule-and-no-date-is-due-in-three-working-days, dec.2026-11-30.the-count-is-the-documents-the-request-holds]
added: [dec.2026-11-30.clavia-opens-every-thread, dec.2026-11-30.legal-on-create-is-the-legal-side-role, dec.2026-11-30.a-browser-files-as-the-signed-in-person, dec.2026-11-30.the-count-is-the-documents-the-request-holds, dec.2026-11-30.no-rule-and-no-date-is-due-in-three-working-days, legal-intake-settings.legal-intake-create-request.r.a-browser-call-files-as-the-signed-in-person, legal-intake-settings.legal-intake-create-request.x.a-browser-names-somebody-else, legal-intake-settings.legal-intake-create-request.r.the-count-is-the-documents-the-request-holds, legal-intake-settings.legal-intake-create-request.x.one-paper-counts-one, legal-intake-settings.legal-intake-create-request.r.no-rule-and-no-date-is-due-in-three-working-days, legal-intake-settings.legal-intake-create-request.x.rules-off-is-due-in-three-working-days, q.legal-intake-settings-create-request-a-legal-raised-request-gets-clavias-opening-line]
changed: [legal-intake-settings.legal-intake-create-request.r.writes-two-lines, legal-intake-settings.legal-intake-create-request.r.a-request-legal-raises-is-theirs-at-once, legal-intake-settings.legal-intake-create-request~legal-activity.l.who]
removed: []
```


### part-9-settings/legal-intake-settings/legal-intake-create-request.md, 2. Rules

#### legal-intake-settings.legal-intake-create-request.r.writes-two-lines · Every new request opens its thread with two lines, one from the submitter and one from Clavia
**When** a request is stored, **the system shall** write two lines on its activity thread: a submitted line recorded as the submitter, naming the files that came with it, and, a second later, a line recorded as Clavia carrying the routing sentence and saying who the request went to or that it went to nobody.

```rule
id: legal-intake-settings.legal-intake-create-request.r.writes-two-lines
ears: event
uses: [legal-activity.f.ev, legal-activity.f.what, legal-activity.f.at, legal-activity.f.rule, legal-activity.f.who]
cases: []
states: []
status: decided
decision: dec.2026-11-30.clavia-opens-every-thread
questions: []
examples: [legal-intake-settings.legal-intake-create-request.x.the-thread-opens-with-two-lines]
proofs: [proof.legal-intake-no-rule-fits-so-everything-else-leaves-it-new-and-unassigned, proof.legal-intake-a-non-legal-admin-raises-a-request-and-it-is-routed]
sources:
  - be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json "ev: 'submit'"
  - be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json "ev: 'clavia', rule: ruleLine"
  - be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json "at: received + 1000"
  - be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_74.json "LB-1157: keep Clavia's opening line and give it the routing outcome"
  - be:entities/WORKFLOW_DEFINITION/6ae3110f56c6807dc1e6dbdf_31.json "Map who = [name: 'Clavia', agent: true, onBehalfOf: me]"
```

#### legal-intake-settings.legal-intake-create-request.r.a-request-legal-raises-is-theirs-at-once · A request somebody on the legal team raises is assigned to them as it is stored
**When** the person raising a request is on the legal team, **the system shall** store the request with that person as its owner, naming them in both the owner's key and the owner's name, whoever the row records as the submitter, and **shall** let no routing rule pick an owner for it, so a lawyer or a legal admin who raises a request holds it from the moment it exists and never waits in Unassigned for somebody to hand it to them; a request raised by anybody who is not on the legal team is routed as it is today.

```rule
id: legal-intake-settings.legal-intake-create-request.r.a-request-legal-raises-is-theirs-at-once
ears: event
uses: [legal-request.f.assignee, legal-request.f.assignee-name, legal-request.f.submitter]
cases: [who-may]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-intake-settings-create-request-legal-raises-its-own, q.legal-intake-settings-create-request-a-legal-member-files-for-somebody-else]
examples: [legal-intake-settings.legal-intake-create-request.x.a-lawyer-raises-her-own-request, legal-intake-settings.legal-intake-create-request.x.a-legal-admin-files-for-a-business-person]
proofs: [proof.legal-intake-a-lawyer-raises-her-own-request-and-holds-it, proof.legal-intake-a-legal-admin-filing-for-a-business-person-holds-it]
sources:
  - pm:answers.md "a request raised by somebody on the legal team is assigned to that person as it is stored"
  - pm:answers.md "the person who raised it gets it if they are from legal team"
  - pm:request-2026-11-15-legal-raises-its-own.md "a request raised by a legal team member is auto assigned to that user"
```

#### legal-intake-settings.legal-intake-create-request.r.a-browser-call-files-as-the-signed-in-person · A request made from a browser is filed as the signed-in person, whatever name it sends
**If** a call that is not a channel call sends a submitter name or email of its own, **then the system shall** file the request with the signed-in person's own name and contact email and **shall** keep the caller's words only when the run has resolved the call as a channel call, so no browser can file a request in another person's name.

```rule
id: legal-intake-settings.legal-intake-create-request.r.a-browser-call-files-as-the-signed-in-person
ears: unwanted
uses: [legal-request.f.submitter]
cases: [who-may]
states: []
status: decided
decision: dec.2026-11-30.a-browser-files-as-the-signed-in-person
questions: []
examples: [legal-intake-settings.legal-intake-create-request.x.a-browser-names-somebody-else]
proofs: [proof.legal-intake-a-browser-naming-somebody-else-files-as-the-signed-in-person]
sources:
  - pm:answers.md "gate it like the others, and refuse a caller who may not touch the request"
  - be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_74.json "fwd_submitter_name: (channelCall ? text(value('submitter_name')) : name).toString(),"
  - be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_74.json "fwd_submitter_email: (channelCall ? text(value('submitter_email')) : email).toString()"
```

#### legal-intake-settings.legal-intake-create-request.r.the-count-is-the-documents-the-request-holds · After the asker's papers are added, the count is the documents the request holds
**When** the gated submit has added the asker's papers to a new request, **the system shall** read the documents the request then holds and are not removed, **shall** store that number as the request's document count and answer it, and **shall** keep the count Create Request stored when that read fails.

```rule
id: legal-intake-settings.legal-intake-create-request.r.the-count-is-the-documents-the-request-holds
ears: event
uses: [legal-request.f.document-count]
cases: []
states: []
status: decided
decision: dec.2026-11-30.the-count-is-the-documents-the-request-holds
questions: []
examples: [legal-intake-settings.legal-intake-create-request.x.one-paper-counts-one]
proofs: [proof.legal-intake-the-count-is-the-papers-the-request-holds]
sources:
  - pm:answers.md "developers' call"
  - be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_74.json "LB-1308: read the documents the request now holds, after the papers step"
  - be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_74.json "LB-1308: write the count on the request row"
  - be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_74.json "properties.documentCount"
```

#### legal-intake-settings.legal-intake-create-request.r.no-rule-and-no-date-is-due-in-three-working-days · A request no rule fits, with no date asked, is due on the third working day
**When** Route Request finds no routing rule that fits a new request and the person asked for no date, **the system shall** set its due date at five in the afternoon of the team's timezone on the third working day after it arrived, counted as a rule's working days are, and **shall** record the due source as default; a date the person asked for is kept as before, with the source requester.

```rule
id: legal-intake-settings.legal-intake-create-request.r.no-rule-and-no-date-is-due-in-three-working-days
ears: event
uses: [legal-request.f.due, legal-request.f.due-source]
cases: [time]
states: []
status: decided
decision: dec.2026-11-30.no-rule-and-no-date-is-due-in-three-working-days
questions: []
examples: [legal-intake-settings.legal-intake-create-request.x.rules-off-is-due-in-three-working-days]
proofs: [proof.legal-intake-with-no-rule-that-fits-a-request-is-due-in-three-working-days]
sources:
  - pm:answers.md "a new request arrives unassigned with three working days to run"
  - be:entities/WORKFLOW_DEFINITION/6ae3110f56c6807dc1e6dbdf_31.json "long floorMs = (!matched && neededBy <= 0) ? dueAfter(now, 3, st) : 0L"
  - be:entities/WORKFLOW_DEFINITION/6ae3110f56c6807dc1e6dbdf_31.json "dueSource = 'default'"
```

The examples and the question are in full on part-9-settings/legal-intake-settings/legal-intake-create-request.md, sections 3 and 8.
