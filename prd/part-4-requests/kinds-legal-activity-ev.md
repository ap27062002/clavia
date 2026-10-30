---
id: kind.legal-activity-ev
kind: kinds
title: What one line of a request's story is
of: legal_activity.ev
closed: yes
status: draft
---

# What one line of a request's story is

## 1. What the list is
The eleven things one line of a request's story can be. The value is stored in `ev`, and the request
page reads it to decide how to draw the line. It is the list that replaces
kind.obj-lb-request-activity-kind, whose nine values were on the superseded record.

**It is a declared list, not a free string.** The plan for this change
(`changes/open/chg.2026-10-29.intake-moves-to-legal-objects.md`) says that `ev` is a free string that no schema
constrains, and that the eleven values could only be gathered from the automations. That is wrong:
the object declares `ev` as a single-select with these eleven values and no others
(`be:entities/ENTITY_TYPE/legal_activity_1.json:92 "single-select"`). The practical difference is
large. Nothing had to be inferred, and a value nothing writes could not have been quietly added.

The frontend reads the same eleven and maps each to the kind of line it draws, with no entry left
over and no entry spare
(`fe:data/intakeRecords.ts:653 "export const ACTIVITY_KIND_OF: Record<string, string> = {"`). Four of
the eleven draw as the same plain event line: a submission, a deal-team change, an event and a field
change.

**Every one of the eleven has a writer, and each row below quotes the line that writes it.** Two
things the plan proposed are not among them. There is no `files` value: the request's first line says
which files came with the ask, but it does so in the line's own words under `ev: 'submit'`, and
`files` is a variable in that sentence, not a value of this list. There is no `requester` value
either; nothing writes one. The plan also left out `email`, which two automations do write.

Where the writers are. The create automation writes the first two lines of every request. The
field-change automation writes four of the eleven, one per kind of change it makes. Add Note writes
the two a person can post. Change Deal Team writes its own. The rest come from the document, signing
and approval automations, which are recorded as not-written rows on the features page, their pages
owed under dec.2026-10-30.intake-documents-back-in — the table is still written, so the values are recorded here.

Only two of the eleven can be posted by a person: a reply and a note. Add Note knows no third, and a
kind outside the two is written as a note rather than refused. A note is kept inside legal and a
reply goes back where the person asked, which is what the `internal` flag beside `ev` carries.

**The PM's ruling on the three values that nothing wrote is carried here, under new ids, and the new
record went further than the ruling asked.** Three values on the superseded list were declared and
written by nothing, and the PM settled on 2026-10-29 that none of them lapses: all three stay, and
each is written when the part that owns it is written — documents for `version`, channels for
`email`, and Clavia for its own steps
(`pm:answers.md:56 "all three stay, and each is written when the part that owns it is written"`).
On this record all three have a writer already, and the three rows below quote the line that writes
each: the document-add run writes `version`, the signing and approval runs write `email`, and the
create run writes `clavia` on every request it makes. Their ids are new ones, because the old ids
carry the retired record's name, and the ruling did not travel with the values on its own — it
travels because those rows quote it.

One half of it came true by a different hand from the one the PM named. `email` is written by the
signing run and the approval run, not by the channels part, so the value stays and is written, which
is what was ruled, while nothing on this list is owed by channels any more.

## 2. Kinds
| id | value stored | label | status | calls actions | stores links | outside effect | listens to | source |
|---|---|---|---|---|---|---|---|---|
| kind.legal-activity-ev.submit | `submit` | Submitted | built | n/a: a story line starts no action; the create automation that writes it gets its page in this same pass | n/a: the line's request id and the person on it are fields of the story record, whose page this change note adds | no | n/a: a story line is not a trigger; nothing listens to one | be:entities/ENTITY_TYPE/legal_activity_1.json:95 "submit" · be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_0.json:1613 "ev: 'submit'" |
| kind.legal-activity-ev.clavia | `clavia` | Clavia | built | n/a: a story line starts no action; the create automation that writes it gets its page in this same pass | n/a: the line's request id and the person on it are fields of the story record, whose page this change note adds | no | n/a: a story line is not a trigger; nothing listens to one | be:entities/ENTITY_TYPE/legal_activity_1.json:99 "clavia" · be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_0.json:1613 "ev: 'clavia'" · pm:answers.md:56 "all three stay, and each is written when the part that owns it is written" |
| kind.legal-activity-ev.assign | `assign` | Assigned | built | n/a: a story line starts no action; the field-change automation that writes it gets its page in this same pass | n/a: the line's request id and the person on it are fields of the story record, whose page this change note adds | no | n/a: a story line is not a trigger; nothing listens to one | be:entities/ENTITY_TYPE/legal_activity_1.json:103 "assign" · be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_0.json:272 "act('unassigned this', 'assign')" |
| kind.legal-activity-ev.version | `version` | Version | built | n/a: a story line starts no action, and the document actions that write it are not-written rows on the features page whose pages are owed under dec.2026-10-30.intake-documents-back-in | n/a: the document and version number the line points at are kept in the story record's own reference field | no | n/a: a story line is not a trigger; nothing listens to one | be:entities/ENTITY_TYPE/legal_activity_1.json:107 "version" · be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_0.json:1571 "ev: 'version'" · pm:answers.md:56 "all three stay, and each is written when the part that owns it is written" |
| kind.legal-activity-ev.status | `status` | Status | built | n/a: a story line starts no action; the field-change automation that writes it gets its page in this same pass | n/a: the line's request id and the person on it are fields of the story record, whose page this change note adds | no | n/a: a story line is not a trigger; nothing listens to one | be:entities/ENTITY_TYPE/legal_activity_1.json:111 "status" · be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_0.json:272 "act('moved this to ' + STATUS_LABEL[k], 'status')" |
| kind.legal-activity-ev.email | `email` | Email | built | n/a: a story line starts no action, and the signing and approval actions that write it are not-written rows on the features page whose pages are owed under dec.2026-10-30.intake-documents-back-in | n/a: the document and version the message was about are kept in the story record's own reference field | yes | n/a: a story line is not a trigger; nothing listens to one | be:entities/ENTITY_TYPE/legal_activity_1.json:115 "email" · be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_0.json:631 "act(me, 'email', 'reminded ' + names(left) + ' to sign')" · be:entities/WORKFLOW_DEFINITION/6addd575fabd1f57db8843f2_0.json:316 "act(by, 'email', 'asked ' + namesOf(levels) + ' to approve ' + vn)" · pm:answers.md:56 "all three stay, and each is written when the part that owns it is written" |
| kind.legal-activity-ev.team | `team` | Team | built | n/a: a story line starts no action; the deal-team automation that writes it gets its page in this same pass | n/a: the person added or removed is written onto the request's own deal team, and the line itself keeps only who wrote it | no | n/a: a story line is not a trigger; nothing listens to one | be:entities/ENTITY_TYPE/legal_activity_1.json:119 "team" · be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_0.json:287 "ev: 'team'" |
| kind.legal-activity-ev.event | `event` | Event | built | n/a: a story line starts no action; the field-change and comment automations that write it get their pages in this same pass | n/a: the line's request id and the person on it are fields of the story record, whose page this change note adds | no | n/a: a story line is not a trigger; nothing listens to one | be:entities/ENTITY_TYPE/legal_activity_1.json:123 "event" · be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_0.json:272 "act(rm ? 'deleted this request' : 'restored this request', 'event')" · be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_0.json:418 "ev: 'event'" |
| kind.legal-activity-ev.reply | `reply` | Reply | built | n/a: a story line starts no action; the add-note automation that writes it gets its page in this same pass | n/a: the line's request id and the people it mentions are fields of the story record, whose page this change note adds | no | n/a: a story line is not a trigger; nothing listens to one | be:entities/ENTITY_TYPE/legal_activity_1.json:127 "reply" · be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_0.json:243 "ev: reply ? 'reply' : 'note'" |
| kind.legal-activity-ev.note | `note` | Note | built | n/a: a story line starts no action; the add-note automation that writes it gets its page in this same pass | n/a: the line's request id and the people it mentions are fields of the story record, whose page this change note adds | no | n/a: a story line is not a trigger; nothing listens to one | be:entities/ENTITY_TYPE/legal_activity_1.json:131 "note" · be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_0.json:243 "a note stays inside legal" |
| kind.legal-activity-ev.field | `field` | Field changed | built | n/a: a story line starts no action; the field-change automation that writes it gets its page in this same pass | n/a: the line's request id and the person on it are fields of the story record, whose page this change note adds | no | n/a: a story line is not a trigger; nothing listens to one | be:entities/ENTITY_TYPE/legal_activity_1.json:135 "field" · be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_0.json:272 "act('changed who follows this', 'field')" |

The `email` one is the only line on this list with an effect outside the app: the two automations
that write it have just sent a message to a signer or an approver, and the line is the record that
they did.

## 3. Open questions
None about the values: the object declares the eleven, the frontend reads the same eleven, and every
one of them has an automation line that writes it. Who may read which line is carried by the
`internal` flag beside `ev` and belongs to the story record's own page, not here.
