---
id: chg.2026-11-27.google-docs-add-on-sidebar
kind: change
title: Clavia's Playbook and Ask panes in a Google Docs sidebar, built from the book
slice: slice.google-docs-add-on-sidebar
status: open
skill_version: git:37cdd11a5 files:882d9a07
---

# Clavia's Playbook and Ask panes in a Google Docs sidebar, built from the book

## 1. Why
Vinay Khatri asked for a Google Docs add-on with every feature of the Word add-in's pane (pm:request-2026-11-26-google-docs-add-in.md "has all features supported in teh microsoft word add in"). The rows came into the book through chg.2026-11-26.google-docs-add-in; this slice builds all of them, so each is listed here unchanged, and the code follows it. Where the code differs today (scopes, a run's source, table cells, the token's copy), the row is kept and the code must change.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| google-docs-add-on | changed | part-7-contracts/google-docs-add-on/00-about.md | target text kept; `ours: no-code-yet` and "nothing of it is built" go when write-back records the build; why: d.10 |
| google-docs-add-on.apply-suggestion | changed | part-7-contracts/google-docs-add-on/apply-suggestion.md | target text kept; `ours: no-code-yet` goes when write-back records the build; why: d.10, t.18, t.36 |
| google-docs-add-on.apply-suggestion.r.a-changed-clause-is-refused | changed | part-7-contracts/google-docs-add-on/apply-suggestion.md | target text kept; the code must follow it; why: t.23 |
| google-docs-add-on.apply-suggestion.r.add-a-missing-clause | changed | part-7-contracts/google-docs-add-on/apply-suggestion.md | target text kept; the code must follow it; why: t.24 |
| google-docs-add-on.apply-suggestion.r.add-comment-on-an-applied-clause | changed | part-7-contracts/google-docs-add-on/apply-suggestion.md | target text kept; the code must follow it; why: t.25 |
| google-docs-add-on.apply-suggestion.r.three-ways-to-apply | changed | part-7-contracts/google-docs-add-on/apply-suggestion.md | target text kept; the code must follow it; why: t.18 |
| google-docs-add-on.apply-suggestion.r.under-whose-name | changed | part-7-contracts/google-docs-add-on/apply-suggestion.md | target text kept; the code must follow it; why: t.19 |
| google-docs-add-on.apply-suggestion.r.where-a-suggestion-is-not-allowed | changed | part-7-contracts/google-docs-add-on/apply-suggestion.md | target text kept; the code must follow it, and the table-cell example waits on o.01 and o.02 in decide-cases; why: d.02, d.03, d.09; decided: dec.2026-11-27.google-docs-places-without-suggestions-come-from-one-real-call: make the one real call first, then turn Apply as tracked change and Apply with comment off only where Google refused, and refuse a clause across cells or tabs with its reason |
| google-docs-add-on.ask-clavia | changed | part-7-contracts/google-docs-add-on/ask-clavia.md | target text kept; `ours: no-code-yet` goes when write-back records the build; why: d.10, t.31, t.36 |
| google-docs-add-on.ask-clavia.r.a-document-tool-that-fails-or-stalls | changed | part-7-contracts/google-docs-add-on/ask-clavia.md | target text kept; the code must follow it; why: t.33 |
| google-docs-add-on.ask-clavia.r.clavia-answers-from-the-google-doc | changed | part-7-contracts/google-docs-add-on/ask-clavia.md | target text kept; the code must follow it; why: t.39 |
| google-docs-add-on.ask-clavia.r.edits-come-as-clause-cards | changed | part-7-contracts/google-docs-add-on/ask-clavia.md | target text kept; the code must follow it; why: t.31 |
| google-docs-add-on.ask-clavia.r.the-word-ask-tabs-way | changed | part-7-contracts/google-docs-add-on/ask-clavia.md | target text kept; the code must follow it; why: t.34 |
| google-docs-add-on.ask-clavia.r.what-the-document-text-is-sent-to | changed | part-7-contracts/google-docs-add-on/ask-clavia.md | target text kept; the code must follow it; why: request |
| google-docs-add-on.ask-clavia.r.where-the-chat-is-kept | changed | part-7-contracts/google-docs-add-on/ask-clavia.md | target text kept; the code must follow it; why: t.32; decided: dec.2026-11-26.a-google-docs-ask-chat-stays-out-of-history: kept for the person, reopened only in the sidebar on that same Google Doc, and not listed in History |
| google-docs-add-on.ask-clavia.r.who-may-ask | changed | part-7-contracts/google-docs-add-on/ask-clavia.md | target text kept; the code must follow it; why: request |
| google-docs-add-on.erase-a-run | changed | part-7-contracts/google-docs-add-on/erase-a-run.md | target text kept; the code must follow it; why: t.35 |
| google-docs-add-on.erase-a-run.r.after-90-days-with-no-run | changed | part-7-contracts/google-docs-add-on/erase-a-run.md | target text kept; the code must follow it; why: t.35; decided: dec.2026-11-26.a-google-docs-run-is-erased-after-90-days: a run is replaced by the reader's next run on the same document and playbook, and erased after 90 days with no run, or when the reader's account is removed; decided: dec.2026-11-27.the-google-docs-run-erase-runs-once-a-day: once a day, and a removed reader's runs go on its next run, so within a day |
| google-docs-add-on.erase-a-run.r.when-the-readers-account-is-removed | changed | part-7-contracts/google-docs-add-on/erase-a-run.md | target text kept; the code must follow it; why: t.35; decided: dec.2026-11-26.a-google-docs-run-is-erased-after-90-days: a run is replaced by the reader's next run on the same document and playbook, and erased after 90 days with no run, or when the reader's account is removed; decided: dec.2026-11-27.the-google-docs-run-erase-runs-once-a-day: once a day, and a removed reader's runs go on its next run, so within a day |
| google-docs-add-on.history.run | changed | part-7-contracts/google-docs-add-on/00-about.md | target text kept; the code must follow it; why: t.37 |
| google-docs-add-on.keep.a-run-and-the-document-text | changed | part-7-contracts/google-docs-add-on/00-about.md | target text kept; the code must follow it; why: t.13, t.38; decided: dec.2026-11-26.a-google-docs-run-is-erased-after-90-days: a run is replaced by the reader's next run on the same document and playbook, and erased after 90 days with no run, or when the reader's account is removed |
| google-docs-add-on.refine-suggestion | changed | part-7-contracts/google-docs-add-on/refine-suggestion.md | target text kept; `ours: no-code-yet` goes when write-back records the build; why: d.10, t.30, t.36 |
| google-docs-add-on.refine-suggestion.r.edit-with-ai-rewrites-the-card | changed | part-7-contracts/google-docs-add-on/refine-suggestion.md | target text kept; the code must follow it; why: t.30 |
| google-docs-add-on.run-playbook | changed | part-7-contracts/google-docs-add-on/run-playbook.md | target text kept; `ours: no-code-yet` goes when write-back records the build; why: d.10, t.10, t.12, t.36 |
| google-docs-add-on.run-playbook.r.a-long-run-is-heard-clause-by-clause | changed | part-7-contracts/google-docs-add-on/run-playbook.md | target text kept; the code must follow it; why: t.15 |
| google-docs-add-on.run-playbook.r.a-run-checks-the-document-as-word-does | changed | part-7-contracts/google-docs-add-on/run-playbook.md | target text kept; how a table, a header and a footer are read is decided in decide-cases (o.02); why: d.07, t.10 |
| google-docs-add-on.run-playbook.r.go-to-clause | changed | part-7-contracts/google-docs-add-on/run-playbook.md | target text kept; the code must follow it; why: t.17 |
| google-docs-add-on.run-playbook.r.no-playbook-to-run | changed | part-7-contracts/google-docs-add-on/run-playbook.md | target text kept; the code must follow it; why: t.12 |
| google-docs-add-on.run-playbook.r.one-run-at-a-time-in-a-sidebar | changed | part-7-contracts/google-docs-add-on/run-playbook.md | target text kept; the code must follow it; why: t.16 |
| google-docs-add-on.run-playbook.r.the-document-cannot-be-read | changed | part-7-contracts/google-docs-add-on/run-playbook.md | target text kept; the code must follow it; why: t.12 |
| google-docs-add-on.run-playbook.r.the-word-panes-list-extras | changed | part-7-contracts/google-docs-add-on/run-playbook.md | target text kept; the code must follow it; why: t.12 |
| google-docs-add-on.run-playbook.r.what-the-document-text-is-sent-to | changed | part-7-contracts/google-docs-add-on/run-playbook.md | target text kept; the code must follow it; why: t.13, t.38 |
| google-docs-add-on.run-playbook.r.where-a-run-is-kept | changed | part-7-contracts/google-docs-add-on/run-playbook.md | target text kept; the code must follow it; why: d.04; decided: dec.2026-11-26.a-google-docs-run-is-erased-after-90-days: a run is replaced by the reader's next run on the same document and playbook, and erased after 90 days with no run, or when the reader's account is removed; decided: dec.2026-11-26.a-google-docs-run-is-kept-as-the-word-pane-keeps-it: as the Word pane: one OBJ_lb_contract per reader, Google document and playbook, marked source google, with its review clause rows, and the sidebar does not reopen it after a reload |
| google-docs-add-on.settle-their-suggestion | changed | part-7-contracts/google-docs-add-on/settle-their-suggestion.md | target text kept; `ours: no-code-yet` goes when write-back records the build; why: d.10, t.28, t.36 |
| google-docs-add-on.settle-their-suggestion.r.a-suggestion-already-gone | changed | part-7-contracts/google-docs-add-on/settle-their-suggestion.md | target text kept; the code must follow it; why: request |
| google-docs-add-on.settle-their-suggestion.r.accept-changes-in-the-doc | changed | part-7-contracts/google-docs-add-on/settle-their-suggestion.md | target text kept; the code must follow it; why: t.28 |
| google-docs-add-on.settle-their-suggestion.r.undo-an-accept | changed | part-7-contracts/google-docs-add-on/settle-their-suggestion.md | target text kept; the code must follow it; why: t.29 |
| google-docs-add-on.sign-in | changed | part-7-contracts/google-docs-add-on/sign-in.md | target text kept; `ours: no-code-yet` goes when write-back records the build; why: d.10, t.07, t.08 |
| google-docs-add-on.sign-in.r.a-signed-out-sidebar | changed | part-7-contracts/google-docs-add-on/sign-in.md | target text kept; the code must follow it; why: request |
| google-docs-add-on.sign-in.r.signs-in-as-the-pm-settles | changed | part-7-contracts/google-docs-add-on/sign-in.md | target text kept; the code must follow it; why: d.05; decided: dec.2026-11-26.the-google-docs-sidebar-signs-in-by-pop-up-and-token: a sign-in pop-up, then a token the add-on keeps for the sidebar's calls, lasting as long as the app's own sign-in |
| google-docs-add-on.undo-suggestion | changed | part-7-contracts/google-docs-add-on/undo-suggestion.md | target text kept; `ours: no-code-yet` goes when write-back records the build; why: d.10, t.26, t.36 |
| google-docs-add-on.undo-suggestion.r.after-an-accept | changed | part-7-contracts/google-docs-add-on/undo-suggestion.md | target text kept; the code must follow it; why: t.27 |
| google-docs-add-on.undo-suggestion.r.undo-takes-the-apply-back | changed | part-7-contracts/google-docs-add-on/undo-suggestion.md | target text kept; the code must follow it; why: t.26 |
| screen.google-docs-sidebar.add-comment | changed | screens/part-7-contracts.md | target text kept; the code must follow it; why: t.25 |
| screen.google-docs-sidebar.add-missing | changed | screens/part-7-contracts.md | target text kept; the code must follow it; why: t.24 |
| screen.google-docs-sidebar.apply-tracked | changed | screens/part-7-contracts.md | target text kept; the code must follow it; why: t.18 |
| screen.google-docs-sidebar.apply-untracked | changed | screens/part-7-contracts.md | target text kept; the code must follow it; why: t.18 |
| screen.google-docs-sidebar.apply-with-comment | changed | screens/part-7-contracts.md | target text kept; the code must follow it; why: t.18 |
| screen.google-docs-sidebar.ask-card-apply | changed | screens/part-7-contracts.md | target text kept; the code must follow it; why: t.31 |
| screen.google-docs-sidebar.ask-card-undo | changed | screens/part-7-contracts.md | target text kept; the code must follow it; why: t.26 |
| screen.google-docs-sidebar.ask-send | changed | screens/part-7-contracts.md | target text kept; the code must follow it; why: t.31 |
| screen.google-docs-sidebar.dismiss | changed | screens/part-7-contracts.md | target text kept; the code must follow it; why: t.12 |
| screen.google-docs-sidebar.edit-with-ai | changed | screens/part-7-contracts.md | target text kept; the code must follow it; why: t.30 |
| screen.google-docs-sidebar.filter | changed | screens/part-7-contracts.md | target text kept; the code must follow it; why: t.12 |
| screen.google-docs-sidebar.go-to-clause | changed | screens/part-7-contracts.md | target text kept; the code must follow it; why: t.17 |
| screen.google-docs-sidebar.rerun | changed | screens/part-7-contracts.md | target text kept; the code must follow it; why: t.12 |
| screen.google-docs-sidebar.run | changed | screens/part-7-contracts.md | target text kept; the code must follow it; why: t.12 |
| screen.google-docs-sidebar.run-another | changed | screens/part-7-contracts.md | target text kept; the code must follow it; why: t.12 |
| screen.google-docs-sidebar.sign-in | changed | screens/part-7-contracts.md | target text kept; the code must follow it; why: t.07 |
| screen.google-docs-sidebar.their-accept | changed | screens/part-7-contracts.md | target text kept; the code must follow it; why: t.28 |
| screen.google-docs-sidebar.undo | changed | screens/part-7-contracts.md | target text kept; the code must follow it; why: t.26 |
| google-docs-add-on.r.opens-from-the-add-on-menu | changed | part-7-contracts/google-docs-add-on/00-about.md | target text kept; the code must follow it; why: t.01 |
| google-docs-add-on.r.who-may-use-the-sidebar | changed | part-7-contracts/google-docs-add-on/00-about.md | target text kept; the code must follow it; why: t.05 |
| google-docs-add-on.r.how-it-is-installed | changed | part-7-contracts/google-docs-add-on/00-about.md | target text kept; the code must follow it; why: request |
| google-docs-add-on.r.how-customers-domains-get-it | changed | part-7-contracts/google-docs-add-on/00-about.md | target text kept; the code must follow it; why: request |
| google-docs-add-on.r.what-it-may-reach-in-google | changed | part-7-contracts/google-docs-add-on/00-about.md | target text kept; the code must follow it; why: d.01 |
| google-docs-add-on.r.google-may-frame-the-app | changed | part-7-contracts/google-docs-add-on/00-about.md | target text kept; the allowed sidebar origins are decided in decide-cases (o.03); why: d.08 |
| google-docs-add-on.r.the-pane-fits-the-sidebar | changed | part-7-contracts/google-docs-add-on/00-about.md | target text kept; the code must follow it; why: t.09 |
| google-docs-add-on.f.scopes | changed | part-7-contracts/google-docs-add-on/00-about.md | target text kept; the code must follow it; why: d.01 |
| google-docs-add-on.f.menu-entry | changed | part-7-contracts/google-docs-add-on/00-about.md | target text kept; the code must follow it; why: t.01 |
| screen.google-docs-sidebar | changed | screens/part-7-contracts.md | target text kept; the code must follow it; why: t.12, t.36 |
| screen.google-docs-sidebar.open-clavia | changed | screens/part-7-contracts.md | target text kept; the code must follow it; why: t.01 |
| screen.google-docs-sidebar.playbook-pick | changed | screens/part-7-contracts.md | target text kept; the code must follow it; why: t.12 |
| screen.google-docs-sidebar.position-pick | changed | screens/part-7-contracts.md | target text kept; the code must follow it; why: t.12 |
| screen.google-docs-sidebar.tab-playbook | changed | screens/part-7-contracts.md | target text kept; the code must follow it; why: t.12 |
| screen.google-docs-sidebar.tab-ask | changed | screens/part-7-contracts.md | target text kept; the code must follow it; why: t.31 |
| screen.google-docs-sidebar.ask-skill-library | changed | screens/part-7-contracts.md | target text kept; the code must follow it; why: t.34 |

## 3. New and changed rows in full

```change
id: chg.2026-11-27.google-docs-add-on-sidebar
why: build the Google Docs sidebar the book describes; the code follows the book where it differs today
decisions: [dec.2026-11-26.a-google-docs-ask-chat-stays-out-of-history, dec.2026-11-26.a-google-docs-run-is-erased-after-90-days, dec.2026-11-26.a-google-docs-run-is-kept-as-the-word-pane-keeps-it, dec.2026-11-26.the-google-docs-sidebar-signs-in-by-pop-up-and-token, dec.2026-11-27.google-docs-places-without-suggestions-come-from-one-real-call, dec.2026-11-27.the-google-docs-run-erase-runs-once-a-day]
added: []
changed: [google-docs-add-on, google-docs-add-on.apply-suggestion, google-docs-add-on.apply-suggestion.r.a-changed-clause-is-refused, google-docs-add-on.apply-suggestion.r.add-a-missing-clause, google-docs-add-on.apply-suggestion.r.add-comment-on-an-applied-clause, google-docs-add-on.apply-suggestion.r.three-ways-to-apply, google-docs-add-on.apply-suggestion.r.under-whose-name, google-docs-add-on.apply-suggestion.r.where-a-suggestion-is-not-allowed, google-docs-add-on.ask-clavia, google-docs-add-on.ask-clavia.r.a-document-tool-that-fails-or-stalls, google-docs-add-on.ask-clavia.r.clavia-answers-from-the-google-doc, google-docs-add-on.ask-clavia.r.edits-come-as-clause-cards, google-docs-add-on.ask-clavia.r.the-word-ask-tabs-way, google-docs-add-on.ask-clavia.r.what-the-document-text-is-sent-to, google-docs-add-on.ask-clavia.r.where-the-chat-is-kept, google-docs-add-on.ask-clavia.r.who-may-ask, google-docs-add-on.erase-a-run, google-docs-add-on.erase-a-run.r.after-90-days-with-no-run, google-docs-add-on.erase-a-run.r.when-the-readers-account-is-removed, google-docs-add-on.history.run, google-docs-add-on.keep.a-run-and-the-document-text, google-docs-add-on.refine-suggestion, google-docs-add-on.refine-suggestion.r.edit-with-ai-rewrites-the-card, google-docs-add-on.run-playbook, google-docs-add-on.run-playbook.r.a-long-run-is-heard-clause-by-clause, google-docs-add-on.run-playbook.r.a-run-checks-the-document-as-word-does, google-docs-add-on.run-playbook.r.go-to-clause, google-docs-add-on.run-playbook.r.no-playbook-to-run, google-docs-add-on.run-playbook.r.one-run-at-a-time-in-a-sidebar, google-docs-add-on.run-playbook.r.the-document-cannot-be-read, google-docs-add-on.run-playbook.r.the-word-panes-list-extras, google-docs-add-on.run-playbook.r.what-the-document-text-is-sent-to, google-docs-add-on.run-playbook.r.where-a-run-is-kept, google-docs-add-on.settle-their-suggestion, google-docs-add-on.settle-their-suggestion.r.a-suggestion-already-gone, google-docs-add-on.settle-their-suggestion.r.accept-changes-in-the-doc, google-docs-add-on.settle-their-suggestion.r.undo-an-accept, google-docs-add-on.sign-in, google-docs-add-on.sign-in.r.a-signed-out-sidebar, google-docs-add-on.sign-in.r.signs-in-as-the-pm-settles, google-docs-add-on.undo-suggestion, google-docs-add-on.undo-suggestion.r.after-an-accept, google-docs-add-on.undo-suggestion.r.undo-takes-the-apply-back, screen.google-docs-sidebar.add-comment, screen.google-docs-sidebar.add-missing, screen.google-docs-sidebar.apply-tracked, screen.google-docs-sidebar.apply-untracked, screen.google-docs-sidebar.apply-with-comment, screen.google-docs-sidebar.ask-card-apply, screen.google-docs-sidebar.ask-card-undo, screen.google-docs-sidebar.ask-send, screen.google-docs-sidebar.dismiss, screen.google-docs-sidebar.edit-with-ai, screen.google-docs-sidebar.filter, screen.google-docs-sidebar.go-to-clause, screen.google-docs-sidebar.rerun, screen.google-docs-sidebar.run, screen.google-docs-sidebar.run-another, screen.google-docs-sidebar.sign-in, screen.google-docs-sidebar.their-accept, screen.google-docs-sidebar.undo, google-docs-add-on.r.opens-from-the-add-on-menu, google-docs-add-on.r.who-may-use-the-sidebar, google-docs-add-on.r.how-it-is-installed, google-docs-add-on.r.how-customers-domains-get-it, google-docs-add-on.r.what-it-may-reach-in-google, google-docs-add-on.r.google-may-frame-the-app, google-docs-add-on.r.the-pane-fits-the-sidebar, google-docs-add-on.f.scopes, google-docs-add-on.f.menu-entry, screen.google-docs-sidebar, screen.google-docs-sidebar.open-clavia, screen.google-docs-sidebar.playbook-pick, screen.google-docs-sidebar.position-pick, screen.google-docs-sidebar.tab-playbook, screen.google-docs-sidebar.tab-ask, screen.google-docs-sidebar.ask-skill-library]
removed: []
```

### part-7-contracts/google-docs-add-on/apply-suggestion.md, 2. Rules

#### google-docs-add-on.apply-suggestion.r.a-changed-clause-is-refused · Apply and Undo are refused on a clause that changed, and wait for each other
**If** the clause's words changed in the Google Doc since the run, or the person has only comment or view access and Google refuses the edit, **then the system shall** refuse Apply and Undo with the reason on the card, as the Word pane does; **while** an apply or an undo runs, the card's buttons are off.

#### google-docs-add-on.apply-suggestion.r.add-a-missing-clause · Add writes a missing clause in, the same three ways
**When** a person who may apply presses one of the three Add choices on a missing clause's card, **the system shall** write the playbook's wording in after the section the run named, or at the document's end when it named none, in the same way the matching Apply choice writes, under the signed-in Google user's own name, as the Word pane's Add does.

#### google-docs-add-on.apply-suggestion.r.add-comment-on-an-applied-clause · Add comment writes a comment on a clause already applied
**When** a person who may apply types a comment on a card already applied and presses Add comment, **the system shall** write it into the Google Doc as a comment anchored to the clause, under the signed-in Google user's own name, as the Word pane's Add comment does.

#### google-docs-add-on.apply-suggestion.r.three-ways-to-apply · The three ways to apply, in Google's terms
**When** a person who may apply picks a position on a card and presses one of the three Apply choices, **the system shall** write that position's wording into the clause in the Google Doc: Apply as tracked change writes a Google suggestion, Apply with comment writes the suggestion and a comment anchored to the clause in the words the person types in a box on the card, as Word, and Apply without tracking writes a plain edit with no mark.

#### google-docs-add-on.apply-suggestion.r.under-whose-name · The suggestion and the comment carry the signed-in Google user's own name
**When** an apply writes a suggestion or a comment into the Google Doc, **the system shall** write it under the signed-in Google user's own name, as Word writes under the Word user's name.

#### google-docs-add-on.apply-suggestion.r.where-a-suggestion-is-not-allowed · A clause where Google allows no suggestion
**If** the clause sits where Google allows no suggestion, as one real Google call on a table cell, a header and a footer shows, **then the system shall** turn Apply as tracked change and Apply with comment off on that card, with the reason, and keep Apply without tracking; a clause that runs across two table cells or two tabs is refused on the card with its reason.


### part-7-contracts/google-docs-add-on/ask-clavia.md, 2. Rules

#### google-docs-add-on.ask-clavia.r.a-document-tool-that-fails-or-stalls · A document tool that fails or never answers is asked once more, then answered as a failure, so the turn never hangs
**If** a document tool Clavia calls in the sidebar fails, or Google does not answer it within a fixed wait, **then the system shall** ask it once more; after a second failure or silence, Clavia **shall** reply from what it has read so far, or tell the person plainly that reading the Google Doc failed, and the turn **shall not** hang without a reply.

#### google-docs-add-on.ask-clavia.r.clavia-answers-from-the-google-doc · Clavia reads the open Google Doc through Google and answers quoting it
**When** a person who may ask sends a question in the sidebar's Ask Clavia tab, **the system shall** send it to Clavia, the `clavia_agent` agent, with the Word pane's document tools (get_doc_overview, search_doc_text, read_doc_section and the rest), each answered by the add-on from the open Google Doc through Google, one short call per tool, and nothing else of the person's Google account; Clavia **shall** answer quoting the document's words.

#### google-docs-add-on.ask-clavia.r.edits-come-as-clause-cards · Clavia's edits come as clause cards the person applies as a Google suggestion
**When** Clavia, asked in the sidebar's Ask Clavia tab, proposes a change to the Google Doc, **the system shall** show it as a clause card in the chat, as the Word pane's Ask tab draws one, with the clause, what is wrong with it, the wordings on offer and Apply, whose menu is the Playbook card's three ways (google-docs-add-on.apply-suggestion), a Google suggestion first; Clavia **shall not** write into the document itself.

#### google-docs-add-on.ask-clavia.r.the-word-ask-tabs-way · The Ask Clavia tab works as the Word pane's Ask tab: the selection chip, clause chips, the thinking line and the skill library
**While** the sidebar's Ask Clavia tab is open, **the system shall** work as the Word pane's Ask tab and the request document's Ask tab do: words selected in the Google Doc ride on the next question as a chip; a clause Clavia names in its answer is a chip that selects that clause in the Google Doc, and says so when the clause is gone; the reply's steps fold under one line that says how long Clavia thought and what it did; a "/" at the start of a word opens the skill library, and a picked skill is the one Clavia loads on that turn; Send stays off while the box is blank.

#### google-docs-add-on.ask-clavia.r.what-the-document-text-is-sent-to · The Google Doc's words Clavia reads go to Clavia for the turn only
**When** Clavia reads the open Google Doc for a question, **the system shall** send the words it reads only to the platform's own agent for that turn, and **shall not** keep them anywhere but in the chat's own turns, which hold the question, Clavia's answer and its quotes.

#### google-docs-add-on.ask-clavia.r.where-the-chat-is-kept · Where a chat from the sidebar is kept, and whether History lists it
**When** someone has a turn in the sidebar's Ask Clavia tab, **the system shall** keep that chat for them alone, so two people asking about one Google Doc get two chats, bring it back only when they open the sidebar's Ask Clavia tab on that same Google Doc, and **shall not** show it in the app's History list.

#### google-docs-add-on.ask-clavia.r.who-may-ask · Only the Legal access role may ask Clavia in the sidebar, checked on the server for every call
**If** someone without the Legal access role sends a question in the sidebar's Ask Clavia tab, or calls the server straight, **then the system shall** refuse it on the server for every call, and Clavia **shall** read nothing of the document.


### part-7-contracts/google-docs-add-on/erase-a-run.md, 2. Rules

#### google-docs-add-on.erase-a-run.r.after-90-days-with-no-run · A run with no new run for 90 days is erased
**When** the erase timer runs, once a day, **the system shall** erase every Google Docs run (an OBJ_lb_contract marked source google) whose reader has not run that playbook on that document for 90 days, however many there are, with its review clause rows, for good.

#### google-docs-add-on.erase-a-run.r.when-the-readers-account-is-removed · A removed reader's runs are erased
**When** a reader's account is removed from the workspace, **the system shall** erase every Google Docs run of that reader, with its review clause rows, for good (dec.2026-11-26.a-google-docs-run-is-erased-after-90-days), as soon as q.google-docs-add-on-erase-a-run-how-often settles.


### part-7-contracts/google-docs-add-on/00-about.md, 11. History rule

| id | action | record written | copies fields | name readable after target delete | kept for | source |
|---|---|---|---|---|---|---|
| google-docs-add-on.history.run | google-docs-add-on.run-playbook, google-docs-add-on.apply-suggestion, google-docs-add-on.undo-suggestion, google-docs-add-on.settle-their-suggestion | none in the app: Google's own version history is the record (dec.2026-11-26.a-google-docs-sidebar-writes-no-history-in-the-app) | n/a: no history row of the app's is written | n/a: no history row exists | n/a: the app writes no history row; Google keeps its own version history | pm:answers.md "none in the app: Google's own version history is the record" |

### part-7-contracts/google-docs-add-on/00-about.md, 12. Keep and erase rule

| id | rule | duty | source |
|---|---|---|---|
| google-docs-add-on.keep.a-run-and-the-document-text | The document's text, title and address go to the analysis only for the run and are not kept; the run's review clause rows keep each clause's words until the reader's next run on the same document and playbook replaces them, and the run is erased after 90 days with no run, or when the reader's account is removed (dec.2026-11-26.the-google-doc-text-is-sent-for-the-run-only, dec.2026-11-26.a-google-docs-run-is-erased-after-90-days) | GDPR Art. 17: the clause words do not outlive the reader's use of them | pm:answers.md "the text goes to the analysis only for the run and is not kept; the review clause rows keep each clause's words, as the Word pane's do, until the run is replaced" · pm:answers.md "a run is replaced by the reader's next run on the same document and playbook, and erased after 90 days with no run, or when the reader's account is removed" |

### part-7-contracts/google-docs-add-on/refine-suggestion.md, 2. Rules

#### google-docs-add-on.refine-suggestion.r.edit-with-ai-rewrites-the-card · Edit with AI rewrites the card's wording and writes nothing into the document
**When** someone allowed to apply sends Edit with AI from a sidebar card with their own words, **the system shall** send the clause and those words to the Word pane's refine automation, which reads the playbook's published version when it is called, and put Clavia's reworded position on that card alone, for as long as the sidebar is open, leaving the Google Doc as it was until the person applies; Send stays off while the words are blank.


### part-7-contracts/google-docs-add-on/run-playbook.md, 2. Rules

#### google-docs-add-on.run-playbook.r.a-long-run-is-heard-clause-by-clause · A long run is started by the sidebar's own page and heard clause by clause
**When** a run starts, **the system shall** start it from the sidebar's own web page and show each clause as it finishes, never waiting on one Apps Script call; **when** the person closes the sidebar while it goes, the list goes with it, and the run's result is kept only as google-docs-add-on.run-playbook.r.where-a-run-is-kept says.

#### google-docs-add-on.run-playbook.r.a-run-checks-the-document-as-word-does · A run checks each clause and lists them, as the Word pane does
**When** a person who may run picks a playbook in the sidebar and presses Run, **the system shall** read the open document's text from Google, with suggestions shown as accepted, check it against the playbook, and list the clauses with their cards as the Word pane's Playbook tab does, in its states, words and behaviour, with only the four Google differences: the sidebar does not follow the cursor, it counts section numbers itself, Go to clause selects the clause, and the text is read with suggestions shown as accepted.

#### google-docs-add-on.run-playbook.r.go-to-clause · Go to clause moves the document to the clause
**When** a person presses Go to clause on a card, **the system shall** select that clause in Google Docs, as the Word pane's Go to clause does, and write nothing.

#### google-docs-add-on.run-playbook.r.no-playbook-to-run · A person with no playbook to run
**If** the signed-in person may see no published playbook, **then the system shall** show the Word pane's empty list, with a line that no playbook is published for them yet, and offer no Run.

#### google-docs-add-on.run-playbook.r.one-run-at-a-time-in-a-sidebar · One run at a time in a sidebar, and each person's run is their own
**While** a run goes in a sidebar, **the system shall** keep Run off in that sidebar, and keep each person's run their own when two people run a playbook on the same Google Doc, as on a request's document.

#### google-docs-add-on.run-playbook.r.the-document-cannot-be-read · A document Google will not give, or a run that fails
**If** Google will not give the document's text, or the analysis fails, **then the system shall** show the Word pane's failed state: Couldn't run the playbook, the reason, Re-run playbook, and Run another playbook.

#### google-docs-add-on.run-playbook.r.the-word-panes-list-extras · The Word pane's list parts are in the sidebar
**While** a run's clauses are listed, **the system shall** show the Word pane's risk bar, filter and search over the clause list, let the person dismiss a proposal and bring it back, and offer Run another playbook, as the Word pane has them; none of them writes into the Google Doc.

#### google-docs-add-on.run-playbook.r.what-the-document-text-is-sent-to · The document's text goes to the analysis for the run only
**When** a run starts, **the system shall** send the document's text to the analysis only for that run and keep none of it; only the review clause rows keep each clause's words, as the Word pane's do, until the run is replaced.

#### google-docs-add-on.run-playbook.r.where-a-run-is-kept · A run is kept as the Word pane keeps it, marked source google
**When** a run finishes, **the system shall** keep it as the Word pane does: one OBJ_lb_contract per reader, Google document and playbook, marked source google, with its review clause rows, which the reader's next run on the same document and playbook replaces; the sidebar does not reopen it after a reload.


### part-7-contracts/google-docs-add-on/settle-their-suggestion.md, 2. Rules

#### google-docs-add-on.settle-their-suggestion.r.a-suggestion-already-gone · A suggestion settled or taken out before the press
**If** the suggestion is no longer in the Google Doc when Accept changes is pressed, **then the system shall** drop it from the card with a line saying so, and change nothing else in the document; a suggestion the person may not edit stays on the card with the reason, and a second press does nothing while the first runs.

#### google-docs-add-on.settle-their-suggestion.r.accept-changes-in-the-doc · Accept changes settles their suggestions in the Google Doc, as the Word pane does
**When** a person who may apply presses Accept changes on a clause's card, drawn only where the analysis says to accept the other side's changes, **the system shall** accept those suggestions in the Google Doc and turn the button into Undo, as the Word pane does; the sidebar offers no Reject.

#### google-docs-add-on.settle-their-suggestion.r.undo-an-accept · Undo after Accept changes, and the copy it needs
**When** a person presses Undo on a card whose other-side suggestions they accepted, **the system shall** put the clause back as it was before the accept, from a copy kept in the sidebar's memory only, so Undo goes when the sidebar closes.


### part-7-contracts/google-docs-add-on/sign-in.md, 2. Rules

#### google-docs-add-on.sign-in.r.a-signed-out-sidebar · A signed-out sidebar shows the Word pane's sign-in screen
**While** the person in the sidebar is not signed in, **the system shall** show the Word pane's sign-in screen, Sign in with the login page's identity providers, and the login page's own reason when a sign-in fails, and no clause cards.

#### google-docs-add-on.sign-in.r.signs-in-as-the-pm-settles · Sign in is a pop-up, then a token the add-on keeps
**When** a person presses Sign in in the sidebar and signs in, **the system shall** sign them in to Clavia through a sign-in pop-up, then keep a token for the sidebar's calls that lasts as long as the app's own sign-in, and show the Playbook pane; two presses of Sign in at once give one sign-in, as on the login page.


### part-7-contracts/google-docs-add-on/undo-suggestion.md, 2. Rules

#### google-docs-add-on.undo-suggestion.r.after-an-accept · Undo is hidden once the suggestion was accepted
**If** the suggestion the sidebar wrote was already accepted in the Google Doc, **then the system shall** hide Undo on that card and say the suggestion was accepted.

#### google-docs-add-on.undo-suggestion.r.undo-takes-the-apply-back · Undo takes the sidebar's own apply back
**When** a person who may apply presses Undo on a card they applied as a tracked change or with a comment, **the system shall** take that apply's suggestion and its comment out of the Google Doc, as the Word pane does; Undo is not offered after Apply without tracking, it lasts while the sidebar is open, and it is refused like an apply when the clause changed (google-docs-add-on.apply-suggestion.r.a-changed-clause-is-refused).


### screens/part-7-contracts.md, Controls

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.google-docs-sidebar.add-comment | Add comment | target, no code yet: on a card already applied | google-docs-add-on.apply-suggestion | actor.lawyer | pm:answers.md "in, all of them, as the Word pane has them" |
| screen.google-docs-sidebar.add-missing | Add as tracked change, Add without tracking, Add with comment | target, no code yet: the Add menu on a missing clause's card | google-docs-add-on.apply-suggestion | actor.lawyer | fe:review/labels.ts "/** The same three choices on a missing clause's card, which adds the clause (LB-632). */" |
| screen.google-docs-sidebar.apply-tracked | Apply as tracked change | target, no code yet: the card's Apply menu | google-docs-add-on.apply-suggestion | actor.lawyer | fe:review/labels.ts "tracked: 'Apply as tracked change'," |
| screen.google-docs-sidebar.apply-untracked | Apply without tracking | target, no code yet: the card's Apply menu | google-docs-add-on.apply-suggestion | actor.lawyer | fe:review/labels.ts "untracked: 'Apply without tracking'," |
| screen.google-docs-sidebar.apply-with-comment | Apply with comment | target, no code yet: the card's Apply menu | google-docs-add-on.apply-suggestion | actor.lawyer | fe:review/labels.ts "comment: 'Apply with comment'," |
| screen.google-docs-sidebar.ask-card-apply | Apply, with the same menu as a Playbook card | target, no code yet: the foot of one of Clavia's clause cards in the Ask Clavia chat | google-docs-add-on.apply-suggestion | actor.lawyer, actor.legal-admin | pm:request-2026-11-26-google-docs-add-in.md "has all features supported in teh microsoft word add in" |
| screen.google-docs-sidebar.ask-card-undo | Undo | target, no code yet: on an Ask Clavia clause card once it is applied | google-docs-add-on.undo-suggestion | actor.lawyer, actor.legal-admin | pm:request-2026-11-26-google-docs-add-in.md "has all features supported in teh microsoft word add in" |
| screen.google-docs-sidebar.ask-send | the composer, sent with Send or Enter | target, no code yet: the foot of the Ask Clavia tab | google-docs-add-on.ask-clavia | actor.lawyer, actor.legal-admin | pm:request-2026-11-26-google-docs-add-in.md "has all features supported in teh microsoft word add in" |
| screen.google-docs-sidebar.dismiss | dismiss a proposal, and bring it back | target, no code yet: on each clause card | no action: it changes only what the sidebar shows and writes nothing; see google-docs-add-on.run-playbook.r.the-word-panes-list-extras | actor.lawyer | pm:answers.md "in, all of them, as the Word pane has them" |
| screen.google-docs-sidebar.edit-with-ai | Edit with AI | target, no code yet: on each clause card | google-docs-add-on.refine-suggestion | actor.lawyer | fe:data/wordPlaybooks.ts "Edit with AI. Data source" |
| screen.google-docs-sidebar.filter | the risk bar, the filter and search over the clause list | target, no code yet: above the clause list | no action: it narrows what the list shows and writes nothing; see google-docs-add-on.run-playbook.r.the-word-panes-list-extras | actor.lawyer | pm:answers.md "in, all of them, as the Word pane has them" |
| screen.google-docs-sidebar.go-to-clause | Go to clause, on each clause card | target, no code yet: on each clause card | no action: it moves Google Docs' selection to the clause and writes nothing; see google-docs-add-on.run-playbook.r.go-to-clause | actor.lawyer | pm:request-2026-11-26-google-docs-add-in.md "we have build word add in for sharepoint check from there how can this be achived" |
| screen.google-docs-sidebar.rerun | Re-run playbook | target, no code yet: the pane, after a run or when a run failed | google-docs-add-on.run-playbook | actor.lawyer | fe:review/PlaybookReviewScreen.tsx "Couldn't run the playbook" |
| screen.google-docs-sidebar.run | Run | target, no code yet: under the picked playbook | google-docs-add-on.run-playbook | actor.lawyer | pm:request-2026-11-26-google-docs-add-in.md "Playbook first, Ask later" |
| screen.google-docs-sidebar.run-another | Run another playbook | target, no code yet: the pane, after a run or when a run failed | google-docs-add-on.run-playbook | actor.lawyer | pm:answers.md "in, all of them, as the Word pane has them" |
| screen.google-docs-sidebar.sign-in | Sign in | target, no code yet: the sidebar, while nobody is signed in | google-docs-add-on.sign-in | actor.lawyer | fe:word/WordSignIn.tsx "Signing in is the login page's own (routes/Login.tsx): the same" |
| screen.google-docs-sidebar.their-accept | Accept changes, on the other side's suggestions, turning into Undo once pressed | target, no code yet: on a clause card that holds the other side's suggestions | google-docs-add-on.settle-their-suggestion | actor.lawyer | fe:review/parts/AcceptChangesButton.tsx "Takes the other side's tracked changes on this clause, or puts them back." |
| screen.google-docs-sidebar.undo | Undo, after an apply | target, no code yet: on a card the person applied | google-docs-add-on.undo-suggestion | actor.lawyer | fe:review/labels.ts "Without tracking writes the wording straight in, and offers no Undo once applied." |
| screen.google-docs-sidebar.open-clavia | Clavia, in Google Docs' add-on menu | target, no code yet: Google Docs' add-on menu | no action: it opens the sidebar and writes nothing; see google-docs-add-on.r.opens-from-the-add-on-menu | actor.lawyer | pm:request-2026-11-26-google-docs-add-in.md "Create google doc add - in" |
| screen.google-docs-sidebar.playbook-pick | one published playbook's name | target, no code yet: the top of the Playbook pane | no action: it picks the playbook the next Run uses, and writes nothing | actor.lawyer | pm:request-2026-11-26-google-docs-add-in.md "Playbook first, Ask later" |
| screen.google-docs-sidebar.position-pick | Starting Position, or Fallback 1 to N | target, no code yet: on each clause card | no action: it picks the wording the next Apply or Edit with AI uses, and writes nothing | actor.lawyer | pm:request-2026-11-26-google-docs-add-in.md "we have build word add in for sharepoint check from there how can this be achived" |
| screen.google-docs-sidebar.tab-playbook | Playbook, with the open book | target, no code yet: the tab bar at the foot of the sidebar, on the left, as the Word pane has it | no action: switches the sidebar to the Playbook pane, and writes nothing | actor.lawyer, actor.legal-admin | fe:word/WordPane.tsx "Playbook on the left, Ask Clavia on the right" |
| screen.google-docs-sidebar.tab-ask | Ask Clavia, with the Clavia quill | target, no code yet: the tab bar at the foot of the sidebar, on the right, as the Word pane has it | no action: switches the sidebar to the Ask Clavia tab, and writes nothing | actor.lawyer, actor.legal-admin | fe:word/WordPane.tsx "Playbook on the left, Ask Clavia on the right" |
| screen.google-docs-sidebar.ask-skill-library | / at the start of a word, then a skill's own name from the menu under the box | target, no code yet: typed into the Ask Clavia composer; the menu opens under it (google-docs-add-on.ask-clavia.r.the-word-ask-tabs-way) | no action: opens the skill library and puts the picked skill in the box as one chip. It is not pressed: typing opens it | actor.lawyer, actor.legal-admin | pm:request-2026-11-26-google-docs-add-in.md "has all features supported in teh microsoft word add in" |

### part-7-contracts/google-docs-add-on/00-about.md, 9. Always-true rules

#### google-docs-add-on.r.opens-from-the-add-on-menu · The sidebar opens from the add-on menu, on any Google Doc the person can edit
**When** a person picks Clavia's entry in Google Docs' add-on menu, **the system shall** open the Clavia sidebar beside the open document, on any Google Doc the person can edit, as the Word pane runs on any Word document.

#### google-docs-add-on.r.who-may-use-the-sidebar · Only the Legal access role may use the sidebar, checked on the server for every call
**If** someone without the Legal access role runs a playbook, applies, undoes, settles or uses Edit with AI from the sidebar, **then the system shall** refuse the call on the server, which checks the Legal access role on every call, as on a request's document.

#### google-docs-add-on.r.how-it-is-installed · The add-on is a Private install in UnifyApps' own domain, for testing
**The system shall** reach people in the publisher's own Google Workspace domain (`unifyapps.com`) as a Private Google Workspace Marketplace app, with no Google review, so the team can test it. A Private app reaches only the publisher's own domain (finding F-2026-11-26-369824); how a customer's domain gets the add-on is google-docs-add-on.r.how-customers-domains-get-it, which waits on the PM.

#### google-docs-add-on.r.how-customers-domains-get-it · How a customer's domain gets the add-on waits on the PM
**The system shall** reach a customer's Google Workspace domain the way the PM settles in q.google-docs-add-on-install-for-customers: published once by UnifyApps as an Unlisted Google Workspace Marketplace app (recommended), or deployed by each customer from its own Google Cloud project. Until then the add-on reaches only `unifyapps.com` (google-docs-add-on.r.how-it-is-installed).

#### google-docs-add-on.r.what-it-may-reach-in-google · The add-on asks Google for the documents scope and the sidebar
**The system shall** ask Google for the `documents` scope (every Google Doc the person can open) and `script.container.ui` (the sidebar), and for no wider scope, because Apply as a suggestion, Apply with comment, anchored comments and the other side's suggestions go through the Docs API. `drive.file` with `documents.currentonly` is not enough for the Docs API on the open Doc (finding F-2026-11-27-923492).

#### google-docs-add-on.r.google-may-frame-the-app · Google's pages may frame the app, app-wide
**Where** the sidebar shows the app's own pages, **the system shall** let Google's pages frame the app, app-wide, as is planned for the Office sites and the Word pane.

#### google-docs-add-on.r.the-pane-fits-the-sidebar · The Word pane's parts fit Google's 300 px sidebar
**While** the sidebar is open, **the system shall** show the Word pane's parts that are in, narrowed to the width of Google's sidebar, with the Apply menu opening over the card and long clause names wrapping.


### part-7-contracts/google-docs-add-on/00-about.md, 2. Fields

| id | name | stored as | type | required | personal | holds ids of | meaning | source |
|---|---|---|---|---|---|---|---|---|
| google-docs-add-on.f.scopes | Google scopes | n/a: kept by Google with the add-on, not by the app | list | yes | no | n/a: Google scope names, not ids of this book | what the add-on may reach in the person's Google account: the `documents` scope and `script.container.ui`, as the PM settled in q.google-docs-add-on-which-google-scopes (dec.2026-11-27.the-google-docs-add-on-asks-for-the-documents-scope) | pm:request-2026-11-26-google-docs-add-in.md "Create google doc add - in" |
| google-docs-add-on.f.menu-entry | menu entry | n/a: kept by Google with the add-on, not by the app | text | yes | no | n/a: words on a menu, not an id | the entry in Google Docs' add-on menu that opens the sidebar, named Clavia as the Word add-in is (q.google-docs-add-on-run-playbook-same-as-word) | pm:request-2026-11-26-google-docs-add-in.md "Create google doc add - in" |

### screens/part-7-contracts.md, Screens

| id | screen | where | source |
|---|---|---|---|
| screen.google-docs-sidebar | Clavia sidebar in Google Docs | target, no code yet: Google's add-on sidebar beside the open Google Doc, opened from Clavia's entry in the add-on menu | pm:request-2026-11-26-google-docs-add-in.md "Create google doc add - in" |

