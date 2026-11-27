---
id: google-docs-add-on.run-playbook
kind: action
thing: google-docs-add-on
verb: domain
title: Run a playbook on the open Google Doc from the Clavia sidebar
feature: feat.contract-review-in-editor.scope.google-docs-playbook
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.google-docs-sidebar.run, screen.google-docs-sidebar.rerun]
started_by: []
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: [obj-lb-playbook]
ours: no-code-yet
status: draft
old_ids: []
---

# Run a playbook on the open Google Doc from the Clavia sidebar

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/google-docs-add-on-run-playbook.md](../../answers/google-docs-add-on-run-playbook.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Not built yet (`ours: no-code-yet`). In the Clavia sidebar beside a Google Doc, a signed-in person picks
one of the playbooks they may run and presses Run. Clavia reads the document's text from Google, checks
each clause against the playbook, and the sidebar lists the clauses, each with a suggestion card and a
way to go to the clause in the document. In Word the same analysis automation
does the checking (fe:data/wordPlaybooks.ts "scores every clause of the playbook's published version into its review clause"),
and the sidebar would call it too. Every behaviour is the Word pane's, as Vinay Khatri answered on 2026-11-26
(q.google-docs-add-on-run-playbook-same-as-word).

Google most likely differs from Word in four ways, which the PM kept as the only differences; these are readings of Google's pages, not yet run (prd-work/research/google-docs-add-in.md):
Google gives no event when the selection moves, Google gives no section numbers so the sidebar counts
them itself, a document may have tabs, and the clean text is read with suggestions shown as accepted,
the closest Google has to Word's current reviewed text.

## 2. Rules

#### google-docs-add-on.run-playbook.r.a-run-checks-the-document-as-word-does · A run checks each clause and lists them, as the Word pane does
**When** a person who may run picks a playbook in the sidebar and presses Run, **the system shall** read the open document's text from Google, with suggestions shown as accepted, check it against the playbook, and list the clauses with their cards as the Word pane's Playbook tab does, in its states, words and behaviour, with only the four Google differences: the sidebar does not follow the cursor, it counts section numbers itself, Go to clause selects the clause, and the text is read with suggestions shown as accepted.

```rule
id: google-docs-add-on.run-playbook.r.a-run-checks-the-document-as-word-does
ears: event
uses: []
cases: [outside]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [google-docs-add-on.run-playbook.x.ana-runs-the-nda-playbook]
proofs: []
sources:
  - pm:request-2026-11-26-google-docs-add-in.md "we have build word add in for sharepoint check from there how can this be achived"
  - fe:data/wordPlaybooks.ts "The automation keeps one contract per (reader, source 'word', document, playbook) and updates"
  - pm:answers.md "the Word pane's Playbook tab, its states, words and behaviour, with only the four Google differences"
```

#### google-docs-add-on.run-playbook.r.go-to-clause · Go to clause moves the document to the clause
**When** a person presses Go to clause on a card, **the system shall** select that clause in Google Docs, as the Word pane's Go to clause does, and write nothing.

```rule
id: google-docs-add-on.run-playbook.r.go-to-clause
ears: event
uses: []
cases: [outside]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [google-docs-add-on.run-playbook.x.ana-runs-the-nda-playbook]
proofs: []
sources:
  - pm:request-2026-11-26-google-docs-add-in.md "we have build word add in for sharepoint check from there how can this be achived"
  - pm:answers.md "the Word pane's Playbook tab, its states, words and behaviour, with only the four Google differences"
```

#### google-docs-add-on.run-playbook.r.where-a-run-is-kept · A run is kept as the Word pane keeps it, marked source google
**When** a run finishes, **the system shall** keep it as the Word pane does: one OBJ_lb_contract per reader, Google document and playbook, marked source google, with its review clause rows, which the reader's next run on the same document and playbook replaces; the sidebar does not reopen it after a reload.

```rule
id: google-docs-add-on.run-playbook.r.where-a-run-is-kept
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-11-26.a-google-docs-run-is-kept-as-the-word-pane-keeps-it
questions: []
examples: [google-docs-add-on.run-playbook.x.ana-runs-the-nda-playbook]
proofs: []
sources:
  - pm:request-2026-11-26-google-docs-add-in.md "we have build word add in for sharepoint check from there how can this be achived"
  - fe:data/wordPlaybooks.ts "source?: 'word' | 'request'"
  - pm:answers.md "as the Word pane: one OBJ_lb_contract per reader, Google document and playbook, marked source google, with its review clause rows, and the sidebar does not reopen it after a reload"
  - pm:answers.md "a run is replaced by the reader's next run on the same document and playbook, and erased after 90 days with no run, or when the reader's account is removed"
```

#### google-docs-add-on.run-playbook.r.what-the-document-text-is-sent-to · The document's text goes to the analysis for the run only
**When** a run starts, **the system shall** send the document's text to the analysis only for that run and keep none of it; only the review clause rows keep each clause's words, as the Word pane's do, until the run is replaced.

```rule
id: google-docs-add-on.run-playbook.r.what-the-document-text-is-sent-to
ears: event
uses: []
cases: [outside]
states: []
status: decided
decision: dec.2026-11-26.the-google-doc-text-is-sent-for-the-run-only
questions: []
examples: [google-docs-add-on.run-playbook.x.ana-runs-the-nda-playbook]
proofs: []
sources:
  - pm:request-2026-11-26-google-docs-add-in.md "we have build word add in for sharepoint check from there how can this be achived"
  - fe:data/wordPlaybooks.ts "documentText: string"
  - pm:answers.md "the text goes to the analysis only for the run and is not kept; the review clause rows keep each clause's words, as the Word pane's do, until the run is replaced"
```

#### google-docs-add-on.run-playbook.r.no-playbook-to-run · A person with no playbook to run
**If** the signed-in person may see no published playbook, **then the system shall** show the Word pane's empty list, with a line that no playbook is published for them yet, and offer no Run.

```rule
id: google-docs-add-on.run-playbook.r.no-playbook-to-run
ears: unwanted
uses: []
cases: [empty-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [google-docs-add-on.run-playbook.x.no-playbook, google-docs-add-on.run-playbook.x.ana-runs-the-nda-playbook]
proofs: []
sources:
  - pm:request-2026-11-26-google-docs-add-in.md "we have build word add in for sharepoint check from there how can this be achived"
  - pm:answers.md "the Word pane's empty list, with a line that no playbook is published for them yet, and no Run"
```

#### google-docs-add-on.run-playbook.r.the-document-cannot-be-read · A document Google will not give, or a run that fails
**If** Google will not give the document's text, or the analysis fails, **then the system shall** show the Word pane's failed state: Couldn't run the playbook, the reason, Re-run playbook, and Run another playbook.

```rule
id: google-docs-add-on.run-playbook.r.the-document-cannot-be-read
ears: unwanted
uses: []
cases: [deleted-link]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [google-docs-add-on.run-playbook.x.google-refuses-the-read, google-docs-add-on.run-playbook.x.ana-runs-the-nda-playbook]
proofs: []
sources:
  - pm:request-2026-11-26-google-docs-add-in.md "we have build word add in for sharepoint check from there how can this be achived"
  - fe:review/PlaybookReviewScreen.tsx "Couldn't run the playbook"
  - pm:answers.md "the Word pane's failed state: Couldn't run the playbook, the reason, Re-run playbook, and Run another playbook if q.contract-review-in-editor-word-extras puts it in"
  - pm:answers.md "in, all of them, as the Word pane has them"
```

#### google-docs-add-on.run-playbook.r.a-long-run-is-heard-clause-by-clause · A long run is started by the sidebar's own page and heard clause by clause
**When** a run starts, **the system shall** start it from the sidebar's own web page and show each clause as it finishes, never waiting on one Apps Script call; **when** the person closes the sidebar while it goes, the list goes with it, and the run's result is kept only as google-docs-add-on.run-playbook.r.where-a-run-is-kept says.

```rule
id: google-docs-add-on.run-playbook.r.a-long-run-is-heard-clause-by-clause
ears: event
uses: []
cases: [time]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [google-docs-add-on.run-playbook.x.ana-closes-the-sidebar-mid-run]
proofs: []
sources:
  - pm:answers.md "the sidebar's own web page starts the run and hears each clause as it finishes, never waiting on one Apps Script call; closing the sidebar drops the list, and the run's result is kept only as q.google-docs-add-on-run-playbook-where-a-run-is-kept says"
```

#### google-docs-add-on.run-playbook.r.one-run-at-a-time-in-a-sidebar · One run at a time in a sidebar, and each person's run is their own
**While** a run goes in a sidebar, **the system shall** keep Run off in that sidebar, and keep each person's run their own when two people run a playbook on the same Google Doc, as on a request's document.

```rule
id: google-docs-add-on.run-playbook.r.one-run-at-a-time-in-a-sidebar
ears: state
uses: []
cases: [same-time, input-while-busy]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [google-docs-add-on.run-playbook.x.two-people-run-on-the-nda]
proofs: []
sources:
  - pm:answers.md "as on a request's document: Run is off in a sidebar while its run goes, and each person's run is their own"
```

#### google-docs-add-on.run-playbook.r.the-word-panes-list-extras · The Word pane's list parts are in the sidebar
**While** a run's clauses are listed, **the system shall** show the Word pane's risk bar, filter and search over the clause list, let the person dismiss a proposal and bring it back, and offer Run another playbook, as the Word pane has them; none of them writes into the Google Doc.

```rule
id: google-docs-add-on.run-playbook.r.the-word-panes-list-extras
ears: state
uses: []
cases: []
states: []
status: decided
decision: dec.2026-11-26.the-word-panes-extras-are-in-the-google-docs-sidebar
questions: []
examples: [google-docs-add-on.run-playbook.x.ana-filters-and-dismisses]
proofs: []
sources:
  - pm:answers.md "in, all of them, as the Word pane has them"
  - fe:review/labels.ts "MISSING_SECTION_LABEL = 'Missing from this document'"
```

## 3. Examples

```example
id: google-docs-add-on.run-playbook.x.ana-runs-the-nda-playbook
rules: [google-docs-add-on.run-playbook.r.a-run-checks-the-document-as-word-does, google-docs-add-on.run-playbook.r.go-to-clause, google-docs-add-on.run-playbook.r.where-a-run-is-kept, google-docs-add-on.run-playbook.r.what-the-document-text-is-sent-to, google-docs-add-on.run-playbook.r.no-playbook-to-run, google-docs-add-on.run-playbook.r.the-document-cannot-be-read]
case: n/a: the main path, not a case
states: []
given:
  - Ana is signed in to the Clavia sidebar beside the Northwind NDA in Google Docs, and may run the Mutual NDA playbook
when: Ana picks the Mutual NDA playbook and presses Run
then:
  - the sidebar lists the NDA's clauses, each with its section number and a suggestion card
  - Ana presses Go to clause on the Liability card, and Google Docs selects the Liability clause
  - read back: the NDA's own text in Google Docs is unchanged by the run
proof: none
```

```example
id: google-docs-add-on.run-playbook.x.no-playbook
rules: [google-docs-add-on.run-playbook.r.no-playbook-to-run]
case: empty-input
states: []
given:
  - Raj is signed in to the Clavia sidebar and may see no published playbook
when: Raj opens the sidebar's Playbook pane
then:
  - the sidebar shows an empty list with a line that no playbook is published for him yet, and offers no Run
proof: none
```

```example
id: google-docs-add-on.run-playbook.x.google-refuses-the-read
rules: [google-docs-add-on.run-playbook.r.the-document-cannot-be-read]
case: deleted-link
states: []
given:
  - Ana picked the Mutual NDA playbook beside the Northwind NDA, and the NDA's owner took away Ana's access a moment ago
when: Ana presses Run
then:
  - the sidebar shows Couldn't run the playbook with the reason, Re-run playbook and Run another playbook, and lists no clauses
proof: none
```

```example
id: google-docs-add-on.run-playbook.x.ana-closes-the-sidebar-mid-run
rules: [google-docs-add-on.run-playbook.r.a-long-run-is-heard-clause-by-clause]
case: time
states: []
given:
  - Ana pressed Run on the Mutual NDA playbook beside the Northwind NDA, and four of its clauses have come back
when: Ana closes the sidebar before the run ends, then opens it again from the add-on menu
then:
  - the sidebar shows no clause list from that run, and offers Run
  - read back: the NDA's own text in Google Docs is unchanged
proof: none
```

```example
id: google-docs-add-on.run-playbook.x.two-people-run-on-the-nda
rules: [google-docs-add-on.run-playbook.r.one-run-at-a-time-in-a-sidebar]
case: same-time
states: []
given:
  - Ana pressed Run on the Mutual NDA playbook beside the Northwind NDA, and the run is still going
when: Ana looks at Run, and Raj, a lawyer at Acme, runs the Mutual NDA playbook on the same NDA in his own sidebar
then:
  - Run is off in Ana's sidebar until her run ends
  - Raj's sidebar lists his own run's clauses, and Ana's list is her own run's
proof: none
```

```example
id: google-docs-add-on.run-playbook.x.ana-filters-and-dismisses
rules: [google-docs-add-on.run-playbook.r.the-word-panes-list-extras]
case: n/a: the main path, not a case
states: []
given:
  - Ana ran the Mutual NDA playbook beside the Northwind NDA, and the list shows the risk bar and the clause cards
when: Ana searches for Liability, then dismisses the Liability card's proposal and brings it back
then:
  - the list shows only the Liability card while the search holds, and its proposal again after she brings it back
  - read back: the NDA's own text in Google Docs is unchanged
proof: none
```

## 4. Ripple
None: the add-on stores no link. A run writes its own OBJ_lb_contract and review clause rows (google-docs-add-on.run-playbook.r.where-a-run-is-kept); their links to the playbook clause and the reader are only set, and nothing they point at changes.

## 5. People part way through
None: a run puts nobody into a wait; it lasts while the sidebar is open.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| google-docs-add-on.run-playbook.k.same-time | same-time | google-docs-add-on.run-playbook.r.one-run-at-a-time-in-a-sidebar |
| google-docs-add-on.run-playbook.k.copy | copy | n/a: a run is never copied; the add-on has no copy control |
| google-docs-add-on.run-playbook.k.outside | outside | google-docs-add-on.run-playbook.r.a-run-checks-the-document-as-word-does |
| google-docs-add-on.run-playbook.k.who-may | who-may | google-docs-add-on.r.who-may-use-the-sidebar |
| google-docs-add-on.run-playbook.k.time | time | google-docs-add-on.run-playbook.r.a-long-run-is-heard-clause-by-clause |
| google-docs-add-on.run-playbook.k.empty-input | empty-input | google-docs-add-on.run-playbook.x.no-playbook |
| google-docs-add-on.run-playbook.k.deleted-link | deleted-link | google-docs-add-on.run-playbook.x.google-refuses-the-read |
| google-docs-add-on.run-playbook.k.read-cap | read-cap | google-docs-add-on.run-playbook.r.a-run-checks-the-document-as-word-does |
| google-docs-add-on.run-playbook.k.server-check | server-check | google-docs-add-on.r.who-may-use-the-sidebar |
| google-docs-add-on.run-playbook.k.input-while-busy | input-while-busy | google-docs-add-on.run-playbook.r.one-run-at-a-time-in-a-sidebar |
| google-docs-add-on.run-playbook.k.outside-value | outside-value | google-docs-add-on.run-playbook.r.what-the-document-text-is-sent-to |
| google-docs-add-on.run-playbook.k.outside-must-not-hold | outside-must-not-hold | google-docs-add-on.run-playbook.r.what-the-document-text-is-sent-to |

## 7. Screen text that must match
None: nothing is built; the pane's words are the Word pane's (google-docs-add-on.run-playbook.r.a-run-checks-the-document-as-word-does).

## 8. Open questions

```question
id: q.google-docs-add-on-run-playbook-same-as-word
blocks: [google-docs-add-on.run-playbook.r.a-run-checks-the-document-as-word-does, google-docs-add-on.run-playbook.r.go-to-clause]
ask: Is the Word pane's Playbook tab the reference for the Google Docs sidebar, its states, its words and its behaviour, as it is for a request's document (dec.2026-11-10.the-word-add-in-is-the-reference)? Google most likely differs in four ways (readings of Google's pages, not yet run). It gives no event when the selection moves, so the sidebar cannot follow the cursor. It gives no section numbers, so the sidebar counts them itself. Go to clause selects the clause, and whether Google then scrolls there is for the spike to check. The clean text is read with suggestions shown as accepted (suggestionsViewMode PREVIEW_SUGGESTIONS_ACCEPTED), the closest Google has to Word's current reviewed text. As in Word, the list reads up to 300 review clauses (fe:data/contracts.ts "export const REVIEW_CLAUSES_LIMIT = 300"), and a playbook past 300 clauses shows its first 300 with no sign that more were left out, which the PM may want said, and the Apply menu, the comment box and the Edit with AI box show what Word's show while their call runs and after a refusal.
options: [the Word pane's Playbook tab, its states, words and behaviour, with only the four Google differences; a new design for Google Docs]
recommended: the Word pane's Playbook tab, its states, words and behaviour, with only the four Google differences
default_if_no_answer: the Word pane's Playbook tab, its states, words and behaviour, with only the four Google differences
door: two-way
level: main
who: [product]
status: answered
answer: the recommended option, Vinay Khatri on 2026-11-26 - pm:answers.md "the Word pane's Playbook tab, its states, words and behaviour, with only the four Google differences"
```

```question
id: q.google-docs-add-on-run-playbook-where-a-run-is-kept
blocks: [google-docs-add-on.run-playbook.r.where-a-run-is-kept]
ask: Where is a run in the Google Docs sidebar kept? The Word pane's analysis keeps one OBJ_lb_contract per reader, document and playbook, marked source word, with its review clause rows; a run on a request's document is kept the same way, marked source request (dec.2026-11-10.a-run-is-stored-as-the-word-add-in-stores-it). A new source value changes stored data.
options: [as the Word pane: one OBJ_lb_contract per reader, Google document and playbook, marked source google, with its review clause rows, and the sidebar does not reopen it after a reload; the same, but marked source word, so no new value is stored; nothing stored: the result lives in the sidebar only]
recommended: as the Word pane: one OBJ_lb_contract per reader, Google document and playbook, marked source google, with its review clause rows, and the sidebar does not reopen it after a reload
default_if_no_answer: wait
door: one-way
level: main
who: [product]
status: answered
answer: the recommended option, Vinay Khatri on 2026-11-26 - pm:answers.md "as the Word pane: one OBJ_lb_contract per reader, Google document and playbook, marked source google, with its review clause rows, and the sidebar does not reopen it after a reload"
```

```question
id: q.google-docs-add-on-run-playbook-history-row
blocks: [google-docs-add-on.history.run]
ask: What history does a run, an apply, an undo or a settle in the Google Docs sidebar write in the app? On a request's document a run writes no Activity line, and an apply or an undo is an edit of the document that writes what typing writes, one Activity line per burst naming the editor (dec.2026-11-10.a-run-writes-no-activity-line). Google keeps the document's own version history either way.
options: [none in the app: Google's own version history is the record; one line per run in the app, naming the reader, the document and the playbook, with no clause words]
recommended: none in the app: Google's own version history is the record
default_if_no_answer: wait
door: one-way
level: main
who: [product]
status: answered
answer: the recommended option, Vinay Khatri on 2026-11-26 - pm:answers.md "none in the app: Google's own version history is the record"
```

```question
id: q.google-docs-add-on-run-playbook-document-text
blocks: [google-docs-add-on.run-playbook.r.what-the-document-text-is-sent-to, google-docs-add-on.keep.a-run-and-the-document-text]
ask: A run sends the whole text of the Google Doc to the analysis automation, with the document's title and address (fe:data/wordPlaybooks.ts "document_url: string"), and its review clause rows copy each clause's words. The Word pane once wrote the text to one shared document-text row, which the next run overwrote. What is kept of the text, and for how long?
options: [the text goes to the analysis only for the run and is not kept; the review clause rows keep each clause's words, as the Word pane's do, until the run is replaced | as the Word pane once did: the text is kept in one shared document-text row until the next run | nothing of the text or the clauses is kept once the sidebar closes]
recommended: the text goes to the analysis only for the run and is not kept; the review clause rows keep each clause's words, as the Word pane's do, until the run is replaced
default_if_no_answer: wait
door: one-way
level: main
who: [product]
status: answered
answer: the recommended option, Vinay Khatri on 2026-11-26 - pm:answers.md "the text goes to the analysis only for the run and is not kept; the review clause rows keep each clause's words, as the Word pane's do, until the run is replaced"
```

```question
id: q.google-docs-add-on-run-playbook-no-playbook
blocks: [google-docs-add-on.run-playbook.r.no-playbook-to-run]
ask: What does the sidebar show to a signed-in person who may see no published playbook?
options: [the Word pane's empty list, with a line that no playbook is published for them yet, and no Run; the same line with a link to Playbooks in the app]
recommended: the Word pane's empty list, with a line that no playbook is published for them yet, and no Run
default_if_no_answer: the Word pane's empty list, with a line that no playbook is published for them yet, and no Run
door: two-way
level: main
who: [product]
status: answered
answer: the recommended option, Vinay Khatri on 2026-11-26 - pm:answers.md "the Word pane's empty list, with a line that no playbook is published for them yet, and no Run"
```

```question
id: q.google-docs-add-on-run-playbook-read-fails
blocks: [google-docs-add-on.run-playbook.r.the-document-cannot-be-read]
ask: What does the sidebar show when Google will not give the document's text (access taken away, a document too big, Google not answering), or the analysis fails?
options: [the Word pane's failed state: Couldn't run the playbook, the reason, Re-run playbook, and Run another playbook if q.contract-review-in-editor-word-extras puts it in; a short line only, with Try again]
recommended: the Word pane's failed state: Couldn't run the playbook, the reason, Re-run playbook, and Run another playbook if q.contract-review-in-editor-word-extras puts it in
default_if_no_answer: the Word pane's failed state: Couldn't run the playbook, the reason, Re-run playbook, and Run another playbook if q.contract-review-in-editor-word-extras puts it in
door: two-way
level: main
who: [product]
status: answered
answer: the recommended option, Vinay Khatri on 2026-11-26 - pm:answers.md "the Word pane's failed state: Couldn't run the playbook, the reason, Re-run playbook, and Run another playbook if q.contract-review-in-editor-word-extras puts it in"
```

```question
id: q.google-docs-add-on-run-playbook-two-runs
blocks: [google-docs-add-on.run-playbook.r.a-run-checks-the-document-as-word-does]
ask: What happens when a person presses Run again while a run goes, or two people run a playbook on the same Google Doc at once?
options: [as on a request's document: Run is off in a sidebar while its run goes, and each person's run is their own; a second run replaces the first]
recommended: as on a request's document: Run is off in a sidebar while its run goes, and each person's run is their own
default_if_no_answer: as on a request's document: Run is off in a sidebar while its run goes, and each person's run is their own
door: two-way
level: edge
who: [product]
status: answered
answer: the recommended option, Vinay Khatri on 2026-11-26 - pm:answers.md "as on a request's document: Run is off in a sidebar while its run goes, and each person's run is their own"
```

```question
id: q.google-docs-add-on-run-playbook-what-erases-a-run
blocks: [google-docs-add-on.run-playbook.r.where-a-run-is-kept, google-docs-add-on.keep.a-run-and-the-document-text]
ask: If a run is stored, its rows copy the contract's clause words and keep the document's title and address. On a request's document a document's delete takes its runs with it (dec.2026-11-10.a-run-is-stored-as-the-word-add-in-stores-it), but the app cannot see a Google Doc being deleted. What erases a stored run, so the clause words do not outlive the contract (GDPR Art. 17)?
options: [a run is replaced by the reader's next run on the same document and playbook, and erased after 90 days with no run, or when the reader's account is removed; erased when the sidebar closes; kept until a person deletes it]
recommended: a run is replaced by the reader's next run on the same document and playbook, and erased after 90 days with no run, or when the reader's account is removed
default_if_no_answer: wait
door: one-way
level: main
who: [product]
status: answered
answer: the recommended option, Vinay Khatri on 2026-11-26 - pm:answers.md "a run is replaced by the reader's next run on the same document and playbook, and erased after 90 days with no run, or when the reader's account is removed"
```

```question
id: q.google-docs-add-on-run-playbook-a-long-run
blocks: [google-docs-add-on.run-playbook.r.a-run-checks-the-document-as-word-does]
ask: A run of the analysis takes about 10 minutes (prd-work/word-addin/scope.md, the note of 2026-10-31). Google stops an Apps Script call after 6 minutes, and closing the sidebar stops what it was doing (readings of Google's pages and another product's help page, not yet run). How does a run outlast that, and what happens when the person closes the sidebar while it goes? The first two options need the app's own page in the sidebar, so they hold only if q.google-docs-add-on-google-may-frame-the-app lets Google frame it.
options: [the sidebar's own web page starts the run and hears each clause as it finishes, never waiting on one Apps Script call; closing the sidebar drops the list, and the run's result is kept only as q.google-docs-add-on-run-playbook-where-a-run-is-kept says | the same, and opening the sidebar again on the same document shows the run's result once it is done | the run goes in parts of under 6 minutes, one Apps Script call each]
recommended: the sidebar's own web page starts the run and hears each clause as it finishes, never waiting on one Apps Script call; closing the sidebar drops the list, and the run's result is kept only as q.google-docs-add-on-run-playbook-where-a-run-is-kept says
default_if_no_answer: the sidebar's own web page starts the run and hears each clause as it finishes, never waiting on one Apps Script call; closing the sidebar drops the list, and the run's result is kept only as q.google-docs-add-on-run-playbook-where-a-run-is-kept says
door: two-way
level: main
who: [product, engineering]
status: answered
answer: the recommended option, Vinay Khatri on 2026-11-26 - pm:answers.md "the sidebar's own web page starts the run and hears each clause as it finishes, never waiting on one Apps Script call; closing the sidebar drops the list, and the run's result is kept only as q.google-docs-add-on-run-playbook-where-a-run-is-kept says"
```

