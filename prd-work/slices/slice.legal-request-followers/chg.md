---
id: chg.2026-11-11.legal-request-followers
kind: change
title: Update Field refuses followers, so a request keeps one list of the people on it
slice: slice.legal-request-followers
status: open
skill_version: git:none files:e3b0c442
---

# Update Field refuses followers, so a request keeps one list of the people on it

## 1. Why
LB-337 (PR #291). The PM decided followers are the deal team, one list
(legal-request.r.a-follower-is-a-stakeholder-and-one-list-carries-both). On main, `Legal Intake | Update
Field` v11 still took `followers` and replaced the list whole. v12 refuses it like any name it does not
know, and the app type no longer offers it. Reading v12 also showed the run takes `contact`, a name its
input description leaves out, so the book's count of the fields it takes is twenty, not nineteen. The
rows below are what chg.2026-11-03.lb-337-one-follower-list wrote into the book, with that count fixed.
The fix touches `backend/` (Update Field v12) and `app/src/data/` (types and comments). The stored
`followers` column is kept (t.07).

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-activity.legal-intake-update-field | changed | part-4-requests/legal-activity/legal-intake-update-field.md | front matter: touches loses legal-request.l.followers, writes_fields loses legal-request.f.followers and gains legal-request.f.contact; why: t.01, t.03 |
| legal-activity.legal-intake-update-field.r.followers-is-the-whole-list | changed | part-4-requests/legal-activity/legal-intake-update-field.md | status removed, kept for its history, pointing to the one-list rule; the dead follower check of v12 is named in the PR as harmless and left for a later version; why: seed:legal-request-legal-request-keeps-the, d.01, d.04 |
| legal-activity.legal-intake-update-field.x.follow-adds-tom | changed | part-4-requests/legal-activity/legal-intake-update-field.md | a caller that sends followers is refused and nothing is stored; why: t.01 |
| legal-activity.legal-intake-update-field~legal-request.l.followers | removed | part-4-requests/legal-activity/legal-intake-update-field.md | the run no longer touches the followers link; kept in old_ids; why: t.01 |
| legal-activity.legal-intake-update-field.r.changes-one-named-field-and-refuses-any-other | changed | part-4-requests/legal-activity/legal-intake-update-field.md | the run knows twenty names: the nineteen of its description and contact; followers is refused; why: d.02 |
| legal-activity.legal-intake-update-field.r.most-changes-write-their-own-activity-line | changed | part-4-requests/legal-activity/legal-intake-update-field.md | two of the twenty fields write no line; why: t.03 |
| q.legal-activity-update-field-silent-changes | changed | part-4-requests/legal-activity/legal-intake-update-field.md | eighteen of the twenty fields write a line; why: t.03 |
| legal-request.f.followers | changed | part-4-requests/legal-request/00-about.md | still stored; Update Field refuses it, so nothing writes it; why: t.01, t.07 |
| legal-request.f.pipe | changed | part-4-requests/legal-request/00-about.md | twenty fields; quotes the v12 list; why: d.03 |
| legal-request.f.main-document-id | changed | part-4-requests/legal-request/00-about.md | one of twenty fields; why: t.04 |
| legal-request.r.a-follower-is-a-stakeholder-and-one-list-carries-both | changed | part-4-requests/legal-request/00-about.md | the note under the rule says the last write path is gone and the column is not dropped; the rule's words are unchanged; why: seed:legal-request-legal-request-keeps-the, t.05, t.06 |
| kind.legal-activity-ev.field | changed | part-4-requests/kinds-legal-activity-ev.md | source quotes a v12 field line; why: t.01 |
| obj-lb-request.r.history-keeps-every-word-for-ever | changed | part-4-requests/obj-lb-request/00-about.md | decided: dec.2026-10-29.kept-for-ever-and-only-free-text-masked: forever, with the personal values masked once the request is done |
| obj-lb-request.keep.for-ever | changed | part-4-requests/obj-lb-request/00-about.md | decided: dec.2026-10-29.kept-for-ever-and-only-free-text-masked: forever, with the personal values masked once the request is done |
| obj-lb-request.history.submitted | changed | part-4-requests/obj-lb-request/00-about.md | decided: dec.2026-10-29.kept-for-ever-and-only-free-text-masked: forever, with the personal values masked once the request is done |
| obj-lb-request.history.status-moves | changed | part-4-requests/obj-lb-request/00-about.md | decided: dec.2026-10-29.kept-for-ever-and-only-free-text-masked: forever, with the personal values masked once the request is done |
| obj-lb-request.history.routed | changed | part-4-requests/obj-lb-request/00-about.md | decided: dec.2026-10-29.kept-for-ever-and-only-free-text-masked: forever, with the personal values masked once the request is done |
| obj-lb-request.conflict.history-personal | changed | part-4-requests/obj-lb-request/00-about.md | decided: dec.2026-10-29.kept-for-ever-and-only-free-text-masked: forever, with the personal values masked once the request is done |
| obj-lb-request.f.detail | changed | part-4-requests/obj-lb-request/00-about.md | decided: dec.2026-10-29.kept-for-ever-and-only-free-text-masked: forever, with the personal values masked once the request is done |
| obj-lb-request-activity.keep.with-request | changed | part-4-requests/obj-lb-request-activity/00-about.md | decided: dec.2026-10-29.kept-for-ever-and-only-free-text-masked: forever, with the personal values masked once the request is done |
| obj-lb-request-activity.history.timeline | changed | part-4-requests/obj-lb-request-activity/00-about.md | decided: dec.2026-10-29.kept-for-ever-and-only-free-text-masked: forever, with the personal values masked once the request is done |
| obj-lb-request-activity.conflict.history-personal | changed | part-4-requests/obj-lb-request-activity/00-about.md | decided: dec.2026-10-29.kept-for-ever-and-only-free-text-masked: forever, with the personal values masked once the request is done |
| duty.intake-keep-request | changed | part-0-front/goals-duties-cost.md | decided: dec.2026-10-29.kept-for-ever-and-only-free-text-masked: forever, with the personal values masked once the request is done |
| legal-request.keep.for-ever | changed | part-4-requests/legal-request/00-about.md | decided: dec.2026-10-29.kept-for-ever-and-only-free-text-masked: forever, with the personal values masked once the request is done |
| legal-request.history.activity | changed | part-4-requests/legal-request/00-about.md | decided: dec.2026-10-29.kept-for-ever-and-only-free-text-masked: forever, with the personal values masked once the request is done |
| legal-activity.r.a-thread-row-is-kept-whole-and-for-ever | changed | part-4-requests/legal-activity/00-about.md | decided: dec.2026-10-29.kept-for-ever-and-only-free-text-masked: forever, with the personal values masked once the request is done |
| legal-activity.history.thread | changed | part-4-requests/legal-activity/00-about.md | decided: dec.2026-10-29.kept-for-ever-and-only-free-text-masked: forever, with the personal values masked once the request is done |
| legal-activity.keep.with-request | changed | part-4-requests/legal-activity/00-about.md | decided: dec.2026-10-29.kept-for-ever-and-only-free-text-masked: forever, with the personal values masked once the request is done |
| legal-comment.keep.with-request | changed | part-4-requests/legal-comment/00-about.md | decided: dec.2026-10-29.kept-for-ever-and-only-free-text-masked: forever, with the personal values masked once the request is done |

## 3. New and changed rows in full

```change
id: chg.2026-11-11.legal-request-followers
why: Update Field v12 refuses followers (LB-337, PR #291), so the deal team is the one list of the people on a request, as the PM decided
decisions: [dec.2026-10-29.kept-for-ever-and-only-free-text-masked]
added: []
changed: [legal-activity.legal-intake-update-field, legal-activity.legal-intake-update-field.r.followers-is-the-whole-list, legal-activity.legal-intake-update-field.x.follow-adds-tom, legal-activity.legal-intake-update-field.r.changes-one-named-field-and-refuses-any-other, legal-activity.legal-intake-update-field.r.most-changes-write-their-own-activity-line, q.legal-activity-update-field-silent-changes, legal-request.f.followers, legal-request.f.pipe, legal-request.f.main-document-id, legal-request.r.a-follower-is-a-stakeholder-and-one-list-carries-both, kind.legal-activity-ev.field, obj-lb-request.r.history-keeps-every-word-for-ever, obj-lb-request.keep.for-ever, obj-lb-request.history.submitted, obj-lb-request.history.status-moves, obj-lb-request.history.routed, obj-lb-request.conflict.history-personal, obj-lb-request.f.detail, obj-lb-request-activity.keep.with-request, obj-lb-request-activity.history.timeline, obj-lb-request-activity.conflict.history-personal, duty.intake-keep-request, legal-request.keep.for-ever, legal-request.history.activity, legal-activity.r.a-thread-row-is-kept-whole-and-for-ever, legal-activity.history.thread, legal-activity.keep.with-request, legal-comment.keep.with-request]
removed: [legal-activity.legal-intake-update-field~legal-request.l.followers]
```

The rows are already on their pages in PR #291 (chg.2026-11-03.lb-337-one-follower-list); the text
below is copied from them.

### part-4-requests/legal-activity/legal-intake-update-field.md, 2. Rules

#### legal-activity.legal-intake-update-field.r.changes-one-named-field-and-refuses-any-other · One run changes one named field, and a name it does not know is refused
**When** a run is given a field name, **the system shall** change that one field and no other, except where keeping the status and the stage in step or clearing a value the change makes meaningless asks for a second column, and **if** the name is not one of the twenty it knows, **then it shall** refuse, write nothing and say that field cannot be changed here.

#### legal-activity.legal-intake-update-field.r.most-changes-write-their-own-activity-line · Most changes write their own line, and two write none
**When** a change is made, **the system shall** write one activity line saying what changed, in the words that change has, and **shall** write no line at all for the main document and for the obligations, so two of the twenty fields can be changed with nothing on the thread to show it.

#### legal-activity.legal-intake-update-field.r.followers-is-the-whole-list · The follower list was replaced whole (removed)
**When** a caller changed the followers, **the system shall** have stored the list it was given in place of the one stored, so a caller sent the whole list with one person added or taken away; **and if** the caller also sent the list it saw and the stored list was no longer that, **then it shall** have refused and stored nothing. Since LB-337 the run refuses the field instead.

### part-4-requests/legal-activity/legal-intake-update-field.md, 3. Examples

```example
id: legal-activity.legal-intake-update-field.x.follow-adds-tom
rules: [legal-activity.legal-intake-update-field.r.followers-is-the-whole-list]
case: n/a: a removed rule, kept for its history
states: []
given:
  - RQ-1052's followers list holds Priya's id, and a caller reaches the automation directly
when: it sends the field followers with the list Priya and Tom
then:
  - the run refuses it, saying field followers cannot be changed here, and writes nothing
  - Tom follows the request by being put on its deal team instead
  - read back: the request's stored followers list still holds Priya alone
proof: none
```

### part-4-requests/legal-activity/legal-intake-update-field.md, 8. Open questions

```question
id: q.legal-activity-update-field-silent-changes
blocks: [legal-activity.legal-intake-update-field.r.most-changes-write-their-own-activity-line, legal-request.f.main-document-id, legal-request.f.obligations]
ask: Eighteen of the twenty fields this run accepts write a line on the request's thread; the main document and the obligations write none, so both can be changed with nothing anywhere recording that they were. The thread is the whole of a request's history. Should those two write a line as well?
options: [both write a line, so every change a request undergoes is on its thread and the history has no holes in it; neither writes a line, and the book says plainly that these two columns have no history, because the obligations keep their own history on the Obligations page and the main document is a pointer rather than a fact about the work; the main document writes a line and the obligations do not, because a change of main document is a change a reader of the thread would want to see and an obligations list is its own record]
recommended: both write a line, so every change a request undergoes is on its thread and the history has no holes in it
default_if_no_answer: both write a line, so every change a request undergoes is on its thread and the history has no holes in it
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: the recommended option — pm:answers.md "yes, both should write a line". Both the main document and the obligations are to write an activity line like the other eighteen; neither does today
```

### part-4-requests/legal-request/00-about.md, 2. Fields

| id | name | stored as | type | required | personal | holds ids of | meaning | source |
|---|---|---|---|---|---|---|---|---|
| legal-request.f.pipe | path | `pipe` | choice | no | no | n/a: not an id | which stage ladder the work walks. The create run works it out once, from the type and whose paper it is on, and it is not one of the twenty fields the change-one-field run can set, while the type and the paper both are — so a request whose type is changed afterwards stays on the ladder its first type chose. The closed list is on [kinds-legal-request-pipe.md](../kinds-legal-request-pipe.md) | be:entities/ENTITY_TYPE/legal_request_3.json "pipe" · be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_7.json "String pipe = type == 'Advice' ? 'advice'" · be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_12.json "title \| status \| stage \| assignee \| urgent \| due \| waitingOn \| paper \| proposedIn" |
| legal-request.f.followers | followers | `followers` | list | no | yes | n/a: not an id column this book links through: the strings are platform user keys with no record of this app behind them, and pm:answers.md "a follower and a deal-team member are held as lists on the request itself" settles that the list is a field of the request | who wanted updates about the request, one platform user key per person, replaced whole on every change. Since LB-90 (PR #120) nothing in the app reads or writes it: following is being on the deal team (legal-request.r.a-follower-is-a-stakeholder-and-one-list-carries-both), and the Following view reads `dealTeam`. The column is still stored, and since LB-337 (PR #291) `Legal Intake \| Update Field` refuses it, as it refuses any field it does not know, so nothing writes it | be:entities/ENTITY_TYPE/legal_request_3.json "followers" · be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_12.json "default: errors << 'field ' + field + ' cannot be changed here'" |
| legal-request.f.main-document-id | main document | `mainDocumentId` | id | no | no | legal-request.l.main-document | which of the request's documents is the one being worked on; it is one of the twenty fields the change-one-field action can set | be:entities/ENTITY_TYPE/legal_request_3.json "mainDocumentId" · be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_12.json "case 'mainDocumentId'" |

### part-4-requests/legal-request/00-about.md, 9. Always-true rules

#### legal-request.r.a-follower-is-a-stakeholder-and-one-list-carries-both · Following is not its own concept: putting somebody on the deal team is what following is
**The system shall** hold following and being a stakeholder as one and the same thing: the control that puts somebody on a request's deal team is the control that makes them follow it, no separate Follow item exists on any menu or row, the Following view is the open requests where the person asking is on the deal team and is not the one it is assigned to, and one list of people carries both parts, so nobody follows a request without being on its team and nobody on its team follows it a second time.

### part-4-requests/kinds-legal-activity-ev.md, 2. Kinds

| id | value stored | label | status | calls actions | stores links | outside effect | listens to | source |
|---|---|---|---|---|---|---|---|---|
| kind.legal-activity-ev.field | `field` | Field changed | built | n/a: a history line calls nothing; the actions that write it list it in their writes_history | n/a: it is a value on the record, and stores no id | no | n/a: a history line is not a trigger | be:entities/ENTITY_TYPE/legal_activity_1.json "field" · be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_12.json "act('updated the deal details', 'field')" |
