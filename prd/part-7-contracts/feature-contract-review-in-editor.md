---
id: feat.contract-review-in-editor
kind: feature
title: Review a contract inside its editor
part: part-7-contracts
depth: small
status: draft
actors: [actor.lawyer, actor.legal-admin, actor.google-docs-run-erase-timer]
load: [target.google-docs-sidebar-load]
cost: [cost.request-doc-playbook-run]
---

# Review a contract inside its editor

Asked for on 2026-11-26 by Vinay Khatri, on Atlas LB-1077 ([request](../../prd-work/pm/request-2026-11-26-google-docs-add-in.md)).
This part, a small first depth and the Playbook pane ahead of Ask Clavia are his calls; on the night of 2026-11-26 he put Ask Clavia in too. Google Docs is this
feature's scope. The Word add-in's pane is built and is the reference for every behaviour, but it has
no page of its own here. Vinay Khatri answered every main question on 2026-11-26, each time picking the
Word pane's way (q.google-docs-add-on-run-playbook-same-as-word), and put the Word pane's other parts in
(dec.2026-11-26.the-word-panes-extras-are-in-the-google-docs-sidebar).

## 1. Job
When a contract is open in Google Docs, I want to check it against one of our playbooks and fix it clause by clause from a Clavia sidebar beside it, as I can in Word, so I can review it without leaving the document.

## 2. In and out
| id | in or out | what | reason | source |
|---|---|---|---|---|
| feat.contract-review-in-editor.scope.google-docs-playbook | in | the Clavia sidebar in Google Docs: open it from the add-on menu, sign in, pick a playbook, run it on the open document, see the clause cards, and go to a clause | asked for; the Word pane's Playbook tab is the reference, its states, words and behaviour, with only four Google differences (Vinay Khatri, 2026-11-26, q.google-docs-add-on-run-playbook-same-as-word) | pm:request-2026-11-26-google-docs-add-in.md "Create google doc add - in" |
| feat.contract-review-in-editor.scope.google-docs-apply | in | on each card, apply a position three ways (as a suggestion, with a comment, without tracking), and undo the sidebar's own apply | asked for, as the Word pane has it | pm:request-2026-11-26-google-docs-add-in.md "we have build word add in for sharepoint check from there how can this be achived" |
| feat.contract-review-in-editor.scope.google-docs-their-suggestions | in | settle the other side's suggestions from the clause's card: the Word pane's Accept changes and its Undo, with no Reject (Vinay Khatri, 2026-11-26, q.google-docs-add-on-settle-their-suggestion-same-as-word) | asked for, as the Word pane has it for tracked changes | pm:request-2026-11-26-google-docs-add-in.md "we have build word add in for sharepoint check from there how can this be achived" |
| feat.contract-review-in-editor.scope.google-docs-edit-with-ai | in | Edit with AI on a card, which asks Clavia for other wording | asked for, as the Word pane has it | pm:request-2026-11-26-google-docs-add-in.md "we have build word add in for sharepoint check from there how can this be achived" |
| feat.contract-review-in-editor.scope.google-docs-word-extras | in | the Word pane's other parts: Add for a missing clause, Add comment on an applied clause, dismissing and bringing back a proposal, Run another playbook, and the risk bar, filter and search | Vinay Khatri put them all in on 2026-11-26, as the Word pane has them (dec.2026-11-26.the-word-panes-extras-are-in-the-google-docs-sidebar) | pm:request-2026-11-26-google-docs-add-in.md "we have build word add in for sharepoint check from there how can this be achived" |
| feat.contract-review-in-editor.scope.google-docs-ask-clavia | in | the Ask Clavia tab in the Google Docs sidebar, beside the Playbook pane in a tab bar as the Word pane has it: ask Clavia about the open Google Doc, and apply its clause cards | Vinay Khatri asked on the night of 2026-11-26 for every feature of the Word add-in, taking each decision from the Word add-in; the Word pane's Ask tab and the request document's Ask tab are the reference | pm:request-2026-11-26-google-docs-add-in.md "has all features supported in teh microsoft word add in" |
| feat.contract-review-in-editor.scope.google-docs-customer-install | out | install for customers' domains, the way q.google-docs-add-on-install-for-customers settles (Unlisted recommended); until then the add-on is a Private install in `unifyapps.com` for testing | later: Vinay Khatri said on 2026-11-27 it can wait, and the PR must merge for testing (dec.2026-11-27.the-google-docs-add-on-is-private-to-unifyapps-for-testing) | pm:answers.md "how customers' domains get it waits" |
| feat.contract-review-in-editor.scope.word-pane | out | the Word add-in's own Playbook and Ask tabs inside Word | not written here: the Word pane is built in app/src/word and has no feature page; this feature names it as its reference only | fe:data/wordPlaybooks.ts "Every backend read and write the Word add-in's Playbook review pane makes." |

## 3. How a user does it
| id | step | screen control | action |
|---|---|---|---|
| feat.contract-review-in-editor.step.open | open the Clavia sidebar from the add-on menu | screen.google-docs-sidebar.open-clavia | n/a: it opens the sidebar and writes nothing; google-docs-add-on.r.opens-from-the-add-on-menu says how |
| feat.contract-review-in-editor.step.sign-in | sign in to Clavia in the sidebar | screen.google-docs-sidebar.sign-in | google-docs-add-on.sign-in |
| feat.contract-review-in-editor.step.run | pick a playbook and run it on the open document | screen.google-docs-sidebar.run | google-docs-add-on.run-playbook |
| feat.contract-review-in-editor.step.rerun | run it again after the document changed, or after a run failed | screen.google-docs-sidebar.rerun | google-docs-add-on.run-playbook |
| feat.contract-review-in-editor.step.go-to-clause | go to a clause in the document | screen.google-docs-sidebar.go-to-clause | n/a: it moves Google Docs' selection and writes nothing; google-docs-add-on.run-playbook.r.go-to-clause says how |
| feat.contract-review-in-editor.step.apply-tracked | apply a position as a suggestion | screen.google-docs-sidebar.apply-tracked | google-docs-add-on.apply-suggestion |
| feat.contract-review-in-editor.step.apply-with-comment | apply a position with a comment | screen.google-docs-sidebar.apply-with-comment | google-docs-add-on.apply-suggestion |
| feat.contract-review-in-editor.step.apply-untracked | apply a position without tracking | screen.google-docs-sidebar.apply-untracked | google-docs-add-on.apply-suggestion |
| feat.contract-review-in-editor.step.undo | take the sidebar's own apply back | screen.google-docs-sidebar.undo | google-docs-add-on.undo-suggestion |
| feat.contract-review-in-editor.step.accept-theirs | accept the other side's suggestions in a clause, or undo that accept | screen.google-docs-sidebar.their-accept | google-docs-add-on.settle-their-suggestion |
| feat.contract-review-in-editor.step.edit-with-ai | ask Clavia for other wording on a card | screen.google-docs-sidebar.edit-with-ai | google-docs-add-on.refine-suggestion |
| feat.contract-review-in-editor.step.add-missing | add a clause the run found missing, one of the three ways | screen.google-docs-sidebar.add-missing | google-docs-add-on.apply-suggestion |
| feat.contract-review-in-editor.step.add-comment | add a comment on a clause already applied | screen.google-docs-sidebar.add-comment | google-docs-add-on.apply-suggestion |
| feat.contract-review-in-editor.step.run-another | run another playbook on the same document | screen.google-docs-sidebar.run-another | google-docs-add-on.run-playbook |
| feat.contract-review-in-editor.step.narrow-the-list | narrow the clause list by the risk bar, the filter or search, or dismiss a proposal and bring it back | screen.google-docs-sidebar.filter | n/a: it changes only what the sidebar shows and writes nothing; google-docs-add-on.run-playbook.r.the-word-panes-list-extras says how |
| feat.contract-review-in-editor.step.switch-tab | switch between the Playbook pane and the Ask Clavia tab | screen.google-docs-sidebar.tab-ask | n/a: it changes only what the sidebar shows and writes nothing |
| feat.contract-review-in-editor.step.ask | ask Clavia about the open Google Doc | screen.google-docs-sidebar.ask-send | google-docs-add-on.ask-clavia |
| feat.contract-review-in-editor.step.ask-apply | apply a clause card from Clavia's answer | screen.google-docs-sidebar.ask-card-apply | google-docs-add-on.apply-suggestion |

## 4. Work with no screen
| id | what | actor | action |
|---|---|---|---|
| feat.contract-review-in-editor.work.erase-a-run | erase each Google Docs run with no new run for 90 days, and each run of a reader whose account is removed, with its review clause rows | actor.google-docs-run-erase-timer | google-docs-add-on.erase-a-run |

## 5. Targets
| target | why it matters here |
|---|---|
| target.google-docs-sidebar-load | every run calls the analysis automation, so the sidebar's use sets what it must carry, as on a request's document; the cost of one run is cost.request-doc-playbook-run (Vinay Khatri, 2026-11-26, q.google-docs-add-on-load-and-cost) |

## 6. Slices
None: no slice is written yet; the line cuts them once the PM's answers are carried in.

## 7. Questions about scope
Depth: small, Vinay Khatri's choice of 2026-11-26 (pm:request-2026-11-26-google-docs-add-in.md "small first"). Edge cases open later, through the edge step. A technical spike runs on its own branch; its findings come back to the questions as `seen:` notes. Each behaviour question sits on the google-docs-add-on page or action page whose rule waits on it.
