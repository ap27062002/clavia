---
id: cases.legal-request-followers
kind: cases
slice: slice.legal-request-followers
change: chg.2026-11-11.legal-request-followers
status: draft
skill_version: git:none files:e3b0c442
---

# Cases: slice.legal-request-followers

## 1. What changes
After the change, Update Field v12 refuses `followers` like any name it does not know, so the deal team, written only by Change Deal Team, is the one list of the people on a request; the stored `followers` column is kept and nothing writes it.

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| legal-activity.legal-intake-update-field | legal-activity | domain | chg names legal-activity.legal-intake-update-field | yes |
| legal-request.legal-intake-update-draft | legal-request | domain | writes legal-request.f.followers | yes |
| legal-intake-settings.legal-intake-create-request | legal-intake-settings | domain | writes legal-request.f.followers | yes |
| obj-lb-request.follow | obj-lb-request | domain | its page points at legal-request.r.a-follower-is-a-stakeholder-and-one-list-carries-both | yes |

## 3. Ripple rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-activity.legal-intake-update-field~legal-activity.l.request | ripple | legal-activity.l.request | keep | keep | a refused followers call writes no activity line, as any refusal; every other field still writes its line on the request | none | two-way | see legal-activity.legal-intake-update-field.r.a-refused-change-writes-nothing-and-still-answers-with-the-request |
| legal-activity.legal-intake-update-field~legal-activity.l.who | ripple | legal-activity.l.who | copy | copy | the change does not touch this link; the actor is copied onto each line as before | none | two-way | see legal-activity.legal-intake-update-field~legal-activity.l.who |
| legal-activity.legal-intake-update-field~legal-request.l.assignee | ripple | legal-request.l.assignee | keep | keep | the change does not touch this link; only the followers case is taken out | none | two-way | see legal-activity.legal-intake-update-field~legal-request.l.assignee |
| legal-activity.legal-intake-update-field~legal-request.l.followers | ripple | legal-request.l.followers | keep | keep | the run no longer writes the list: a followers call is refused and the users already on the stored list are left as they are, with nothing written (t.01, t.07) | none | two-way | be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_12.json "default: errors << 'field ' + field + ' cannot be changed here'" |
| legal-activity.legal-intake-update-field~legal-request.l.main-document | ripple | legal-request.l.main-document | keep | keep | the change does not touch this link | none | two-way | see legal-activity.legal-intake-update-field~legal-request.l.main-document |
| legal-request.legal-intake-update-draft~legal-request.l.submitter | ripple | legal-request.l.submitter | copy | copy | the change does not touch this link; the draft run still starts the followers list empty and nothing else of it changes | none | two-way | see legal-request.legal-intake-update-draft~legal-request.l.submitter |
| legal-request.legal-intake-update-draft~legal-request.l.draft-case | ripple | legal-request.l.draft-case | keep | keep | the change does not touch this link; the draft run still starts the followers list empty and nothing else of it changes | none | two-way | see legal-request.legal-intake-update-draft~legal-request.l.draft-case |
| legal-request.legal-intake-update-draft~legal-request.l.templates | ripple | legal-request.l.templates | keep | keep | the change does not touch this link; the draft run still starts the followers list empty and nothing else of it changes | none | two-way | see legal-request.legal-intake-update-draft~legal-request.l.templates |
| legal-request.legal-intake-update-draft~legal-request.l.deal-crm | ripple | legal-request.l.deal-crm | keep | keep | the change does not touch this link; the draft run still starts the followers list empty and nothing else of it changes | none | two-way | see legal-request.legal-intake-update-draft~legal-request.l.deal-crm |
| legal-request.legal-intake-update-draft~legal-request.l.contact-crm | ripple | legal-request.l.contact-crm | keep | keep | the change does not touch this link; the draft run still starts the followers list empty and nothing else of it changes | none | two-way | see legal-request.legal-intake-update-draft~legal-request.l.contact-crm |
| legal-intake-settings.legal-intake-create-request~legal-request.l.submitter | ripple | legal-request.l.submitter | keep | keep | the change does not touch this link; the create run still starts the followers list empty | none | two-way | see legal-intake-settings.legal-intake-create-request~legal-request.l.submitter |
| legal-intake-settings.legal-intake-create-request~legal-request.l.templates | ripple | legal-request.l.templates | keep | keep | the change does not touch this link; the create run still starts the followers list empty | none | two-way | see legal-intake-settings.legal-intake-create-request~legal-request.l.templates |
| legal-intake-settings.legal-intake-create-request~legal-activity.l.request | ripple | legal-activity.l.request | keep | keep | the change does not touch this link; the create run still starts the followers list empty | none | two-way | see legal-intake-settings.legal-intake-create-request~legal-activity.l.request |
| legal-intake-settings.legal-intake-create-request~legal-activity.l.who | ripple | legal-activity.l.who | copy | copy | the change does not touch this link; the create run still starts the followers list empty | none | two-way | see legal-intake-settings.legal-intake-create-request~legal-activity.l.who |

## 4. Part-way rows
None: no touched action is on a thing that people part way through reach.

## 5. Step kind rows
None: no touched action edits a list of kinds that has an outside effect.

## 6. History rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-activity.legal-intake-update-field~legal-activity.history.thread | history | legal-activity.history.thread | copies legal-activity.f.who, legal-activity.f.what, legal-activity.f.to, legal-activity.f.rule, legal-activity.f.mentions; personal legal-activity.f.who, legal-activity.f.what, legal-activity.f.to, legal-activity.f.rule, legal-activity.f.mentions | copy | unchanged by this change: each line still copies who acted, settled by q.obj-lb-request-embedded-people-kept-for-ever (kept for ever, dec.2026-10-29.kept-for-ever-and-only-free-text-masked); a followers call now writes no line, and the old changed-who-follows-this lines stay on the thread | q.obj-lb-request-embedded-people-kept-for-ever | one-way | be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_12.json "who: [userId: userId, name: userName]" |
| legal-activity.legal-intake-update-field~legal-request.history.activity | history | legal-request.history.activity | copies legal-request.f.submitter, legal-request.f.assignee-name, legal-request.f.title; personal legal-request.f.submitter, legal-request.f.assignee-name | copy | unchanged by this change: each line still copies who acted, settled by q.obj-lb-request-embedded-people-kept-for-ever (kept for ever, dec.2026-10-29.kept-for-ever-and-only-free-text-masked); a followers call now writes no line, and the old changed-who-follows-this lines stay on the thread | q.obj-lb-request-embedded-people-kept-for-ever | one-way | be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_12.json "who: [userId: userId, name: userName]" |
| legal-intake-settings.legal-intake-create-request~legal-activity.history.thread | history | legal-activity.history.thread | copies legal-activity.f.who, legal-activity.f.what, legal-activity.f.to, legal-activity.f.rule, legal-activity.f.mentions; personal legal-activity.f.who, legal-activity.f.what, legal-activity.f.to, legal-activity.f.rule, legal-activity.f.mentions | copy | unchanged by this change: each line still copies who acted, settled by q.obj-lb-request-embedded-people-kept-for-ever (kept for ever, dec.2026-10-29.kept-for-ever-and-only-free-text-masked); a followers call now writes no line, and the old changed-who-follows-this lines stay on the thread | q.obj-lb-request-embedded-people-kept-for-ever | one-way | be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_7.json "who: submitter" |
| legal-intake-settings.legal-intake-create-request~legal-request.history.activity | history | legal-request.history.activity | copies legal-request.f.submitter, legal-request.f.assignee-name, legal-request.f.title; personal legal-request.f.submitter, legal-request.f.assignee-name | copy | unchanged by this change: each line still copies who acted, settled by q.obj-lb-request-embedded-people-kept-for-ever (kept for ever, dec.2026-10-29.kept-for-ever-and-only-free-text-masked); a followers call now writes no line, and the old changed-who-follows-this lines stay on the thread | q.obj-lb-request-embedded-people-kept-for-ever | one-way | be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_7.json "who: submitter" |
| legal-intake-settings.legal-intake-create-request~legal-intake-settings.history.none | history | legal-intake-settings.history.none | copies nothing; personal none | keep | the create run writes no settings history, before or after; it still starts the followers list empty | none | two-way | be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_7.json "followers: [], linkedTo: []" |

## 7. Other rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-activity.legal-intake-update-field.k.old-followers-kept | other | legal-request.f.followers | none | keep | recommended until the PM answers, as PR 291 builds: keep; requests written before LB-90 hold platform user keys (personal data) in the stored followers column; after this change no run writes it, so those values can never be changed or erased short of deleting the request; what happens to them is a stored-data and privacy door for the PM (hp.old-follower-values-kept) | q.legal-request-old-followers-kept | one-way | be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_12.json "default: errors << 'field ' + field + ' cannot be changed here'" |

## 8. Questions

```question
id: q.legal-request-old-followers-kept
blocks: [legal-activity.legal-intake-update-field.k.old-followers-kept, legal-request.f.followers]
ask: Requests written before LB-90 still hold, in their stored followers column, the platform user keys of the people who pressed the old Follow button. After LB-337 nothing reads or writes that column, so those keys stay on the request for ever and nobody can take a person off it, except by deleting the whole request. The people on them were never moved to the deal team. What should happen to the old follower values?
options: [keep the column and its old values as they are and write nothing, as PR 291 builds (recommended); move each old follower onto the request's deal team, then clear the column; clear the column on every request without moving anybody; drop the column from the record]
recommended: keep the column and its old values as they are and write nothing, as PR 291 builds
default_if_no_answer: keep the column and its old values as they are and write nothing, as PR 291 builds
door: one-way
who: the PM, Apoorva Ankit
status: open
answer: none
```
