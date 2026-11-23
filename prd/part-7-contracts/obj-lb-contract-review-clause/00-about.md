---
id: obj-lb-contract-review-clause
kind: thing
title: Contract review clause
part: part-7-contracts
features: [feat.web-review-redline]
stored_as: OBJ_lb_contract_review_clause
parent: none
held_by: []
runs: no
status: draft
old_ids: []
---

# Contract review clause

## 1. What it is
One clause of one contract under review, read against the contract's playbook. A review has one row per clause, numbered in reading order. The row holds the clause's heading, where it lands against the playbook, the wordings on offer, and what a person decided about it.

**This page is written for the web Review screen's redline only.** The Word add-in writes the same rows: its review is one contract with `source: 'word'` and its review clauses (fe:data/wordPlaybooks.ts "OBJ_lb_contract (`source: 'word'`) with its OBJ_lb_contract_review_clause rows"), through `LB | review.analyse_document`, and it updates that contract on every run (fe:data/wordPlaybooks.ts "The automation keeps one contract per (reader, source 'word', document, playbook) and updates"). The add-in's own pages are another session's and are not written here. Any change to the shape of this row is a question for the PM, never a decision on this page, because both surfaces would feel it.

**What the web screen can redline today, and what it cannot.** The text Review shows is the newest counterparty version of the contract's documents (obj-lb-contract-review-clause.r.the-text-is-the-newest-counterparty-version), and that text is one block, not one piece per clause (obj-lb-contract-review-clause.r.the-version-text-is-one-block). A decision on a clause changes no text at all today (obj-lb-contract-review-clause.r.a-decision-changes-no-text). So every redline action on this page is a target with no code yet, and none of them can work on a contract whose versions hold no text: a `legal_document` version keeps the file and no text, under dec.2026-10-30.documents-are-docx-only, and turning a file into text needs the Doc API, which answers 404 (LB-76).

## 2. Fields
Only the fields the redline reads or writes. The store declares more; they belong to the review's grading, which is not written in this book.

| id | name | stored as | type | required | personal | holds ids of | meaning | source |
|---|---|---|---|---|---|---|---|---|
| obj-lb-contract-review-clause.f.clause-key | clause key | `clause_key` | text | yes | no | n/a: the row's own key, not a link | the row's handle, `<contract key>-rc-<n>` for a clause the review start made | be:entities/ENTITY_TYPE/OBJ_lb_contract_review_clause_4.json "Clause key" |
| obj-lb-contract-review-clause.f.contract | contract | `contract` | id | yes | no | obj-lb-contract-review-clause.l.contract | the key of the contract this clause is part of | be:entities/ENTITY_TYPE/OBJ_lb_contract_review_clause_4.json "Contract" |
| obj-lb-contract-review-clause.f.n | number | `n` | number | yes | no | n/a: a position, not a link | the clause's place in reading order | be:entities/ENTITY_TYPE/OBJ_lb_contract_review_clause_4.json "Number" |
| obj-lb-contract-review-clause.f.heading | heading | `heading` | text | yes | no | n/a: words, not a link | the clause's heading as the contract reads | be:entities/ENTITY_TYPE/OBJ_lb_contract_review_clause_4.json "Heading" |
| obj-lb-contract-review-clause.f.text | text | `text` | text | no | yes | n/a: words, not a link | the clause as it reads in their version. Empty on every row the review start makes, which writes the heading and no text | be:entities/ENTITY_TYPE/OBJ_lb_contract_review_clause_4.json "Text" |
| obj-lb-contract-review-clause.f.original | original | `original` | text | no | yes | n/a: words, not a link | our wording, before their edit | be:entities/ENTITY_TYPE/OBJ_lb_contract_review_clause_4.json "Original" |
| obj-lb-contract-review-clause.f.segments | tracked changes | `segments` | list | no | no | n/a: pieces of text, not links | their edit as tracked changes: a list of pieces, each `ins`, `del` or plain text | be:entities/ENTITY_TYPE/OBJ_lb_contract_review_clause_4.json "Tracked changes" |
| obj-lb-contract-review-clause.f.decision | decision | `decision` | choice: open, tracked, clean, comment, accepted, dismissed | no | no | n/a: a choice, not a link | what was done with the clause; `open` until someone acts on it | be:entities/ENTITY_TYPE/OBJ_lb_contract_review_clause_4.json "Decision" |
| obj-lb-contract-review-clause.f.decided-by | decided by | `decided_by` | id | no | yes | obj-lb-contract-review-clause.l.decided-by | the platform user id of the person who last decided, since dec.2026-11-02.no-member-records; before that a member key, and the rows that held one were moved to a platform user id or cleared | be:entities/ENTITY_TYPE/OBJ_lb_contract_review_clause_4.json "Decided by" · be:entities/WORKFLOW_DEFINITION/6ae1a26a0b29da15b9799184_19.json "{{ n_dhrbk.outputs.result.by_key }}" |
| obj-lb-contract-review-clause.f.decided-at | decided | `decided_at` | date | no | no | n/a: a time, not a link | when the last decision was made, in epoch ms | be:entities/ENTITY_TYPE/OBJ_lb_contract_review_clause_4.json "Decided" |
| obj-lb-contract-review-clause.f.playbook-clause | playbook clause | `playbook_clause` | id | no | no | obj-lb-contract-review-clause.l.playbook-clause | the playbook clause it was graded against | be:entities/ENTITY_TYPE/OBJ_lb_contract_review_clause_4.json "Playbook clause" |

## 3. States
None: the six values of the decision field are set by the decide-clause automation, whose page is a not-written row on [features.md](../../part-0-front/features.md). Whether a redline adds a state of its own (a clause with open suggestions, a clause edited) waits on q.obj-lb-contract-review-clause-where-redline-work-is-saved.

## 4. Part-way states
None: nothing on a review clause moves on its own. A person decides each clause.

## 5. Part-way things that reach it
None: no part-way state is reached through this row.

## 6. Links it stores
| id | to | stored at | how many | enforced by | depends on | if target deleted | if target archived | if target merged | if holder copied | source |
|---|---|---|---|---|---|---|---|---|---|---|
| obj-lb-contract-review-clause.l.contract | n/a: a contract, stored in `OBJ_lb_contract`, whose thing page is a not-written row on features.md | `contract` | one | foreign key | id only | n/a: nothing in the app deletes a contract | n/a: contracts have no archive in the store | n/a: contracts are never merged | n/a: no action copies a review clause | be:entities/ENTITY_TYPE/OBJ_lb_contract_review_clause_4.json "ENTITY_ID:OBJ_lb_contract" |
| obj-lb-contract-review-clause.l.playbook-clause | obj-lb-playbook-clause | `playbook_clause` | one | foreign key | id only | keep obj-lb-playbook-clause.remove.r.a-clause-a-review-cites-is-removed-too | n/a: the redline never reads it | n/a: playbook clauses are never merged | n/a: no action copies a review clause | be:entities/ENTITY_TYPE/OBJ_lb_contract_review_clause_4.json "ENTITY_ID:OBJ_lb_playbook_clause" |
| obj-lb-contract-review-clause.l.decided-by | n/a: a platform user, not a record of this app, since dec.2026-11-02.no-member-records; the stored field still declares a foreign key into `OBJ_lb_member`, which nothing reads any more | `decided_by` | one | foreign key | id only | n/a: members are Settings records, and nothing in Contracts deletes one | n/a: members have no archive | n/a: members are never merged | n/a: no action copies a review clause | be:entities/ENTITY_TYPE/OBJ_lb_contract_review_clause_4.json "ENTITY_ID:OBJ_lb_member" |

## 7. Points at me
Made by the script into [generated/points-at-me.md](../../generated/points-at-me.md). Not written here.

<!-- made by build.py: start. Do not edit by hand. -->
**What happens when someone acts on it:** [Accept every open suggestion on the web Review screen](../../answers/obj-lb-contract-review-clause-accept-all.md), [Accept one suggested change on the web Review screen](../../answers/obj-lb-contract-review-clause-accept-suggestion.md), [Edit one clause's wording on the web Review screen](../../answers/obj-lb-contract-review-clause-edit-clause.md), [Reject every open suggestion on the web Review screen](../../answers/obj-lb-contract-review-clause-reject-all.md), [Reject one suggested change on the web Review screen](../../answers/obj-lb-contract-review-clause-reject-suggestion.md), [Restore a clause to the original wording on the web Review screen](../../answers/obj-lb-contract-review-clause-restore-original.md).

**Everything that reaches me.** Every action on another thing that changes this thing. The answer and its rule live on the page in the last column.

| when someone does | through | answer | what happens | decided by | full answer |
|---|---|---|---|---|---|
| obj-lb-playbook-clause.remove (Delete a clause or a whole section) | obj-lb-contract-review-clause.l.playbook-clause | keep | A clause a contract review cites is removed like any other; the review reads its pinned version | obj-lb-playbook-clause.remove.r.a-clause-a-review-cites-is-removed-too | [open](../../answers/obj-lb-playbook-clause-remove.md) |
| obj-lb-playbook-clause.remove (Delete a clause or a whole section) | obj-lb-contract-review-clause.l.playbook-clause | keep | the review clause keeps the deleted clause's key and reads the clause from the version it pinned; the store's foreign key on that key must allow the clause row to go (`f.review-clause-fk-blocks-clause-delete`) | obj-lb-playbook-clause.remove.r.a-clause-a-review-cites-is-removed-too | [open](../../answers/obj-lb-playbook-clause-remove.md) |
| obj-lb-playbook.lb-playbook-archive-archive (Archive a playbook on purpose, so reviews stop using it) | obj-lb-contract-review-clause.l.playbook-clause | keep | a review clause keeps the clause it cites, and its review finishes against the version it pinned | obj-lb-playbook.lb-playbook-archive-archive.r.a-review-under-way-keeps-its-version | [open](../../answers/obj-lb-playbook-lb-playbook-archive-archive.md) |
| obj-lb-playbook.lb-playbook-archive-delete (Delete a playbook, completely and without condition) | obj-lb-contract-review-clause.l.playbook-clause | keep | the review clause row stays (it is part-7's record) and keeps the clause key it holds; the delete erases that clause and the version the review pinned anyway, copies no snapshot onto the review, and is not refused for it; where the review names the playbook, version or clause it reads as deleted | obj-lb-playbook.lb-playbook-archive-delete.r.a-pinned-reviews-reference-after-a-delete | [open](../../answers/obj-lb-playbook-lb-playbook-archive-delete.md) |
| obj-lb-playbook.lb-playbook-import-from-eb (Bring the agent's playbook into ours, after a chat reply) | obj-lb-contract-review-clause.l.playbook-clause | keep | The review clause keeps the removed clause's key and reads its wording from the version it pinned. The store holds that key with a foreign key, so the foreign key must let the clause row go (f.review-clause-fk-blocks-clause-delete) | obj-lb-playbook.lb-playbook-import-from-eb.r.clauses-the-agent-dropped-are-removed | [open](../../answers/obj-lb-playbook-lb-playbook-import-from-eb.md) |
| obj-lb-playbook.lb-playbook-restore-version (Restore an older version's clauses into the draft) | obj-lb-contract-review-clause.l.playbook-clause | keep | The review clause keeps the removed clause's key and reads its wording from the version it pinned. The store holds that key with a foreign key, so the foreign key must let the clause row go (f.review-clause-fk-blocks-clause-delete) | obj-lb-playbook.lb-playbook-restore-version.r.a-clause-a-review-cites-is-removed-too | [open](../../answers/obj-lb-playbook-lb-playbook-restore-version.md) |

<!-- made by build.py: end -->

## 8. Conditions
| id | name | test, in plain words | source |
|---|---|---|---|
| obj-lb-contract-review-clause.c.has-open-changes | has open changes | the clause holds at least one suggestion that nobody has accepted or rejected yet. Where a suggestion is kept waits on q.obj-lb-contract-review-clause-where-redline-work-is-saved | pm:request-2026-11-01-web-review-redline.md "disabled while that clause has open changes" |

## 9. Always-true rules

#### obj-lb-contract-review-clause.r.the-text-is-the-newest-counterparty-version · Review shows the newest counterparty version that has text
**The system shall** show, on the web Review screen, the text of the newest version of the contract's documents whose side is theirs and whose content is not empty, and **shall** fall back to the newest version of any side with text, so a contract on our paper still shows its words.

```rule
id: obj-lb-contract-review-clause.r.the-text-is-the-newest-counterparty-version
ears: ubiquitous
uses: [obj-lb-document-version.f.content, obj-lb-document-version.f.side]
cases: []
states: []
status: today
decision: none
questions: []
examples: [obj-lb-contract-review-clause.x.theirs-v3-is-shown]
proofs: []
sources:
  - fe:data/contracts.ts "return newest(withText.filter((v) => v.side === 'theirs')) ?? newest(withText)"
  - fe:clavia/screens/ReviewScreen.tsx "the text is its newest counterparty version"
```

#### obj-lb-contract-review-clause.r.the-version-text-is-one-block · The version's text is one block, not one piece per clause
**While** a contract's text comes from a document version, **the system shall** draw that version's content as one block of HTML (headings and paragraphs, with `del` and `ins` marks for tracked changes), through a short list of allowed tags and never as raw HTML, and **shall not** tie any part of it to a review clause; only when no version has text does it draw the clauses one by one, from their own tracked changes or text.

```rule
id: obj-lb-contract-review-clause.r.the-version-text-is-one-block
ears: state
uses: [obj-lb-document-version.f.content, obj-lb-contract-review-clause.f.segments, obj-lb-contract-review-clause.f.text]
cases: []
states: []
status: today
decision: none
questions: []
examples: [obj-lb-contract-review-clause.x.theirs-v3-is-shown]
proofs: []
sources:
  - fe:clavia/review/ContractPane.tsx "The document's own text is one block, so a clause has no paragraph here to sit"
  - fe:clavia/review/ContractPane.tsx "Rendered through a short allow-list, never as raw HTML"
  - fe:clavia/review/ContractPane.tsx "With no version text, the review clauses themselves, by n"
```

This is the first thing a build of per-clause redline meets. Accept, Reject and Edit per clause need the text split by clause, and no code does that today. The review start writes each clause's heading and no text (be:entities/WORKFLOW_DEFINITION/6ae1a21ce88be842a131aa2f_25.json "status: 'unscored', decision: 'open'"), so only seed rows hold `text` and `segments`. How the text is split is part of q.obj-lb-contract-review-clause-where-redline-work-is-saved.

#### obj-lb-contract-review-clause.r.a-decision-changes-no-text · A decision on a clause changes no text today
**When** a person applies or grades a clause on the web Review screen, **the system shall** set only the clause's status or decision, stamp who decided and when, recount the contract's review counts and write one activity line, and **shall not** change the clause's text, its tracked changes or any document version.

```rule
id: obj-lb-contract-review-clause.r.a-decision-changes-no-text
ears: event
uses: [obj-lb-contract-review-clause.f.decision, obj-lb-contract-review-clause.f.decided-by, obj-lb-contract-review-clause.f.decided-at]
cases: []
states: []
status: today
decision: none
questions: []
examples: [obj-lb-contract-review-clause.x.applied-as-tracked-changes-nothing]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6ae1a26a0b29da15b9799184_19.json "Sets the status and/or decision on one or more review clauses of one contract"
  - be:entities/WORKFLOW_DEFINITION/6ae1a26a0b29da15b9799184_19.json "properties.decided_by"
  - fe:clavia/screens/ReviewScreen.tsx "Applied as a tracked change"
```

So "Applied as a tracked change" on today's screen is a label on the clause, not a change in the text. The redline actions below are the first that would change words.

#### obj-lb-contract-review-clause.r.redline-work-is-kept-in-one-place · Redline work in progress is kept in one place
**While** a review is being redlined on the web, **the system shall** keep the current text, the open suggestions and one history row per accept, reject and edit in one place, so a reload or a second reader sees the same state. Which place is not decided.

```rule
id: obj-lb-contract-review-clause.r.redline-work-is-kept-in-one-place
ears: state
uses: [obj-lb-contract-review-clause.f.text, obj-lb-contract-review-clause.f.segments, obj-lb-contract-review-clause.f.original]
cases: []
states: []
status: unknown
decision: none
questions: [q.obj-lb-contract-review-clause-where-redline-work-is-saved]
examples: [obj-lb-contract-review-clause.x.reload-keeps-the-work]
proofs: []
sources:
  - pm:request-2026-11-01-web-review-redline.md "History of decisions."
```

#### obj-lb-contract-review-clause.r.who-may-redline · Only someone on the Legal side may start, decide or complete a review
**If** the caller is not signed in, or is not on the Legal side, **then the system shall** refuse to start a review, decide a clause or complete a review, and write nothing; the Review screen **shall** draw those controls only for a person on the Legal side and tell anyone else why. Who is calling comes from the platform session alone, never from a member row (dec.2026-11-02.no-member-records). Whether this is who the PM wants to accept, reject, edit and restore clauses is still asked. Today the code counts a person as Legal when they hold one of three role ids kept in the code, the old Legal app role or one of two workspace Admin roles, so a Non-Legal workspace Admin passes; dec.2026-11-19.side-and-level-roles-given-by-six-teams has this gate read the Legal access side role from `legalAccess` like every other gate, so that read is a gap.

```rule
id: obj-lb-contract-review-clause.r.who-may-redline
ears: unwanted
uses: [obj-lb-contract-review-clause.f.decided-by]
cases: [who-may]
states: []
status: today
decision: dec.2026-11-02.no-member-records
questions: [q.obj-lb-contract-review-clause-who-may-redline]
examples: [obj-lb-contract-review-clause.x.no-member-no-decision]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6ae1a26a0b29da15b9799184_19.json "Only someone on the Legal side can review this contract. Nothing was written."
  - be:entities/WORKFLOW_DEFINITION/6ae1a26a0b29da15b9799184_19.json "{{ n_dhrbk.outputs.result.by_key }}"
  - fe:clavia/screens/ReviewScreen.tsx "Only someone with a Legal role can start, decide or complete a review."
  - fe:clavia/screens/ReviewScreen.tsx "const canDecide = Boolean(me) && legal"
```

Until 2026-11-02 every review write needed a member row: the decide-clause automation refused a call with no member key, and the screen said so. Since dec.2026-11-02.no-member-records the three review automations take the caller from the signed-in platform user, read their app roles (a failed read counts as not legal), and refuse anyone who is not signed in or holds none of the three role ids written into their code; a decision is recorded against the caller's platform user id, and `by_member_key` is no longer required. The screen draws Start, the clause decisions and Complete only for a person its own code counts as Legal. Since dec.2026-11-19.side-and-level-roles-given-by-six-teams the Review controls read the Legal side like every gate: the Legal access side role, from the settings row's `legalAccess.legalSideRoleIds`, with no id in the code, no fallback, and a refusal when the setting is empty. A share role on a chat or a document never counts. The ids kept in the three automations and the screen are a gap.

#### obj-lb-contract-review-clause.r.a-stale-redline-is-refused · Two people deciding one clause at once
**If** a person accepts, rejects, edits or restores a clause that someone else changed after the screen loaded it, **the system shall** do what the PM decides. The recommended answer is to refuse the second write and reload that clause, as dec.2026-10-29.a-stale-write-is-refused does elsewhere.

```rule
id: obj-lb-contract-review-clause.r.a-stale-redline-is-refused
ears: unwanted
uses: [obj-lb-contract-review-clause.f.decided-at]
cases: [same-time]
states: []
status: unknown
decision: none
questions: [q.obj-lb-contract-review-clause-two-people-same-clause]
examples: [obj-lb-contract-review-clause.x.two-lawyers-one-clause]
proofs: []
sources:
  - pm:request-2026-11-01-web-review-redline.md "Suggestion cards with Accept and Reject."
```

```example
id: obj-lb-contract-review-clause.x.theirs-v3-is-shown
rules: [obj-lb-contract-review-clause.r.the-text-is-the-newest-counterparty-version, obj-lb-contract-review-clause.r.the-version-text-is-one-block]
case: n/a: an always-true rule, not a case
states: []
given:
  - contract REQ-149 has one document with versions v1 (ours, with text), v2 (theirs, with text) and v3 (theirs, with text)
when: a lawyer opens Review for REQ-149
then:
  - the contract pane shows the text of v3, with their deletions and insertions marked
  - no clause heading in the side panel is tied to a paragraph of that text
proof: none
```

```example
id: obj-lb-contract-review-clause.x.applied-as-tracked-changes-nothing
rules: [obj-lb-contract-review-clause.r.a-decision-changes-no-text]
case: n/a: an always-true rule, not a case
states: []
given:
  - clause 4 of REQ-149, Limitation of liability, is open
when: a lawyer picks Apply, As tracked change on clause 4
then:
  - clause 4's decision is tracked, with the lawyer and the time stamped on it
  - the text of the contract pane does not change
  - read back: reopening Review for REQ-149 shows the same version text as before
proof: none
```

```example
id: obj-lb-contract-review-clause.x.reload-keeps-the-work
rules: [obj-lb-contract-review-clause.r.redline-work-is-kept-in-one-place]
case: n/a: an always-true rule, not a case
states: []
given:
  - a lawyer accepted two suggestions on clause 4 of REQ-149 and edited clause 6
when: the lawyer reloads the Review screen
then:
  - clause 4 shows its two suggestions accepted and clause 6 shows the edit
  - read back: History lists the two accepts and the edit, newest first
proof: none
```

```example
id: obj-lb-contract-review-clause.x.no-member-no-decision
rules: [obj-lb-contract-review-clause.r.who-may-redline]
case: who-may
states: []
given:
  - Priya is signed in and does not hold the Legal access side role
when: Priya opens the Review screen of a contract under review
then:
  - no Accept, Reject, Start or Complete control is offered to her, and nothing is saved
  - the screen tells her only someone on the Legal side can start, decide or complete a review
  - read back: a call she sends by hand to decide clause 4 is refused with "Only a person with a Legal role in this app may" and clause 4 is unchanged
proof: none
```

```example
id: obj-lb-contract-review-clause.x.two-lawyers-one-clause
rules: [obj-lb-contract-review-clause.r.a-stale-redline-is-refused]
case: same-time
states: []
given:
  - Ana and Ben both have Review open on REQ-149
  - Ana accepts the only suggestion on clause 4
when: Ben, whose screen still shows that suggestion open, presses Reject on it
then:
  - under the recommended answer, Ben's reject is refused and clause 4 is reloaded on his screen, showing Ana's accept
proof: none
```

## 10. Actions
| verb | action | source |
|---|---|---|
| create | n/a: the review start makes these rows, and its page is a not-written row on features.md | be:entities/WORKFLOW_DEFINITION/6ae1a21ce88be842a131aa2f_25.json "status: 'unscored', decision: 'open'" |
| update | n/a: grading and applying a clause is the decide-clause automation, a not-written row on features.md; the redline verbs are the domain rows below | be:entities/WORKFLOW_DEFINITION/6ae1a26a0b29da15b9799184_19.json "Sets the status and/or decision on one or more review clauses" |
| delete | n/a: no action deletes a review clause | fe:clavia/screens/ReviewScreen.tsx "Every change goes through an automation" |
| archive | n/a: review clauses have no archive | fe:clavia/screens/ReviewScreen.tsx "Every change goes through an automation" |
| restore | obj-lb-contract-review-clause.restore-original | pm:request-2026-11-01-web-review-redline.md "Restore original." |
| move | n/a: a clause never moves to another contract | fe:clavia/screens/ReviewScreen.tsx "Every change goes through an automation" |
| copy | n/a: no action copies a review clause | fe:clavia/screens/ReviewScreen.tsx "Every change goes through an automation" |
| merge | n/a: review clauses are never merged | fe:clavia/screens/ReviewScreen.tsx "Every change goes through an automation" |
| accept | obj-lb-contract-review-clause.accept-suggestion | pm:request-2026-11-01-web-review-redline.md "Suggestion cards with Accept and Reject." |
| reject | obj-lb-contract-review-clause.reject-suggestion | pm:request-2026-11-01-web-review-redline.md "Suggestion cards with Accept and Reject." |
| accept all | obj-lb-contract-review-clause.accept-all | pm:request-2026-11-01-web-review-redline.md "Accept all and Reject all." |
| reject all | obj-lb-contract-review-clause.reject-all | pm:request-2026-11-01-web-review-redline.md "Accept all and Reject all." |
| edit | obj-lb-contract-review-clause.edit-clause | pm:request-2026-11-01-web-review-redline.md "Edit per clause" |

## 11. History rule
| id | action | record written | copies fields | name readable after target delete | kept for | source |
|---|---|---|---|---|---|---|
| obj-lb-contract-review-clause.history.redline-line | obj-lb-contract-review-clause.accept-suggestion, obj-lb-contract-review-clause.reject-suggestion, obj-lb-contract-review-clause.accept-all, obj-lb-contract-review-clause.reject-all, obj-lb-contract-review-clause.edit-clause, obj-lb-contract-review-clause.restore-original | unknown (q.obj-lb-contract-review-clause-where-redline-work-is-saved): one history row per accept, reject, edit and restore, which the History list reads newest first. Today the decide-clause automation writes its one line to legal_activity, with the contract set and no clause key on it | obj-lb-contract-review-clause.f.heading | unknown (q.obj-lb-contract-review-clause-where-redline-work-is-saved) | unknown (q.obj-lb-contract-review-clause-where-redline-work-is-saved) | be:entities/WORKFLOW_DEFINITION/6ae1a26a0b29da15b9799184_19.json "legal_activity" |

## 12. Keep and erase rule
| id | rule | duty | source |
|---|---|---|---|
| obj-lb-contract-review-clause.keep.with-the-contract | A review clause is kept as long as its contract: nothing deletes one. How long the redline's history rows are kept, and whether a restore erases any of them, waits on q.obj-lb-contract-review-clause-where-redline-work-is-saved | n/a: no duty names review clauses | fe:clavia/screens/ReviewScreen.tsx "Every change goes through an automation" |

## 13. Conflicts
None: no two sources disagree about this row. What it lacks is written as questions below.

## 14. Open questions

**Where the work is saved: what each surface does today.** The Word add-in (ChargePoint's way) never makes a version. It applies tracked or untracked edits to the open .docx through Word itself (fe:review/labels.ts "Apply without tracking"), so Word's own save and version history is the only history of the words. The backend keeps only the analysis: the open document's text and tracked changes on one `chargepoint_document_text` row, which the analysis automation reads (be:entities/WORKFLOW_DEFINITION/6a6748003e134e549715ae8c_188.json "chargepoint_document_text"). The web screen has no Word file to lean on: its text is the stored version's content (fe:data/contracts.ts "full text as HTML blocks (h1/h2/p, with del/ins tracked changes)"), and a legal_document version keeps no text (fe:data/contracts.ts "keeps no text on its versions, only the file").

```question
id: q.obj-lb-contract-review-clause-where-redline-work-is-saved
blocks: [obj-lb-contract-review-clause.r.redline-work-is-kept-in-one-place, obj-lb-contract-review-clause.c.has-open-changes, obj-lb-contract-review-clause.history.redline-line, obj-lb-contract-review-clause.keep.with-the-contract, obj-lb-contract-review-clause.accept-suggestion.r.accept-takes-the-change, obj-lb-contract-review-clause.reject-suggestion.r.reject-drops-the-change, obj-lb-contract-review-clause.accept-all.r.accept-all-takes-every-open-change, obj-lb-contract-review-clause.reject-all.r.reject-all-drops-every-open-change, obj-lb-contract-review-clause.edit-clause.r.an-edit-changes-one-clause, obj-lb-contract-review-clause.restore-original.r.restore-puts-their-version-back, obj-lb-document-version.finish-review.r.finish-saves-a-new-version]
ask: Where should the web Review screen save accepted, rejected and edited text while a review is in progress, and when a review is finished? The Word add-in never makes a version: it edits the open .docx through Word, and Word's own save is the only history; the backend keeps only the analysis. The web has no Word file, its text is one block of HTML on a document version, and no code splits it by clause yet. Whatever is picked, the Word add-in writes the same contract and review-clause rows, so a new field there changes its records too.
options: [keep the working state on one record per review (each clause's current text, its open suggestions and its original), write one history row per accept, reject and edit, and on Finish review save a NEW document version with the reviewed text, as text only until the Doc API can make the .docx from it, never overwriting an earlier version (recommended); overwrite the counterparty version's text in place as each change is decided, with no new version, the way the Word add-in leaves Word's file as the only copy; keep the working state in the browser only, and save nothing until Finish review makes a new version]
recommended: keep the working state on one record per review (each clause's current text, its open suggestions and its original), write one history row per accept, reject and edit, and on Finish review save a NEW document version with the reviewed text, as text only until the Doc API can make the .docx from it, never overwriting an earlier version
default_if_no_answer: wait
door: one-way
who: the PM team
status: open
answer: none
```

```question
id: q.obj-lb-contract-review-clause-who-may-redline
blocks: [obj-lb-contract-review-clause.r.who-may-redline]
ask: Who may accept, reject, edit and restore clauses on the web Review screen, and press Finish review? Since dec.2026-11-02.no-member-records no member row is read: the review automations and the screen let only a signed-in person on the Legal side start, decide or complete a review, and since dec.2026-11-19.side-and-level-roles-given-by-six-teams that gate reads the Legal access side role. Intake lets any signed-in user act (dec.2026-10-31.intake-people-are-platform-users). Is the Legal side who should redline?
options: [only people on the Legal side, at any level, as the review automations and the screen do since dec.2026-11-02.no-member-records (recommended); any signed-in user, as Intake does; only the lawyer the contract or its request is assigned to]
recommended: only people on the Legal side, at any level, as the review automations and the screen do since dec.2026-11-02.no-member-records
default_if_no_answer: wait
door: one-way
who: the PM team
status: open
answer: none
```

```question
id: q.obj-lb-contract-review-clause-two-people-same-clause
blocks: [obj-lb-contract-review-clause.r.a-stale-redline-is-refused]
ask: Two people have the same contract open in Review. One accepts a suggestion on a clause; the other, whose screen is not yet reloaded, rejects the same suggestion or edits the same clause. What should happen?
options: [the second write is refused because the clause changed since it was loaded, and the screen reloads that clause, as dec.2026-10-29.a-stale-write-is-refused does elsewhere (recommended); the last write wins; the first person to open a clause's editor holds it until they save or cancel]
recommended: the second write is refused because the clause changed since it was loaded, and the screen reloads that clause, as dec.2026-10-29.a-stale-write-is-refused does elsewhere
default_if_no_answer: the second write is refused because the clause changed since it was loaded, and the screen reloads that clause, as dec.2026-10-29.a-stale-write-is-refused does elsewhere
door: two-way
who: the PM team
status: open
answer: none
```
