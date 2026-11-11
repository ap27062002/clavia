---
id: hard-parts.slice.legal-document-apply-replaces-the-clause-words
kind: hard-parts
slice: slice.legal-document-apply-replaces-the-clause-words
change: chg.2026-11-11.legal-document-apply-replaces-the-clause-words
status: draft
---
<!-- TEMPLATE for <book>-work/slices/slice.legal-document-apply-replaces-the-clause-words/hard-parts.md. The hard-part judge writes it.
     Section 1: one row per finder file. rows: how many rows the file has.
     Section 2: id hp.<slug>. found by: finder row ids (book.1, scale.2). Every finder row appears here once.
     becomes: one or more targets split by "; ". Each is a row id in cases.md, a q. id, "proof: <what to prove>", or "out of slice: <slice id>" (a risk left for later: the slice that will take it).
     Example: "label.delete~task.l.labels; proof: a label on task 501 is gone after the delete". check.py H05 checks each target.
     status: kept, merged ("same as hp.<id>" in becomes), dropped (reason in becomes).
     Section 3: every prompt, with the hard parts it led to, or "does not apply: <reason>". -->

# Hard parts: slice.legal-document-apply-replaces-the-clause-words

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | the book pages of the touched things and actions | finders/book.md | 2 |
| code | the code of the touched actions, at the newest version | finders/code.md | 3 |
| reference | the reference product docs (the docs of the product this app copies, if any) | finders/reference.md | 0 |
| findings | the findings file of bugs already written down | finders/findings.md | 0 |
| scale | read limits and sizes in the code (limits.md) | finders/scale.md | 1 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.original-covers-the-suggestion | a card's original must be every word its suggestion rewrites | Apply writes over exactly the original, so a short quote with a long suggestion duplicates the rest | book.2, code.3 | legal-document.apply-suggestion.r.apply-writes-into-the-live-document | proof: on the Scope paragraph, after Apply the sentence It does not include appears once | kept |
| hp.every-copy-alike | the 8 copies of the row step change alike | one copy left behind gives its batch the duplicate back | code.1 | be:entities/WORKFLOW_DEFINITION/6ae6c2536c50a7193c1c20dc_15.json "def byPara = [:]" | proof: the deployed version holds the new step in all 8 copies and the new prompt line in all 8 prompts | kept |
| hp.overlap-threshold | the neighbour test is a word overlap | a heavily reworded neighbour may stay under it, so the prompt also forbids repeating sentences | code.2 | be:entities/WORKFLOW_DEFINITION/6ae6c2536c50a7193c1c20dc_15.json "Never add or repeat a sentence of the contract that is outside clauseText" | proof: in a test run no card's suggestion repeats a sentence outside its original | kept |
| hp.two-clauses-one-paragraph | two clauses from different batches can reach one paragraph | applying one changes the words the other expects | book.1 | legal-document.apply-suggestion.r.a-changed-clause-is-refused | proof: after Scope is applied, Apply on Standard Carve-Outs is refused as changed, and nothing is written twice | kept |
| hp.long-paragraph-redline | a long paragraph passes the redline's 300-word limit | the card shows the whole paragraph struck and the whole suggestion added, not word changes | scale.1 | be:entities/WORKFLOW_DEFINITION/6ae6c2536c50a7193c1c20dc_15.json "out << [text: before, change: 'deleted']" | out of slice: slice.legal-document-apply-replaces-the-clause-words-long-redline | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| How the data is stored | hp.original-covers-the-suggestion: the clause row keeps the same fields; only which words `original` holds changes |
| Scale and read limits | hp.long-paragraph-redline |
| Abuse | does not apply: the review's wording comes from the model and the document; nothing new is taken from a person |
| Who may do it | does not apply: who may run a review or apply a card is unchanged |
| How it reaches people | does not apply: nothing is sent to anyone |
| Links to other things | hp.two-clauses-one-paragraph |
| History that must survive a delete | does not apply: the review writes no new history row |
| People part way through | does not apply: no one waits inside a review; an existing review keeps its rows until it is run again |
| Different behaviour per kind | hp.every-copy-alike: the 4 playbook batches behave alike; the Not in playbook batch is other code and is unchanged |
| Two things at the same time | hp.two-clauses-one-paragraph |
| A trigger or timer that runs twice | does not apply: the review runs once per Run |
| Old data and the move to the new rule | does not apply: no stored row is moved; reviews made before 11 Nov keep their cards until they are run again |
