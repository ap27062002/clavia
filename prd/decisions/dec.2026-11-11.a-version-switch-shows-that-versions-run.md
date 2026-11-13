---
id: dec.2026-11-11.a-version-switch-shows-that-versions-run
kind: decision
title: Switching versions shows the run of the version now on show, and a card applies into the version its run read
status: agreed
---

# Switching versions shows the run of the version now on show, and a card applies into the version its run read

## 1. Question
The book asked this on q.legal-document-run-playbook-switching-versions. A run reads the version on show (dec.2026-11-10.the-side-pane-works-on-the-version-on-show), so a person who goes to another version while a run is in the Playbook tab needs to know which run they now see, and into which version its cards would write.

## 2. Choice

```decision
id: dec.2026-11-11.a-version-switch-shows-that-versions-run
slice: slice.legal-document-every-version-editable
question: When the person switches the document pane to another version while the Playbook tab shows a run, what does the tab show, and where do that run's cards apply?
options: [the tab shows the last run of the version now on show in this pane, or the empty tab with Run when it has none, a run still going finishes on the version it read, and a card always applies into the version its run read, which is the version on show; the run stays on show whatever version is shown, and Apply on its cards is off while another version is on show, with a line naming the version the run read]
chosen: the tab shows the last run of the version now on show in this pane, or the empty tab with Run when it has none, a run still going finishes on the version it read, and a card always applies into the version its run read, which is the version on show
reason: the PM's 9A says a run, Apply and Undo work on the version on show; showing that version's own run keeps every card on the words it was read from, and it is the book's recommended option
door: two-way
decided_by: agent: maker-c
date: 2026-11-11
answers: [q.legal-document-run-playbook-switching-versions]
cases: [legal-document.undo-suggestion.k.version-switched, hp.cards-and-runs-follow-their-version]
row_answer: keep
changes: [legal-document.run-playbook.r.switching-the-version-on-show]
rule_text:
- legal-document.run-playbook.r.switching-the-version-on-show: **When** the person switches the document pane to another version while the Playbook tab shows a run, **the system shall** show the last run of the version now on show in this pane, or the empty tab with Run when that version has none; a run still going **shall** finish on the version it read and show when that version is on show; and a card **shall** always apply into the version its run read, which is the version on show, and its Undo **shall** take the apply out of that same version. Not built yet.
reference: pm:answers.md "a run, Apply and Undo work on the version on show"
reference_option: the tab shows the last run of the version now on show in this pane, or the empty tab with Run when it has none, a run still going finishes on the version it read, and a card always applies into the version its run read, which is the version on show
door_tests:
- stored data: no, the page keeps its runs in its own memory per version instead of per document; the run's OBJ_lb_contract row is written as dec.2026-11-10.a-run-is-stored-as-the-word-add-in-stores-it says, with the same key
- people part way: no, nothing is built yet; a run still going finishes on the version it read under both options
- deletes data: no, nothing is removed; a run of another version is only not on show
- sends to real people: no, nothing leaves the app
- money: no, a switch starts no run, so no model cost
- law or privacy: no, the same legal people see the same runs of the same document
- permissions: no, the same people may run and apply (dec.2026-11-10.only-legal-runs-and-applies-playbooks)
may_change_if: the PM wants one run to follow the person across versions, as the Word add-in's list does when a new version is added
```

## 3. Why
The question is two-way (the book's block and cases.md o.03) and was open on its recommended option. Every door test is no: the pick changes what the pane shows from its own memory, and nothing it keeps outlives the page.

### 1. Restate the case
Ana runs the NDA playbook on v2 of the Northwind NDA, applies card C1, then switches the pane to v1. What does the Playbook tab show, where does a card apply, and where does Undo of C1 go? Row: legal-document.undo-suggestion.k.version-switched. Hard part: hp.cards-and-runs-follow-their-version (Apply on v2, switch to v3, Undo runs against v3's doc today).

### 2. Who is hurt, and how many
Each legal person who switches versions with a run on show: up to 20 people at once and 200 runs a day (dec.2026-11-10.request-doc-playbook-ask-load-and-cost). The version written into: 1 per apply. Under the turned-down option nobody's words are hurt either, but Apply is off on any version other than the run's.

### 3. What the reference product does
The PM team is the reference: pm:answers.md "a run, Apply and Undo work on the version on show" (9A). A second answer pulls the other way: when a new version is added, the run stays on show (pm:answers.md "the run stays on show, as the Word add-in keeps its list while the document changes", 5A, dec.2026-11-10.a-new-version-keeps-the-run-on-show). That answer is about a new version arriving, when the version the person looks at does not change on its own; 9A states the rule for the version on show. So 9A wins here: a run, its Apply and its Undo belong to the version on show, and a switch shows that version's run.

### 4. What our code does today
Before the build, the Playbook tab kept one review per document while the page was open (today.md t.48), and Undo read the row's doc. Built in code on feat/lb-561-every-version-editable, not yet proven: the tab keeps one review per version on show, fe:clavia/intake/DocPlaybook.tsx "one review per version on show, kept while the page is open", the newest under the document's own key and an older one under its own number, fe:clavia/intake/versionDoc.ts "an older one under its own number"; a run going finishes into the key it started under, fe:clavia/intake/DocPlaybook.tsx "a run going finishes into the key it started under"; and Undo reads the doc the apply went into, fe:documentHost/web/undo.ts "const artifactId = applied.artifactId || doc.artifactId". The rule legal-document.run-playbook.r.switching-the-version-on-show keeps its status until a proof runs.

### 5. Options
1. Each version shows its own last run, or Run on an empty tab; a run going ends on the version it started on; each card writes into its run's version, the one on show (9A; the book's recommended option).
2. The run stays on show whatever version is shown; Apply is off while another version is on show, with a line naming the run's version.

### 6. Cost to people part way through
A run still going when Ana switches finishes on the version it read under both options; under option 1 it shows when she goes back to that version, under option 2 it shows at once with Apply off. A card already applied keeps its Undo, which under option 1 goes to the version the card wrote, whatever is on show.

### 7. Data shape and undo
Option 1 keeps the page's runs per version in the page's memory instead of per document; nothing is kept after the page closes, and the contract row keeps the key it has. Going back to option 2 is a code change with no data to move. Two-way.

### 8. Law and privacy
n/a: the pick only changes which run the pane shows; it keeps no new data, sends nothing, and the same legal people see the same document's runs. GDPR erase is unchanged: the run's rows go with the document's delete (dec.2026-11-10.a-run-is-stored-as-the-word-add-in-stores-it).

### 9. Pick and why
Option 1, the reference's option: the PM said a run, Apply and Undo work on the version on show, and a card shown beside other words would apply clause text that is not there. Pre-mortem: three months later Ana switches back to v2 and her run is gone, because the page kept only one run and v1's run replaced it. Guard: the page keeps one run per version, and the proof switches back. Second pre-mortem: Undo after a switch rejects in the version on show. Guard: the card keeps the version it wrote, and Undo reads that version's doc.

### 10. Proof that it works
Given the Northwind NDA has v1 and v2, both added after every version became editable, and Ana runs the NDA playbook on v1 and applies card C1 into v1
When Ana switches to v2, runs the playbook on v2, switches back to v1 and presses Undo on C1, then switches to v2
Then on v1 the tab shows v1's run with C1, Undo takes C1's words out of v1's doc only, v2's words are unchanged, and on v2 the tab shows v2's run
