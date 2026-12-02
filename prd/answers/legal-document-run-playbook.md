---
id: book.answer-legal-document-run-playbook
kind: generated
title: What happens when someone does this: Run a playbook on a request's document from its side pane
status: generated
---

# What happens when: Run a playbook on a request's document from its side pane

Action `legal-document.run-playbook`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-4-requests/legal-document/run-playbook.md](../part-4-requests/legal-document/run-playbook.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** "Re-run playbook, and Re-run in the tab's head" on Playbook tab of a request document's side pane (target, no code yet: the head of the Playbook tab, and under Couldn't run the playbook); "Run" on Playbook tab of a request document's side pane (target, no code yet: on each playbook's row in the Playbook tab).
- **Where the code starts it:** `screen.request-doc-playbook.run`, `screen.request-doc-playbook.rerun`.
- **Its own rules:** 17 (16 decided, 1 unknown).
- **Linked things it reaches:** 1 rows. **People part way through:** 0 rows.
- **At a glance:** legal-document.l.contract → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

On a request's Documents tab, a person opens the Playbook tab of the open document's side pane, picks one of the playbooks they may see, and runs it. Clavia checks each clause of the document against that playbook and the pane lists the clauses worst first, each with a suggestion card (legal-document.apply-suggestion). It is the Word add-in's Playbook tab, drawn on the request page (pm:request-2026-11-10-doc-playbook-ask.md "It is the same UI as the Word add-in's Playbook and Ask tabs.").

The code does not do this yet. Today the pane draws the Playbook tab turned off, with the reason fe:clavia/intake/CommentsPane.tsx "Playbook runs the Word add-in's Playbook review on the document". The Word add-in runs the same check through `LB | review.analyse_document`, which writes one `OBJ_lb_contract` and its `OBJ_lb_contract_review_clause` rows (fe:data/wordPlaybooks.ts "finds or makes the reader's OBJ_lb_contract for this document"); a run on a request's document is kept the same way (dec.2026-11-10.a-run-is-stored-as-the-word-add-in-stores-it). Apoorva Ankit answered on Atlas LB-542 on 2026-11-10: the Word add-in's Playbook tab is the reference, its states and behaviour with no change, the prototype only for the look (dec.2026-11-10.the-word-add-in-is-the-reference); only the legal side runs, checked on the server (dec.2026-11-10.only-legal-runs-and-applies-playbooks); and a person who is not legal sees no results (dec.2026-11-10.non-legal-sees-no-playbook-results). His second round the same day (comment e_6af2ef89fca19c09b4bf55d3) settles the rest of this page: a run is stored as the Word add-in stores one, and a document's delete takes it (dec.2026-11-10.a-run-is-stored-as-the-word-add-in-stores-it); a person who is not legal gets no Playbook tab (dec.2026-11-10.no-playbook-tab-for-non-legal); a new version keeps the run on show (dec.2026-11-10.a-new-version-keeps-the-run-on-show); Run is off in a pane while its run goes (dec.2026-11-10.one-run-at-a-time-in-a-pane); and a run writes no Activity line (dec.2026-11-10.a-run-writes-no-activity-line).

**Since LB-551 the pane is built on the request page** (fe:clavia/intake/RequestPage.tsx "<DocPlaybook doc={paneDoc ?? doc} request={r} pageRef={pageRef} at={at} />"), so the sentence above that the code does not do this yet is out of date, and this page's `ours: no-code-yet` mark with it; that is LB-551's to settle, not this change's. Before LB-561 the pane always read the newest version, and wrote only while the newest was on show. Built in code on feat/lb-561-every-version-editable, not yet proven: the pane works on the version on show, through that version's own doc (fe:clavia/intake/DocPlaybook.tsx "the version on show and its own doc"), as every version editable wants (dec.2026-11-10.the-side-pane-works-on-the-version-on-show).

(from [part-4-requests/legal-document/run-playbook.md](../part-4-requests/legal-document/run-playbook.md))

## 2. Rules it follows

#### legal-document.run-playbook.r.a-run-checks-the-document-as-word-does · A run checks each clause and lists them worst first, as the Word add-in does
**When** a person who may run picks a playbook in the Playbook tab of a request document's side pane and presses Run, **the system shall** check the version of that document on show against the playbook (the newest, or an older one the person went back to, dec.2026-11-10.the-side-pane-works-on-the-version-on-show; an older one is not built yet, legal-document.run-playbook §1), as the Word add-in's Playbook tab does: the clause list shows each clause's position, worst first, then the clauses missing from the document, then the ones the playbook does not cover, and each clause opens to its suggestion card.
- Status: decided; answered: q.legal-document-run-playbook-same-as-word.
- Example legal-document.run-playbook.x.ana-runs-the-nda-playbook: Given RQ-1750 has the Northwind NDA at v2; Ana holds the Legal access role; the NDA playbook is live and Ana may see it. When Ana opens the NDA's Playbook tab, picks the NDA playbook and presses Run. Then a note at the foot of the list counts the clauses done while the run goes; the list shows the NDA's clauses worst first, then those missing, then those the playbook does not cover, and the risk bar counts each position; read back: Ana goes to the Comments tab and back to Playbook, and the same list is there; read back: one OBJ_lb_contract for Ana, the Northwind NDA and the NDA playbook names v2, with a review clause row per clause, and the request's Activity has no line for the run.

#### legal-document.run-playbook.r.the-pane-shows-words-states · The pane's states are the Word add-in's
**While** a request document's Playbook tab is open, **the system shall** show the Word add-in's states and no others: before a run, the playbooks this person may see, each row with Run, which starts that playbook's run at once with no step before it (dec.2026-11-29.playbook-tab-runs-from-the-row); while a run goes, the list with a note at its foot that counts how many of the playbook's clauses have finished their run, never going down and never more than the total; after a run that failed, "Couldn't run the playbook" with the reason, Re-run playbook and Run another playbook; and a search or filter with nothing in it says so, with a way back to all clauses.
- Status: decided; answered: q.legal-document-run-playbook-same-as-word.
- Example legal-document.run-playbook.x.a-run-that-fails: Given the analysis does not finish in time. When Ana runs the NDA playbook on the Northwind NDA. Then the pane says "Couldn't run the playbook" with the reason, Re-run playbook and Run another playbook; read back: Re-run playbook runs the same playbook again.
- Example legal-document.run-playbook.x.before-the-first-run: Given nobody has run a playbook on the Northwind NDA in Ana's pane. When Ana picks the NDA playbook's row in the Playbook tab. Then the pane lists the playbooks Ana may see, the NDA playbook's row among them with Run, and no step or line before Run asks her to run it; read back: nothing is written until Ana presses Run on the row.

#### legal-document.run-playbook.r.the-risk-bar-counts-the-last-run · The risk bar counts the clauses of the run on show
**While** a run's list is on show, **the system shall** draw the risk bar as the Word add-in does: one part per position, each as wide as its share of the run's clauses with its count, pressing a part filters the list to that position and pressing it again shows all; while a run goes and nothing is scored yet, each position shows 0.
- Status: decided; answered: q.legal-document-run-playbook-same-as-word.
- Example legal-document.run-playbook.x.ana-runs-the-nda-playbook: Given RQ-1750 has the Northwind NDA at v2; Ana holds the Legal access role; the NDA playbook is live and Ana may see it. When Ana opens the NDA's Playbook tab, picks the NDA playbook and presses Run. Then a note at the foot of the list counts the clauses done while the run goes; the list shows the NDA's clauses worst first, then those missing, then those the playbook does not cover, and the risk bar counts each position; read back: Ana goes to the Comments tab and back to Playbook, and the same list is there; read back: one OBJ_lb_contract for Ana, the Northwind NDA and the NDA playbook names v2, with a review clause row per clause, and the request's Activity has no line for the run.

#### legal-document.run-playbook.r.only-legal-runs · Only the legal side runs a playbook on a request's document
**If** a person without the Legal access role asks to run a playbook on a request's document, **then the system shall** refuse it on the server for every call, not only by hiding Run, and run nothing.
- Status: decided; answered: q.legal-document-playbook-who-may-run-and-apply.
- Example legal-document.run-playbook.x.priya-cannot-run: Given Priya created RQ-1750 and is a Non-Legal Admin: the Non-Legal access role and the Admin level role. When a call to run the NDA playbook on the Northwind NDA is made as Priya, from the screen or straight to the server. Then it is refused and nothing runs.

#### legal-document.run-playbook.r.no-results-for-non-legal · A person who is not legal sees no playbook results
**If** anyone off the Legal side opens a request document's side pane, **then the system shall** show them no playbook result of that document, and the server **shall** refuse them any read of one.
- Status: decided; answered: q.legal-document-playbook-others-see-results.
- Example legal-document.run-playbook.x.priya-sees-no-results: Given Ana ran the NDA playbook on the Northwind NDA; Priya created RQ-1750 and is not legal. When Priya opens the Northwind NDA on RQ-1750's Documents tab. Then Priya sees no clause list, no risk bar and no suggestion card of Ana's run.

#### legal-document.run-playbook.r.the-tab-for-non-legal · How the Playbook tab is drawn for a person who is not legal
**While** a person outside Legal has a request document's side pane open, **the system shall not** draw its Playbook tab, and **shall** show them no result of any run.
- Status: decided; answered: q.legal-document-run-playbook-tab-for-non-legal.
- Example legal-document.run-playbook.x.priya-opens-the-pane: Given Ana ran the NDA playbook on the Northwind NDA; Priya created RQ-1750 and is not legal. When Priya opens the Northwind NDA's side pane on RQ-1750's Documents tab. Then the pane has no Playbook tab, and shows nothing of Ana's run.

#### legal-document.run-playbook.r.the-keyboard-is-words · The keyboard ways of both tabs are the Word add-in's
**While** a request document's Playbook or Ask Clavia tab is open, **the system shall** offer the Word add-in's keyboard ways with no change: moving through the clause list, opening and closing the Apply menu and the sheets, and where focus goes back when one closes.
- Status: decided; answered: q.legal-document-run-playbook-same-as-word.
- Example legal-document.run-playbook.x.ana-uses-the-keyboard: Given Ana ran the NDA playbook on the Northwind NDA. When Ana moves through the clause list, opens a card's Apply menu and closes it, using the keyboard only. Then each key does what it does in the Word add-in's Playbook tab, and focus goes back where the Word add-in puts it.

#### legal-document.run-playbook.r.the-list-lasts-for-the-pane · A run's list lasts while the pane does, as in Word
**When** a person leaves the Playbook tab and comes back, **the system shall** show the same run's list, with what they applied; **when** the page is reloaded, **the system shall** start the pane clean, as the Word add-in's pane does.
- Status: decided; answered: q.legal-document-run-playbook-same-as-word.
- Example legal-document.run-playbook.x.ana-reloads: Given Ana ran the NDA playbook and applied one card. When Ana reloads the request page and opens the Playbook tab again. Then the pane starts clean, with no list on show; the words she applied stay in the document; read back: the document on the page still shows her applied change.

#### legal-document.run-playbook.r.where-a-run-is-kept · Where a run on a request's document is stored
**When** a run finishes, **the system shall** keep it as the Word add-in keeps one: the same analysis automation writes one `OBJ_lb_contract` per reader, document and playbook, its source the request, naming the document and the version it read, with its review clause rows, and a later run by the same reader of the same playbook on the same document updates that contract; the pane **shall not** reopen it after a reload; **when** the document is deleted, its runs' contracts and their review clause rows **shall** be deleted with it.
- Status: decided; answered: q.legal-document-run-playbook-where-a-run-is-kept.
- Example legal-document.run-playbook.x.ana-runs-the-nda-playbook: Given RQ-1750 has the Northwind NDA at v2; Ana holds the Legal access role; the NDA playbook is live and Ana may see it. When Ana opens the NDA's Playbook tab, picks the NDA playbook and presses Run. Then a note at the foot of the list counts the clauses done while the run goes; the list shows the NDA's clauses worst first, then those missing, then those the playbook does not cover, and the risk bar counts each position; read back: Ana goes to the Comments tab and back to Playbook, and the same list is there; read back: one OBJ_lb_contract for Ana, the Northwind NDA and the NDA playbook names v2, with a review clause row per clause, and the request's Activity has no line for the run.
- Example legal-document.run-playbook.x.the-nda-is-deleted: Given Ana ran the NDA playbook on the Northwind NDA, so one OBJ_lb_contract with its review clause rows names it. When Ben deletes the Northwind NDA from RQ-1750. Then the contract of Ana's run and its review clause rows are deleted with the document; read back: no OBJ_lb_contract names the Northwind NDA.

#### legal-document.run-playbook.r.a-new-version-after-a-run · What a new version does to a run on show
**When** a new version is added to a document whose Playbook tab shows a run, **the system shall** keep that run on show, as the Word add-in keeps its list while the document changes; a run still going **shall** finish on the version it read, and Re-run **shall** check the version on show (dec.2026-11-10.the-side-pane-works-on-the-version-on-show), which is the newest unless the person went back to an older one. Re-run on an older version is not built yet.
- Status: decided; answered: q.legal-document-run-playbook-a-new-version.
- Example legal-document.run-playbook.x.a-new-version-lands: Given Ana's Playbook tab shows a run of the NDA playbook on v2 of the Northwind NDA. When Ben uploads v3 of the Northwind NDA. Then Ana's pane keeps the run of v2 on show; read back: Ana presses Re-run and the run checks v3.

#### legal-document.run-playbook.r.switching-the-version-on-show · What the Playbook tab shows when the person switches versions
**When** the person switches the document pane to another version while the Playbook tab shows a run, **the system shall** show the last run of the version now on show in this pane, or the empty tab with Run when that version has none; a run still going **shall** finish on the version it read and show when that version is on show; and a card **shall** always apply into the version its run read, which is the version on show, and its Undo **shall** take the apply out of that same version. Not built yet.
- Status: decided; answered: q.legal-document-run-playbook-switching-versions.
- Example legal-document.run-playbook.x.ana-goes-back-to-v1: Given the Northwind NDA has v1 and v2, both added after every version became editable; Ana ran the NDA playbook on v2 and its list is on show. When Ana picks v1 in the version menu. Then the Playbook tab shows v1's last run, or the empty tab with Run when v1 has none; the v2 run's cards stay with v2 and apply into v2 only; read back: v1 and v2 hold the same words as before the switch; switching writes nothing.

#### legal-document.run-playbook.r.one-run-at-a-time · A second Run while one goes
**While** a run of a document is going in a person's pane, **the system shall** keep Run and Re-run off in that pane; another legal person's run of the same document **shall** be their own, and **shall not** touch this pane.
- Status: decided; answered: q.legal-document-run-playbook-two-at-once.
- Example legal-document.run-playbook.x.ben-runs-while-ana-does: Given Ana's run of the NDA playbook on the Northwind NDA is still going. When Ana presses Re-run, or Ben runs the same playbook on the same document. Then Ana's Run and Re-run are off until her run finishes; Ben's run is his own: Ana's pane shows only her run.

#### legal-document.run-playbook.r.history · What a run writes to the request's Activity
**When** a run finishes, **the system shall** write nothing to the request's Activity.
- Status: decided; answered: q.legal-document-playbook-history.
- Example legal-document.run-playbook.x.ana-runs-the-nda-playbook: Given RQ-1750 has the Northwind NDA at v2; Ana holds the Legal access role; the NDA playbook is live and Ana may see it. When Ana opens the NDA's Playbook tab, picks the NDA playbook and presses Run. Then a note at the foot of the list counts the clauses done while the run goes; the list shows the NDA's clauses worst first, then those missing, then those the playbook does not cover, and the risk bar counts each position; read back: Ana goes to the Comments tab and back to Playbook, and the same list is there; read back: one OBJ_lb_contract for Ana, the Northwind NDA and the NDA playbook names v2, with a review clause row per clause, and the request's Activity has no line for the run.

#### legal-document.run-playbook.r.a-clause-shows-its-section-number · Each clause in the review list shows its section number
**While** a run's list is on show, **the system shall** show before each clause's title the section number the document shows for that clause (for example 9.2), as Word numbers it or as it is typed at the start of the clause or of its heading; a clause with no wording of its own, because the document holds it in more than one place (for example 8.3 and 8.5, with another clause between), **shall** show each of its places' numbers once, in document order, joined by ", " (for example "8.3, 8.5"), read from the quoted words its reasons keep (kept only when word for word in the document); a clause missing from the document altogether, or one whose place cannot be found this way either, **shall** show no number. In a request document's side pane no number shows until the live doc carries Word's numbering (f.2026-11-06-the-live-doc-drops-numbering-and-tracked-changes). For now only the review list shows it, not Clavia's chat replies.
- Status: unknown; open: q.legal-document-split-clause-section-number; answered: q.legal-document-run-playbook-section-number.
- Example legal-document.run-playbook.x.ana-sees-section-numbers: Given Ana runs the NDA playbook in the Word pane on an NDA whose Indemnification clause Word numbers 9.2, and the NDA has no Non-Solicit clause. When the run finishes. Then the Indemnification row reads 9.2 before its title; the Non-Solicit row, among the clauses missing from the document, shows no number.
- Example legal-document.run-playbook.x.a-split-clause-shows-each-section: Given Ana runs the Mutual NDA playbook; its "General Provisions" clause is split across the document as 8.3 Entire Agreement and 8.5 Severability, with 8.4 Assignment between them, so the run's analysis sends no clauseText for it, only reasons quoting words from 8.3 and 8.5. When the run finishes. Then the General Provisions row reads "8.3, 8.5" before its title; opening the row moves Word to the 8.3 quote, the first in document order.

#### legal-document.run-playbook.r.a-run-names-a-place-for-each-missing-clause · A run names the place where each missing clause fits
**When** a run finds a playbook clause missing from the document, **the system shall** name with it the place in the document where it fits best, as the clause it goes after, by that clause's section number and title, and keep that place with the run's other results for the clause, so a pane opened later shows it too; **if** no place fits, the run **shall** say none, and the clause goes at the end of the document (legal-document.apply-suggestion.r.where-a-missing-clause-goes). Not built: the run's analysis, which the agent team owns, names no place today.
- Status: decided; answered: q.legal-document-missing-clause-place.
- Example legal-document.run-playbook.x.the-run-names-the-place: Given the MSA has no Refund on Termination clause; its clause 9.2 is Termination. When Ana runs the MSA playbook. Then the Refund on Termination row, under Missing from this document, names its place as after 9.2 Termination; read back: Ana closes the pane and opens it again, and the card still names the place after 9.2 Termination.

#### legal-document.run-playbook.r.an-inserted-clause-stays-under-missing · An inserted clause stays under Missing until the next run
**While** a missing clause stands inserted and no run has checked it since, **the system shall** keep its row under Missing from this document, marked added, with Undo, and the risk bar's counts **shall** not change; the next run **shall** check the clause like any other and list it by its position, with its section number (legal-document.run-playbook.r.a-clause-shows-its-section-number).
- Status: decided; answered: q.legal-document-missing-clause-after-insert.
- Example legal-document.run-playbook.x.an-inserted-clause-after-a-rerun: Given Ana inserted Refund on Termination after 9.2, at the Starting Position wording. When Ana looks at the list, then presses Re-run. Then before the re-run, the row is still under Missing from this document, marked added, with Undo, and the risk bar counts are as they were; after the re-run, Refund on Termination is in the main list at its position, with its number 9.3.

#### legal-document.run-playbook.r.a-playbook-put-away-is-refused · A playbook put away between the pick and Run is refused in plain words
**If** the playbook a person picked is put away (archived) before they press Run, **then the system shall** refuse the run on the server, write nothing, and give the reason "Refused: this playbook was put away, so it cannot run. Nothing was written.", with no playbook key in the words; the run stops the way every automation stops, and the pane shows that reason in its failed state (legal-document.run-playbook.r.the-pane-shows-words-states).
- Status: decided.
- Example legal-document.run-playbook.x.the-playbook-is-put-away-before-run: Given Ana opened the Playbook tab of the Northwind NDA and picked the NDA playbook; its owner put the NDA playbook away before Ana pressed Run. When Ana presses Run. Then the pane shows its failed state with the reason "Refused: this playbook was put away, so it cannot run. Nothing was written."; the reason names no playbook key; read back: no contract and no review clause row was written for this run.

## 3. What happens to linked things

### Links this action changes

- **legal-document.l.contract** (legal-document → n/a: a contract, stored in `OBJ_lb_contract`, whose thing page is not written this run): **keep**. A run does not write the document's contract column; the run's own OBJ_lb_contract names the document and the version it read (dec.2026-11-10.a-run-is-stored-as-the-word-add-in-stores-it).
  - Rule [legal-document.run-playbook.r.where-a-run-is-kept](../part-4-requests/legal-document/run-playbook.md) · Where a run on a request's document is stored (its words are above).

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **call-fails**: [legal-document.run-playbook.x.a-run-that-fails](../part-4-requests/legal-document/run-playbook.md). Given the analysis does not finish in time. When Ana runs the NDA playbook on the Northwind NDA. Then the pane says "Couldn't run the playbook" with the reason, Re-run playbook and Run another playbook; read back: Re-run playbook runs the same playbook again.
- **changed-while-open**: [legal-document.run-playbook.r.a-new-version-after-a-run](../part-4-requests/legal-document/run-playbook.md) · What a new version does to a run on show (decided; answered: q.legal-document-run-playbook-a-new-version).
- **copy**: n/a, a run copies nothing, and a document is never copied.
- **deleted-link**: [legal-document.run-playbook.x.the-nda-is-deleted](../part-4-requests/legal-document/run-playbook.md). Given Ana ran the NDA playbook on the Northwind NDA, so one OBJ_lb_contract with its review clause rows names it. When Ben deletes the Northwind NDA from RQ-1750. Then the contract of Ana's run and its review clause rows are deleted with the document; read back: no OBJ_lb_contract names the Northwind NDA.
- **empty-input**: [legal-document.run-playbook.x.before-the-first-run](../part-4-requests/legal-document/run-playbook.md). Given nobody has run a playbook on the Northwind NDA in Ana's pane. When Ana picks the NDA playbook's row in the Playbook tab. Then the pane lists the playbooks Ana may see, the NDA playbook's row among them with Run, and no step or line before Run asks her to run it; read back: nothing is written until Ana presses Run on the row.
- **input-while-busy**: [legal-document.run-playbook.r.one-run-at-a-time](../part-4-requests/legal-document/run-playbook.md) · A second Run while one goes (decided; answered: q.legal-document-run-playbook-two-at-once).
- **outside**: n/a, the run calls the platform's own analysis automation; nothing goes to a person or a system outside the workspace.
- **outside-value**: n/a, nothing is sent outside the workspace.
- **part-done**: [legal-document.run-playbook.r.where-a-run-is-kept](../part-4-requests/legal-document/run-playbook.md) · Where a run on a request's document is stored (decided; answered: q.legal-document-run-playbook-where-a-run-is-kept).
- **read-cap**: n/a, the playbook picker lists the live playbooks this person may see, read as the app's Playbooks list reads them, so it stops where that list stops.
- **same-time**: [legal-document.run-playbook.r.one-run-at-a-time](../part-4-requests/legal-document/run-playbook.md) · A second Run while one goes (decided; answered: q.legal-document-run-playbook-two-at-once).
- **server-check**: [legal-document.run-playbook.r.only-legal-runs](../part-4-requests/legal-document/run-playbook.md) · Only the legal side runs a playbook on a request's document (decided; answered: q.legal-document-playbook-who-may-run-and-apply).
- **time**: [legal-document.run-playbook.r.the-list-lasts-for-the-pane](../part-4-requests/legal-document/run-playbook.md) · A run's list lasts while the pane does, as in Word (decided; answered: q.legal-document-run-playbook-same-as-word).
- **who-may**: [legal-document.run-playbook.r.only-legal-runs](../part-4-requests/legal-document/run-playbook.md) · Only the legal side runs a playbook on a request's document (decided; answered: q.legal-document-playbook-who-may-run-and-apply).

## 8. Where the screen says something else

- screen.request-doc-playbook.tab shows: Playbook, turned off, with No playbook review of this document yet. What really happens: the tab cannot be opened today; the pane only draws the prototype's no-review state, where the target is the Word add-in's Playbook tab (dec.2026-11-10.the-word-add-in-is-the-reference) (rule [legal-document.run-playbook.r.a-run-checks-the-document-as-word-does](../part-4-requests/legal-document/run-playbook.md)).

## 9. Rules on other pages that decide part of this

None.


## 10. Open questions on the way

- [q.legal-document-missing-clause-place](../part-4-requests/legal-document/run-playbook.md) (one-way door, answered): Where does a missing clause go in the document, and what if no good place is found? (One-way: the run must start keeping a place with each missing clause, and the agent team's analysis must find it.) If no answer: wait.
- [q.legal-document-playbook-others-see-results](../part-4-requests/legal-document/run-playbook.md) (one-way door, answered): May a requester, or anyone else without the legal role, see a playbook run's results on a request's document, read only? If no answer: wait.
- [q.legal-document-playbook-who-may-run-and-apply](../part-4-requests/legal-document/run-playbook.md) (one-way door, answered): Who may run a playbook on a request's document, and apply, undo or refine its suggestions? The request proposes the person who created the request and legal, checked on the server. Applying writes into the document, and dec.2026-11-03.only-legal-types-into-a-document lets only the legal side type into it. If no answer: wait.
- [q.legal-document-run-playbook-one-contract-per-version](../part-4-requests/legal-document/run-playbook.md) (one-way door, answered): Once every version is editable, should a playbook run record be kept per version, so a run on one version never replaces another's? If no answer: keep today: one per reader, document and playbook, a run on any version replaces the last.
- [q.legal-document-run-playbook-where-a-run-is-kept](../part-4-requests/legal-document/run-playbook.md) (one-way door, answered): Where is a playbook run on a request's document stored? The Word add-in's analysis keeps one OBJ_lb_contract per reader, document and playbook, with its review clause rows, and its pane reopens none of them after a reload. The pane starting clean on a reload is settled: the Word add-in is the reference with no change (dec.2026-11-10.the-word-add-in-is-the-reference); this asks only where the run is stored, and what a document's delete does to it. If no answer: wait.
- [q.legal-document-missing-clause-after-insert](../part-4-requests/legal-document/run-playbook.md) (two-way door, answered): After a missing clause is inserted, where does its row show in the list? If no answer: it stays under Missing from this document, marked added, with Undo, until the next run checks it like any other clause.
- [q.legal-document-playbook-history](../part-4-requests/legal-document/run-playbook.md) (two-way door, answered): What does a playbook run, and an apply or undo from the side pane, write to the request's Activity? If no answer: a run writes nothing, an apply or an undo is an edit of the document and writes what typing writes, one Activity line per burst naming the editor, with no clause words copied.
- [q.legal-document-run-playbook-a-new-version](../part-4-requests/legal-document/run-playbook.md) (two-way door, answered): A new version of a document is added while its Playbook tab shows a run, or while a run of it is going. What does the pane do? If no answer: it keeps the run on show, as the Word add-in keeps its list while the document changes, a run going finishes on the version it read, and Re-run checks the newest version.
- [q.legal-document-run-playbook-same-as-word](../part-4-requests/legal-document/run-playbook.md) (two-way door, answered): Sujal's request says the Playbook tab's states and versions follow the Clavia prototype (not run with Run the suggested playbook, running in 3 steps, failed, playbook changed, can't read this document, nothing to change, every clause reviewed, a new version marks the run outdated). The Word add-in's Playbook tab has fewer states (not run, running with a count, failed) and starts clean on a reload. Which is the reference for the states and the behaviour of the Playbook tab, and for the keyboard ways of both tabs (moving through the clause list, opening and closing the Apply menu and the sheets)? If no answer: the Word add-in's Playbook tab, its states and behaviour, with no change, the prototype only for the look.
- [q.legal-document-run-playbook-section-number](../part-4-requests/legal-document/run-playbook.md) (two-way door, answered): The playbook review names no section numbers, so it is hard to find which section of the agreement a clause and its proposed change refer to. Where should the section number show, and what does a clause missing from the document show? If no answer: before each clause's title in the review list, the number the document shows for it, and no number for a missing clause; the review list only for now.
- [q.legal-document-run-playbook-switching-versions](../part-4-requests/legal-document/run-playbook.md) (two-way door, answered): Once every version is editable, a run checks the version on show (dec.2026-11-10.the-side-pane-works-on-the-version-on-show). When the person switches the document pane to another version while the Playbook tab shows a run, what does the tab show, and where do that run's cards apply? If no answer: the tab shows the last run of the version now on show in this pane, or the empty tab with Run when it has none; a run still going finishes on the version it read; a card always applies into the version its run read, which is the version on show.
- [q.legal-document-run-playbook-tab-for-non-legal](../part-4-requests/legal-document/run-playbook.md) (two-way door, answered): A person who is not legal sees no playbook results (dec.2026-11-10.non-legal-sees-no-playbook-results). For them, how is the Playbook tab of a document's side pane drawn? If no answer: not drawn at all, the pane shows Ask Clavia and Comments only.
- [q.legal-document-run-playbook-two-at-once](../part-4-requests/legal-document/run-playbook.md) (two-way door, answered): Run or Re-run is pressed while a run of the same document is still going, in the same pane or by another legal person. What happens? If no answer: in the same pane Run and Re-run are off while a run goes, another person's run is their own and does not touch this pane.
- [q.legal-document-split-clause-section-number](../part-4-requests/legal-document/run-playbook.md) (two-way door, open): A playbook clause can be split across the document (QA, 16 Nov, Mutual NDA: "General Provisions" is 8.3 Entire Agreement and 8.5 Severability, with 8.4 Assignment between, so the run's analysis sends no wording for it). Before this fix the card showed no number and Go to searched the clause's title, which is not text the document carries. What should the card show, and where should Go to open Word? If no answer: number it from its reasons' quoted words, one number per section in document order, joined ", " ("8.3, 8.5"), and Go to opens Word at the first quote.

See also: [the legal-document page](../part-4-requests/legal-document/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
