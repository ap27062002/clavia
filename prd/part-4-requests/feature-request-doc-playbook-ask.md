---
id: feat.request-doc-playbook-ask
kind: feature
title: Playbook and Ask Clavia beside a request's document
part: part-4-requests
depth: medium
status: draft
actors: [actor.requester, actor.lawyer, actor.legal-admin, actor.stakeholder, actor.clavia]
load: [target.request-doc-pane-load]
cost: [cost.request-doc-playbook-run, cost.request-doc-ask-answer]
---

# Playbook and Ask Clavia beside a request's document

Asked for on 2026-11-10 by Sujal Aggarwal, a developer (LB-541), and written into the book on LB-542 ([request](../../prd-work/pm/request-2026-11-10-doc-playbook-ask.md)). Apoorva Ankit's LB-542 answers of 2026-11-10 settle where the tabs live (dec.2026-11-10.doc-tabs-only-in-the-request-document-pane), the Word add-in as the model for states and behaviour (dec.2026-11-10.the-word-add-in-is-the-reference), that applying edits the live document (dec.2026-11-10.apply-writes-into-the-live-document), that Ask Clavia runs clavia_agent (dec.2026-11-10.ask-clavia-in-the-pane-is-the-agent), that runs and applies are for legal alone (dec.2026-11-10.only-legal-runs-and-applies-playbooks), and that results are hidden from everyone else (dec.2026-11-10.non-legal-sees-no-playbook-results). His second round the same day (comment e_6af2ef89fca19c09b4bf55d3) settles who may ask Clavia (dec.2026-11-10.only-legal-asks-clavia-in-the-pane), History (dec.2026-11-10.document-ask-chats-stay-out-of-history), where a run is stored (dec.2026-11-10.a-run-is-stored-as-the-word-add-in-stores-it), the Playbook tab for someone not legal (dec.2026-11-10.no-playbook-tab-for-non-legal), a new version (dec.2026-11-10.a-new-version-keeps-the-run-on-show), two runs (dec.2026-11-10.one-run-at-a-time-in-a-pane), the Activity (dec.2026-11-10.a-run-writes-no-activity-line), Apply with comment (dec.2026-11-10.apply-with-comment-starts-a-thread), a clause changed since (dec.2026-11-10.a-changed-clause-is-not-overwritten), the depth (dec.2026-11-10.request-doc-playbook-ask-depth) and the load and cost (dec.2026-11-10.request-doc-playbook-ask-load-and-cost). His confirmation (comment e_6af2f7102a78505607cdce02) settles Apply on a document that cannot be typed into: only an older version still takes one (dec.2026-11-10.apply-only-on-older-versions). Sujal Aggarwal settled that the Ask Clavia tab is turned off for a person who is not legal (dec.2026-11-10.ask-tab-disabled-for-non-legal). His third round settles a document added before editing was ready (dec.2026-11-10.no-apply-on-a-document-added-before-editing), and his fourth (comment e_6af31a50fca19c09b4c26217) answers the every-version-editable request (feat.every-version-editable): a run, Apply and Undo work on the version on show ("9 A", dec.2026-11-10.the-side-pane-works-on-the-version-on-show), which ends the interim "0B" rule that kept Apply off on every older version; an older version stored before every version was editable still takes no apply, with the page's own older-version line (legal-document.apply-suggestion.r.apply-works-on-the-version-on-show). One rule of this feature is `unknown`: what the Playbook tab shows when the person switches versions (legal-document.run-playbook.r.switching-the-version-on-show). It is the same pane the Word add-in draws (fe:data/wordPlaybooks.ts "Every backend read and write the Word add-in's Playbook review pane makes."), brought to the request page. This book has no page for the add-in itself; another session owns it. The web Review screen's redline (feat.web-review-redline) is a separate screen and stays as it is: it puts grading and Apply out (feat.web-review-redline.scope.grading), and this feature does not change that page.

## 1. Job
When a request's document is open on its Documents tab, I want to check it against one of our playbooks and fix each clause from the side pane, or ask Clavia about it in my own words, so I can bring the document to our positions without leaving the request or opening Word.

## 2. In and out
| id | in or out | what | reason | source |
|---|---|---|---|---|
| feat.request-doc-playbook-ask.scope.playbook-tab | in | the Playbook tab of a document's side pane: pick a playbook, run it, see its progress, a risk bar, a filter and a search, and the clause list worst first, each clause with its suggestion card | asked for; how a run behaves is legal-document.run-playbook, the Word add-in's Playbook tab with no change (dec.2026-11-10.the-word-add-in-is-the-reference) | pm:request-2026-11-10-doc-playbook-ask.md "Playbook runs a playbook analysis on the request's live document" |
| feat.request-doc-playbook-ask.scope.apply | in | on each card, the position picker (Starting Position, Fallback 1 to N), Apply as tracked change, Apply without tracking, Apply with comment, and Undo | asked for; an apply writes into the live document, as the Word add-in writes into Word (dec.2026-11-10.apply-writes-into-the-live-document) | pm:request-2026-11-10-doc-playbook-ask.md "Apply as tracked change / Apply without tracking / Apply with comment, Undo" |
| feat.request-doc-playbook-ask.scope.missing-clause-card | in | a suggestion card for each clause missing from the document, with the playbook's wording (Starting Position first, the Fallbacks in the picker) and the place to insert it; every behaviour is an open question on legal-document.apply-suggestion, legal-document.undo-suggestion and legal-document.run-playbook (LB-632) | asked for on Atlas LB-632; not built | pm:request-2026-11-13-missing-clause-suggestions.md "We want suggestion card for these too based on playbook's starting position and fallbacks." |
| feat.request-doc-playbook-ask.scope.edit-with-ai | in | Edit with AI on a card, which asks Clavia for other wording for that clause | asked for; legal-document.refine-suggestion | pm:request-2026-11-10-doc-playbook-ask.md "Edit with AI" |
| feat.request-doc-playbook-ask.scope.ask-tab | in | the Ask Clavia tab of a document's side pane: a chat with Clavia that reads the document, answers quoting it, and proposes edits as clause cards the person applies | asked for; legal-document.ask-in-pane, the real clavia_agent (dec.2026-11-10.ask-clavia-in-the-pane-is-the-agent) | pm:request-2026-11-10-doc-playbook-ask.md "Ask Clavia is a chat with Clavia (clavia_agent) that has document tools" |
| feat.request-doc-playbook-ask.scope.other-places | out | the same two tabs anywhere else: the document panel beside a chat (screen.request-document-artifact), the Requester view, and the web Review screen | the PM chose the side pane beside a document on the request's Documents tab only (dec.2026-11-10.doc-tabs-only-in-the-request-document-pane) | pm:answers.md "no this is inside the right side panel of the document where the comments are displayed" |
| feat.request-doc-playbook-ask.scope.word-add-in | out | the Word add-in's own Playbook and Ask tabs | another session owns them; this feature draws the same pane on the request page and writes no row of the add-in's | pm:request-2026-11-10-doc-playbook-ask.md "It is the same UI as the Word add-in's Playbook and Ask tabs." |

## 3. How a user does it
| id | step | screen control | action |
|---|---|---|---|
| feat.request-doc-playbook-ask.step.open-tab | open the Playbook tab of the document on show | screen.request-doc-playbook.tab | n/a: it switches the side pane's tab and writes nothing |
| feat.request-doc-playbook-ask.step.run | pick a playbook, or the suggested one, and run it | screen.request-doc-playbook.run | legal-document.run-playbook |
| feat.request-doc-playbook-ask.step.rerun | run it again once the playbook or the document has changed, or after a run failed | screen.request-doc-playbook.rerun | legal-document.run-playbook |
| feat.request-doc-playbook-ask.step.edit-with-ai | ask Clavia for other wording on one card | screen.request-doc-playbook.edit-with-ai | legal-document.refine-suggestion |
| feat.request-doc-playbook-ask.step.apply | pick a position and apply it to the clause | screen.request-doc-playbook.apply | legal-document.apply-suggestion |
| feat.request-doc-playbook-ask.step.insert-missing | insert a clause missing from the document, from its card, at the place the card names | screen.request-doc-playbook.apply | legal-document.apply-suggestion |
| feat.request-doc-playbook-ask.step.undo | take an apply back | screen.request-doc-playbook.undo | legal-document.undo-suggestion |
| feat.request-doc-playbook-ask.step.ask | ask Clavia about the document | screen.request-doc-ask.send | legal-document.ask-in-pane |
| feat.request-doc-playbook-ask.step.apply-card | apply one of Clavia's clause cards | screen.request-doc-ask.card-apply | legal-document.apply-suggestion |

## 4. Work with no screen
None: every run, apply and ask is started by a person in the side pane; nothing here runs on a timer.

## 5. Targets
| target | why it matters here |
|---|---|
| target.request-doc-pane-load | every run and every answer calls Clavia, so the pane's use sets what the analysis automation and the agent must carry; the cost of one run and one answer is cost.request-doc-playbook-run and cost.request-doc-ask-answer (dec.2026-11-10.request-doc-playbook-ask-load-and-cost) |

## 6. Slices
None: no slice is written yet; the line cuts them once the PM's answers are carried in.

## 7. Questions about scope
Depth: medium, by dec.2026-11-10.request-doc-playbook-ask-depth (q.request-doc-playbook-ask-depth on [features.md](../part-0-front/features.md)). Where the tabs appear is settled: dec.2026-11-10.doc-tabs-only-in-the-request-document-pane. Open questions on behaviour live on the action pages they block.
