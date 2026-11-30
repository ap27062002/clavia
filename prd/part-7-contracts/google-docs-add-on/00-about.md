---
id: google-docs-add-on
kind: thing
title: Clavia for Google Docs (the add-on and its sidebar)
part: part-7-contracts
features: [feat.contract-review-in-editor]
stored_as: "n/a: nothing in the app stores the add-on; Google keeps its install, and a run in it is an OBJ_lb_contract marked source google (dec.2026-11-26.a-google-docs-run-is-kept-as-the-word-pane-keeps-it)"
parent: none
held_by: []
runs: no
status: draft
old_ids: []
---

# Clavia for Google Docs (the add-on and its sidebar)

## 1. What it is
A Google Docs add-on that puts Clavia's Playbook pane in a sidebar beside the open document. A lawyer opens
a contract in Google Docs, opens Clavia from the add-on menu, signs in, runs a playbook on the document,
and fixes it clause by clause from the cards, as the Word add-in's Playbook tab does inside Word
(pm:request-2026-11-26-google-docs-add-in.md "we have build word add in for sharepoint check from there how can this be achived").

**Nothing of it is built.** Every action on it is `ours: no-code-yet`. Vinay Khatri answered its
questions on 2026-11-26, each time picking the Word pane's way, so the Word pane is the
reference (q.google-docs-add-on-run-playbook-same-as-word). It runs on the app's own review rows
(fe:data/wordPlaybooks.ts "The pane runs on Legal Brain's own objects, the ones the app's contract review uses"),
and its analysis and refine automations are the ones the Google sidebar would reuse. What Google gives and
does not give is summed up in prd-work/research/google-docs-add-in.md; none of it is a source.

**Not the same as Google Docs as a Clavia document's editor.** kind.legal-document-editor.google, on
legal-document.open-in-editor and legal-comment.sync-comment, opens a Clavia document in Google Docs and
syncs it back. This add-on is the other way round: a pane inside Google Docs, on a document Google holds.
The pane runs on any Google Doc the person can edit (dec.2026-11-26.the-google-docs-sidebar-runs-on-any-google-doc-the-person-can-edit).

**Only the Legal access role may use it**, checked on the server for every call (dec.2026-11-26.only-the-legal-access-role-uses-the-google-docs-sidebar).

**Its actions live here** because the app keeps no record of its own for them: a run, an apply, an undo,
a settle and an Edit with AI all act on the open Google document and the cards in the sidebar. A
run is kept as `OBJ_lb_contract` and obj-lb-contract-review-clause rows, marked source google, as the
Word pane's are (dec.2026-11-26.a-google-docs-run-is-kept-as-the-word-pane-keeps-it), and erased as
google-docs-add-on.erase-a-run says.

## 2. Fields
| id | name | stored as | type | required | personal | holds ids of | meaning | source |
|---|---|---|---|---|---|---|---|---|
| google-docs-add-on.f.scopes | Google scopes | n/a: kept by Google with the add-on, not by the app | list | yes | no | n/a: Google scope names, not ids of this book | what the add-on may reach in the person's Google account: the `documents` scope and `script.container.ui`, as the PM settled in q.google-docs-add-on-which-google-scopes (dec.2026-11-27.the-google-docs-add-on-asks-for-the-documents-scope) | pm:request-2026-11-26-google-docs-add-in.md "Create google doc add - in" |
| google-docs-add-on.f.menu-entry | menu entry | n/a: kept by Google with the add-on, not by the app | text | yes | no | n/a: words on a menu, not an id | the entry in Google Docs' add-on menu that opens the sidebar, named Clavia as the Word add-in is (q.google-docs-add-on-run-playbook-same-as-word) | pm:request-2026-11-26-google-docs-add-in.md "Create google doc add - in" |

## 3. States
None: the add-on has no status of its own in the app. It is installed or not, which Google keeps.

## 4. Part-way states
None: nobody moves through the add-on over time; a run lasts while the sidebar is open.

## 5. Part-way things that reach it
None: this thing has no part-way state, so nothing reaches one through it.

## 6. Links it stores
None: the app stores no add-on record, so it stores no id. A run's OBJ_lb_contract and its review clause rows hold their own links (obj-lb-contract-review-clause.l.contract, obj-lb-contract-review-clause.l.playbook-clause).

## 7. Points at me
Made by the script into [generated/points-at-me.md](../../generated/points-at-me.md). Not written here.

<!-- made by build.py: start. Do not edit by hand. -->
**What happens when someone acts on it:** [Apply a playbook suggestion to the Google Doc, as a suggestion, with a comment or without tracking](../../answers/google-docs-add-on-apply-suggestion.md), [Ask Clavia about the open Google Doc in the sidebar's Ask Clavia tab](../../answers/google-docs-add-on-ask-clavia.md), [Erase a Google Docs run after 90 days with no run, or when its reader's account is removed](../../answers/google-docs-add-on-erase-a-run.md), [Ask Clavia for other wording on a card in the Google Docs sidebar (Edit with AI)](../../answers/google-docs-add-on-refine-suggestion.md), [Run a playbook on the open Google Doc from the Clavia sidebar](../../answers/google-docs-add-on-run-playbook.md), [Accept the other side's suggestions from the Clavia sidebar in Google Docs](../../answers/google-docs-add-on-settle-their-suggestion.md), [Sign in to Clavia inside the Google Docs sidebar](../../answers/google-docs-add-on-sign-in.md), [Undo an apply from the Clavia sidebar in Google Docs](../../answers/google-docs-add-on-undo-suggestion.md).

**Everything that reaches me.** Every action on another thing that changes this thing. The answer and its rule live on the page in the last column.

Nothing on another thing reaches it.

**Its own actions that other things start:**

| started by | runs | full answer |
|---|---|---|
| Google Docs run erase (timer) (`actor.google-docs-run-erase-timer`) | google-docs-add-on.erase-a-run | [open](../../answers/google-docs-add-on-erase-a-run.md) |

<!-- made by build.py: end -->

## 8. Conditions
None: no yes/no test is shared by its rules yet.

## 9. Always-true rules

#### google-docs-add-on.r.opens-from-the-add-on-menu · The sidebar opens from the add-on menu, on any Google Doc the person can edit
**When** a person picks Clavia's entry in Google Docs' add-on menu, **the system shall** open the Clavia sidebar beside the open document, on any Google Doc the person can edit, as the Word pane runs on any Word document.

```rule
id: google-docs-add-on.r.opens-from-the-add-on-menu
ears: event
uses: [google-docs-add-on.f.menu-entry]
cases: [outside]
states: []
status: decided
decision: dec.2026-11-26.the-google-docs-sidebar-runs-on-any-google-doc-the-person-can-edit
questions: []
examples: [google-docs-add-on.x.ana-opens-the-sidebar]
proofs: []
sources:
  - pm:request-2026-11-26-google-docs-add-in.md "Create google doc add - in"
  - pm:request-2026-11-26-google-docs-add-in.md "we have build word add in for sharepoint check from there how can this be achived"
  - pm:answers.md "any Google Doc the person can edit, as the Word pane runs on any Word document"
```

#### google-docs-add-on.r.who-may-use-the-sidebar · Only the Legal access role may use the sidebar, checked on the server for every call
**If** someone without the Legal access role runs a playbook, applies, undoes, settles or uses Edit with AI from the sidebar, **then the system shall** refuse the call on the server, which checks the Legal access role on every call, as on a request's document.

```rule
id: google-docs-add-on.r.who-may-use-the-sidebar
ears: unwanted
uses: []
cases: [who-may]
states: []
status: decided
decision: dec.2026-11-26.only-the-legal-access-role-uses-the-google-docs-sidebar
questions: []
examples: [google-docs-add-on.x.priya-is-refused, google-docs-add-on.x.ana-opens-the-sidebar]
proofs: []
sources:
  - pm:request-2026-11-26-google-docs-add-in.md "we have build word add in for sharepoint check from there how can this be achived"
  - pm:answers.md "only people with the Legal access role, checked on the server for every call, as on a request's document"
```

#### google-docs-add-on.r.how-it-is-installed · The add-on is a Private install in UnifyApps' own domain, for testing
**The system shall** reach people in the publisher's own Google Workspace domain (`unifyapps.com`) as a Private Google Workspace Marketplace app, with no Google review, so the team can test it. A Private app reaches only the publisher's own domain (finding F-2026-11-26-369824); how a customer's domain gets the add-on is google-docs-add-on.r.how-customers-domains-get-it, which waits on the PM.

```rule
id: google-docs-add-on.r.how-it-is-installed
ears: ubiquitous
uses: [google-docs-add-on.f.scopes]
cases: [outside]
states: []
status: decided
decision: dec.2026-11-27.the-google-docs-add-on-is-private-to-unifyapps-for-testing
questions: [q.google-docs-add-on-install-route]
examples: [google-docs-add-on.x.ana-opens-the-sidebar]
proofs: []
sources:
  - pm:request-2026-11-26-google-docs-add-in.md "Create google doc add - in"
  - pm:answers.md "for internal testing now: Private, in the publisher's own Google Workspace domain"
```

#### google-docs-add-on.r.how-customers-domains-get-it · How a customer's domain gets the add-on waits on the PM
**The system shall** reach a customer's Google Workspace domain the way the PM settles in q.google-docs-add-on-install-for-customers: published once by UnifyApps as an Unlisted Google Workspace Marketplace app (recommended), or deployed by each customer from its own Google Cloud project. Until then the add-on reaches only `unifyapps.com` (google-docs-add-on.r.how-it-is-installed).

```rule
id: google-docs-add-on.r.how-customers-domains-get-it
ears: ubiquitous
uses: [google-docs-add-on.f.scopes]
cases: [outside]
states: []
level: edge
status: unknown
questions: [q.google-docs-add-on-install-for-customers]
examples: [google-docs-add-on.x.acme-waits-for-the-add-on]
proofs: []
sources:
  - pm:answers.md "how customers' domains get it waits"
```

#### google-docs-add-on.r.what-it-may-reach-in-google · The add-on asks Google for the documents scope and the sidebar
**The system shall** ask Google for the `documents` scope (every Google Doc the person can open) and `script.container.ui` (the sidebar), and for no wider scope, because Apply as a suggestion, Apply with comment, anchored comments and the other side's suggestions go through the Docs API. `drive.file` with `documents.currentonly` is not enough for the Docs API on the open Doc (finding F-2026-11-27-923492).

```rule
id: google-docs-add-on.r.what-it-may-reach-in-google
ears: ubiquitous
uses: [google-docs-add-on.f.scopes]
cases: [outside]
states: []
status: decided
decision: dec.2026-11-27.the-google-docs-add-on-asks-for-the-documents-scope
questions: [q.google-docs-add-on-which-google-scopes]
examples: [google-docs-add-on.x.ana-opens-the-sidebar]
proofs: []
sources:
  - pm:request-2026-11-26-google-docs-add-in.md "Create google doc add - in"
  - pm:answers.md "the `documents` scope (every Google Doc the person can open) with `script.container.ui`: the core features need it"
```

#### google-docs-add-on.r.google-may-frame-the-app · Google's pages may frame the app, app-wide
**Where** the sidebar shows the app's own pages, **the system shall** let Google's pages frame the app, app-wide, as is planned for the Office sites and the Word pane.

```rule
id: google-docs-add-on.r.google-may-frame-the-app
ears: optional
uses: []
cases: [outside]
states: []
status: decided
decision: dec.2026-11-26.google-may-frame-the-app-app-wide
questions: []
examples: [google-docs-add-on.x.ana-opens-the-sidebar]
proofs: []
sources:
  - pm:request-2026-11-26-google-docs-add-in.md "Create google doc add - in"
  - pm:answers.md "allow Google's pages to frame the app, app-wide, as planned for the Office sites and the Word pane"
```

#### google-docs-add-on.r.the-pane-fits-the-sidebar · The Word pane's parts fit Google's 300 px sidebar
**While** the sidebar is open, **the system shall** show the Word pane's parts that are in, narrowed to the width of Google's sidebar, with the Apply menu opening over the card and long clause names wrapping.

```rule
id: google-docs-add-on.r.the-pane-fits-the-sidebar
ears: state
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [google-docs-add-on.x.ana-opens-the-sidebar]
proofs: []
sources:
  - pm:request-2026-11-26-google-docs-add-in.md "we have build word add in for sharepoint check from there how can this be achived"
  - pm:answers.md "the Word pane's parts that are in (q.contract-review-in-editor-word-extras), narrowed to 300 px: the Apply menu opens over the card, long clause names wrap"
```

```example
id: google-docs-add-on.x.ana-opens-the-sidebar
rules: [google-docs-add-on.r.opens-from-the-add-on-menu, google-docs-add-on.r.who-may-use-the-sidebar, google-docs-add-on.r.how-it-is-installed, google-docs-add-on.r.what-it-may-reach-in-google, google-docs-add-on.r.google-may-frame-the-app, google-docs-add-on.r.the-pane-fits-the-sidebar]
case: n/a: the main path, not a case
states: []
given:
  - Acme's Google Workspace has the add-on, and Ana, a lawyer at Acme, has the Northwind NDA open in Google Docs
when: Ana picks Clavia in the add-on menu
then:
  - the Clavia sidebar opens beside the NDA and asks her to sign in
  - read back: closing and opening the document again shows Clavia still in the add-on menu
proof: none
```

```example
id: google-docs-add-on.x.acme-waits-for-the-add-on
rules: [google-docs-add-on.r.how-customers-domains-get-it]
case: outside
states: []
given:
  - Acme is a customer, and its Google Workspace domain is not `unifyapps.com`
when: Acme's Google Workspace admin looks for Clavia to install it for Acme's people
then:
  - the Private install does not reach Acme's domain, and how Acme gets the add-on waits on q.google-docs-add-on-install-for-customers
proof: none
```

```example
id: google-docs-add-on.x.priya-is-refused
rules: [google-docs-add-on.r.who-may-use-the-sidebar]
case: who-may
states: []
given:
  - Priya works in sales at Acme, is signed in to Clavia, and does not hold the Legal access role
when: a run of the NDA playbook is called from the sidebar as Priya, straight to the server
then:
  - the call is refused, and the sidebar shows no clause cards
proof: none
```

#### google-docs-add-on.r.google-writes-check-the-legal-role · Whether a write to the Google Doc checks the Legal access role on the server waits on the PM
**If** someone without the Legal access role presses Apply, Undo, Accept changes or Reject in the sidebar, **then the system shall** refuse the write the way the PM settles in q.google-docs-add-on-google-writes-role-check: the server checks the Legal access role before each write to Google (recommended), as google-docs-add-on.r.who-may-use-the-sidebar says for every call. Today a run goes through the server automation, but Apply, Undo and Accept or Reject write from the add-on straight to Google's Docs API, so no server check of the role happens on them.

```rule
id: google-docs-add-on.r.google-writes-check-the-legal-role
ears: unwanted
uses: []
cases: [who-may, server-check]
states: []
status: unknown
questions: [q.google-docs-add-on-google-writes-role-check]
examples: [google-docs-add-on.x.priya-applies-from-the-sidebar]
proofs: []
sources:
  - pm:answers.md "only people with the Legal access role, checked on the server for every call, as on a request's document"
  - fe:gdocs/bridge/protocol.ts "call to a server function of gdocs-addon/Code.gs through google.script.run"
  - fe:gdocs/bridge/protocol.ts "batchUpdate: 'claviaBatchUpdate',"
```

#### google-docs-add-on.r.a-docx-file-has-no-add-on-menu · What a person is told about a .docx file opened without converting waits on the PM
**Where** a person opens a .docx file in Google Docs without converting it, **the system shall** tell them why Clavia cannot open there the way the PM settles in q.google-docs-add-on-docx-file: a help line in the sidebar's empty and not-connected states and in the testing guide, saying to save it as a Google Doc first, File › Save as Google Docs (recommended). Google Docs shows no Extensions menu for Docs add-ons on such a file, so the sidebar cannot open on it, and today nothing tells the person why.

```rule
id: google-docs-add-on.r.a-docx-file-has-no-add-on-menu
ears: optional
uses: [google-docs-add-on.f.menu-entry]
cases: [outside]
states: []
status: unknown
questions: [q.google-docs-add-on-docx-file]
examples: [google-docs-add-on.x.ana-opens-a-docx-file]
proofs: []
sources:
  - pm:request-2026-11-26-google-docs-add-in.md "Create google doc add - in"
  - fe:gdocs/GoogleDocsPane.tsx "Clavia is not connected to Google Docs."
```

```example
id: google-docs-add-on.x.priya-applies-from-the-sidebar
rules: [google-docs-add-on.r.google-writes-check-the-legal-role]
case: who-may
states: []
given:
  - Priya works in sales at Acme, is signed in to Clavia, does not hold the Legal access role, and can edit the Northwind NDA in Google Docs
when: Priya's sidebar writes an Apply as tracked change to the NDA
then:
  - the way the PM settles in q.google-docs-add-on-google-writes-role-check decides it; with the recommended option the server refuses the write and the NDA is unchanged
  - read back: the NDA's suggestions in Google Docs show no new suggestion
proof: none
```

```example
id: google-docs-add-on.x.ana-opens-a-docx-file
rules: [google-docs-add-on.r.a-docx-file-has-no-add-on-menu]
case: outside
states: []
given:
  - Ana opened Northwind-NDA.docx in Google Docs from Drive, without converting it to a Google Doc
when: Ana looks for Clavia to open the sidebar
then:
  - Google Docs shows no Extensions menu for Docs add-ons, and what she is told waits on q.google-docs-add-on-docx-file; with the recommended option the testing guide and the sidebar's empty and not-connected states say to use File › Save as Google Docs first
proof: none
```

## 10. Actions
| verb | action | source |
|---|---|---|
| create | n/a: the add-on makes no record of its own; whether a run makes one is q.google-docs-add-on-run-playbook-where-a-run-is-kept | pm:request-2026-11-26-google-docs-add-in.md "Create google doc add - in" |
| update | n/a: the app keeps no add-on record to change | pm:request-2026-11-26-google-docs-add-in.md "Create google doc add - in" |
| delete | n/a: the app keeps no add-on record; Google removes the install | pm:request-2026-11-26-google-docs-add-in.md "Create google doc add - in" |
| archive | n/a: there is no stored add-on record to archive | pm:request-2026-11-26-google-docs-add-in.md "Create google doc add - in" |
| restore | n/a: nothing is archived, so nothing is restored | pm:request-2026-11-26-google-docs-add-in.md "Create google doc add - in" |
| move | n/a: the add-on belongs to no parent | pm:request-2026-11-26-google-docs-add-in.md "Create google doc add - in" |
| copy | n/a: there is one add-on, and no control copies it | pm:request-2026-11-26-google-docs-add-in.md "Create google doc add - in" |
| merge | n/a: there is one add-on, and nothing to merge it with | pm:request-2026-11-26-google-docs-add-in.md "Create google doc add - in" |
| domain | google-docs-add-on.sign-in | pm:request-2026-11-26-google-docs-add-in.md "Playbook first, Ask later" |
| domain | google-docs-add-on.run-playbook | pm:request-2026-11-26-google-docs-add-in.md "Playbook first, Ask later" |
| domain | google-docs-add-on.apply-suggestion | pm:request-2026-11-26-google-docs-add-in.md "Playbook first, Ask later" |
| domain | google-docs-add-on.undo-suggestion | pm:request-2026-11-26-google-docs-add-in.md "Playbook first, Ask later" |
| domain | google-docs-add-on.settle-their-suggestion | pm:request-2026-11-26-google-docs-add-in.md "Playbook first, Ask later" |
| domain | google-docs-add-on.refine-suggestion | pm:request-2026-11-26-google-docs-add-in.md "Playbook first, Ask later" |
| domain | google-docs-add-on.ask-clavia | pm:request-2026-11-26-google-docs-add-in.md "has all features supported in teh microsoft word add in" |
| domain | google-docs-add-on.erase-a-run | pm:answers.md "a run is replaced by the reader's next run on the same document and playbook, and erased after 90 days with no run, or when the reader's account is removed" |

## 11. History rule
| id | action | record written | copies fields | name readable after target delete | kept for | source |
|---|---|---|---|---|---|---|
| google-docs-add-on.history.run | google-docs-add-on.run-playbook, google-docs-add-on.apply-suggestion, google-docs-add-on.undo-suggestion, google-docs-add-on.settle-their-suggestion | none in the app: Google's own version history is the record (dec.2026-11-26.a-google-docs-sidebar-writes-no-history-in-the-app) | n/a: no history row of the app's is written | n/a: no history row exists | n/a: the app writes no history row; Google keeps its own version history | pm:answers.md "none in the app: Google's own version history is the record" |

## 12. Keep and erase rule
| id | rule | duty | source |
|---|---|---|---|
| google-docs-add-on.keep.a-run-and-the-document-text | The document's text, title and address go to the analysis only for the run and are not kept; the run's review clause rows keep each clause's words until the reader's next run on the same document and playbook replaces them, and the run is erased after 90 days with no run, or when the reader's account is removed (dec.2026-11-26.the-google-doc-text-is-sent-for-the-run-only, dec.2026-11-26.a-google-docs-run-is-erased-after-90-days) | GDPR Art. 17: the clause words do not outlive the reader's use of them | pm:answers.md "the text goes to the analysis only for the run and is not kept; the review clause rows keep each clause's words, as the Word pane's do, until the run is replaced" · pm:answers.md "a run is replaced by the reader's next run on the same document and playbook, and erased after 90 days with no run, or when the reader's account is removed" |

## 13. Conflicts
None: the request, the Word pane and the PM's answers of 2026-11-26 do not disagree.

## 14. Open questions

```question
id: q.google-docs-add-on-who-may
blocks: [google-docs-add-on.r.who-may-use-the-sidebar]
ask: Who may use the Clavia sidebar in Google Docs to run a playbook, apply, undo, settle the other side's suggestions and use Edit with AI? On a request's document only a person with the Legal access role may, checked on the server (dec.2026-11-10.only-legal-runs-and-applies-playbooks, read through dec.2026-11-19.side-and-level-roles-given-by-six-teams, where Admin is a level role a Non-Legal Admin holds too). The who_may of each action page is this question's recommended answer until it is answered.
options: [only people with the Legal access role, checked on the server for every call, as on a request's document; anyone who can sign in to Clavia; anyone who can sign in, with results read only for people without the Legal access role]
recommended: only people with the Legal access role, checked on the server for every call, as on a request's document
default_if_no_answer: wait
door: one-way
level: main
who: [product]
status: answered
answer: the recommended option, Vinay Khatri on 2026-11-26 - pm:answers.md "only people with the Legal access role, checked on the server for every call, as on a request's document"
```

```question
id: q.google-docs-add-on-install-route
blocks: [google-docs-add-on.r.how-it-is-installed]
ask: Asked again on 2026-11-26. The first answer, "a private install by each customer's admin", cannot be built: Google's Marketplace "Private" visibility is only for the publisher's own domain, so a customer's domain cannot install an app UnifyApps publishes as Private (finding F-2026-11-26-369824). How does a company get the add-on? Unlisted is published once by UnifyApps, is not found by searching the Marketplace, and is installed by link or by each customer's Google Workspace admin for their domain; it needs Google's OAuth verification of the scopes and a Marketplace review. Customer-hosted means each customer deploys the add-on from its own Google Cloud project, Private to its own domain, with no Google review, but each customer runs and updates its own copy.
options: [Unlisted: UnifyApps publishes it once as an Unlisted Marketplace app, after Google's OAuth verification and Marketplace review, and each customer's Google Workspace admin installs it for their domain; customer-hosted: each customer deploys it from its own Google Cloud project, Private to its own domain; a public Google Workspace Marketplace listing, after Google's verification]
recommended: Unlisted: UnifyApps publishes it once as an Unlisted Marketplace app, after Google's OAuth verification and Marketplace review, and each customer's Google Workspace admin installs it for their domain
default_if_no_answer: wait
door: one-way
level: main
who: [product]
status: answered
answer: in his own words, Vinay Khatri on 2026-11-27 - pm:answers.md "for internal testing now: Private, in the publisher's own Google Workspace domain" (dec.2026-11-27.the-google-docs-add-on-is-private-to-unifyapps-for-testing); customers' domains are q.google-docs-add-on-install-for-customers
```

```question
id: q.google-docs-add-on-install-for-customers
blocks: [google-docs-add-on.r.how-customers-domains-get-it]
ask: The add-on is a Private install in `unifyapps.com` for testing (dec.2026-11-27.the-google-docs-add-on-is-private-to-unifyapps-for-testing). A Private Marketplace app reaches only the publisher's own domain (finding F-2026-11-26-369824). How does a customer's Google Workspace domain get it? Unlisted is published once by UnifyApps, is not found by searching the Marketplace, and is installed by link or by each customer's Google Workspace admin for their domain; it needs Google's OAuth verification of the `documents` scope and a Marketplace review. Customer-hosted means each customer deploys the add-on from its own Google Cloud project, Private to its own domain, with no Google review, but each customer runs and updates its own copy.
options: [Unlisted: UnifyApps publishes it once as an Unlisted Marketplace app, after Google's OAuth verification and Marketplace review, and each customer's Google Workspace admin installs it for their domain; customer-hosted: each customer deploys it from its own Google Cloud project, Private to its own domain; a public Google Workspace Marketplace listing, after Google's verification]
recommended: Unlisted: UnifyApps publishes it once as an Unlisted Marketplace app, after Google's OAuth verification and Marketplace review, and each customer's Google Workspace admin installs it for their domain
default_if_no_answer: wait
door: one-way
level: edge
who: [product]
status: open
```

```question
id: q.google-docs-add-on-which-google-scopes
blocks: [google-docs-add-on.r.what-it-may-reach-in-google]
ask: Asked again on 2026-11-27. The first answer, "the open document and the sidebar (documents.currentonly and script.container.ui), with drive.file for the API calls", is not enough, as it said might happen: in a real Google Doc, the Docs API's `documents.get` on the open Doc answered 404 "Requested entity was not found" with those scopes (finding F-2026-11-27-923492). `documents.currentonly` covers only Apps Script's DocumentApp, not the Docs API, and `drive.file` covers only files the app made or the person picked. What may the add-on reach in a person's Google account? The review's suggestions, anchored comments and accept or reject need the Docs API, which needs `https://www.googleapis.com/auth/documents`. Google's consent screen words it "See, edit, create and delete all your Google Docs documents", and Google classes it as sensitive: it needs Google's OAuth verification for a public or Unlisted listing (q.google-docs-add-on-install-route), and none for a private install in the publisher's own domain. The other choice is only the open document and the sidebar (`documents.currentonly` and `script.container.ui`), with Apply writing plain edits and no suggestions, comments, accept or reject, as Anthropic's Claude for Google Workspace add-on does by its help page (evidence, not a rule: Legal Brain copies no product); that takes two in-scope rows out (feat.contract-review-in-editor.scope.google-docs-apply, feat.contract-review-in-editor.scope.google-docs-their-suggestions).
options: [the `documents` scope (every Google Doc the person can open) with `script.container.ui`: the core features need it, since Apply as a suggestion, Apply with comment, anchored comments and the other side's suggestions go through the Docs API | only `documents.currentonly` and `script.container.ui`, with suggestions, comments and accept taken out, so Apply writes plain edits, as Anthropic's Claude for Google Workspace add-on does]
recommended: the `documents` scope (every Google Doc the person can open) with `script.container.ui`: the core features need it, since Apply as a suggestion, Apply with comment, anchored comments and the other side's suggestions go through the Docs API
default_if_no_answer: wait
door: one-way
level: main
who: [product]
status: answered
answer: the recommended option, Vinay Khatri on 2026-11-27 ("okay go with it") - pm:answers.md "the `documents` scope (every Google Doc the person can open) with `script.container.ui`: the core features need it" (dec.2026-11-27.the-google-docs-add-on-asks-for-the-documents-scope)
```

```question
id: q.google-docs-add-on-which-documents
blocks: [google-docs-add-on.r.opens-from-the-add-on-menu]
ask: May the sidebar run on any Google Doc the person can edit, or only on a Clavia document opened from Clavia? The Word pane runs on any Word document. A Clavia document has a request, a version history and Activity; any other Google Doc has none of them.
options: [any Google Doc the person can edit, as the Word pane runs on any Word document; only a Clavia document opened in Google Docs from Clavia (kind.legal-document-editor.google); any Google Doc, but runs, applies and undos write nothing to Clavia unless it is a Clavia document]
recommended: any Google Doc the person can edit, as the Word pane runs on any Word document
default_if_no_answer: wait
door: one-way
level: main
who: [product]
status: answered
answer: the recommended option, Vinay Khatri on 2026-11-26 - pm:answers.md "any Google Doc the person can edit, as the Word pane runs on any Word document"
```

```question
id: q.google-docs-add-on-sidebar-width
blocks: [google-docs-add-on.r.the-pane-fits-the-sidebar]
ask: Google's pages most likely make an editor add-on's sidebar a fixed 300 px wide, which the person cannot widen (a reading of Google's pages, not yet run; prd-work/research/google-docs-add-in.md). The Word pane's task pane can be widened by the person. How does the pane fit?
options: [the Word pane's parts that are in (q.contract-review-in-editor-word-extras), narrowed to 300 px: the Apply menu opens over the card, long clause names wrap; a shorter pane: only the clause list and the cards, whatever else is in]
recommended: the Word pane's parts that are in (q.contract-review-in-editor-word-extras), narrowed to 300 px: the Apply menu opens over the card, long clause names wrap
default_if_no_answer: the Word pane's parts that are in (q.contract-review-in-editor-word-extras), narrowed to 300 px: the Apply menu opens over the card, long clause names wrap
door: two-way
level: main
who: [product]
status: answered
answer: the recommended option, Vinay Khatri on 2026-11-26 - pm:answers.md "the Word pane's parts that are in (q.contract-review-in-editor-word-extras), narrowed to 300 px: the Apply menu opens over the card, long clause names wrap"
```

```question
id: q.google-docs-add-on-load-and-cost
blocks: [feat.contract-review-in-editor]
ask: How many people use the Google Docs sidebar at once, how many runs a day, and what may one run cost? On a request's document the PM set up to 200 runs a day and 20 people at once (dec.2026-11-10.request-doc-playbook-ask-load-and-cost).
options: [the same as a request's document: up to 200 runs a day and 20 people at once, and one run's cost as cost.request-doc-playbook-run; a lower first target for a pilot: 50 runs a day and 5 people at once]
recommended: the same as a request's document: up to 200 runs a day and 20 people at once, and one run's cost as cost.request-doc-playbook-run
default_if_no_answer: the same as a request's document: up to 200 runs a day and 20 people at once, and one run's cost as cost.request-doc-playbook-run
door: two-way
level: main
who: [product]
status: answered
answer: the recommended option, Vinay Khatri on 2026-11-26 - pm:answers.md "the same as a request's document: up to 200 runs a day and 20 people at once, and one run's cost as cost.request-doc-playbook-run"
```

```question
id: q.google-docs-add-on-google-may-frame-the-app
blocks: [google-docs-add-on.r.google-may-frame-the-app]
ask: For the sidebar to show the app's own pages, the app's Content Security Policy must let Google's pages frame it (frame-ancestors such as docs.google.com, script.google.com and *.googleusercontent.com; the exact list is a guess until the spike runs). That setting is app-wide, so Google could then frame every page of the app. The same setting for the Office sites is planned for the Word pane and not yet in place (prd-work/word-addin/scope.md, task 12). Is that allowed, or does the sidebar draw its own pages?
options: [allow Google's pages to frame the app, app-wide, as planned for the Office sites and the Word pane; allow it only for the sidebar's own pages, if the platform can set the policy per page; the sidebar draws its own pages in Apps Script and calls the app's automations, so nothing of the app is framed]
recommended: allow Google's pages to frame the app, app-wide, as planned for the Office sites and the Word pane
default_if_no_answer: wait
door: one-way
level: main
who: [product, engineering]
status: answered
answer: the recommended option, Vinay Khatri on 2026-11-26 - pm:answers.md "allow Google's pages to frame the app, app-wide, as planned for the Office sites and the Word pane"
```

```question
id: q.contract-review-in-editor-word-extras
blocks: [feat.contract-review-in-editor.scope.google-docs-word-extras]
ask: The Word pane has more parts than the ones this feature lists: Add for a clause missing from the document (it writes the clause in), Add comment on a clause already applied, dismissing and bringing back a proposal, Run another playbook, and the risk bar, filter and search over the clause list. Two of them write into the shared contract, where the other side sees them: Add writes a missing clause in, and Add comment writes a comment anyone who opens the file can see (fe:review/parts/CommentComposer.tsx "A Word comment is visible to anyone who opens the file."). Are they in the Google Docs sidebar's first version, or later?
options: [in, all of them, as the Word pane has them | later: after the first version works | in: Run another playbook, the risk bar, filter and search; later: Add for a missing clause, Add comment and dismissing]
recommended: in, all of them, as the Word pane has them
default_if_no_answer: wait
door: one-way
level: main
who: [product]
status: answered
answer: the recommended option, Vinay Khatri on 2026-11-26 - pm:answers.md "in, all of them, as the Word pane has them"
```

```question
id: q.google-docs-add-on-google-writes-role-check
blocks: [google-docs-add-on.r.google-writes-check-the-legal-role]
ask: The PM decided that only people with the Legal access role may run, apply, undo and settle from the sidebar, checked on the server for every call (q.google-docs-add-on-who-may, answered). A run goes through the server automation, so it is checked. But Apply, Undo and Accept or Reject in Google Docs write from the add-on straight to Google's Docs API (gdocs-addon/Code.gs claviaBatchUpdate; fe:gdocs/bridge/protocol.ts "batchUpdate: 'claviaBatchUpdate',"), so no server check of the role happens on them. How is the Legal access role checked on a write to the Google Doc?
options: [check the Legal access role on the server before each Google write, by a cheap automation call the sidebar makes first, as the decision says | trust the run's check: anyone who could run may write | no check: anyone with edit access to the Google Doc may write]
recommended: check the Legal access role on the server before each Google write, by a cheap automation call the sidebar makes first, as the decision says
default_if_no_answer: wait
door: one-way
level: main
who: [product]
status: open
```

```question
id: q.google-docs-add-on-docx-file
blocks: [google-docs-add-on.r.a-docx-file-has-no-add-on-menu]
ask: In Google Docs, a .docx file opened without converting it has no Extensions menu for Docs add-ons, so the Clavia sidebar cannot open there (Google's help page, https://support.google.com/docs/answer/2942256). Nothing tells the person why. What do we tell them? The Word pane has no such case: Word opens a .docx as it is.
options: [a help line in the sidebar's empty and not-connected states and in the testing guide, saying: save it as a Google Doc first (File › Save as Google Docs) | nothing: it is Google's behaviour | ask the PM later]
recommended: a help line in the sidebar's empty and not-connected states and in the testing guide, saying: save it as a Google Doc first (File › Save as Google Docs)
default_if_no_answer: a help line in the sidebar's empty and not-connected states and in the testing guide, saying: save it as a Google Doc first (File › Save as Google Docs)
door: two-way
level: main
who: [product]
status: open
```
