---
id: chg.2026-11-26.google-docs-add-in
kind: change
title: Clavia for Google Docs - the Playbook pane in a Google Docs sidebar, as the Word add-in's pane is in Word
status: open
---

# Clavia for Google Docs - the Playbook pane in a Google Docs sidebar, as the Word add-in's pane is in Word

## 1. Why
Vinay Khatri asked on Atlas LB-1077 (pm:request-2026-11-26-google-docs-add-in.md "Create google doc add - in")
for a Google Docs add-on that gives the same Playbook pane the Word add-in gives inside Word: open the
Clavia sidebar from the add-on menu, sign in, run a playbook on the open document, see the clause cards,
go to a clause, apply a suggestion three ways, undo the sidebar's own apply, accept or reject the other
side's suggestions, and Edit with AI. He is not the PM. On the scope cards of 2026-11-26 he chose the part
(part-7-contracts), the depth (small first: the main path, edge cases opened later through the edge
step), the Playbook pane before Ask Clavia (Ask Clavia is a feature row marked out, later), and a
technical spike in parallel, whose findings come back as `seen:` notes. His words set none of the
behaviour: every rule is `unknown` with a question for the PM, Apoorva Ankit, and the Word pane's way is
the recommended option. Nothing is built: every action is `ours: no-code-yet`.

This feature is a pane inside Google Docs. It is not kind.legal-document-editor.google, which opens a
Clavia document in Google Docs and syncs it (legal-document.open-in-editor, legal-comment.sync-comment);
those pages are named, not repeated. The Word pane has no feature page and is a scope row marked out,
not written. What Google gives is summed up in prd-work/research/google-docs-add-in.md, which is not a
source: the research the request links was published outside the organisation.

**Second step, the night of 2026-11-26.** Vinay Khatri asked for a final version with every feature of
the Word add-in, taking the decisions from his earlier messages and the Word add-in
(pm:request-2026-11-26-google-docs-add-in.md "has all features supported in teh microsoft word add in").
So Ask Clavia in the Google Docs sidebar is now in: a tab bar Playbook / Ask Clavia as the Word pane has,
and the action google-docs-add-on.ask-clavia, which mirrors the Word pane's Ask tab and the request
document's Ask tab (legal-document.ask-in-pane) with the document read through Google. Its seven
questions (who may, which tools, edits as suggestions, where a chat is kept, the document's text, the
Word Ask tab's extras, a tool that fails) each recommend the Word pane's or the request document's
decided way, and he picked it. The same night, q.google-docs-add-on-install-route was asked again:
Google's "Private" Marketplace visibility reaches only the publisher's own domain, so the private
install he picked cannot reach a customer (finding F-2026-11-26-369824); Unlisted is recommended, and
dec.2026-11-26.the-google-docs-add-on-is-a-private-install is withdrawn.

**Third step, 2026-11-27.** The scopes answer of 2026-11-26 said the question comes back to the PM
if the spike shows `drive.file` is not enough. A test in a real Google Doc shows it is not: with
`documents.currentonly`, `script.container.ui` and `drive.file`, the Docs API's `documents.get` on the
open Doc answered 404 "Requested entity was not found" (finding F-2026-11-27-923492). So
q.google-docs-add-on-which-google-scopes is asked again, with the `documents` scope recommended
because suggestions, anchored comments and accept need the Docs API, and
google-docs-add-on.r.what-it-may-reach-in-google is back to unknown.
dec.2026-11-26.the-google-docs-add-on-asks-for-the-open-document-and-drive-file and
proof.gdocs-the-add-on-asks-only-for-three-scopes are withdrawn.

**Fourth step, 2026-11-27.** Vinay Khatri answered the two questions asked again. On the scopes he
said "okay go with it" to the recommended `documents` scope
(dec.2026-11-27.the-google-docs-add-on-asks-for-the-documents-scope), so
google-docs-add-on.r.what-it-may-reach-in-google is decided. On the install route he said "the other
integration question can wait not solvable today but we need to merge this PR for testing". So the
question is split: the testing route, a Private install in the publisher's own domain (`unifyapps.com`),
the only route that reaches internal testers, is decided
(dec.2026-11-27.the-google-docs-add-on-is-private-to-unifyapps-for-testing), and customers' domains
are a new question, q.google-docs-add-on-install-for-customers (one-way, level edge, Unlisted
recommended), on a new rule google-docs-add-on.r.how-customers-domains-get-it, with the In-and-out row
feat.contract-review-in-editor.scope.google-docs-customer-install marked out, later.

**Fifth step, 2026-11-30.** Building and testing the sidebar raised three new questions for the PM,
each on a new `unknown` rule, nothing built for them yet. Apply, Undo and Accept or Reject write from
the add-on straight to Google's Docs API, so the server check of the Legal access role that
dec.2026-11-26.only-the-legal-access-role-uses-the-google-docs-sidebar names does not happen on them
(q.google-docs-add-on-google-writes-role-check, one-way: permissions). Neither the Word pane nor the
sidebar has a Sign out, and logging out of Clavia on the web did not sign the sidebar out in a live
test on 2026-11-27 (q.google-docs-add-on-sign-out, two-way). A .docx file opened in Google Docs
without converting has no Extensions menu for Docs add-ons, and nothing tells the person why
(q.google-docs-add-on-docx-file, two-way).

Open questions, one-way first (all level main unless marked):
- q.google-docs-add-on-google-writes-role-check (one-way: permissions, a server check on Google writes)
- q.google-docs-add-on-who-may (one-way: permissions)
- q.google-docs-add-on-install-route (one-way: who can get the add-on, Google review)
- q.google-docs-add-on-which-google-scopes (one-way: privacy, permissions)
- q.google-docs-add-on-google-may-frame-the-app (one-way: privacy, permissions; app-wide setting)
- q.google-docs-add-on-which-documents (one-way: privacy)
- q.google-docs-add-on-sign-in-in-the-sidebar (one-way: permissions, a server change)
- q.google-docs-add-on-run-playbook-where-a-run-is-kept (one-way: stored data shape)
- q.google-docs-add-on-run-playbook-history-row (one-way: history)
- q.google-docs-add-on-run-playbook-document-text (one-way: privacy, what is kept)
- q.google-docs-add-on-apply-suggestion-under-whose-name (one-way: what the other side sees)
- q.google-docs-add-on-apply-suggestion-three-ways (one-way: what the other side sees)
- q.google-docs-add-on-run-playbook-what-erases-a-run (one-way: deleting data, privacy)
- q.google-docs-add-on-settle-their-suggestion-undo-copy (one-way: privacy, contract words kept on the person's computer)
- q.contract-review-in-editor-word-extras (one-way: Add and Add comment write what the other side sees; which parts are in is the person's call)
- q.google-docs-add-on-run-playbook-same-as-word (two-way)
- q.google-docs-add-on-run-playbook-a-long-run (two-way: a run outlasting Google's 6-minute script limit)
- q.google-docs-add-on-sidebar-width (two-way)
- q.google-docs-add-on-sign-out (two-way)
- q.google-docs-add-on-docx-file (two-way)
- q.google-docs-add-on-load-and-cost (two-way)
- q.google-docs-add-on-sign-in-signed-out-state (two-way)
- q.google-docs-add-on-run-playbook-no-playbook (two-way)
- q.google-docs-add-on-run-playbook-read-fails (two-way)
- q.google-docs-add-on-apply-suggestion-where-suggest-is-not-allowed (two-way)
- q.google-docs-add-on-undo-suggestion-same-as-word (two-way)
- q.google-docs-add-on-undo-suggestion-after-an-accept (two-way)
- q.google-docs-add-on-settle-their-suggestion-same-as-word (two-way)
- q.google-docs-add-on-settle-their-suggestion-gone (two-way)
- q.google-docs-add-on-refine-suggestion-same-as-word (two-way)
- q.google-docs-add-on-run-playbook-two-runs (two-way, edge)
- q.google-docs-add-on-apply-suggestion-clause-changed (two-way, edge)

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| feat.contract-review-in-editor | added | part-7-contracts/feature-contract-review-in-editor.md | the feature, depth small: four scope rows in, the Word pane's other parts out until the person says (later), Ask Clavia in Google Docs out (later), the Word pane out (not written, the reference only); twelve steps |
| google-docs-add-on | added | part-7-contracts/google-docs-add-on/00-about.md | the add-on and its sidebar: two fields, six always-true rules (opening, who may, install, scopes, framing, width), the history and keep rows, eight questions |
| google-docs-add-on.sign-in | added | part-7-contracts/google-docs-add-on/sign-in.md | sign in inside the sidebar; not built yet |
| google-docs-add-on.run-playbook | added | part-7-contracts/google-docs-add-on/run-playbook.md | run a playbook on the open Google Doc, go to a clause; where a run is kept, the document's text, the empty and failed states; not built yet |
| google-docs-add-on.apply-suggestion | added | part-7-contracts/google-docs-add-on/apply-suggestion.md | apply as a Google suggestion, with a comment, or without tracking; not built yet |
| google-docs-add-on.undo-suggestion | added | part-7-contracts/google-docs-add-on/undo-suggestion.md | undo the sidebar's own apply, and Undo once the suggestion was accepted; not built yet |
| google-docs-add-on.settle-their-suggestion | added | part-7-contracts/google-docs-add-on/settle-their-suggestion.md | the Word pane's Accept changes on the other side's suggestions, its Undo and the copy that Undo needs, and whether Reject is added; not built yet |
| google-docs-add-on.refine-suggestion | added | part-7-contracts/google-docs-add-on/refine-suggestion.md | Edit with AI on a card; not built yet |
| screen.google-docs-sidebar and its fourteen controls | added | screens/part-7-contracts.md | the Clavia sidebar in Google Docs, its controls and its screen cases |
| journey.ana-reviews-the-nda-in-google-docs | added | journeys.md | sign in, run, Edit with AI, apply, undo, accept theirs, run again |
| google-docs-add-on.ask-clavia | added | part-7-contracts/google-docs-add-on/ask-clavia.md | ask Clavia about the open Google Doc in the sidebar's Ask Clavia tab, as the Word pane's Ask tab; not built yet |
| feat.contract-review-in-editor.scope.google-docs-ask-clavia | changed | part-7-contracts/feature-contract-review-in-editor.md | out (later) becomes in, from his second message; three new steps |
| screen.google-docs-sidebar.tab-playbook and five more controls | added | screens/part-7-contracts.md | the tab bar, the Ask composer, its skill library, and a clause card's Apply and Undo |
| google-docs-add-on.r.how-it-is-installed | changed | part-7-contracts/google-docs-add-on/00-about.md | back to unknown: its question is asked again (finding F-2026-11-26-369824) |
| google-docs-add-on.r.what-it-may-reach-in-google | changed | part-7-contracts/google-docs-add-on/00-about.md | back to unknown: its question is asked again, drive.file is not enough (finding F-2026-11-27-923492) |
| google-docs-add-on.f.scopes | changed | part-7-contracts/google-docs-add-on/00-about.md | names the question, not the three scopes |
| book.features | changed | part-0-front/features.md | the new feature's row, depth small, and the count of features |
| book.screens-part-7-contracts | changed | screens/part-7-contracts.md | the page's opening names the Google Docs sidebar |
| google-docs-add-on.r.how-customers-domains-get-it | added | part-7-contracts/google-docs-add-on/00-about.md | how a customer's domain gets the add-on, level edge, waiting on q.google-docs-add-on-install-for-customers |
| q.google-docs-add-on-install-for-customers | added | part-7-contracts/google-docs-add-on/00-about.md | the customers' install route, split from q.google-docs-add-on-install-route; one-way, level edge |
| feat.contract-review-in-editor.scope.google-docs-customer-install | added | part-7-contracts/feature-contract-review-in-editor.md | out, later: install for customers' domains |
| google-docs-add-on.r.google-writes-check-the-legal-role | added | part-7-contracts/google-docs-add-on/00-about.md | whether each write to the Google Doc checks the Legal access role on the server, waiting on q.google-docs-add-on-google-writes-role-check |
| google-docs-add-on.r.a-docx-file-has-no-add-on-menu | added | part-7-contracts/google-docs-add-on/00-about.md | what a person is told about a .docx file opened without converting, waiting on q.google-docs-add-on-docx-file |
| google-docs-add-on.sign-in.r.signing-out | added | part-7-contracts/google-docs-add-on/sign-in.md | how a person signs out of the sidebar, waiting on q.google-docs-add-on-sign-out |
| q.google-docs-add-on-google-writes-role-check, q.google-docs-add-on-docx-file, q.google-docs-add-on-sign-out | added | part-7-contracts/google-docs-add-on/00-about.md, part-7-contracts/google-docs-add-on/sign-in.md | the three questions, open |

## 3. New and changed rows in full

```change
id: chg.2026-11-26.google-docs-add-in
why: Vinay Khatri asked on LB-1077 for Clavia's Playbook pane inside Google Docs, as the Word add-in has it inside Word; he set the part, depth small and Playbook before Ask, and every behaviour is a question for the PM
decisions: [dec.2026-11-27.the-google-docs-add-on-asks-for-the-documents-scope, dec.2026-11-27.the-google-docs-add-on-is-private-to-unifyapps-for-testing]
added: [google-docs-add-on, google-docs-add-on.r.opens-from-the-add-on-menu, google-docs-add-on.r.who-may-use-the-sidebar, google-docs-add-on.r.how-it-is-installed, google-docs-add-on.r.what-it-may-reach-in-google, google-docs-add-on.r.google-may-frame-the-app, google-docs-add-on.r.the-pane-fits-the-sidebar, google-docs-add-on.f.scopes, google-docs-add-on.f.menu-entry, google-docs-add-on.history.run, google-docs-add-on.keep.a-run-and-the-document-text, google-docs-add-on.apply-suggestion, google-docs-add-on.apply-suggestion.r.three-ways-to-apply, google-docs-add-on.apply-suggestion.r.under-whose-name, google-docs-add-on.apply-suggestion.r.where-a-suggestion-is-not-allowed, google-docs-add-on.refine-suggestion, google-docs-add-on.refine-suggestion.r.edit-with-ai-rewrites-the-card, google-docs-add-on.run-playbook, google-docs-add-on.run-playbook.r.a-run-checks-the-document-as-word-does, google-docs-add-on.run-playbook.r.go-to-clause, google-docs-add-on.run-playbook.r.where-a-run-is-kept, google-docs-add-on.run-playbook.r.what-the-document-text-is-sent-to, google-docs-add-on.run-playbook.r.no-playbook-to-run, google-docs-add-on.run-playbook.r.the-document-cannot-be-read, google-docs-add-on.settle-their-suggestion, google-docs-add-on.settle-their-suggestion.r.accept-changes-in-the-doc, google-docs-add-on.settle-their-suggestion.r.a-suggestion-already-gone, google-docs-add-on.sign-in, google-docs-add-on.sign-in.r.signs-in-as-the-pm-settles, google-docs-add-on.sign-in.r.a-signed-out-sidebar, google-docs-add-on.undo-suggestion, google-docs-add-on.undo-suggestion.r.undo-takes-the-apply-back, google-docs-add-on.undo-suggestion.r.after-an-accept, feat.contract-review-in-editor, feat.contract-review-in-editor.scope.google-docs-playbook, feat.contract-review-in-editor.scope.google-docs-apply, feat.contract-review-in-editor.scope.google-docs-their-suggestions, feat.contract-review-in-editor.scope.google-docs-edit-with-ai, feat.contract-review-in-editor.scope.google-docs-ask-clavia, feat.contract-review-in-editor.scope.word-pane, feat.contract-review-in-editor.step.open, feat.contract-review-in-editor.step.sign-in, feat.contract-review-in-editor.step.run, feat.contract-review-in-editor.step.rerun, feat.contract-review-in-editor.step.go-to-clause, feat.contract-review-in-editor.step.apply-tracked, feat.contract-review-in-editor.step.apply-with-comment, feat.contract-review-in-editor.step.apply-untracked, feat.contract-review-in-editor.step.undo, feat.contract-review-in-editor.step.accept-theirs, feat.contract-review-in-editor.step.edit-with-ai, screen.google-docs-sidebar, screen.google-docs-sidebar.apply-tracked, screen.google-docs-sidebar.apply-untracked, screen.google-docs-sidebar.apply-with-comment, screen.google-docs-sidebar.edit-with-ai, screen.google-docs-sidebar.rerun, screen.google-docs-sidebar.run, screen.google-docs-sidebar.sign-in, screen.google-docs-sidebar.their-accept, screen.google-docs-sidebar.undo, screen.google-docs-sidebar.open-clavia, screen.google-docs-sidebar.playbook-pick, screen.google-docs-sidebar.go-to-clause, screen.google-docs-sidebar.position-pick, google-docs-add-on.settle-their-suggestion.r.undo-an-accept, feat.contract-review-in-editor.scope.google-docs-word-extras, google-docs-add-on.run-playbook.r.a-long-run-is-heard-clause-by-clause, google-docs-add-on.run-playbook.r.one-run-at-a-time-in-a-sidebar, google-docs-add-on.run-playbook.r.the-word-panes-list-extras, google-docs-add-on.apply-suggestion.r.a-changed-clause-is-refused, google-docs-add-on.apply-suggestion.r.add-a-missing-clause, google-docs-add-on.apply-suggestion.r.add-comment-on-an-applied-clause, google-docs-add-on.erase-a-run, google-docs-add-on.erase-a-run.r.after-90-days-with-no-run, google-docs-add-on.erase-a-run.r.when-the-readers-account-is-removed, q.google-docs-add-on-erase-a-run-how-often, screen.google-docs-sidebar.add-missing, screen.google-docs-sidebar.add-comment, screen.google-docs-sidebar.run-another, screen.google-docs-sidebar.filter, screen.google-docs-sidebar.dismiss, feat.contract-review-in-editor.step.add-missing, feat.contract-review-in-editor.step.add-comment, feat.contract-review-in-editor.step.run-another, feat.contract-review-in-editor.step.narrow-the-list, feat.contract-review-in-editor.work.erase-a-run, actor.google-docs-run-erase-timer, target.google-docs-sidebar-load, google-docs-add-on.ask-clavia, google-docs-add-on.ask-clavia.r.clavia-answers-from-the-google-doc, google-docs-add-on.ask-clavia.r.edits-come-as-clause-cards, google-docs-add-on.ask-clavia.r.who-may-ask, google-docs-add-on.ask-clavia.r.where-the-chat-is-kept, google-docs-add-on.ask-clavia.r.what-the-document-text-is-sent-to, google-docs-add-on.ask-clavia.r.the-word-ask-tabs-way, google-docs-add-on.ask-clavia.r.a-document-tool-that-fails-or-stalls, screen.google-docs-sidebar.tab-playbook, screen.google-docs-sidebar.tab-ask, screen.google-docs-sidebar.ask-send, screen.google-docs-sidebar.ask-skill-library, screen.google-docs-sidebar.ask-card-apply, screen.google-docs-sidebar.ask-card-undo, feat.contract-review-in-editor.step.switch-tab, feat.contract-review-in-editor.step.ask, feat.contract-review-in-editor.step.ask-apply, google-docs-add-on.r.how-customers-domains-get-it, q.google-docs-add-on-install-for-customers, feat.contract-review-in-editor.scope.google-docs-customer-install, google-docs-add-on.r.google-writes-check-the-legal-role, google-docs-add-on.r.a-docx-file-has-no-add-on-menu, google-docs-add-on.sign-in.r.signing-out, google-docs-add-on.x.priya-applies-from-the-sidebar, google-docs-add-on.x.ana-opens-a-docx-file, google-docs-add-on.sign-in.x.ana-signs-out, q.google-docs-add-on-google-writes-role-check, q.google-docs-add-on-docx-file, q.google-docs-add-on-sign-out]
changed: [book.features, book.screens-part-7-contracts, feat.contract-review-in-editor.scope.google-docs-ask-clavia, google-docs-add-on.r.how-it-is-installed, google-docs-add-on.r.what-it-may-reach-in-google, google-docs-add-on.f.scopes]
removed: []
```

The rows are written in the book as section 2 gives them. The note stays open until the PM answers its
questions on cards.
