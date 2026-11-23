---
id: obj-lb-document-version
kind: thing
title: Contract document version
part: part-7-contracts
features: [feat.web-review-redline]
stored_as: OBJ_lb_document_version
parent: none
held_by: []
runs: no
status: draft
old_ids: []
---

# Contract document version

## 1. What it is
One saved version of one document on a contract, newest highest. It names who made it and whose paper it is (ours or theirs), and it can hold the full text as HTML blocks, with tracked changes marked. The web Review screen reads its text from here.

This is the older OBJ_lb_* version table. Intake moved to `legal_document` on 2026-10-29, and a `legal_document` version keeps only the file, with no text (dec.2026-10-30.documents-are-docx-only). Contracts still read this table. So, while the Doc API is down (LB-76), a contract can be redlined on the web only when it already has a version row here with text.

## 2. Fields
Only the fields the redline reads or writes.

| id | name | stored as | type | required | personal | holds ids of | meaning | source |
|---|---|---|---|---|---|---|---|---|
| obj-lb-document-version.f.version-key | version key | `version_key` | text | yes | no | n/a: the row's own key, not a link | the row's handle | be:entities/ENTITY_TYPE/OBJ_lb_document_version_2.json "Version key" |
| obj-lb-document-version.f.document | document | `document` | id | yes | no | obj-lb-document-version.l.document | the key of the contract document this is a version of | be:entities/ENTITY_TYPE/OBJ_lb_document_version_2.json "Document" |
| obj-lb-document-version.f.number | version | `number` | number | no | no | n/a: a count, not a link | the version's number; the newest is highest | be:entities/ENTITY_TYPE/OBJ_lb_document_version_2.json "Version" |
| obj-lb-document-version.f.name | name | `name` | text | no | no | n/a: words, not a link | the version's name, shown above the text | be:entities/ENTITY_TYPE/OBJ_lb_document_version_2.json "Name" |
| obj-lb-document-version.f.by | by | `by` | id | no | yes | obj-lb-document-version.l.by | the platform user id of the person who made it, since dec.2026-11-02.no-member-records; before that a member key, and the rows that held one were moved to a platform user id or cleared | be:entities/ENTITY_TYPE/OBJ_lb_document_version_2.json "By" · fe:data/members.ts "a version's `by`, a deal's `owner` — holds a platform" |
| obj-lb-document-version.f.side | whose version | `side` | choice: ours, theirs | no | no | n/a: a choice, not a link | whose paper this version is | be:entities/ENTITY_TYPE/OBJ_lb_document_version_2.json "Whose version" |
| obj-lb-document-version.f.created-at | when | `created_at` | date | no | no | n/a: a time, not a link | when the version was saved, in epoch ms | be:entities/ENTITY_TYPE/OBJ_lb_document_version_2.json "When" |
| obj-lb-document-version.f.file-name | file | `file_name` | text | no | no | n/a: words, not a link | the file's name, when the version came from a file | be:entities/ENTITY_TYPE/OBJ_lb_document_version_2.json "File" |
| obj-lb-document-version.f.content | content | `content` | text | no | no | n/a: words, not a link | the full text as HTML blocks, with `del` and `ins` for tracked changes | be:entities/ENTITY_TYPE/OBJ_lb_document_version_2.json "Content" |
| obj-lb-document-version.f.is-redline | has tracked changes | `is_redline` | bool | no | no | n/a: a flag, not a link | whether the text holds tracked changes | be:entities/ENTITY_TYPE/OBJ_lb_document_version_2.json "Has tracked changes" |

## 3. States
None: a version has no states. It is saved once, and a new version is a new row.

## 4. Part-way states
None: nothing on a version moves on its own.

## 5. Part-way things that reach it
None: no part-way state is reached through this row.

## 6. Links it stores
| id | to | stored at | how many | enforced by | depends on | if target deleted | if target archived | if target merged | if holder copied | source |
|---|---|---|---|---|---|---|---|---|---|---|
| obj-lb-document-version.l.document | n/a: a contract document, stored in `OBJ_lb_request_document`, which is a not-written row on features.md | `document` | one | foreign key | id only | n/a: nothing in Contracts deletes a document | n/a: documents have no archive in this table | n/a: documents are never merged | n/a: no action copies a version | be:entities/ENTITY_TYPE/OBJ_lb_document_version_2.json "ENTITY_ID:OBJ_lb_request_document" |
| obj-lb-document-version.l.by | n/a: a platform user, not a record of this app, since dec.2026-11-02.no-member-records; the stored field still declares a foreign key into `OBJ_lb_member`, which nothing reads any more | `by` | one | foreign key | id only | n/a: members are Settings records, and nothing in Contracts deletes one | n/a: members have no archive | n/a: members are never merged | n/a: no action copies a version | be:entities/ENTITY_TYPE/OBJ_lb_document_version_2.json "ENTITY_ID:OBJ_lb_member" |

## 7. Points at me
Made by the script into [generated/points-at-me.md](../../generated/points-at-me.md). Not written here.

<!-- made by build.py: start. Do not edit by hand. -->
**What happens when someone acts on it:** [Finish a web review and save the reviewed text as a new version](../../answers/obj-lb-document-version-finish-review.md).

**Everything that reaches me.** Every action on another thing that changes this thing. The answer and its rule live on the page in the last column.

Nothing on another thing reaches it.

<!-- made by build.py: end -->

## 8. Conditions
| id | name | test, in plain words | source |
|---|---|---|---|
| obj-lb-document-version.c.can-be-redlined | can be redlined on the web | the contract has at least one version here whose content is not empty | fe:data/contracts.ts "const withText = vers.versions.filter((v) => (v.content ?? '').trim() !== '')" |

## 9. Always-true rules

#### obj-lb-document-version.r.no-text-means-nothing-to-redline · A contract with no version text has nothing to redline
**While** none of a contract's versions holds text, **the system shall** show on the Review screen that the contract has no text to show yet, and the redline controls have nothing to act on.

```rule
id: obj-lb-document-version.r.no-text-means-nothing-to-redline
ears: state
uses: [obj-lb-document-version.f.content]
cases: []
states: []
status: today
decision: none
questions: []
examples: [obj-lb-document-version.x.a-contract-from-a-legal-request]
proofs: []
sources:
  - fe:clavia/review/ContractPane.tsx "This contract has no text to show yet."
  - fe:data/contracts.ts "keeps no text on its versions, only the file"
```

The screen draws the clauses one by one instead when the review clauses hold text of their own (obj-lb-contract-review-clause.r.the-version-text-is-one-block). Turning a .docx into text needs the Doc API, which answers on this tenant since 2026-11-03 (fe:clavia/intake/CompareDialog.tsx "that automation reads both sides' text through `/api/doc`"). So a contract opened from a legal request can be redlined only once some version row here holds its text.

```example
id: obj-lb-document-version.x.a-contract-from-a-legal-request
rules: [obj-lb-document-version.r.no-text-means-nothing-to-redline]
case: n/a: an always-true rule, not a case
states: []
given:
  - contract REQ-201 was opened from a legal request whose only document is a .docx
  - no version row of REQ-201's documents holds text, and no review clause of it holds text
when: a lawyer opens Review for REQ-201
then:
  - the contract pane says the contract has no text to show yet
  - there is no suggestion to accept or reject, and no clause text to edit
proof: none
```

## 10. Actions
| verb | action | source |
|---|---|---|
| create | n/a: the intake and contract automations add versions here, and their pages are not-written rows on features.md; the redline's own new version is the domain row below | fe:data/contracts.ts "`OBJ_lb_document_version` rows with `side: theirs`" |
| update | n/a: no action changes a saved version | fe:data/contracts.ts "`OBJ_lb_document_version` rows with `side: theirs`" |
| delete | n/a: no action deletes a version | fe:data/contracts.ts "`OBJ_lb_document_version` rows with `side: theirs`" |
| archive | n/a: versions have no archive | fe:data/contracts.ts "`OBJ_lb_document_version` rows with `side: theirs`" |
| restore | n/a: going back to an earlier version is not asked for | fe:data/contracts.ts "`OBJ_lb_document_version` rows with `side: theirs`" |
| move | n/a: a version never moves to another document | fe:data/contracts.ts "`OBJ_lb_document_version` rows with `side: theirs`" |
| copy | n/a: no action copies a version | fe:data/contracts.ts "`OBJ_lb_document_version` rows with `side: theirs`" |
| merge | n/a: versions are never merged | fe:data/contracts.ts "`OBJ_lb_document_version` rows with `side: theirs`" |
| finish review | obj-lb-document-version.finish-review | pm:request-2026-11-01-web-review-redline.md "Finish review." |

## 11. History rule
| id | action | record written | copies fields | name readable after target delete | kept for | source |
|---|---|---|---|---|---|---|
| obj-lb-document-version.history.finish-line | obj-lb-document-version.finish-review | one line in the review's redline history, saying the review was finished and naming the new version's number; the version row is not changed after it is saved. Where that line is kept waits on q.obj-lb-contract-review-clause-where-redline-work-is-saved | obj-lb-document-version.f.number | n/a: nothing deletes a version | unknown (q.obj-lb-contract-review-clause-where-redline-work-is-saved) | pm:request-2026-11-01-web-review-redline.md "History of decisions." |

## 12. Keep and erase rule
| id | rule | duty | source |
|---|---|---|---|
| obj-lb-document-version.keep.for-ever | A version is kept for ever: nothing deletes one or sweeps it away | n/a: no duty names contract versions | fe:data/contracts.ts "`OBJ_lb_document_version` rows with `side: theirs`" |

## 13. Conflicts
| id | source a says | source b says | question | source |
|---|---|---|---|---|
| obj-lb-document-version.conflict.number-means-two-things | obj-lb-document-version.f.number is a column named `number` that holds the version's count, an integer, newest highest | a legal request stores a column of the same name, `number`, that holds its RQ- handle as text. One stored name has two meanings and two types | n/a: two tables of two layers, and neither shape is asked to change; a reader joining them must not compare the two | be:entities/ENTITY_TYPE/OBJ_lb_document_version_2.json "Version" |

## 14. Open questions
None here: what Finish review saves, and which version is sent out, are asked on [finish-review.md](finish-review.md).
