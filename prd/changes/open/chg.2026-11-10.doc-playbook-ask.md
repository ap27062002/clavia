---
id: chg.2026-11-10.doc-playbook-ask
kind: change
title: Playbook and Ask Clavia work in the side pane beside a request's document
status: open
---

# Playbook and Ask Clavia work in the side pane beside a request's document

## 1. Why
Sujal Aggarwal, a developer, asked on 2026-11-10 (LB-541) for the Playbook and Ask Clavia tabs of a
request document's side pane to work as the Word add-in's do (prd-work/pm/request-2026-11-10-doc-playbook-ask.md).
This note (LB-542) writes the feature, five action pages, two screens and their controls, and every
question. Apoorva Ankit answered six of its questions on Atlas LB-542 on 2026-11-10 (pm:answers.md rows
for them); they are carried in as six decisions, the rules they settle are `decided`, and
legal-document.run-playbook gains two rules: the keyboard ways (decided) and how the Playbook tab is
drawn for a person who is not legal. Her second round the same day (comment e_6af2ef89fca19c09b4bf55d3,
replying to Sujal Aggarwal's e_6af2eb5c2a78505607cd144d) answers eleven more, carried in as eleven more
decisions: the depth is medium, the load and cost are targets and cost rows on goals-duties-cost.md, and every
rule they block is `decided`. Asked to confirm her "10 B" (comment e_6af2f6c8fca19c09b4bfda85), she
wrote "only the older versions" (comment e_6af2f7102a78505607cdce02), carried in as
dec.2026-11-10.apply-only-on-older-versions: a document out for signature or signed takes no apply.
Sujal Aggarwal answered in chat that the Ask Clavia tab is turned off for a person who is not legal
(dec.2026-11-10.ask-tab-disabled-for-non-legal; her answers that only legal asks and that the pane shows Ask Clavia to someone not legal met
there). Three more questions were asked of her in Atlas comment e_6af2fd11fca19c09b4c036e8; her third
round (comment e_6af30fec2a78505607cfce8f, the same day) answers them. "2A": a document added before
editing was ready takes no apply, with the page's reason, and the server refuses it
(dec.2026-11-10.no-apply-on-a-document-added-before-editing, rule decided). "3A": the server refuses an
apply to a document out for signature or signed too (q.legal-document-apply-suggestion-locked-server-refuses,
which confirms the server half of dec.2026-11-10.apply-only-on-older-versions). To where an apply on an
older version writes (q.legal-document-apply-suggestion-older-version-how) she picked none of the options
and asked for every version to be editable, with all the actions of the latest version. Sujal Aggarwal
ruled on 2026-11-10 that this is a feature of its own, not part of this note: it is saved as
prd-work/pm/request-2026-11-10-every-version-editable.md, with its open questions in finding
f.2026-11-10-every-version-editable, for its own change note. Her fourth round (comment e_6af31a50fca19c09b4c26217, replying to e_6af318082a78505607d04675)
answers q.legal-document-apply-suggestion-older-version-until-every-version-editable with "0B", not the
recommended option: until every version is editable, Apply is off on an older version, with the page's
own older-version line, and nothing is written
(dec.2026-11-10.no-apply-on-an-older-version-until-every-version-editable).
legal-document.apply-suggestion.r.an-older-version-takes-an-apply was `decided` (its id kept then; chg.2026-11-10.every-version-editable later renamed it to legal-document.apply-suggestion.r.apply-works-on-the-version-on-show), and the
older-version half of dec.2026-11-10.apply-only-on-older-versions is replaced. No rule of this note is
`unknown` now. The same reply answers the every-version-editable request's ten questions, carried in by
chg.2026-11-10.every-version-editable.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| feat.request-doc-playbook-ask | added | part-4-requests/feature-request-doc-playbook-ask.md | the feature page, depth unknown |
| feat.request-doc-playbook-ask.scope.playbook-tab | added | part-4-requests/feature-request-doc-playbook-ask.md | in |
| feat.request-doc-playbook-ask.scope.apply | added | part-4-requests/feature-request-doc-playbook-ask.md | in |
| feat.request-doc-playbook-ask.scope.edit-with-ai | added | part-4-requests/feature-request-doc-playbook-ask.md | in |
| feat.request-doc-playbook-ask.scope.ask-tab | added | part-4-requests/feature-request-doc-playbook-ask.md | in |
| feat.request-doc-playbook-ask.scope.other-places | added | part-4-requests/feature-request-doc-playbook-ask.md | out |
| feat.request-doc-playbook-ask.scope.word-add-in | added | part-4-requests/feature-request-doc-playbook-ask.md | out |
| legal-document.run-playbook | added | part-4-requests/legal-document/run-playbook.md | run a playbook on a request's document |
| legal-document.apply-suggestion | added | part-4-requests/legal-document/apply-suggestion.md | apply a suggestion or a clause card |
| legal-document.undo-suggestion | added | part-4-requests/legal-document/undo-suggestion.md | Undo |
| legal-document.refine-suggestion | added | part-4-requests/legal-document/refine-suggestion.md | Edit with AI |
| legal-document.ask-in-pane | added | part-4-requests/legal-document/ask-in-pane.md | Ask Clavia in the side pane |
| legal-document.run-playbook~legal-document.l.contract | added | part-4-requests/legal-document/run-playbook.md | ripple, unknown |
| legal-document.apply-suggestion~legal-document.l.artifact | added | part-4-requests/legal-document/apply-suggestion.md | ripple, keep, unknown |
| legal-document.undo-suggestion~legal-document.l.artifact | added | part-4-requests/legal-document/undo-suggestion.md | ripple, keep, unknown |
| screen.request-doc-playbook | added | screens/part-4-requests.md | the Playbook tab, with its six cases |
| screen.request-doc-ask | added | screens/part-4-requests.md | the Ask Clavia tab, with its six cases |
| screen.request-doc-playbook.run | added | screens/part-4-requests.md | Run |
| screen.request-doc-playbook.rerun | added | screens/part-4-requests.md | Re-run playbook |
| screen.request-doc-playbook.apply | added | screens/part-4-requests.md | the Apply menu |
| screen.request-doc-playbook.undo | added | screens/part-4-requests.md | Undo |
| screen.request-doc-playbook.edit-with-ai | added | screens/part-4-requests.md | Edit with AI |
| screen.request-doc-ask.send | added | screens/part-4-requests.md | the composer |
| screen.request-doc-ask.card-apply | added | screens/part-4-requests.md | Apply on a clause card |
| screen.request-doc-ask.card-undo | added | screens/part-4-requests.md | Undo on a clause card |
| q.legal-document-run-playbook-same-as-word | added | part-4-requests/legal-document/run-playbook.md | the Word add-in or the prototype as the reference |
| q.legal-document-playbook-who-may-run-and-apply | added | part-4-requests/legal-document/run-playbook.md | one-way: who may run and apply |
| q.legal-document-playbook-others-see-results | added | part-4-requests/legal-document/run-playbook.md | one-way: who sees results |
| q.legal-document-run-playbook-tab-for-non-legal | added | part-4-requests/legal-document/run-playbook.md | the tab for someone not legal |
| q.legal-document-run-playbook-where-a-run-is-kept | added | part-4-requests/legal-document/run-playbook.md | one-way: where a run is stored |
| q.legal-document-run-playbook-a-new-version | added | part-4-requests/legal-document/run-playbook.md | a new version during or after a run |
| q.legal-document-run-playbook-two-at-once | added | part-4-requests/legal-document/run-playbook.md | a second run |
| q.legal-document-playbook-history | added | part-4-requests/legal-document/run-playbook.md | the Activity lines |
| q.legal-document-apply-suggestion-writes-the-document | added | part-4-requests/legal-document/apply-suggestion.md | one-way: Apply writes into the live document |
| q.legal-document-apply-suggestion-comment-is-a-thread | added | part-4-requests/legal-document/apply-suggestion.md | where Apply with comment's comment goes |
| q.legal-document-apply-suggestion-clause-changed-since | added | part-4-requests/legal-document/apply-suggestion.md | the paragraph guard |
| q.legal-document-apply-suggestion-read-only-document | added | part-4-requests/legal-document/apply-suggestion.md | a document that cannot be typed into |
| q.legal-document-ask-in-pane-is-the-agent | added | part-4-requests/legal-document/ask-in-pane.md | one-way: the real agent with document tools |
| q.legal-document-ask-in-pane-in-history | added | part-4-requests/legal-document/ask-in-pane.md | one-way: History |
| q.legal-document-ask-in-pane-who-may | added | part-4-requests/legal-document/ask-in-pane.md | one-way: who may ask |
| q.request-doc-playbook-ask-depth | added | part-0-front/features.md | depth |
| q.request-doc-playbook-ask-where | added | part-0-front/features.md | where the tabs appear |
| q.request-doc-playbook-ask-load-and-cost | added | part-0-front/features.md | load and cost |
| legal-document.ask-in-pane.r.the-tab-for-non-legal | added | part-4-requests/legal-document/ask-in-pane.md | what the Ask Clavia tab shows someone not legal, unknown |
| q.legal-document-ask-in-pane-tab-for-non-legal | added | part-4-requests/legal-document/ask-in-pane.md | the Ask Clavia tab for someone not legal |
| legal-document.apply-suggestion.r.apply-works-on-the-version-on-show | added | part-4-requests/legal-document/apply-suggestion.md | an older version takes no apply until every version is editable, decided by the interim 0B decision; renamed by chg.2026-11-10.every-version-editable, once every version is editable, to Apply works on the version on show (dec.2026-11-10.the-side-pane-works-on-the-version-on-show) |
| legal-document.apply-suggestion.r.a-document-added-before-editing | added | part-4-requests/legal-document/apply-suggestion.md | a document added before editing was ready takes no apply, decided |
| q.legal-document-apply-suggestion-older-version-how | added | part-4-requests/legal-document/apply-suggestion.md | how an apply writes on an older version |
| q.legal-document-apply-suggestion-added-before-editing | added | part-4-requests/legal-document/apply-suggestion.md | Apply on a document added before editing was ready |
| q.legal-document-apply-suggestion-locked-server-refuses | added | part-4-requests/legal-document/apply-suggestion.md | does the server refuse an apply to a signed or out-for-signature document, answered yes |
| q.legal-document-apply-suggestion-older-version-until-every-version-editable | added | part-4-requests/legal-document/apply-suggestion.md | what Apply on an older version does until every version is editable; answered "0B" |
| target.request-doc-pane-load | added | part-0-front/goals-duties-cost.md | 20 people at once, 200 runs and 500 questions a day |
| cost.request-doc-playbook-run | added | part-0-front/goals-duties-cost.md | under 10 cents a run |
| cost.request-doc-ask-answer | added | part-0-front/goals-duties-cost.md | under 2 cents an answer |

## 3. New and changed rows in full

```change
id: chg.2026-11-10.doc-playbook-ask
why: the Playbook and Ask Clavia tabs of a request document's side pane work as the Word add-in's do
decisions: [dec.2026-11-10.doc-tabs-only-in-the-request-document-pane, dec.2026-11-10.apply-writes-into-the-live-document, dec.2026-11-10.ask-clavia-in-the-pane-is-the-agent, dec.2026-11-10.only-legal-runs-and-applies-playbooks, dec.2026-11-10.the-word-add-in-is-the-reference, dec.2026-11-10.non-legal-sees-no-playbook-results, dec.2026-11-10.document-ask-chats-stay-out-of-history, dec.2026-11-10.only-legal-asks-clavia-in-the-pane, dec.2026-11-10.a-run-is-stored-as-the-word-add-in-stores-it, dec.2026-11-10.no-playbook-tab-for-non-legal, dec.2026-11-10.a-new-version-keeps-the-run-on-show, dec.2026-11-10.one-run-at-a-time-in-a-pane, dec.2026-11-10.a-run-writes-no-activity-line, dec.2026-11-10.apply-with-comment-starts-a-thread, dec.2026-11-10.a-changed-clause-is-not-overwritten, dec.2026-11-10.request-doc-playbook-ask-depth, dec.2026-11-10.request-doc-playbook-ask-load-and-cost, dec.2026-11-10.apply-only-on-older-versions, dec.2026-11-10.ask-tab-disabled-for-non-legal, dec.2026-11-10.no-apply-on-a-document-added-before-editing, dec.2026-11-10.no-apply-on-an-older-version-until-every-version-editable]
added: [feat.request-doc-playbook-ask, feat.request-doc-playbook-ask.scope.playbook-tab, feat.request-doc-playbook-ask.scope.apply, feat.request-doc-playbook-ask.scope.edit-with-ai, feat.request-doc-playbook-ask.scope.ask-tab, feat.request-doc-playbook-ask.scope.other-places, feat.request-doc-playbook-ask.scope.word-add-in, legal-document.run-playbook, legal-document.apply-suggestion, legal-document.undo-suggestion, legal-document.refine-suggestion, legal-document.ask-in-pane, legal-document.run-playbook~legal-document.l.contract, legal-document.run-playbook.r.the-tab-for-non-legal, legal-document.run-playbook.r.the-keyboard-is-words, legal-document.apply-suggestion~legal-document.l.artifact, legal-document.undo-suggestion~legal-document.l.artifact, screen.request-doc-playbook, screen.request-doc-ask, screen.request-doc-playbook.run, screen.request-doc-playbook.rerun, screen.request-doc-playbook.apply, screen.request-doc-playbook.undo, screen.request-doc-playbook.edit-with-ai, screen.request-doc-ask.send, screen.request-doc-ask.card-apply, screen.request-doc-ask.card-undo, q.legal-document-run-playbook-same-as-word, q.legal-document-playbook-who-may-run-and-apply, q.legal-document-playbook-others-see-results, q.legal-document-run-playbook-tab-for-non-legal, q.legal-document-run-playbook-where-a-run-is-kept, q.legal-document-run-playbook-a-new-version, q.legal-document-run-playbook-two-at-once, q.legal-document-playbook-history, q.legal-document-apply-suggestion-writes-the-document, q.legal-document-apply-suggestion-comment-is-a-thread, q.legal-document-apply-suggestion-clause-changed-since, q.legal-document-apply-suggestion-read-only-document, q.legal-document-ask-in-pane-is-the-agent, q.legal-document-ask-in-pane-in-history, q.legal-document-ask-in-pane-who-may, q.request-doc-playbook-ask-depth, q.request-doc-playbook-ask-where, q.request-doc-playbook-ask-load-and-cost, legal-document.ask-in-pane.r.the-tab-for-non-legal, q.legal-document-ask-in-pane-tab-for-non-legal, target.request-doc-pane-load, cost.request-doc-playbook-run, cost.request-doc-ask-answer, legal-document.apply-suggestion.r.apply-works-on-the-version-on-show, legal-document.apply-suggestion.r.a-document-added-before-editing, q.legal-document-apply-suggestion-older-version-how, q.legal-document-apply-suggestion-added-before-editing, q.legal-document-apply-suggestion-locked-server-refuses, q.legal-document-apply-suggestion-older-version-until-every-version-editable]
changed: [legal-document]
removed: []
```

The rows are on the pages named above. legal-document's actions table gains the five actions, and its
`features` names the new feature. journeys.md gains journey.ana-runs-the-nda-playbook, which runs the five.
