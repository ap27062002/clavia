---
id: legal-document.run-playbook
kind: action
thing: legal-document
verb: domain
title: Run a playbook on a request's document from its side pane
feature: feat.request-doc-playbook-ask.scope.playbook-tab
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.request-doc-playbook.run, screen.request-doc-playbook.rerun]
started_by: []
touches: [legal-document.l.contract]
writes_fields: []
writes_history: []
edits_kinds: []
reads: [obj-lb-playbook]
ours: no-code-yet
status: draft
old_ids: []
---

# Run a playbook on a request's document from its side pane

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-document-run-playbook.md](../../answers/legal-document-run-playbook.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
On a request's Documents tab, a person opens the Playbook tab of the open document's side pane, picks one of the playbooks they may see, and runs it. Clavia checks each clause of the document against that playbook and the pane lists the clauses worst first, each with a suggestion card (legal-document.apply-suggestion). It is the Word add-in's Playbook tab, drawn on the request page (pm:request-2026-11-10-doc-playbook-ask.md "It is the same UI as the Word add-in's Playbook and Ask tabs.").

The code does not do this yet. Today the pane draws the Playbook tab turned off, with the reason fe:clavia/intake/CommentsPane.tsx "Playbook runs the Word add-in's Playbook review on the document". The Word add-in runs the same check through `LB | review.analyse_document`, which writes one `OBJ_lb_contract` and its `OBJ_lb_contract_review_clause` rows (fe:data/wordPlaybooks.ts "finds or makes the reader's OBJ_lb_contract for this document"); a run on a request's document is kept the same way (dec.2026-11-10.a-run-is-stored-as-the-word-add-in-stores-it). Apoorva Ankit answered on Atlas LB-542 on 2026-11-10: the Word add-in's Playbook tab is the reference, its states and behaviour with no change, the prototype only for the look (dec.2026-11-10.the-word-add-in-is-the-reference); only the legal side runs, checked on the server (dec.2026-11-10.only-legal-runs-and-applies-playbooks); and a person who is not legal sees no results (dec.2026-11-10.non-legal-sees-no-playbook-results). His second round the same day (comment e_6af2ef89fca19c09b4bf55d3) settles the rest of this page: a run is stored as the Word add-in stores one, and a document's delete takes it (dec.2026-11-10.a-run-is-stored-as-the-word-add-in-stores-it); a person who is not legal gets no Playbook tab (dec.2026-11-10.no-playbook-tab-for-non-legal); a new version keeps the run on show (dec.2026-11-10.a-new-version-keeps-the-run-on-show); Run is off in a pane while its run goes (dec.2026-11-10.one-run-at-a-time-in-a-pane); and a run writes no Activity line (dec.2026-11-10.a-run-writes-no-activity-line).

**Since LB-551 the pane is built on the request page** (fe:clavia/intake/RequestPage.tsx "<DocPlaybook doc={paneDoc ?? doc} request={r} pageRef={pageRef} at={at} />"), so the sentence above that the code does not do this yet is out of date, and this page's `ours: no-code-yet` mark with it; that is LB-551's to settle, not this change's. Before LB-561 the pane always read the newest version, and wrote only while the newest was on show. Built in code on feat/lb-561-every-version-editable, not yet proven: the pane works on the version on show, through that version's own doc (fe:clavia/intake/DocPlaybook.tsx "the version on show and its own doc"), as every version editable wants (dec.2026-11-10.the-side-pane-works-on-the-version-on-show).

## 2. Rules

#### legal-document.run-playbook.r.a-run-checks-the-document-as-word-does · A run checks each clause and lists them worst first, as the Word add-in does
**When** a person who may run picks a playbook in the Playbook tab of a request document's side pane and presses Run, **the system shall** check the version of that document on show against the playbook (the newest, or an older one the person went back to, dec.2026-11-10.the-side-pane-works-on-the-version-on-show; an older one is not built yet, legal-document.run-playbook §1), as the Word add-in's Playbook tab does: the clause list shows each clause's position, worst first, then the clauses missing from the document, then the ones the playbook does not cover, and each clause opens to its suggestion card.

```rule
id: legal-document.run-playbook.r.a-run-checks-the-document-as-word-does
ears: event
uses: [legal-document.f.versions, legal-document.f.artifact-id]
cases: []
states: [legal-document.s.live]
status: decided
decision: dec.2026-11-10.the-word-add-in-is-the-reference
questions: [q.legal-document-run-playbook-same-as-word]
examples: [legal-document.run-playbook.x.ana-runs-the-nda-playbook]
proofs: []
sources:
  - pm:request-2026-11-10-doc-playbook-ask.md "Playbook runs a playbook analysis on the request's live document"
  - fe:review/logic/clauseSections.ts "worst first: the red lines are what stop a contract being signed"
  - proto:src/review.js "'Reading clauses and tracked changes', 'Picking the playbook', 'Checking each clause against the playbook'"
  - pm:answers.md "the same features exactly as in word add - in with the same states etc and behavior , no change"
  - pm:answers.md "a run, Apply and Undo work on the version on show"
```

#### legal-document.run-playbook.r.the-pane-shows-words-states · The pane's states are the Word add-in's
**While** a request document's Playbook tab is open, **the system shall** show the Word add-in's states and no others: before a run, the playbooks this person may see, each row with Run, which starts that playbook's run at once with no step before it (dec.2026-11-29.playbook-tab-runs-from-the-row); while a run goes, the list with a note at its foot that counts how many of the playbook's clauses have finished their run, never going down and never more than the total; after a run that failed, "Couldn't run the playbook" with the reason, Re-run playbook and Run another playbook; and a search or filter with nothing in it says so, with a way back to all clauses.

```rule
id: legal-document.run-playbook.r.the-pane-shows-words-states
ears: state
uses: []
cases: [outside]
states: [legal-document.s.live]
status: decided
decision: dec.2026-11-10.the-word-add-in-is-the-reference
questions: [q.legal-document-run-playbook-same-as-word]
examples: [legal-document.run-playbook.x.a-run-that-fails, legal-document.run-playbook.x.before-the-first-run]
proofs: []
sources:
  - pm:request-2026-11-10-doc-playbook-ask.md "states and versions as the Clavia prototype"
  - fe:review/PlaybookReviewScreen.tsx "Couldn't run the playbook"
  - fe:review/parts/RunStatusBar.tsx "many of the playbook's clauses have finished their run"
  - pm:answers.md "the same features exactly as in word add - in with the same states etc and behavior , no change"
```

#### legal-document.run-playbook.r.the-risk-bar-counts-the-last-run · The risk bar counts the clauses of the run on show
**While** a run's list is on show, **the system shall** draw the risk bar as the Word add-in does: one part per position, each as wide as its share of the run's clauses with its count, pressing a part filters the list to that position and pressing it again shows all; while a run goes and nothing is scored yet, each position shows 0.

```rule
id: legal-document.run-playbook.r.the-risk-bar-counts-the-last-run
ears: state
uses: []
cases: []
states: []
status: decided
decision: dec.2026-11-10.the-word-add-in-is-the-reference
questions: [q.legal-document-run-playbook-same-as-word]
examples: [legal-document.run-playbook.x.ana-runs-the-nda-playbook]
proofs: []
sources:
  - pm:request-2026-11-10-doc-playbook-ask.md "a risk bar, a filter and search"
  - fe:review/parts/RiskBar.tsx "part filters the list to its position; pressing it again shows all."
  - pm:answers.md "the same features exactly as in word add - in with the same states etc and behavior , no change"
```

#### legal-document.run-playbook.r.only-legal-runs · Only the legal side runs a playbook on a request's document
**If** a person without the Legal access role asks to run a playbook on a request's document, **then the system shall** refuse it on the server for every call, not only by hiding Run, and run nothing.

```rule
id: legal-document.run-playbook.r.only-legal-runs
ears: unwanted
uses: []
cases: [who-may]
states: []
status: decided
decision: dec.2026-11-10.only-legal-runs-and-applies-playbooks
questions: [q.legal-document-playbook-who-may-run-and-apply]
examples: [legal-document.run-playbook.x.priya-cannot-run]
proofs: []
sources:
  - fe:data/liveDoc.ts "if (!g.legal) return 'Only the legal team edits this document.'"
  - pm:answers.md "the legal side only (the Legal or Admin app role), checked on the server for every call"
  - pm:request-2026-11-19-side-and-level-access.md "So now I would like to get this implemented um, everywhere in the complete application."
```

#### legal-document.run-playbook.r.no-results-for-non-legal · A person who is not legal sees no playbook results
**If** anyone off the Legal side opens a request document's side pane, **then the system shall** show them no playbook result of that document, and the server **shall** refuse them any read of one.

```rule
id: legal-document.run-playbook.r.no-results-for-non-legal
ears: unwanted
uses: []
cases: [who-may]
states: []
status: decided
decision: dec.2026-11-10.non-legal-sees-no-playbook-results
questions: [q.legal-document-playbook-others-see-results]
examples: [legal-document.run-playbook.x.priya-sees-no-results]
proofs: []
sources:
  - pm:answers.md "no: a person who is not legal sees no playbook results at all"
  - pm:request-2026-11-19-side-and-level-access.md "So now I would like to get this implemented um, everywhere in the complete application."
```

#### legal-document.run-playbook.r.the-tab-for-non-legal · How the Playbook tab is drawn for a person who is not legal
**While** a person outside Legal has a request document's side pane open, **the system shall not** draw its Playbook tab, and **shall** show them no result of any run.

```rule
id: legal-document.run-playbook.r.the-tab-for-non-legal
ears: state
uses: []
cases: [who-may]
states: []
status: decided
decision: dec.2026-11-10.no-playbook-tab-for-non-legal
questions: [q.legal-document-run-playbook-tab-for-non-legal]
examples: [legal-document.run-playbook.x.priya-opens-the-pane]
proofs: []
sources:
  - pm:answers.md "no: a person who is not legal sees no playbook results at all"
  - pm:answers.md "for a person who is not legal the pane shows Ask Clavia and Comments only"
  - pm:request-2026-11-19-side-and-level-access.md "So now I would like to get this implemented um, everywhere in the complete application."
```

#### legal-document.run-playbook.r.the-keyboard-is-words · The keyboard ways of both tabs are the Word add-in's
**While** a request document's Playbook or Ask Clavia tab is open, **the system shall** offer the Word add-in's keyboard ways with no change: moving through the clause list, opening and closing the Apply menu and the sheets, and where focus goes back when one closes.

```rule
id: legal-document.run-playbook.r.the-keyboard-is-words
ears: state
uses: []
cases: []
states: [legal-document.s.live]
status: decided
decision: dec.2026-11-10.the-word-add-in-is-the-reference
questions: [q.legal-document-run-playbook-same-as-word]
examples: [legal-document.run-playbook.x.ana-uses-the-keyboard]
proofs: []
sources:
  - pm:answers.md "the same features exactly as in word add - in with the same states etc and behavior , no change"
```

#### legal-document.run-playbook.r.the-list-lasts-for-the-pane · A run's list lasts while the pane does, as in Word
**When** a person leaves the Playbook tab and comes back, **the system shall** show the same run's list, with what they applied; **when** the page is reloaded, **the system shall** start the pane clean, as the Word add-in's pane does.

```rule
id: legal-document.run-playbook.r.the-list-lasts-for-the-pane
ears: event
uses: []
cases: [time]
states: []
status: decided
decision: dec.2026-11-10.the-word-add-in-is-the-reference
questions: [q.legal-document-run-playbook-same-as-word]
examples: [legal-document.run-playbook.x.ana-reloads]
proofs: []
sources:
  - fe:review/session/store.ts "Nothing is saved: reloading the pane starts clean."
  - pm:answers.md "the same features exactly as in word add - in with the same states etc and behavior , no change"
```

#### legal-document.run-playbook.r.where-a-run-is-kept · Where a run on a request's document is stored
**When** a run finishes, **the system shall** keep it as the Word add-in keeps one: the same analysis automation writes one `OBJ_lb_contract` per reader, document and playbook, its source the request, naming the document and the version it read, with its review clause rows, and a later run by the same reader of the same playbook on the same document updates that contract; the pane **shall not** reopen it after a reload; **when** the document is deleted, its runs' contracts and their review clause rows **shall** be deleted with it.

```rule
id: legal-document.run-playbook.r.where-a-run-is-kept
ears: event
uses: [legal-document.f.contract-id]
cases: [part-done, call-fails]
states: []
status: decided
decision: dec.2026-11-10.a-run-is-stored-as-the-word-add-in-stores-it
questions: [q.legal-document-run-playbook-where-a-run-is-kept]
examples: [legal-document.run-playbook.x.ana-runs-the-nda-playbook, legal-document.run-playbook.x.the-nda-is-deleted]
proofs: []
sources:
  - fe:data/wordPlaybooks.ts "The automation keeps one contract per (reader, source 'word', document, playbook) and updates"
  - be:entities/WORKFLOW_DEFINITION/6ae6c2536c50a7193c1c20dc_58.json "LB-1180 (legal-document.run-playbook.r.where-a-run-is-kept): one contract per reader, document and playbook, so the new key comes from those, never the run"
  - be:entities/WORKFLOW_DEFINITION/6ae6c2536c50a7193c1c20dc_58.json "LB-1180: a second run at the same moment lands on the same row"
  - be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_34.json "LB-1178 (legal-document.run-playbook.r.where-a-run-is-kept): the document's runs, kept as contracts naming it"
  - be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_34.json "LB-1178: this run's review clause rows"
  - be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_34.json "LB-1178: then the runs' contracts"
  - pm:answers.md "the same analysis automation writes one OBJ_lb_contract per reader, document and playbook (source request, naming the document and its version) with its review clause rows; the pane does not reopen them after a reload, and a document's delete takes them with it"
```

#### legal-document.run-playbook.r.a-new-version-after-a-run · What a new version does to a run on show
**When** a new version is added to a document whose Playbook tab shows a run, **the system shall** keep that run on show, as the Word add-in keeps its list while the document changes; a run still going **shall** finish on the version it read, and Re-run **shall** check the version on show (dec.2026-11-10.the-side-pane-works-on-the-version-on-show), which is the newest unless the person went back to an older one. Re-run on an older version is not built yet.

```rule
id: legal-document.run-playbook.r.a-new-version-after-a-run
ears: event
uses: [legal-document.f.versions]
cases: [changed-while-open]
states: [legal-document.s.live]
status: decided
decision: dec.2026-11-10.a-new-version-keeps-the-run-on-show
questions: [q.legal-document-run-playbook-a-new-version]
examples: [legal-document.run-playbook.x.a-new-version-lands]
proofs: []
sources:
  - pm:answers.md "the run stays on show, as the Word add-in keeps its list while the document changes; a run going finishes on the version it read, and Re-run checks the newest version"
  - pm:answers.md "a run, Apply and Undo work on the version on show"
```

#### legal-document.run-playbook.r.switching-the-version-on-show · What the Playbook tab shows when the person switches versions
**When** the person switches the document pane to another version while the Playbook tab shows a run, **the system shall** show the last run of the version now on show in this pane, or the empty tab with Run when that version has none; a run still going **shall** finish on the version it read and show when that version is on show; and a card **shall** always apply into the version its run read, which is the version on show, and its Undo **shall** take the apply out of that same version. Not built yet.

```rule
id: legal-document.run-playbook.r.switching-the-version-on-show
ears: event
uses: [legal-document.f.versions]
cases: [changed-while-open]
states: [legal-document.s.live]
level: edge
status: decided
decision: dec.2026-11-11.a-version-switch-shows-that-versions-run
questions: [q.legal-document-run-playbook-switching-versions]
examples: [legal-document.run-playbook.x.ana-goes-back-to-v1]
proofs: []
sources:
  - pm:answers.md "a run, Apply and Undo work on the version on show"
```

#### legal-document.run-playbook.r.one-run-at-a-time · A second Run while one goes
**While** a run of a document is going in a person's pane, **the system shall** keep Run and Re-run off in that pane; another legal person's run of the same document **shall** be their own, and **shall not** touch this pane.

```rule
id: legal-document.run-playbook.r.one-run-at-a-time
ears: state
uses: []
cases: [same-time, input-while-busy]
states: []
level: edge
status: decided
decision: dec.2026-11-10.one-run-at-a-time-in-a-pane
questions: [q.legal-document-run-playbook-two-at-once]
examples: [legal-document.run-playbook.x.ben-runs-while-ana-does]
proofs: []
sources:
  - pm:request-2026-11-10-doc-playbook-ask.md "pick a playbook, run it, see progress"
  - pm:answers.md "in the same pane Run and Re-run are off while a run goes; another person's run is their own and does not touch this pane"
```

#### legal-document.run-playbook.r.history · What a run writes to the request's Activity
**When** a run finishes, **the system shall** write nothing to the request's Activity.

```rule
id: legal-document.run-playbook.r.history
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-11-10.a-run-writes-no-activity-line
questions: [q.legal-document-playbook-history]
examples: [legal-document.run-playbook.x.ana-runs-the-nda-playbook]
proofs: []
sources:
  - pm:answers.md "a run writes nothing; an apply or an undo is an edit of the document and writes what typing writes, one Activity line per burst naming the editor, with no clause words copied"
```

#### legal-document.run-playbook.r.a-clause-shows-its-section-number · Each clause in the review list shows its section number
**While** a run's list is on show, **the system shall** show before each clause's title the section number the document shows for that clause (for example 9.2), as Word numbers it or as it is typed at the start of the clause or of its heading; a clause with no wording of its own, because the document holds it in more than one place (for example 8.3 and 8.5, with another clause between), **shall** show each of its places' numbers once, in document order, joined by ", " (for example "8.3, 8.5"), read from the quoted words its reasons keep (kept only when word for word in the document); a clause missing from the document altogether, or one whose place cannot be found this way either, **shall** show no number. In a request document's side pane no number shows until the live doc carries Word's numbering (f.2026-11-06-the-live-doc-drops-numbering-and-tracked-changes). For now only the review list shows it, not Clavia's chat replies.

```rule
id: legal-document.run-playbook.r.a-clause-shows-its-section-number
ears: state
uses: []
cases: []
states: []
status: unknown
decision: none
questions: [q.legal-document-run-playbook-section-number, q.legal-document-split-clause-section-number]
examples: [legal-document.run-playbook.x.ana-sees-section-numbers, legal-document.run-playbook.x.a-split-clause-shows-each-section]
proofs: []
sources:
  - pm:answers.md "Section numbers should always be included in the summary"
  - pm:answers.md "before the clause title, missing clause should show no numbers"
```

#### legal-document.run-playbook.r.a-run-names-a-place-for-each-missing-clause · A run names the place where each missing clause fits
**When** a run finds a playbook clause missing from the document, **the system shall** name with it the place in the document where it fits best, as the clause it goes after, by that clause's section number and title, and keep that place with the run's other results for the clause, so a pane opened later shows it too; **if** no place fits, the run **shall** say none, and the clause goes at the end of the document (legal-document.apply-suggestion.r.where-a-missing-clause-goes). Not built: the run's analysis, which the agent team owns, names no place today.

```rule
id: legal-document.run-playbook.r.a-run-names-a-place-for-each-missing-clause
ears: event
uses: []
cases: []
states: []
level: main
feature: feat.request-doc-playbook-ask.scope.missing-clause-card
status: decided
decision: dec.2026-11-14.a-missing-clause-goes-where-the-run-places-it
questions: [q.legal-document-missing-clause-place]
examples: [legal-document.run-playbook.x.the-run-names-the-place]
proofs: []
sources:
  - pm:request-2026-11-13-missing-clause-suggestions.md "**An insertion location** (where and how to implement it into the document)."
  - fe:review/types.ts "the playbook has this clause and the document does not"
  - pm:answers.md "Clavia's run names the place after a named section and the card shows it"
```

#### legal-document.run-playbook.r.an-inserted-clause-stays-under-missing · An inserted clause stays under Missing until the next run
**While** a missing clause stands inserted and no run has checked it since, **the system shall** keep its row under Missing from this document, marked added, with Undo, and the risk bar's counts **shall** not change; the next run **shall** check the clause like any other and list it by its position, with its section number (legal-document.run-playbook.r.a-clause-shows-its-section-number).

```rule
id: legal-document.run-playbook.r.an-inserted-clause-stays-under-missing
ears: state
uses: []
cases: []
states: []
level: edge
feature: feat.request-doc-playbook-ask.scope.missing-clause-card
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-document-missing-clause-after-insert]
examples: [legal-document.run-playbook.x.an-inserted-clause-after-a-rerun]
proofs: []
sources:
  - pm:request-2026-11-13-missing-clause-suggestions.md "We want suggestion card for these too based on playbook's starting position and fallbacks."
  - fe:review/labels.ts "export const MISSING_SECTION_LABEL = 'Missing from this document'"
  - pm:answers.md "after an insert the row stays under Missing from this document"
```

#### legal-document.run-playbook.r.a-playbook-put-away-is-refused · A playbook put away between the pick and Run is refused in plain words
**If** the playbook a person picked is put away (archived) before they press Run, **then the system shall** refuse the run on the server, write nothing, and give the reason "Refused: this playbook was put away, so it cannot run. Nothing was written.", with no playbook key in the words; the run stops the way every automation stops, and the pane shows that reason in its failed state (legal-document.run-playbook.r.the-pane-shows-words-states).

```rule
id: legal-document.run-playbook.r.a-playbook-put-away-is-refused
ears: unwanted
uses: []
cases: [deleted-link]
states: []
status: decided
decision: dec.2026-11-29.a-run-on-a-playbook-put-away-is-refused
questions: []
examples: [legal-document.run-playbook.x.the-playbook-is-put-away-before-run]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6ae6c2536c50a7193c1c20dc_58.json "Refused: this playbook was put away, so it cannot run. Nothing was written."
  - fe:data/callable.ts "export const REFUSED_PREFIX = 'Refused:'"
```

## 3. Examples

```example
id: legal-document.run-playbook.x.ana-runs-the-nda-playbook
rules: [legal-document.run-playbook.r.a-run-checks-the-document-as-word-does, legal-document.run-playbook.r.the-risk-bar-counts-the-last-run, legal-document.run-playbook.r.where-a-run-is-kept, legal-document.run-playbook.r.history]
case: n/a: the main path, not a case
states: [legal-document.s.live]
given:
  - RQ-1750 has the Northwind NDA at v2; Ana holds the Legal access role; the NDA playbook is live and Ana may see it
when: Ana opens the NDA's Playbook tab, picks the NDA playbook and presses Run
then:
  - a note at the foot of the list counts the clauses done while the run goes
  - the list shows the NDA's clauses worst first, then those missing, then those the playbook does not cover, and the risk bar counts each position
  - read back: Ana goes to the Comments tab and back to Playbook, and the same list is there
  - read back: one OBJ_lb_contract for Ana, the Northwind NDA and the NDA playbook names v2, with a review clause row per clause, and the request's Activity has no line for the run
proof: none
```

```example
id: legal-document.run-playbook.x.before-the-first-run
rules: [legal-document.run-playbook.r.the-pane-shows-words-states]
case: n/a: the main path, not a case
states: [legal-document.s.live]
given:
  - nobody has run a playbook on the Northwind NDA in Ana's pane
when: Ana picks the NDA playbook's row in the Playbook tab
then:
  - the pane lists the playbooks Ana may see, the NDA playbook's row among them with Run, and no step or line before Run asks her to run it
  - read back: nothing is written until Ana presses Run on the row
proof: none
```

```example
id: legal-document.run-playbook.x.a-run-that-fails
rules: [legal-document.run-playbook.r.the-pane-shows-words-states]
case: outside
states: [legal-document.s.live]
given:
  - the analysis does not finish in time
when: Ana runs the NDA playbook on the Northwind NDA
then:
  - the pane says "Couldn't run the playbook" with the reason, Re-run playbook and Run another playbook
  - read back: Re-run playbook runs the same playbook again
proof: none
```

```example
id: legal-document.run-playbook.x.priya-cannot-run
rules: [legal-document.run-playbook.r.only-legal-runs]
case: who-may
states: [legal-document.s.live]
given:
  - Priya created RQ-1750 and is a Non-Legal Admin: the Non-Legal access role and the Admin level role
when: a call to run the NDA playbook on the Northwind NDA is made as Priya, from the screen or straight to the server
then:
  - it is refused and nothing runs
proof: none
```

```example
id: legal-document.run-playbook.x.priya-sees-no-results
rules: [legal-document.run-playbook.r.no-results-for-non-legal]
case: who-may
states: [legal-document.s.live]
given:
  - Ana ran the NDA playbook on the Northwind NDA; Priya created RQ-1750 and is not legal
when: Priya opens the Northwind NDA on RQ-1750's Documents tab
then:
  - Priya sees no clause list, no risk bar and no suggestion card of Ana's run
proof: none
```

```example
id: legal-document.run-playbook.x.priya-opens-the-pane
rules: [legal-document.run-playbook.r.the-tab-for-non-legal]
case: who-may
states: [legal-document.s.live]
given:
  - Ana ran the NDA playbook on the Northwind NDA; Priya created RQ-1750 and is not legal
when: Priya opens the Northwind NDA's side pane on RQ-1750's Documents tab
then:
  - the pane has no Playbook tab, and shows nothing of Ana's run
proof: none
```

```example
id: legal-document.run-playbook.x.the-nda-is-deleted
rules: [legal-document.run-playbook.r.where-a-run-is-kept]
case: deleted-link
states: [legal-document.s.live]
given:
  - Ana ran the NDA playbook on the Northwind NDA, so one OBJ_lb_contract with its review clause rows names it
when: Ben deletes the Northwind NDA from RQ-1750
then:
  - the contract of Ana's run and its review clause rows are deleted with the document
  - read back: no OBJ_lb_contract names the Northwind NDA
proof: none
```

```example
id: legal-document.run-playbook.x.ana-uses-the-keyboard
rules: [legal-document.run-playbook.r.the-keyboard-is-words]
case: n/a: the main path, not a case
states: [legal-document.s.live]
given:
  - Ana ran the NDA playbook on the Northwind NDA
when: Ana moves through the clause list, opens a card's Apply menu and closes it, using the keyboard only
then:
  - each key does what it does in the Word add-in's Playbook tab, and focus goes back where the Word add-in puts it
proof: none
```

```example
id: legal-document.run-playbook.x.ana-reloads
rules: [legal-document.run-playbook.r.the-list-lasts-for-the-pane]
case: time
states: [legal-document.s.live]
given:
  - Ana ran the NDA playbook and applied one card
when: Ana reloads the request page and opens the Playbook tab again
then:
  - the pane starts clean, with no list on show; the words she applied stay in the document
  - read back: the document on the page still shows her applied change
proof: none
```

```example
id: legal-document.run-playbook.x.a-new-version-lands
rules: [legal-document.run-playbook.r.a-new-version-after-a-run]
case: changed-while-open
states: [legal-document.s.live]
given:
  - Ana's Playbook tab shows a run of the NDA playbook on v2 of the Northwind NDA
when: Ben uploads v3 of the Northwind NDA
then:
  - Ana's pane keeps the run of v2 on show
  - read back: Ana presses Re-run and the run checks v3
proof: none
```

```example
id: legal-document.run-playbook.x.ana-goes-back-to-v1
rules: [legal-document.run-playbook.r.switching-the-version-on-show]
case: changed-while-open
states: [legal-document.s.live]
given:
  - the Northwind NDA has v1 and v2, both added after every version became editable; Ana ran the NDA playbook on v2 and its list is on show
when: Ana picks v1 in the version menu
then:
  - the Playbook tab shows v1's last run, or the empty tab with Run when v1 has none; the v2 run's cards stay with v2 and apply into v2 only
  - read back: v1 and v2 hold the same words as before the switch; switching writes nothing
proof: none
```

```example
id: legal-document.run-playbook.x.ben-runs-while-ana-does
rules: [legal-document.run-playbook.r.one-run-at-a-time]
case: same-time
states: [legal-document.s.live]
given:
  - Ana's run of the NDA playbook on the Northwind NDA is still going
when: Ana presses Re-run, or Ben runs the same playbook on the same document
then:
  - Ana's Run and Re-run are off until her run finishes
  - Ben's run is his own: Ana's pane shows only her run
proof: none
```

```example
id: legal-document.run-playbook.x.ana-sees-section-numbers
rules: [legal-document.run-playbook.r.a-clause-shows-its-section-number]
given: Ana runs the NDA playbook in the Word pane on an NDA whose Indemnification clause Word numbers 9.2, and the NDA has no Non-Solicit clause
when: the run finishes
then:
  - the Indemnification row reads 9.2 before its title
  - the Non-Solicit row, among the clauses missing from the document, shows no number
proof: none
```

```example
id: legal-document.run-playbook.x.a-split-clause-shows-each-section
rules: [legal-document.run-playbook.r.a-clause-shows-its-section-number]
given: Ana runs the Mutual NDA playbook; its "General Provisions" clause is split across the document as 8.3 Entire Agreement and 8.5 Severability, with 8.4 Assignment between them, so the run's analysis sends no clauseText for it, only reasons quoting words from 8.3 and 8.5
when: the run finishes
then:
  - the General Provisions row reads "8.3, 8.5" before its title
  - opening the row moves Word to the 8.3 quote, the first in document order
proof: none
```

```example
id: legal-document.run-playbook.x.the-run-names-the-place
rules: [legal-document.run-playbook.r.a-run-names-a-place-for-each-missing-clause]
case: n/a: the main path, not a case
states: []
given:
  - the MSA has no Refund on Termination clause; its clause 9.2 is Termination
when: Ana runs the MSA playbook
then:
  - the Refund on Termination row, under Missing from this document, names its place as after 9.2 Termination
  - read back: Ana closes the pane and opens it again, and the card still names the place after 9.2 Termination
proof: none
```

```example
id: legal-document.run-playbook.x.an-inserted-clause-after-a-rerun
rules: [legal-document.run-playbook.r.an-inserted-clause-stays-under-missing]
case: n/a: the main path, not a case
states: []
given:
  - Ana inserted Refund on Termination after 9.2, at the Starting Position wording
when: Ana looks at the list, then presses Re-run
then:
  - before the re-run, the row is still under Missing from this document, marked added, with Undo, and the risk bar counts are as they were
  - after the re-run, Refund on Termination is in the main list at its position, with its number 9.3
proof: none
```

```example
id: legal-document.run-playbook.x.the-playbook-is-put-away-before-run
rules: [legal-document.run-playbook.r.a-playbook-put-away-is-refused]
case: deleted-link
states: [legal-document.s.live]
given:
  - Ana opened the Playbook tab of the Northwind NDA and picked the NDA playbook
  - its owner put the NDA playbook away before Ana pressed Run
when: Ana presses Run
then:
  - the pane shows its failed state with the reason "Refused: this playbook was put away, so it cannot run. Nothing was written."
  - the reason names no playbook key
  - read back: no contract and no review clause row was written for this run
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-document.run-playbook~legal-document.l.contract | legal-document.l.contract | keep | a run does not write the document's contract column; the run's own OBJ_lb_contract names the document and the version it read (dec.2026-11-10.a-run-is-stored-as-the-word-add-in-stores-it) | legal-document.run-playbook.r.where-a-run-is-kept | decided | see legal-document.run-playbook.r.where-a-run-is-kept |

## 5. People part way through
None: a run holds nobody part way through; legal-document has no part-way state. A new version landing during a run is legal-document.run-playbook.r.a-new-version-after-a-run; a person switching the version on show while a run is on show or going is legal-document.run-playbook.r.switching-the-version-on-show. A run going when every version becomes editable finishes on the version it read, as any run does. A version stored before every version was editable may still be run on: a run only reads it, and Apply stays off on it (legal-document.apply-suggestion.r.apply-works-on-the-version-on-show).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-document.run-playbook.k.same-time | same-time | legal-document.run-playbook.r.one-run-at-a-time |
| legal-document.run-playbook.k.copy | copy | n/a: a run copies nothing, and a document is never copied |
| legal-document.run-playbook.k.outside | outside | n/a: the run calls the platform's own analysis automation; nothing goes to a person or a system outside the workspace |
| legal-document.run-playbook.k.who-may | who-may | legal-document.run-playbook.r.only-legal-runs |
| legal-document.run-playbook.k.time | time | legal-document.run-playbook.r.the-list-lasts-for-the-pane |
| legal-document.run-playbook.k.empty-input | empty-input | legal-document.run-playbook.x.before-the-first-run |
| legal-document.run-playbook.k.deleted-link | deleted-link | legal-document.run-playbook.x.the-nda-is-deleted |
| legal-document.run-playbook.k.part-done | part-done | legal-document.run-playbook.r.where-a-run-is-kept |
| legal-document.run-playbook.k.call-fails | call-fails | legal-document.run-playbook.x.a-run-that-fails |
| legal-document.run-playbook.k.changed-while-open | changed-while-open | legal-document.run-playbook.r.a-new-version-after-a-run |
| legal-document.run-playbook.k.input-while-busy | input-while-busy | legal-document.run-playbook.r.one-run-at-a-time |
| legal-document.run-playbook.k.read-cap | read-cap | n/a: the playbook picker lists the live playbooks this person may see, read as the app's Playbooks list reads them, so it stops where that list stops |
| legal-document.run-playbook.k.server-check | server-check | legal-document.run-playbook.r.only-legal-runs |
| legal-document.run-playbook.k.outside-value | outside-value | n/a: nothing is sent outside the workspace |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-document.run-playbook.t.tab-off-today | screen.request-doc-playbook.tab | Playbook, turned off, with No playbook review of this document yet | the tab cannot be opened today; the pane only draws the prototype's no-review state, where the target is the Word add-in's Playbook tab (dec.2026-11-10.the-word-add-in-is-the-reference) | legal-document.run-playbook.r.a-run-checks-the-document-as-word-does | no |

## 8. Open questions

```question
id: q.legal-document-run-playbook-same-as-word
blocks: [screen.request-doc-playbook.k.keyboard, screen.request-doc-ask.k.keyboard, legal-document.run-playbook.r.a-run-checks-the-document-as-word-does, legal-document.run-playbook.r.the-pane-shows-words-states, legal-document.run-playbook.r.the-risk-bar-counts-the-last-run, legal-document.run-playbook.r.the-list-lasts-for-the-pane, legal-document.refine-suggestion.r.edit-with-ai-rewrites-the-card, legal-document.undo-suggestion.r.undo-takes-the-apply-back]
ask: Sujal's request says the Playbook tab's states and versions follow the Clavia prototype (not run with Run the suggested playbook, running in 3 steps, failed, playbook changed, can't read this document, nothing to change, every clause reviewed, a new version marks the run outdated). The Word add-in's Playbook tab has fewer states (not run, running with a count, failed) and starts clean on a reload. Which is the reference for the states and the behaviour of the Playbook tab, and for the keyboard ways of both tabs (moving through the clause list, opening and closing the Apply menu and the sheets)?
options: [the Word add-in's Playbook tab, its states and behaviour, with no change, the prototype only for the look (recommended); the Clavia prototype's states, as the request lists them]
recommended: the Word add-in's Playbook tab, its states and behaviour, with no change, the prototype only for the look
default_if_no_answer: the Word add-in's Playbook tab, its states and behaviour, with no change, the prototype only for the look
door: two-way
level: main
who: [product]
status: answered
answer: the Word add-in's Playbook tab, its states and behaviour, with no change, the prototype only for the look, the recommended option — pm:answers.md "the same features exactly as in word add - in with the same states etc and behavior , no change". Apoorva Ankit, Atlas LB-542, 2026-11-10. Recorded as dec.2026-11-10.the-word-add-in-is-the-reference.
```

```question
id: q.legal-document-playbook-who-may-run-and-apply
blocks: [legal-document.run-playbook.r.only-legal-runs, legal-document.apply-suggestion.r.only-legal-applies, legal-document.undo-suggestion.r.only-legal-undoes, legal-document.refine-suggestion.r.only-legal-refines]
ask: Who may run a playbook on a request's document, and apply, undo or refine its suggestions? The request proposes the person who created the request and legal, checked on the server. Applying writes into the document, and dec.2026-11-03.only-legal-types-into-a-document lets only the legal side type into it.
options: [the legal side only (the Legal or Admin app role), checked on the server for every call (recommended); the person who created the request and the legal side, checked on the server]
recommended: the legal side only (the Legal or Admin app role), checked on the server for every call
default_if_no_answer: wait
door: one-way
level: main
who: [product]
status: answered
answer: the legal side only (the Legal or Admin app role), checked on the server for every call, the recommended option — pm:answers.md "the legal side only (the Legal or Admin app role), checked on the server for every call". Apoorva Ankit, Atlas LB-542, 2026-11-10. Recorded as dec.2026-11-10.only-legal-runs-and-applies-playbooks.
```

```question
id: q.legal-document-playbook-others-see-results
blocks: [legal-document.run-playbook.r.no-results-for-non-legal]
ask: May a requester, or anyone else without the legal role, see a playbook run's results on a request's document, read only?
options: [no: a person who is not legal sees no playbook results at all (recommended); yes, read only, with no Apply]
recommended: no: a person who is not legal sees no playbook results at all
default_if_no_answer: wait
door: one-way
level: main
who: [product]
status: answered
answer: no, the recommended option — pm:answers.md "no: a person who is not legal sees no playbook results at all". Apoorva Ankit, Atlas LB-542, 2026-11-10. Recorded as dec.2026-11-10.non-legal-sees-no-playbook-results.
```

```question
id: q.legal-document-run-playbook-tab-for-non-legal
blocks: [legal-document.run-playbook.r.the-tab-for-non-legal]
ask: A person who is not legal sees no playbook results (dec.2026-11-10.non-legal-sees-no-playbook-results). For them, how is the Playbook tab of a document's side pane drawn?
options: [not drawn at all, the pane shows Ask Clavia and Comments only (recommended); drawn turned off, with a line saying only the legal team runs playbooks]
recommended: not drawn at all, the pane shows Ask Clavia and Comments only
default_if_no_answer: not drawn at all, the pane shows Ask Clavia and Comments only
door: two-way
level: main
who: [product]
status: answered
answer: not drawn at all, the recommended option — pm:answers.md "for a person who is not legal the pane shows Ask Clavia and Comments only". Apoorva Ankit, Atlas LB-542, 2026-11-10 (comment e_6af2ef89fca19c09b4bf55d3, "4A"). Recorded as dec.2026-11-10.no-playbook-tab-for-non-legal.
```

```question
id: q.legal-document-run-playbook-where-a-run-is-kept
blocks: [legal-document.run-playbook.r.where-a-run-is-kept, legal-document.run-playbook~legal-document.l.contract, legal-document.run-playbook.k.deleted-link]
ask: Where is a playbook run on a request's document stored? The Word add-in's analysis keeps one OBJ_lb_contract per reader, document and playbook, with its review clause rows, and its pane reopens none of them after a reload. The pane starting clean on a reload is settled: the Word add-in is the reference with no change (dec.2026-11-10.the-word-add-in-is-the-reference); this asks only where the run is stored, and what a document's delete does to it.
options: [as the Word add-in: the same analysis automation writes one OBJ_lb_contract per reader, document and playbook (source request, naming the document and its version) with its review clause rows, the pane does not reopen them after a reload, and a document's delete takes them with it (recommended); one shared OBJ_lb_contract per document and playbook, named on the document's contract column; nothing stored: the run's result lives in the pane only]
recommended: as the Word add-in: the same analysis automation writes one OBJ_lb_contract per reader, document and playbook (source request, naming the document and its version) with its review clause rows, the pane does not reopen them after a reload, and a document's delete takes them with it
default_if_no_answer: wait
door: one-way
level: edge
who: [engineering, product]
status: answered
answer: as the Word add-in, the recommended option — pm:answers.md "the same analysis automation writes one OBJ_lb_contract per reader, document and playbook (source request, naming the document and its version) with its review clause rows; the pane does not reopen them after a reload, and a document's delete takes them with it". Apoorva Ankit, Atlas LB-542, 2026-11-10 (comment e_6af2ef89fca19c09b4bf55d3, "3A"). Recorded as dec.2026-11-10.a-run-is-stored-as-the-word-add-in-stores-it.
```

```question
id: q.legal-document-run-playbook-a-new-version
blocks: [legal-document.run-playbook.r.a-new-version-after-a-run]
ask: A new version of a document is added while its Playbook tab shows a run, or while a run of it is going. What does the pane do?
options: [it keeps the run on show, as the Word add-in keeps its list while the document changes, a run going finishes on the version it read, and Re-run checks the newest version (recommended); it marks the run outdated with Re-run, as the prototype does]
recommended: it keeps the run on show, as the Word add-in keeps its list while the document changes, a run going finishes on the version it read, and Re-run checks the newest version
default_if_no_answer: it keeps the run on show, as the Word add-in keeps its list while the document changes, a run going finishes on the version it read, and Re-run checks the newest version
door: two-way
level: edge
who: [product]
status: answered
answer: it keeps the run on show, the recommended option — pm:answers.md "the run stays on show, as the Word add-in keeps its list while the document changes; a run going finishes on the version it read, and Re-run checks the newest version". Apoorva Ankit, Atlas LB-542, 2026-11-10 (comment e_6af2ef89fca19c09b4bf55d3, "5A"). Recorded as dec.2026-11-10.a-new-version-keeps-the-run-on-show.
```

```question
id: q.legal-document-run-playbook-two-at-once
blocks: [legal-document.run-playbook.r.one-run-at-a-time]
ask: Run or Re-run is pressed while a run of the same document is still going, in the same pane or by another legal person. What happens?
options: [in the same pane Run and Re-run are off while a run goes, another person's run is their own and does not touch this pane (recommended); the second press starts a new run and the first one's answer is dropped]
recommended: in the same pane Run and Re-run are off while a run goes, another person's run is their own and does not touch this pane
default_if_no_answer: in the same pane Run and Re-run are off while a run goes, another person's run is their own and does not touch this pane
door: two-way
level: edge
who: [engineering, product]
status: answered
answer: Run and Re-run are off in the same pane while a run goes, the recommended option — pm:answers.md "in the same pane Run and Re-run are off while a run goes; another person's run is their own and does not touch this pane". Apoorva Ankit, Atlas LB-542, 2026-11-10 (comment e_6af2ef89fca19c09b4bf55d3, "6A"). Recorded as dec.2026-11-10.one-run-at-a-time-in-a-pane.
```

```question
id: q.legal-document-playbook-history
blocks: [legal-document.run-playbook.r.history, legal-document.apply-suggestion.r.history]
ask: What does a playbook run, and an apply or undo from the side pane, write to the request's Activity?
options: [a run writes nothing, an apply or an undo is an edit of the document and writes what typing writes, one Activity line per burst naming the editor (legal-document.edit-in-place.r.each-save-records-its-editor), with no clause words copied (recommended); one Activity line per run naming the playbook and the version, and one per apply naming the clause and the position; nothing at all]
recommended: a run writes nothing, an apply or an undo is an edit of the document and writes what typing writes, one Activity line per burst naming the editor (legal-document.edit-in-place.r.each-save-records-its-editor), with no clause words copied
default_if_no_answer: a run writes nothing, an apply or an undo is an edit of the document and writes what typing writes, one Activity line per burst naming the editor, with no clause words copied
door: two-way
level: main
who: [product]
status: answered
answer: a run writes nothing, an apply or an undo writes what typing writes, the recommended option — pm:answers.md "a run writes nothing; an apply or an undo is an edit of the document and writes what typing writes, one Activity line per burst naming the editor, with no clause words copied". Apoorva Ankit, Atlas LB-542, 2026-11-10 (comment e_6af2ef89fca19c09b4bf55d3, "7A"). Recorded as dec.2026-11-10.a-run-writes-no-activity-line.
```

```question
id: q.legal-document-run-playbook-switching-versions
blocks: [legal-document.run-playbook.r.switching-the-version-on-show]
ask: Once every version is editable, a run checks the version on show (dec.2026-11-10.the-side-pane-works-on-the-version-on-show). When the person switches the document pane to another version while the Playbook tab shows a run, what does the tab show, and where do that run's cards apply?
options: [the tab shows the last run of the version now on show in this pane, or the empty tab with Run when it has none; a run still going finishes on the version it read; a card always applies into the version its run read, which is the version on show (recommended) | the run stays on show whatever version is shown, and Apply on its cards is off while another version is on show, with a line naming the version the run read]
recommended: the tab shows the last run of the version now on show in this pane, or the empty tab with Run when it has none; a run still going finishes on the version it read; a card always applies into the version its run read, which is the version on show
default_if_no_answer: the tab shows the last run of the version now on show in this pane, or the empty tab with Run when it has none; a run still going finishes on the version it read; a card always applies into the version its run read, which is the version on show
door: two-way
level: edge
who: [product]
status: answered
answer: the recommended option, decided two-way by make-decisions on 2026-11-11 (dec.2026-11-11.a-version-switch-shows-that-versions-run): the tab shows the last run of the version now on show in this pane, or the empty tab with Run when it has none, a run still going finishes on the version it read, and a card always applies into the version its run read, which is the version on show
```

```question
id: q.legal-document-run-playbook-one-contract-per-version
blocks: [legal-document.run-playbook.r.where-a-run-is-kept]
ask: Once every version is editable, should a playbook run record be kept per version, so a run on one version never replaces another's?
options: [one run record per reader, document, version and playbook, so a run on one version never replaces another's; keep today: one per reader, document and playbook, a run on any version replaces the last]
recommended: one run record per reader, document, version and playbook, so a run on one version never replaces another's
default_if_no_answer: keep today: one per reader, document and playbook, a run on any version replaces the last
door: one-way
level: edge
who: the PM, Apoorva Ankit
status: answered
answer: keep today, not the recommended option — pm:answers.md "one run record per reader, document and playbook, and a run on any version replaces the last". Apoorva Ankit, Atlas LB-561, 2026-11-11 ("7B"). Recorded as dec.2026-11-11.one-run-record-per-document-and-playbook; the key is not changed
```

```question
id: q.legal-document-run-playbook-section-number
blocks: [legal-document.run-playbook.r.a-clause-shows-its-section-number]
ask: The playbook review names no section numbers, so it is hard to find which section of the agreement a clause and its proposed change refer to. Where should the section number show, and what does a clause missing from the document show?
options: [before each clause's title in the review list, the number the document shows for it, and no number for a missing clause; the review list only for now (recommended); in the review list and in Clavia's chat replies too]
recommended: before each clause's title in the review list, the number the document shows for it, and no number for a missing clause; the review list only for now
default_if_no_answer: before each clause's title in the review list, the number the document shows for it, and no number for a missing clause; the review list only for now
door: two-way
level: edge
who: [product]
status: answered
answer: the recommended option — pm:answers.md "before the clause title, missing clause should show no numbers and for now summary". Atlas LB-644, raised for Cority, 2026-11-13: "Section numbers should always be included in the summary." Taken by Sujal Aggarwal, in chat, on 2026-11-13.
```

```question
id: q.legal-document-split-clause-section-number
blocks: [legal-document.run-playbook.r.a-clause-shows-its-section-number]
ask: A playbook clause can be split across the document (QA, 16 Nov, Mutual NDA: "General Provisions" is 8.3 Entire Agreement and 8.5 Severability, with 8.4 Assignment between, so the run's analysis sends no wording for it). Before this fix the card showed no number and Go to searched the clause's title, which is not text the document carries. What should the card show, and where should Go to open Word?
options: [number it from its reasons' quoted words (each kept by the run only when word for word in the document), one number per section in document order, joined ", " ("8.3, 8.5"), and Go to opens Word at the first quote (recommended, as built 16 Nov); keep it as a clause with no number, and leave Go to searching the title]
recommended: number it from its reasons' quoted words, one number per section in document order, joined ", " ("8.3, 8.5"), and Go to opens Word at the first quote
default_if_no_answer: number it from its reasons' quoted words, one number per section in document order, joined ", " ("8.3, 8.5"), and Go to opens Word at the first quote
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
```

```question
id: q.legal-document-missing-clause-place
blocks: [legal-document.run-playbook.r.a-run-names-a-place-for-each-missing-clause, legal-document.apply-suggestion.r.where-a-missing-clause-goes]
ask: Where does a missing clause go in the document, and what if no good place is found? (One-way: the run must start keeping a place with each missing clause, and the agent team's analysis must find it.)
options: [Clavia's run picks the place, after a named section, and the card shows it, for example "Add after 9.2 Termination", and with no place found Add is off and the card says so (recommended); Clavia picks the place, and with none found the clause goes at the end of the document, before the signatures; always at the end of the document, before the signatures; where the person's cursor is in the document]
recommended: Clavia's run picks the place, after a named section, and the card shows it, for example "Add after 9.2 Termination", and with no place found Add is off and the card says so
default_if_no_answer: wait
door: one-way
level: main
who: [product]
status: answered
answer: neither option as written: the run names the place, and with none found the clause goes at the end of the document — pm:answers.md "when no place is found the clause goes at the end of the document". Apoorva Ankit, Atlas LB-632, 2026-11-14 (comment e_6af758ee2167333e4f11965c, replying to the six picks of e_6af7580d92d8ed2618a3edeb): "ok but no place found end of the doc". Recorded under dec.2026-11-14.a-missing-clause-goes-where-the-run-places-it.
```

```question
id: q.legal-document-missing-clause-after-insert
blocks: [legal-document.run-playbook.r.an-inserted-clause-stays-under-missing]
ask: After a missing clause is inserted, where does its row show in the list?
options: [it stays under Missing from this document, marked added, with Undo, until the next run checks it like any other clause (recommended); it moves at once into the main list, at the position whose wording it took]
recommended: it stays under Missing from this document, marked added, with Undo, until the next run checks it like any other clause
default_if_no_answer: it stays under Missing from this document, marked added, with Undo, until the next run checks it like any other clause
door: two-way
level: edge
who: [product]
status: answered
answer: the recommended option — pm:answers.md "after an insert the row stays under Missing from this document". Apoorva Ankit, Atlas LB-632, 2026-11-14 (comment e_6af758ee2167333e4f11965c, replying to the six picks of e_6af7580d92d8ed2618a3edeb): "ok but no place found end of the doc". Recorded under dec.2026-10-27.pm-is-the-reference.
```
