---
id: chg.2026-11-10.legal-document-doc-playbook-ask
kind: change
title: Build the Playbook and Ask Clavia tabs beside a request's document
slice: slice.legal-document-doc-playbook-ask
status: open
skill_version: git:none files:e3b0c442
---

# Build the Playbook and Ask Clavia tabs beside a request's document

## 1. Why
Sujal Aggarwal asked on 2026-11-10 (LB-541) for the Playbook and Ask Clavia tabs of a request document's side pane to work as the Word add-in's do. The book already holds every row (chg.2026-11-10.doc-playbook-ask); this note adds none and lists, as changed, each row the code must now follow, its text kept.

## 2. Rows

| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-document.run-playbook.r.a-run-checks-the-document-as-word-does | changed | part-4-requests/legal-document/run-playbook.md | target text kept; the code must follow it; why: request, t.07, t.23, t.04 |
| legal-document.run-playbook.r.the-pane-shows-words-states | changed | part-4-requests/legal-document/run-playbook.md | target text kept; the code must follow it; why: request, t.21, t.35 |
| legal-document.run-playbook.r.the-risk-bar-counts-the-last-run | changed | part-4-requests/legal-document/run-playbook.md | target text kept; the code must follow it; why: request, t.22 |
| legal-document.run-playbook.r.only-legal-runs | changed | part-4-requests/legal-document/run-playbook.md | target text kept; the code must follow it; why: request, t.10, t.09, t.14 |
| legal-document.run-playbook.r.no-results-for-non-legal | changed | part-4-requests/legal-document/run-playbook.md | target text kept; the code must follow it; why: request, t.38, t.03 |
| legal-document.run-playbook.r.the-tab-for-non-legal | changed | part-4-requests/legal-document/run-playbook.md | target text kept; the code must follow it; why: request, t.03, t.01 |
| legal-document.run-playbook.r.the-keyboard-is-words | changed | part-4-requests/legal-document/run-playbook.md | target text kept; the code must follow it; why: request, t.39 |
| legal-document.run-playbook.r.the-list-lasts-for-the-pane | changed | part-4-requests/legal-document/run-playbook.md | target text kept; the code must follow it; why: request, t.19 |
| legal-document.run-playbook.r.where-a-run-is-kept | changed | part-4-requests/legal-document/run-playbook.md | target text kept; the code must follow it; which field names the request is decided in decide-cases (o.05), and the automation's owner is o.02; why: request, t.08, t.31, t.44, t.09; decided: dec.2026-11-10.a-run-is-stored-as-the-word-add-in-stores-it: as the Word add-in: the same analysis automation writes one OBJ_lb_contract per reader, document and playbook (source request, naming the document and its version) with its review clause rows, the pane does not reopen them after a reload, and a document's delete takes them with it |
| legal-document.run-playbook.r.a-new-version-after-a-run | changed | part-4-requests/legal-document/run-playbook.md | target text kept; the code must follow it; why: request, t.36 |
| legal-document.run-playbook.r.one-run-at-a-time | changed | part-4-requests/legal-document/run-playbook.md | target text kept; the code must follow it; why: request, t.20 |
| legal-document.run-playbook.r.history | changed | part-4-requests/legal-document/run-playbook.md | target text kept; the code must follow it; why: request, t.37 |
| legal-document.apply-suggestion.r.apply-writes-into-the-live-document | changed | part-4-requests/legal-document/apply-suggestion.md | target text kept; the code must follow it; why: request, t.04, t.06, t.33, t.41; decided: dec.2026-11-10.apply-writes-into-the-live-document: yes, the same as the Word add-in, into the live document |
| legal-document.apply-suggestion.r.an-ask-card-applies-the-same-way | changed | part-4-requests/legal-document/apply-suggestion.md | target text kept; the code must follow it; why: request, t.29, t.17; decided: dec.2026-11-10.apply-writes-into-the-live-document: yes, the same as the Word add-in, into the live document |
| legal-document.apply-suggestion.r.the-comment-is-a-thread | changed | part-4-requests/legal-document/apply-suggestion.md | target text kept; the code must follow it; why: request, t.40 |
| legal-document.apply-suggestion.r.only-legal-applies | changed | part-4-requests/legal-document/apply-suggestion.md | target text kept; the code must follow it; why: request, t.10, t.14, t.16 |
| legal-document.apply-suggestion.r.a-changed-clause-is-refused | changed | part-4-requests/legal-document/apply-suggestion.md | target text kept; the code must follow it; why: request, t.15 |
| legal-document.apply-suggestion.r.a-read-only-document-is-refused | changed | part-4-requests/legal-document/apply-suggestion.md | target text kept; the code must follow it; why: request, t.11 |
| legal-document.apply-suggestion.r.an-older-version-takes-an-apply | changed | part-4-requests/legal-document/apply-suggestion.md | target text kept; the code must follow it; decided by Apoorva Ankit (dec.2026-11-10.no-apply-on-an-older-version-until-every-version-editable, merged from book PR #453); why: request, t.13, t.42 |
| legal-document.apply-suggestion.r.a-document-added-before-editing | changed | part-4-requests/legal-document/apply-suggestion.md | target text kept; the code must follow it; why: request, t.12 |
| legal-document.apply-suggestion.r.history | changed | part-4-requests/legal-document/apply-suggestion.md | target text kept; the code must follow it; why: request, t.18 |
| legal-document.undo-suggestion.r.undo-takes-the-apply-back | changed | part-4-requests/legal-document/undo-suggestion.md | target text kept; the code must follow it; why: request, t.06, t.34; decided: dec.2026-11-10.apply-writes-into-the-live-document: yes, the same as the Word add-in, into the live document |
| legal-document.undo-suggestion.r.only-legal-undoes | changed | part-4-requests/legal-document/undo-suggestion.md | target text kept; the code must follow it; why: request, t.10, t.16 |
| legal-document.undo-suggestion.r.a-changed-clause-is-not-undone | changed | part-4-requests/legal-document/undo-suggestion.md | target text kept; the code must follow it; why: request, t.15 |
| legal-document.refine-suggestion.r.edit-with-ai-rewrites-the-card | changed | part-4-requests/legal-document/refine-suggestion.md | target text kept; the code must follow it; why: request, t.24 |
| legal-document.refine-suggestion.r.only-legal-refines | changed | part-4-requests/legal-document/refine-suggestion.md | target text kept; the code must follow it; why: request, t.10, t.25 |
| legal-document.ask-in-pane.r.clavia-answers-from-the-document | changed | part-4-requests/legal-document/ask-in-pane.md | target text kept; the code must follow it; why: request, t.26, t.27 |
| legal-document.ask-in-pane.r.edits-come-as-clause-cards | changed | part-4-requests/legal-document/ask-in-pane.md | target text kept; the code must follow it; why: request, t.28, t.29, t.17 |
| legal-document.ask-in-pane.r.who-may-ask | changed | part-4-requests/legal-document/ask-in-pane.md | target text kept; the code must follow it; why: request, t.10 |
| legal-document.ask-in-pane.r.where-the-chat-is-kept | changed | part-4-requests/legal-document/ask-in-pane.md | target text kept; the code must follow it; why: request, t.30 |
| legal-document.ask-in-pane.r.the-tab-for-non-legal | changed | part-4-requests/legal-document/ask-in-pane.md | target text kept; the code must follow it; why: request, t.03, t.02 |
| legal-document.run-playbook | changed | part-4-requests/legal-document/run-playbook.md | target text kept; the code must follow it; why: request, t.01, t.07, t.04 |
| legal-document.apply-suggestion | changed | part-4-requests/legal-document/apply-suggestion.md | target text kept; the code must follow it; why: request, t.04, t.06, t.33 |
| legal-document.undo-suggestion | changed | part-4-requests/legal-document/undo-suggestion.md | target text kept; the code must follow it; why: request, t.06, t.34 |
| legal-document.refine-suggestion | changed | part-4-requests/legal-document/refine-suggestion.md | target text kept; the code must follow it; why: request, t.24 |
| legal-document.ask-in-pane | changed | part-4-requests/legal-document/ask-in-pane.md | target text kept; the code must follow it; why: request, t.02, t.26, t.27 |
| legal-document.run-playbook~legal-document.l.contract | changed | part-4-requests/legal-document/run-playbook.md | target text kept; the code must follow it; why: request, t.43, t.08; decided: dec.2026-11-10.a-run-is-stored-as-the-word-add-in-stores-it: as the Word add-in: the same analysis automation writes one OBJ_lb_contract per reader, document and playbook (source request, naming the document and its version) with its review clause rows, the pane does not reopen them after a reload, and a document's delete takes them with it |
| legal-document.apply-suggestion~legal-document.l.artifact | changed | part-4-requests/legal-document/apply-suggestion.md | target text kept; the code must follow it; why: request, t.41, t.04; decided: dec.2026-11-10.apply-writes-into-the-live-document: yes, the same as the Word add-in, into the live document |
| legal-document.undo-suggestion~legal-document.l.artifact | changed | part-4-requests/legal-document/undo-suggestion.md | target text kept; the code must follow it; why: request, t.41, t.06; decided: dec.2026-11-10.apply-writes-into-the-live-document: yes, the same as the Word add-in, into the live document |
| screen.request-doc-playbook | changed | screens/part-4-requests.md | target text kept; the code must follow it; why: request, t.01, t.05 |
| screen.request-doc-ask | changed | screens/part-4-requests.md | target text kept; the code must follow it; why: request, t.02, t.05 |
| screen.request-doc-playbook.run | changed | screens/part-4-requests.md | target text kept; the code must follow it; why: request, t.35, t.01 |
| screen.request-doc-playbook.rerun | changed | screens/part-4-requests.md | target text kept; the code must follow it; why: request, t.20, t.21 |
| screen.request-doc-playbook.apply | changed | screens/part-4-requests.md | target text kept; the code must follow it; why: request, t.33, t.42 |
| screen.request-doc-playbook.undo | changed | screens/part-4-requests.md | target text kept; the code must follow it; why: request, t.34 |
| screen.request-doc-playbook.edit-with-ai | changed | screens/part-4-requests.md | target text kept; the code must follow it; why: request, t.24 |
| screen.request-doc-ask.send | changed | screens/part-4-requests.md | target text kept; the code must follow it; why: request, t.26, t.02 |
| screen.request-doc-ask.card-apply | changed | screens/part-4-requests.md | target text kept; the code must follow it; why: request, t.28, t.29 |
| screen.request-doc-ask.card-undo | changed | screens/part-4-requests.md | target text kept; the code must follow it; why: request, t.29, t.06 |
| legal-document.run-playbook.k.deleted-link | changed | part-4-requests/legal-document/run-playbook.md | decided: dec.2026-11-10.a-run-is-stored-as-the-word-add-in-stores-it: as the Word add-in: the same analysis automation writes one OBJ_lb_contract per reader, document and playbook (source request, naming the document and its version) with its review clause rows, the pane does not reopen them after a reload, and a document's delete takes them with it; target text kept; the code must follow it; why: request, t.31 |

## 3. New and changed rows in full

```change
id: chg.2026-11-10.legal-document-doc-playbook-ask
why: build the Playbook and Ask Clavia tabs of a request document's side pane, as the book already says
decisions: [dec.2026-11-04.leaving-after-edits-asks-to-restart-an-approval, dec.2026-11-10.a-run-is-stored-as-the-word-add-in-stores-it, dec.2026-11-10.apply-writes-into-the-live-document]
added: []
changed: [legal-document.run-playbook.r.a-run-checks-the-document-as-word-does, legal-document.run-playbook.r.the-pane-shows-words-states, legal-document.run-playbook.r.the-risk-bar-counts-the-last-run, legal-document.run-playbook.r.only-legal-runs, legal-document.run-playbook.r.no-results-for-non-legal, legal-document.run-playbook.r.the-tab-for-non-legal, legal-document.run-playbook.r.the-keyboard-is-words, legal-document.run-playbook.r.the-list-lasts-for-the-pane, legal-document.run-playbook.r.where-a-run-is-kept, legal-document.run-playbook.r.a-new-version-after-a-run, legal-document.run-playbook.r.one-run-at-a-time, legal-document.run-playbook.r.history, legal-document.apply-suggestion.r.apply-writes-into-the-live-document, legal-document.apply-suggestion.r.an-ask-card-applies-the-same-way, legal-document.apply-suggestion.r.the-comment-is-a-thread, legal-document.apply-suggestion.r.only-legal-applies, legal-document.apply-suggestion.r.a-changed-clause-is-refused, legal-document.apply-suggestion.r.a-read-only-document-is-refused, legal-document.apply-suggestion.r.an-older-version-takes-an-apply, legal-document.apply-suggestion.r.a-document-added-before-editing, legal-document.apply-suggestion.r.history, legal-document.undo-suggestion.r.undo-takes-the-apply-back, legal-document.undo-suggestion.r.only-legal-undoes, legal-document.undo-suggestion.r.a-changed-clause-is-not-undone, legal-document.refine-suggestion.r.edit-with-ai-rewrites-the-card, legal-document.refine-suggestion.r.only-legal-refines, legal-document.ask-in-pane.r.clavia-answers-from-the-document, legal-document.ask-in-pane.r.edits-come-as-clause-cards, legal-document.ask-in-pane.r.who-may-ask, legal-document.ask-in-pane.r.where-the-chat-is-kept, legal-document.ask-in-pane.r.the-tab-for-non-legal, legal-document.run-playbook, legal-document.apply-suggestion, legal-document.undo-suggestion, legal-document.refine-suggestion, legal-document.ask-in-pane, legal-document.run-playbook~legal-document.l.contract, legal-document.apply-suggestion~legal-document.l.artifact, legal-document.undo-suggestion~legal-document.l.artifact, screen.request-doc-playbook, screen.request-doc-ask, screen.request-doc-playbook.run, screen.request-doc-playbook.rerun, screen.request-doc-playbook.apply, screen.request-doc-playbook.undo, screen.request-doc-playbook.edit-with-ai, screen.request-doc-ask.send, screen.request-doc-ask.card-apply, screen.request-doc-ask.card-undo, legal-document.run-playbook.k.deleted-link]
removed: []
```

```page
id: legal-document.run-playbook
thing: legal-document
verb: domain
touches: [legal-document.l.contract]
writes_fields: []
writes_history: []
edits_kinds: []
```

```page
id: legal-document.apply-suggestion
thing: legal-document
verb: domain
touches: [legal-document.l.artifact]
writes_fields: []
writes_history: []
edits_kinds: []
```

```page
id: legal-document.undo-suggestion
thing: legal-document
verb: domain
touches: [legal-document.l.artifact]
writes_fields: []
writes_history: []
edits_kinds: []
```

```page
id: legal-document.refine-suggestion
thing: legal-document
verb: domain
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
```

```page
id: legal-document.ask-in-pane
thing: legal-document
verb: domain
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
```

### part-4-requests/legal-document/run-playbook.md, 2. Rules

#### legal-document.run-playbook.r.a-run-checks-the-document-as-word-does · A run checks each clause and lists them worst first, as the Word add-in does
**When** a person who may run picks a playbook in the Playbook tab of a request document's side pane and presses Run, **the system shall** check the newest version of that document against the playbook, as the Word add-in's Playbook tab does: the clause list shows each clause's position, worst first, then the clauses missing from the document, then the ones the playbook does not cover, and each clause opens to its suggestion card.

#### legal-document.run-playbook.r.the-pane-shows-words-states · The pane's states are the Word add-in's
**While** a request document's Playbook tab is open, **the system shall** show the Word add-in's states and no others: before a run, the chosen playbook's clauses with the line "These are the playbook’s clauses. Run it to check your document against them." and Run; while a run goes, the list with a note at its foot that counts about how many clauses are done; after a run that failed, "Couldn't run the playbook" with the reason, Re-run playbook and Run another playbook; and a search or filter with nothing in it says so, with a way back to all clauses.

#### legal-document.run-playbook.r.the-risk-bar-counts-the-last-run · The risk bar counts the clauses of the run on show
**While** a run's list is on show, **the system shall** draw the risk bar as the Word add-in does: one part per position, each as wide as its share of the run's clauses with its count, pressing a part filters the list to that position and pressing it again shows all; while a run goes and nothing is scored yet, each position shows 0.

#### legal-document.run-playbook.r.only-legal-runs · Only the legal side runs a playbook on a request's document
**If** a person without the Legal or Admin app role asks to run a playbook on a request's document, **then the system shall** refuse it on the server for every call, not only by hiding Run, and run nothing.

#### legal-document.run-playbook.r.no-results-for-non-legal · A person who is not legal sees no playbook results
**If** a person without the Legal or Admin app role opens a request document's side pane, **then the system shall** show them no playbook result of that document, and the server **shall** refuse them any read of one.

#### legal-document.run-playbook.r.the-tab-for-non-legal · How the Playbook tab is drawn for a person who is not legal
**While** a person without the Legal or Admin app role has a request document's side pane open, **the system shall not** draw its Playbook tab, and **shall** show them no result of any run.

#### legal-document.run-playbook.r.the-keyboard-is-words · The keyboard ways of both tabs are the Word add-in's
**While** a request document's Playbook or Ask Clavia tab is open, **the system shall** offer the Word add-in's keyboard ways with no change: moving through the clause list, opening and closing the Apply menu and the sheets, and where focus goes back when one closes.

#### legal-document.run-playbook.r.the-list-lasts-for-the-pane · A run's list lasts while the pane does, as in Word
**When** a person leaves the Playbook tab and comes back, **the system shall** show the same run's list, with what they applied; **when** the page is reloaded, **the system shall** start the pane clean, as the Word add-in's pane does.

#### legal-document.run-playbook.r.where-a-run-is-kept · Where a run on a request's document is stored
**When** a run finishes, **the system shall** keep it as the Word add-in keeps one: the same analysis automation writes one `OBJ_lb_contract` per reader, document and playbook, its source the request, naming the document and the version it read, with its review clause rows, and a later run by the same reader of the same playbook on the same document updates that contract; the pane **shall not** reopen it after a reload; **when** the document is deleted, its runs' contracts and their review clause rows **shall** be deleted with it.

#### legal-document.run-playbook.r.a-new-version-after-a-run · What a new version does to a run on show
**When** a new version is added to a document whose Playbook tab shows a run, **the system shall** keep that run on show, as the Word add-in keeps its list while the document changes; a run still going **shall** finish on the version it read, and Re-run **shall** check the newest version.

#### legal-document.run-playbook.r.one-run-at-a-time · A second Run while one goes
**While** a run of a document is going in a person's pane, **the system shall** keep Run and Re-run off in that pane; another legal person's run of the same document **shall** be their own, and **shall not** touch this pane.

#### legal-document.run-playbook.r.history · What a run writes to the request's Activity
**When** a run finishes, **the system shall** write nothing to the request's Activity.

### part-4-requests/legal-document/run-playbook.md, 4. Ripple

| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-document.run-playbook~legal-document.l.contract | legal-document.l.contract | keep | a run does not write the document's contract column; the run's own OBJ_lb_contract names the document and the version it read (dec.2026-11-10.a-run-is-stored-as-the-word-add-in-stores-it) | legal-document.run-playbook.r.where-a-run-is-kept | decided | see legal-document.run-playbook.r.where-a-run-is-kept |

### part-4-requests/legal-document/run-playbook.md, 6. Other cases

| id | case | rule, example or reason |
|---|---|---|
| legal-document.run-playbook.k.deleted-link | deleted-link | legal-document.run-playbook.x.the-nda-is-deleted |

### part-4-requests/legal-document/apply-suggestion.md, 2. Rules

#### legal-document.apply-suggestion.r.apply-writes-into-the-live-document · Apply writes the picked wording into the document, as the Word add-in writes into Word
**When** a person who may apply picks a position on a card and presses Apply as tracked change, **the system shall** put the picked wording in place of the clause's words in the newest version's live doc as a tracked change in that person's name, with the time, and mark the card applied with Undo; **when** they pick Apply without tracking, **the system shall** put the words in plainly with no mark; **when** they pick Apply with comment, **the system shall** put them in as a tracked change and add their comment on those words.

#### legal-document.apply-suggestion.r.an-ask-card-applies-the-same-way · One of Clavia's clause cards applies the same way
**When** a person who may apply presses Apply on one of Clavia's clause cards in the Ask Clavia tab, **the system shall** apply its wording as legal-document.apply-suggestion.r.apply-writes-into-the-live-document says, and Clavia **shall** have written nothing into the document itself.

#### legal-document.apply-suggestion.r.the-comment-is-a-thread · The comment of Apply with comment is a comment thread on the new words
**When** a person applies with a comment, **the system shall** start a comment thread with their comment on the new words, in the document's Comments tab, the same as any comment a legal person starts there and read by the same people; Apply with comment **shall** be off until words are typed; **if** the comment cannot be saved after the words are in, the words **shall** stay and the card **shall** say the comment was not added.

#### legal-document.apply-suggestion.r.only-legal-applies · Only the legal side applies
**If** someone who is not on the legal side tries to apply a playbook suggestion or one of Clavia's clause cards, **then the system shall** refuse that call on the server, whatever the screen shows, and leave the document untouched.

#### legal-document.apply-suggestion.r.a-changed-clause-is-refused · A clause that changed since the card was made is not overwritten
**If** the clause's paragraph changed in the live doc after the run or Clavia read it (someone typed in it, accepted a change in it, or applied to it first), **then the system shall** refuse the apply with the Doc API's paragraph guard, overwrite nothing, and the card **shall** say the clause changed since and offer Re-run; a write that fails **shall** leave the card open with the reason, and the card's Apply menu **shall** be off while its write runs.

#### legal-document.apply-suggestion.r.a-read-only-document-is-refused · A document out for signature or signed cannot take an apply
**If** the document on show is out for signature or signed, **then the system shall** keep Apply off on every card, with the reason the page gives for typing into a locked document (legal-document.edit-in-place.r.a-read-only-document-says-why), and the server **shall** refuse an apply to it, leaving the document unchanged.

#### legal-document.apply-suggestion.r.an-older-version-takes-an-apply · An older version on show takes no apply, until every version is editable
**While** an older version of the document is on show, **the system shall** keep Apply off on every card, with the page's own older-version line "This is an older version. Go back to the latest to edit." (legal-document.edit-in-place.r.a-read-only-document-says-why), and **shall** write nothing to the document, until every version is editable (feat.every-version-editable, prd-work/pm/request-2026-11-10-every-version-editable.md). Going back to the latest version turns Apply on again. This replaces the older-version half of dec.2026-11-10.apply-only-on-older-versions (dec.2026-11-10.no-apply-on-an-older-version-until-every-version-editable). The rule's id is kept; its old title said an older version still takes an apply.

#### legal-document.apply-suggestion.r.a-document-added-before-editing · A document added before editing was ready takes no apply
**If** a card's Apply is pressed, or called straight on the server, for a document that came in before editing was ready, **then the system shall** keep Apply off on every card with that document's own read-only line (legal-document.edit-in-place.r.a-read-only-document-says-why), and the server **shall** refuse the apply and leave the document as it was.

#### legal-document.apply-suggestion.r.history · What an apply writes to the request's Activity
**When** an apply lands, **the system shall** write to the request's Activity what typing into the document writes, one line per burst naming the editor (legal-document.edit-in-place.r.each-save-records-its-editor), and **shall not** copy any of the clause's words into it.

### part-4-requests/legal-document/apply-suggestion.md, 4. Ripple

| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-document.apply-suggestion~legal-document.l.artifact | legal-document.l.artifact | keep | the platform doc keeps its id and gains the applied words, tracked or plain, at a higher revision; no version is added (dec.2026-11-10.apply-writes-into-the-live-document) | legal-document.apply-suggestion.r.apply-writes-into-the-live-document | decided | see legal-document.apply-suggestion.r.apply-writes-into-the-live-document |

### part-4-requests/legal-document/undo-suggestion.md, 2. Rules

#### legal-document.undo-suggestion.r.undo-takes-the-apply-back · Undo puts the clause back as it was before the apply
**When** a person who may apply presses Undo on an applied card, **the system shall** take that apply back out of the newest version's live doc (the tracked change, the plain words or the words and their comment, whichever it wrote), put the clause's words back as they were before it, and show the card open again, as the Word add-in's Undo does.

#### legal-document.undo-suggestion.r.only-legal-undoes · Only the legal side undoes
**If** a person without the Legal or Admin app role asks to undo an apply, **then the system shall** refuse it on the server for every call, and the document **shall** stay as it is.

#### legal-document.undo-suggestion.r.a-changed-clause-is-not-undone · Words changed since the apply are not overwritten by Undo
**If** the applied words changed after the apply (someone typed in them, or accepted or rejected the tracked change), **then the system shall** refuse the undo with the Doc API's paragraph guard, overwrite nothing, and the card **shall** say the clause changed since and offer Re-run.

### part-4-requests/legal-document/undo-suggestion.md, 4. Ripple

| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-document.undo-suggestion~legal-document.l.artifact | legal-document.l.artifact | keep | the platform doc keeps its id and loses the applied words at a higher revision; no version is added (dec.2026-11-10.apply-writes-into-the-live-document) | legal-document.undo-suggestion.r.undo-takes-the-apply-back | decided | see legal-document.undo-suggestion.r.undo-takes-the-apply-back |

### part-4-requests/legal-document/refine-suggestion.md, 2. Rules

#### legal-document.refine-suggestion.r.edit-with-ai-rewrites-the-card · Edit with AI rewrites the card's wording and writes nothing into the document
**When** a person who may apply presses Edit with AI on a card, types what they want and sends it, **the system shall** ask Clavia for new wording for that clause's picked position and show it on the card in place of the old wording, as the Word add-in does, and **shall not** write it into the document; **if** Clavia cannot answer, **then** the card **shall** keep its wording and say "Edit with AI did not work. Try again."

#### legal-document.refine-suggestion.r.only-legal-refines · Only the legal side uses Edit with AI
**If** Edit with AI is called on a request's document by someone off the legal side, **then the system shall** refuse the call on the server, so the card gets no new wording.

### part-4-requests/legal-document/ask-in-pane.md, 2. Rules

#### legal-document.ask-in-pane.r.clavia-answers-from-the-document · Clavia reads the document and answers quoting it
**When** a person who may ask sends a question in the Ask Clavia tab of a request document's side pane, **the system shall** send it to Clavia, the `clavia_agent` agent, with tools that read this document's newest version and nothing else; Clavia **shall** answer quoting the document's words.

#### legal-document.ask-in-pane.r.edits-come-as-clause-cards · Clavia's edits come as clause cards the person applies
**When** Clavia, asked in the Ask Clavia tab, proposes a change to the document, **the system shall** show it as a clause card in the chat, as the Word add-in's Ask tab draws one, with the clause, what is wrong with it and the wordings on offer, and Apply; Clavia **shall not** write into the document itself.

#### legal-document.ask-in-pane.r.who-may-ask · Who may ask Clavia in a document's side pane
**If** a person without the Legal or Admin app role sends a question in the Ask Clavia tab of a request document's side pane, or calls the server straight, **then the system shall** refuse it on the server for every call, and Clavia **shall** read nothing of the document.

#### legal-document.ask-in-pane.r.where-the-chat-is-kept · Where a chat from a document is kept, and whether History lists it
**When** a chat in a document's Ask Clavia tab has a turn, **the system shall** keep it for the person who had it, reopen it only in that document's Ask Clavia tab, and **shall not** list it in the app's History.

#### legal-document.ask-in-pane.r.the-tab-for-non-legal · What the Ask Clavia tab does for a person who is not legal
**While** a person without the Legal or Admin app role has a request document's side pane open, **the system shall** draw its Ask Clavia tab turned off, with a line saying only the legal team asks Clavia about a document, and **shall** let them ask nothing.

### screens/part-4-requests.md, Screens

| id | screen | where | source |
|---|---|---|---|
| screen.request-doc-playbook | Playbook tab of a request document's side pane | target, no code yet: the first of the tabs at the foot of the side pane beside a document on the request page's Documents tab, where the comments are; on the Documents tab only (feat.request-doc-playbook-ask.scope.other-places). Today the tab is drawn turned off | fe:clavia/intake/CommentsPane.tsx "The three tabs under a document's side pane: Playbook, Ask Clavia, Comments" · proto:src/modules-work.js "[['playbook', 'Playbook'], ['ask', 'Ask Clavia'], ['comments', 'Comments']]" |
| screen.request-doc-ask | Ask Clavia tab of a request document's side pane | target, no code yet: the second of the tabs at the foot of the same side pane; on the Documents tab only. Today the tab is drawn turned off | fe:clavia/intake/CommentsPane.tsx "The three tabs under a document's side pane: Playbook, Ask Clavia, Comments" · proto:src/review.js "['playbook', 'Playbook'], ['ask', 'Ask Clavia']" |

### screens/part-4-requests.md, Controls

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.request-doc-playbook.run | Run | target, no code yet: beside the line These are the playbook’s clauses. Run it to check your document against them. | legal-document.run-playbook | actor.lawyer, actor.legal-admin | fe:word/review/PlaybookReviewScreen.tsx "These are the playbook’s clauses. Run it to check your document against them." |
| screen.request-doc-playbook.rerun | Re-run playbook, and Re-run in the tab's head | target, no code yet: the head of the Playbook tab, and under Couldn't run the playbook | legal-document.run-playbook | actor.lawyer, actor.legal-admin | fe:word/review/PlaybookReviewScreen.tsx "label: 'Re-run playbook'" |
| screen.request-doc-playbook.apply | Apply as tracked change, with a menu of Apply as tracked change, Apply without tracking and Apply with comment | target, no code yet: the foot of a suggestion card | legal-document.apply-suggestion | actor.lawyer, actor.legal-admin | fe:word/review/labels.ts "tracked: 'Apply as tracked change'," |
| screen.request-doc-playbook.undo | Undo | target, no code yet: on a card once it is applied | legal-document.undo-suggestion | actor.lawyer, actor.legal-admin | pm:request-2026-11-10-doc-playbook-ask.md "Apply with comment, Undo" |
| screen.request-doc-playbook.edit-with-ai | Edit with AI | target, no code yet: on a suggestion card | legal-document.refine-suggestion | actor.lawyer, actor.legal-admin | proto:src/review.js "el('span', null, 'Edit with AI')" |
| screen.request-doc-ask.send | the composer, sent with Send or Enter | target, no code yet: the foot of the Ask Clavia tab | legal-document.ask-in-pane | actor.lawyer, actor.legal-admin | proto:src/review.js "placeholder: 'Ask, or type / for skills'" |
| screen.request-doc-ask.card-apply | Apply, with the same menu as a suggestion card | target, no code yet: the foot of one of Clavia's clause cards in the chat | legal-document.apply-suggestion | actor.lawyer, actor.legal-admin | fe:word/ask/clauseCard/ClauseCard.tsx "the reasoning folded under the foot's" |
| screen.request-doc-ask.card-undo | Undo | target, no code yet: on a clause card once it is applied | legal-document.undo-suggestion | actor.lawyer, actor.legal-admin | fe:word/ask/clauseCard/ClauseCard.tsx "Applied and dismissed collapse the card" |
