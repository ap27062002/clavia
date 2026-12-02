---
id: book.answer-google-docs-add-on-run-playbook
kind: generated
title: What happens when someone does this: Run a playbook on the open Google Doc from the Clavia sidebar
status: generated
---

# What happens when: Run a playbook on the open Google Doc from the Clavia sidebar

Action `google-docs-add-on.run-playbook`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-7-contracts/google-docs-add-on/run-playbook.md](../part-7-contracts/google-docs-add-on/run-playbook.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** "Re-run playbook" on Clavia sidebar in Google Docs (target, no code yet: the pane, after a run or when a run failed); "Run" on Clavia sidebar in Google Docs (target, no code yet: on each playbook's row in the sidebar's Playbook pane); "Run another playbook" on Clavia sidebar in Google Docs (target, no code yet: the pane, after a run or when a run failed).
- **Where the code starts it:** `screen.google-docs-sidebar.run`, `screen.google-docs-sidebar.rerun`.
- **Its own rules:** 9 (9 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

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

(from [part-7-contracts/google-docs-add-on/run-playbook.md](../part-7-contracts/google-docs-add-on/run-playbook.md))

## 2. Rules it follows

#### google-docs-add-on.run-playbook.r.a-run-checks-the-document-as-word-does · A run checks each clause and lists them, as the Word pane does
**When** a person who may run presses Run on a playbook's row in the sidebar, **the system shall** read the open document's text from Google, with suggestions shown as accepted, check it against the playbook, and list the clauses with their cards as the Word pane's Playbook tab does, in its states, words and behaviour, with only the four Google differences: the sidebar does not follow the cursor, it counts section numbers itself, Go to clause selects the clause, and the text is read with suggestions shown as accepted.
- Status: decided.
- Example google-docs-add-on.run-playbook.x.ana-runs-the-nda-playbook: Given Ana is signed in to the Clavia sidebar beside the Northwind NDA in Google Docs, and may run the Mutual NDA playbook. When Ana picks the Mutual NDA playbook and presses Run. Then the sidebar lists the NDA's clauses, each with its section number and a suggestion card; Ana presses Go to clause on the Liability card, and Google Docs selects the Liability clause; read back: the NDA's own text in Google Docs is unchanged by the run.

#### google-docs-add-on.run-playbook.r.go-to-clause · Go to clause moves the document to the clause
**When** a person presses Go to clause on a card, **the system shall** select that clause in Google Docs, as the Word pane's Go to clause does, and write nothing.
- Status: decided.
- Example google-docs-add-on.run-playbook.x.ana-runs-the-nda-playbook: Given Ana is signed in to the Clavia sidebar beside the Northwind NDA in Google Docs, and may run the Mutual NDA playbook. When Ana picks the Mutual NDA playbook and presses Run. Then the sidebar lists the NDA's clauses, each with its section number and a suggestion card; Ana presses Go to clause on the Liability card, and Google Docs selects the Liability clause; read back: the NDA's own text in Google Docs is unchanged by the run.

#### google-docs-add-on.run-playbook.r.where-a-run-is-kept · A run is kept as the Word pane keeps it, marked source google
**When** a run finishes, **the system shall** keep it as the Word pane does: one OBJ_lb_contract per reader, Google document and playbook, marked source google, with its review clause rows, which the reader's next run on the same document and playbook replaces; the sidebar does not reopen it after a reload.
- Status: decided.
- Example google-docs-add-on.run-playbook.x.ana-runs-the-nda-playbook: Given Ana is signed in to the Clavia sidebar beside the Northwind NDA in Google Docs, and may run the Mutual NDA playbook. When Ana picks the Mutual NDA playbook and presses Run. Then the sidebar lists the NDA's clauses, each with its section number and a suggestion card; Ana presses Go to clause on the Liability card, and Google Docs selects the Liability clause; read back: the NDA's own text in Google Docs is unchanged by the run.

#### google-docs-add-on.run-playbook.r.what-the-document-text-is-sent-to · The document's text goes to the analysis for the run only
**When** a run starts, **the system shall** send the document's text to the analysis only for that run and keep none of it; only the review clause rows keep each clause's words, as the Word pane's do, until the run is replaced.
- Status: decided.
- Example google-docs-add-on.run-playbook.x.ana-runs-the-nda-playbook: Given Ana is signed in to the Clavia sidebar beside the Northwind NDA in Google Docs, and may run the Mutual NDA playbook. When Ana picks the Mutual NDA playbook and presses Run. Then the sidebar lists the NDA's clauses, each with its section number and a suggestion card; Ana presses Go to clause on the Liability card, and Google Docs selects the Liability clause; read back: the NDA's own text in Google Docs is unchanged by the run.

#### google-docs-add-on.run-playbook.r.no-playbook-to-run · A person with no playbook to run
**If** the signed-in person may see no published playbook, **then the system shall** show the Word pane's empty list, with a line that no playbook is published for them yet, and offer no Run.
- Status: decided.
- Example google-docs-add-on.run-playbook.x.no-playbook: Given Raj is signed in to the Clavia sidebar and may see no published playbook. When Raj opens the sidebar's Playbook pane. Then the sidebar shows an empty list with a line that no playbook is published for him yet, and offers no Run.
- Example google-docs-add-on.run-playbook.x.ana-runs-the-nda-playbook: Given Ana is signed in to the Clavia sidebar beside the Northwind NDA in Google Docs, and may run the Mutual NDA playbook. When Ana picks the Mutual NDA playbook and presses Run. Then the sidebar lists the NDA's clauses, each with its section number and a suggestion card; Ana presses Go to clause on the Liability card, and Google Docs selects the Liability clause; read back: the NDA's own text in Google Docs is unchanged by the run.

#### google-docs-add-on.run-playbook.r.the-document-cannot-be-read · A document Google will not give, or a run that fails
**If** Google will not give the document's text, or the analysis fails, **then the system shall** show the Word pane's failed state: Couldn't run the playbook, the reason, Re-run playbook, and Run another playbook.
- Status: decided.
- Example google-docs-add-on.run-playbook.x.google-refuses-the-read: Given Ana picked the Mutual NDA playbook beside the Northwind NDA, and the NDA's owner took away Ana's access a moment ago. When Ana presses Run. Then the sidebar shows Couldn't run the playbook with the reason, Re-run playbook and Run another playbook, and lists no clauses.
- Example google-docs-add-on.run-playbook.x.ana-runs-the-nda-playbook: Given Ana is signed in to the Clavia sidebar beside the Northwind NDA in Google Docs, and may run the Mutual NDA playbook. When Ana picks the Mutual NDA playbook and presses Run. Then the sidebar lists the NDA's clauses, each with its section number and a suggestion card; Ana presses Go to clause on the Liability card, and Google Docs selects the Liability clause; read back: the NDA's own text in Google Docs is unchanged by the run.

#### google-docs-add-on.run-playbook.r.a-long-run-is-heard-clause-by-clause · A long run is started by the sidebar's own page and heard clause by clause
**When** a run starts, **the system shall** start it from the sidebar's own web page and show each clause as it finishes, never waiting on one Apps Script call; **when** the person closes the sidebar while it goes, the list goes with it, and the run's result is kept only as google-docs-add-on.run-playbook.r.where-a-run-is-kept says.
- Status: decided.
- Example google-docs-add-on.run-playbook.x.ana-closes-the-sidebar-mid-run: Given Ana pressed Run on the Mutual NDA playbook beside the Northwind NDA, and four of its clauses have come back. When Ana closes the sidebar before the run ends, then opens it again from the add-on menu. Then the sidebar shows no clause list from that run, and offers Run; read back: the NDA's own text in Google Docs is unchanged.

#### google-docs-add-on.run-playbook.r.one-run-at-a-time-in-a-sidebar · One run at a time in a sidebar, and each person's run is their own
**While** a run goes in a sidebar, **the system shall** keep Run off in that sidebar, and keep each person's run their own when two people run a playbook on the same Google Doc, as on a request's document.
- Status: decided.
- Example google-docs-add-on.run-playbook.x.two-people-run-on-the-nda: Given Ana pressed Run on the Mutual NDA playbook beside the Northwind NDA, and the run is still going. When Ana looks at Run, and Raj, a lawyer at Acme, runs the Mutual NDA playbook on the same NDA in his own sidebar. Then Run is off in Ana's sidebar until her run ends; Raj's sidebar lists his own run's clauses, and Ana's list is her own run's.

#### google-docs-add-on.run-playbook.r.the-word-panes-list-extras · The Word pane's list parts are in the sidebar
**While** a run's clauses are listed, **the system shall** show the Word pane's risk bar, filter and search over the clause list, let the person dismiss a proposal and bring it back, and offer Run another playbook, as the Word pane has them; none of them writes into the Google Doc.
- Status: decided.
- Example google-docs-add-on.run-playbook.x.ana-filters-and-dismisses: Given Ana ran the Mutual NDA playbook beside the Northwind NDA, and the list shows the risk bar and the clause cards. When Ana searches for Liability, then dismisses the Liability card's proposal and brings it back. Then the list shows only the Liability card while the search holds, and its proposal again after she brings it back; read back: the NDA's own text in Google Docs is unchanged.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

- [google-docs-add-on.history.run](../part-7-contracts/google-docs-add-on/00-about.md): none in the app: Google's own version history is the record (dec.2026-11-26.a-google-docs-sidebar-writes-no-history-in-the-app). Copies: n/a: no history row of the app's is written. Name readable after the target is deleted: n/a: no history row exists. Kept for: n/a: the app writes no history row; Google keeps its own version history.

## 7. Other cases

- **copy**: n/a, a run is never copied; the add-on has no copy control.
- **deleted-link**: [google-docs-add-on.run-playbook.x.google-refuses-the-read](../part-7-contracts/google-docs-add-on/run-playbook.md). Given Ana picked the Mutual NDA playbook beside the Northwind NDA, and the NDA's owner took away Ana's access a moment ago. When Ana presses Run. Then the sidebar shows Couldn't run the playbook with the reason, Re-run playbook and Run another playbook, and lists no clauses.
- **empty-input**: [google-docs-add-on.run-playbook.x.no-playbook](../part-7-contracts/google-docs-add-on/run-playbook.md). Given Raj is signed in to the Clavia sidebar and may see no published playbook. When Raj opens the sidebar's Playbook pane. Then the sidebar shows an empty list with a line that no playbook is published for him yet, and offers no Run.
- **input-while-busy**: [google-docs-add-on.run-playbook.r.one-run-at-a-time-in-a-sidebar](../part-7-contracts/google-docs-add-on/run-playbook.md) · One run at a time in a sidebar, and each person's run is their own (decided).
- **outside**: [google-docs-add-on.run-playbook.r.a-run-checks-the-document-as-word-does](../part-7-contracts/google-docs-add-on/run-playbook.md) · A run checks each clause and lists them, as the Word pane does (decided).
- **outside-must-not-hold**: [google-docs-add-on.run-playbook.r.what-the-document-text-is-sent-to](../part-7-contracts/google-docs-add-on/run-playbook.md) · The document's text goes to the analysis for the run only (decided).
- **outside-value**: [google-docs-add-on.run-playbook.r.what-the-document-text-is-sent-to](../part-7-contracts/google-docs-add-on/run-playbook.md) · The document's text goes to the analysis for the run only (decided).
- **read-cap**: [google-docs-add-on.run-playbook.r.a-run-checks-the-document-as-word-does](../part-7-contracts/google-docs-add-on/run-playbook.md) · A run checks each clause and lists them, as the Word pane does (decided).
- **same-time**: [google-docs-add-on.run-playbook.r.one-run-at-a-time-in-a-sidebar](../part-7-contracts/google-docs-add-on/run-playbook.md) · One run at a time in a sidebar, and each person's run is their own (decided).
- **server-check**: [google-docs-add-on.r.who-may-use-the-sidebar](../part-7-contracts/google-docs-add-on/00-about.md) · Only the Legal access role may use the sidebar, checked on the server for every call (decided).
- **time**: [google-docs-add-on.run-playbook.r.a-long-run-is-heard-clause-by-clause](../part-7-contracts/google-docs-add-on/run-playbook.md) · A long run is started by the sidebar's own page and heard clause by clause (decided).
- **who-may**: [google-docs-add-on.r.who-may-use-the-sidebar](../part-7-contracts/google-docs-add-on/00-about.md) · Only the Legal access role may use the sidebar, checked on the server for every call (decided).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [google-docs-add-on.r.who-may-use-the-sidebar](../part-7-contracts/google-docs-add-on/00-about.md) · Only the Legal access role may use the sidebar, checked on the server for every call (decided).

## 10. Open questions on the way

- [q.google-docs-add-on-run-playbook-document-text](../part-7-contracts/google-docs-add-on/run-playbook.md) (one-way door, answered): A run sends the whole text of the Google Doc to the analysis automation, with the document's title and address (fe:data/wordPlaybooks.ts "document_url: string"), and its review clause rows copy each clause's words. The Word pane once wrote the text to one shared document-text row, which the next run overwrote. What is kept of the text, and for how long? If no answer: wait.
- [q.google-docs-add-on-run-playbook-history-row](../part-7-contracts/google-docs-add-on/run-playbook.md) (one-way door, answered): What history does a run, an apply, an undo or a settle in the Google Docs sidebar write in the app? On a request's document a run writes no Activity line, and an apply or an undo is an edit of the document that writes what typing writes, one Activity line per burst naming the editor (dec.2026-11-10.a-run-writes-no-activity-line). Google keeps the document's own version history either way. If no answer: wait.
- [q.google-docs-add-on-run-playbook-what-erases-a-run](../part-7-contracts/google-docs-add-on/run-playbook.md) (one-way door, answered): If a run is stored, its rows copy the contract's clause words and keep the document's title and address. On a request's document a document's delete takes its runs with it (dec.2026-11-10.a-run-is-stored-as-the-word-add-in-stores-it), but the app cannot see a Google Doc being deleted. What erases a stored run, so the clause words do not outlive the contract (GDPR Art. 17)? If no answer: wait.
- [q.google-docs-add-on-run-playbook-where-a-run-is-kept](../part-7-contracts/google-docs-add-on/run-playbook.md) (one-way door, answered): Where is a run in the Google Docs sidebar kept? The Word pane's analysis keeps one OBJ_lb_contract per reader, document and playbook, marked source word, with its review clause rows; a run on a request's document is kept the same way, marked source request (dec.2026-11-10.a-run-is-stored-as-the-word-add-in-stores-it). A new source value changes stored data. If no answer: wait.
- [q.google-docs-add-on-run-playbook-a-long-run](../part-7-contracts/google-docs-add-on/run-playbook.md) (two-way door, answered): A run of the analysis takes about 10 minutes (prd-work/word-addin/scope.md, the note of 2026-10-31). Google stops an Apps Script call after 6 minutes, and closing the sidebar stops what it was doing (readings of Google's pages and another product's help page, not yet run). How does a run outlast that, and what happens when the person closes the sidebar while it goes? The first two options need the app's own page in the sidebar, so they hold only if q.google-docs-add-on-google-may-frame-the-app lets Google frame it. If no answer: the sidebar's own web page starts the run and hears each clause as it finishes, never waiting on one Apps Script call; closing the sidebar drops the list, and the run's result is kept only as q.google-docs-add-on-run-playbook-where-a-run-is-kept says.
- [q.google-docs-add-on-run-playbook-no-playbook](../part-7-contracts/google-docs-add-on/run-playbook.md) (two-way door, answered): What does the sidebar show to a signed-in person who may see no published playbook? If no answer: the Word pane's empty list, with a line that no playbook is published for them yet, and no Run.
- [q.google-docs-add-on-run-playbook-read-fails](../part-7-contracts/google-docs-add-on/run-playbook.md) (two-way door, answered): What does the sidebar show when Google will not give the document's text (access taken away, a document too big, Google not answering), or the analysis fails? If no answer: the Word pane's failed state: Couldn't run the playbook, the reason, Re-run playbook, and Run another playbook if q.contract-review-in-editor-word-extras puts it in.
- [q.google-docs-add-on-run-playbook-same-as-word](../part-7-contracts/google-docs-add-on/run-playbook.md) (two-way door, answered): Is the Word pane's Playbook tab the reference for the Google Docs sidebar, its states, its words and its behaviour, as it is for a request's document (dec.2026-11-10.the-word-add-in-is-the-reference)? Google most likely differs in four ways (readings of Google's pages, not yet run). It gives no event when the selection moves, so the sidebar cannot follow the cursor. It gives no section numbers, so the sidebar counts them itself. Go to clause selects the clause, and whether Google then scrolls there is for the spike to check. The clean text is read with suggestions shown as accepted (suggestionsViewMode PREVIEW_SUGGESTIONS_ACCEPTED), the closest Google has to Word's current reviewed text. As in Word, the list reads up to 300 review clauses (fe:data/contracts.ts "export const REVIEW_CLAUSES_LIMIT = 300"), and a playbook past 300 clauses shows its first 300 with no sign that more were left out, which the PM may want said, and the Apply menu, the comment box and the Edit with AI box show what Word's show while their call runs and after a refusal. If no answer: the Word pane's Playbook tab, its states, words and behaviour, with only the four Google differences.
- [q.google-docs-add-on-run-playbook-two-runs](../part-7-contracts/google-docs-add-on/run-playbook.md) (two-way door, answered): What happens when a person presses Run again while a run goes, or two people run a playbook on the same Google Doc at once? If no answer: as on a request's document: Run is off in a sidebar while its run goes, and each person's run is their own.

See also: [the google-docs-add-on page](../part-7-contracts/google-docs-add-on/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
