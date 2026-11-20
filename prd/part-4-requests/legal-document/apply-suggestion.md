---
id: legal-document.apply-suggestion
kind: action
thing: legal-document
verb: domain
title: Apply a suggested wording to a clause of a request's document
feature: feat.request-doc-playbook-ask.scope.apply
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.request-doc-playbook.apply, screen.request-doc-ask.card-apply]
started_by: []
touches: [legal-document.l.artifact]
writes_fields: []
writes_history: []
edits_kinds: []
reads: []
ours: no-code-yet
status: draft
old_ids: [legal-document.apply-suggestion.r.an-older-version-takes-an-apply -> legal-document.apply-suggestion.r.apply-works-on-the-version-on-show]
---

# Apply a suggested wording to a clause of a request's document

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-document-apply-suggestion.md](../../answers/legal-document-apply-suggestion.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
On a suggestion card in the Playbook tab of a request document's side pane, or on one of Clavia's clause cards in its Ask Clavia tab, a person picks a position (Starting Position, Fallback 1 to N) and applies it from the Apply menu: as a tracked change, without tracking, or with a comment. The clause's words in the version on show change where they stand, and the card shows it is applied, with Undo (legal-document.undo-suggestion). The Word add-in does the same into Word (fe:review/labels.ts "tracked: 'Apply as tracked change',").

The code does not do this yet. On the request page the words would be written into the document's live doc through `Legal Document | Doc API`, whose writes carry a guard on each paragraph (fe:data/liveDoc.ts "That guard is what turns two people typing in the same paragraph into a conflict the screen"). Apoorva Ankit answered on Atlas LB-542 on 2026-11-10 that an apply writes into the live document, the same as the Word add-in (dec.2026-11-10.apply-writes-into-the-live-document), that only the legal side applies (dec.2026-11-10.only-legal-runs-and-applies-playbooks), and that Ask Clavia's cards come from the real agent (dec.2026-11-10.ask-clavia-in-the-pane-is-the-agent). His second round the same day (comment e_6af2ef89fca19c09b4bf55d3) settles that Apply with comment starts a comment thread on the new words (dec.2026-11-10.apply-with-comment-starts-a-thread), that a clause changed since is refused and nothing is overwritten (dec.2026-11-10.a-changed-clause-is-not-overwritten), and that an apply writes what typing writes to the Activity (dec.2026-11-10.a-run-writes-no-activity-line). His confirmation the same day (comment e_6af2f7102a78505607cdce02, "only the older versions") settles that a document out for signature or signed takes no apply, while an older version still does (dec.2026-11-10.apply-only-on-older-versions). His third round (comment e_6af30fec2a78505607cfce8f, replying to e_6af2fd11fca19c09b4c036e8) settles that the server refuses an apply to a document out for signature or signed too ("3A"), and that a document added before editing was ready takes no apply, with the page's reason ("2A", dec.2026-11-10.no-apply-on-a-document-added-before-editing). Asked where an apply on an older version writes, he picked none of the options and asked for every version to be editable, with all the actions of the latest version; Sujal Aggarwal ruled that a feature of its own (prd-work/pm/request-2026-11-10-every-version-editable.md, finding f.2026-11-10-every-version-editable), not built here. His fourth round (comment e_6af31a50fca19c09b4c26217, replying to e_6af318082a78505607d04675) answered the every-version-editable request (feat.every-version-editable, chg.2026-11-10.every-version-editable): once it is built, a run, Apply and Undo work on the version on show ("9 A", dec.2026-11-10.the-side-pane-works-on-the-version-on-show). An older version added since has its own editable doc, so Apply writes into it; an older version stored before every version was editable keeps none, so Apply stays off on it with the page's own older-version line (legal-document.apply-suggestion.r.apply-works-on-the-version-on-show). This supersedes "0B" from that round. A version that cannot be typed into still never takes an apply.

**A clause missing from the document (LB-632, not built).** Harshal Kotti raised on Atlas LB-632 (prd-work/pm/request-2026-11-13-missing-clause-suggestions.md) that a clause the playbook has and the document does not should get a suggestion card too, with the playbook's wording and the place to put it in. Today such a row, under Missing from this document, shows its summary and View playbook clause only, and nothing can be applied to it (fe:review/logic/clauseSections.ts "`missing` has no text in the document to"). Apoorva Ankit answered the six questions on Atlas LB-632 on 2026-11-14 (comment e_6af758ee2167333e4f11965c): yes to each recommended pick, except that a clause with no place found goes at the end of the document (dec.2026-11-14.a-missing-clause-goes-where-the-run-places-it). The ticket comment called the button Add; the book keeps Add, the word of the answered option. An insert is an apply, so who may do it (legal-document.apply-suggestion.r.only-legal-applies), what it writes to the Activity (legal-document.apply-suggestion.r.history) and the locked and older-version rules hold for it unchanged.

## 2. Rules

#### legal-document.apply-suggestion.r.apply-writes-into-the-live-document · Apply writes the picked wording into the document, as the Word add-in writes into Word
**When** a person who may apply picks a position on a card and presses Apply as tracked change, **the system shall** put the picked wording in place of the clause's words in the live doc of the version on show (legal-document.apply-suggestion.r.apply-works-on-the-version-on-show; the built pane writes the newest only, see legal-document.run-playbook §1) as a tracked change in that person's name, with the time, and mark the card applied with Undo; **when** they pick Apply without tracking, **the system shall** put the words in plainly with no mark; **when** they pick Apply with comment, **the system shall** put them in as a tracked change and add their comment on those words.

```rule
id: legal-document.apply-suggestion.r.apply-writes-into-the-live-document
ears: complex
uses: [legal-document.f.artifact-id]
cases: []
states: [legal-document.s.live]
status: decided
decision: dec.2026-11-10.apply-writes-into-the-live-document
questions: [q.legal-document-apply-suggestion-writes-the-document]
examples: [legal-document.apply-suggestion.x.ana-applies-fallback-1, legal-document.apply-suggestion.x.ana-applies-without-tracking, legal-document.apply-suggestion.x.ana-applies-on-v1]
proofs: []
sources:
  - pm:request-2026-11-10-doc-playbook-ask.md "Apply writes a tracked change into the request's live document"
  - fe:review/labels.ts "untracked: 'Apply without tracking',"
  - fe:review/labels.ts "comment: 'Apply with comment',"
  - proto:src/review.js "['Apply as tracked change', true, false],"
  - pm:answers.md "yes, the same as the Word add-in, into the live document"
  - pm:answers.md "a run, Apply and Undo work on the version on show"
```

#### legal-document.apply-suggestion.r.an-ask-card-applies-the-same-way · One of Clavia's clause cards applies the same way
**When** a person who may apply presses Apply on one of Clavia's clause cards in the Ask Clavia tab, **the system shall** apply its wording as legal-document.apply-suggestion.r.apply-writes-into-the-live-document says, and Clavia **shall** have written nothing into the document itself.

```rule
id: legal-document.apply-suggestion.r.an-ask-card-applies-the-same-way
ears: event
uses: [legal-document.f.artifact-id]
cases: []
states: [legal-document.s.live]
status: decided
decision: dec.2026-11-10.ask-clavia-in-the-pane-is-the-agent
questions: [q.legal-document-ask-in-pane-is-the-agent, q.legal-document-apply-suggestion-writes-the-document]
examples: [legal-document.apply-suggestion.x.ana-applies-claviass-card]
proofs: []
sources:
  - pm:request-2026-11-10-doc-playbook-ask.md "proposes edits as clause cards the person applies"
  - fe:ask/clauseCard/ClauseCard.tsx "THE WRITES ARE THE REVIEW'S."
  - pm:answers.md "yes: the real clavia_agent with document tools, edits only as clause cards the person applies"
  - pm:answers.md "yes, the same as the Word add-in, into the live document"
```

#### legal-document.apply-suggestion.r.the-comment-is-a-thread · The comment of Apply with comment is a comment thread on the new words
**When** a person applies with a comment, **the system shall** start a comment thread with their comment on the new words, in the document's Comments tab, the same as any comment a legal person starts there and read by the same people; Apply with comment **shall** be off until words are typed; **if** the comment cannot be saved after the words are in, the words **shall** stay and the card **shall** say the comment was not added.

```rule
id: legal-document.apply-suggestion.r.the-comment-is-a-thread
ears: complex
uses: []
cases: [empty-input, part-done]
states: [legal-document.s.live]
status: decided
decision: dec.2026-11-10.apply-with-comment-starts-a-thread
questions: [q.legal-document-apply-suggestion-comment-is-a-thread]
examples: [legal-document.apply-suggestion.x.ana-applies-with-a-comment, legal-document.apply-suggestion.x.a-comment-left-empty]
proofs: []
sources:
  - proto:src/review.js "['Apply with comment', true, true],"
  - pm:answers.md "the comment is a comment thread on the new words in the document's Comments tab, the same as any comment a legal person starts there and read by the same people; Apply with comment is off until words are typed; if the comment cannot be saved after the words are in, the words stay and the card says the comment was not added"
```

#### legal-document.apply-suggestion.r.only-legal-applies · Only the legal side applies
**If** someone who is not on the legal side tries to apply a playbook suggestion or one of Clavia's clause cards, **then the system shall** refuse that call on the server, whatever the screen shows, and leave the document untouched.

```rule
id: legal-document.apply-suggestion.r.only-legal-applies
ears: unwanted
uses: []
cases: [who-may]
states: []
status: decided
decision: dec.2026-11-10.only-legal-runs-and-applies-playbooks
questions: [q.legal-document-playbook-who-may-run-and-apply]
examples: [legal-document.apply-suggestion.x.priya-cannot-apply]
proofs: []
sources:
  - pm:answers.md "the legal side only (the Legal or Admin app role), checked on the server for every call"
```

#### legal-document.apply-suggestion.r.a-changed-clause-is-refused · A clause that changed since the card was made is not overwritten
**If** the clause's paragraph changed in the live doc after the run or Clavia read it (someone typed in it, accepted a change in it, or applied to it first), **then the system shall** refuse the apply with the Doc API's paragraph guard, overwrite nothing, and the card **shall** say the clause changed since and offer Re-run; a write that fails **shall** leave the card open with the reason, and the card's Apply menu **shall** be off while its write runs.

```rule
id: legal-document.apply-suggestion.r.a-changed-clause-is-refused
ears: unwanted
uses: [legal-document.f.artifact-id]
cases: [same-time, changed-while-open, call-fails, input-while-busy]
states: [legal-document.s.live]
level: edge
status: decided
decision: dec.2026-11-10.a-changed-clause-is-not-overwritten
questions: [q.legal-document-apply-suggestion-clause-changed-since]
examples: [legal-document.apply-suggestion.x.ben-typed-in-the-clause-first]
proofs: []
sources:
  - fe:data/liveDoc.ts "a stale one answers"
  - pm:answers.md "the paragraph guard refuses it, nothing is overwritten, the card says the clause changed since and offers Re-run; a failed write leaves the card open with the reason; the Apply menu is off while its write runs"
```

#### legal-document.apply-suggestion.r.a-read-only-document-is-refused · A document out for signature or signed cannot take an apply
**If** the version on show is out for signature or signed, **then the system shall** keep Apply off on every card, with the reason the page gives for typing into a locked document (legal-document.edit-in-place.r.a-read-only-document-says-why), and the server **shall** refuse an apply to it, leaving the document unchanged. Only the version out for signature or signed is locked (legal-document.r.the-signing-lock-covers-the-version-sent): with another version of the same document on show, Apply works as on any version.

```rule
id: legal-document.apply-suggestion.r.a-read-only-document-is-refused
ears: unwanted
uses: [legal-document.f.locked]
cases: [deleted-link]
states: [legal-document.s.out-for-signature, legal-document.s.signed]
level: edge
status: decided
decision: dec.2026-11-10.apply-only-on-older-versions
questions: [q.legal-document-apply-suggestion-read-only-document, q.legal-document-apply-suggestion-locked-server-refuses]
examples: [legal-document.apply-suggestion.x.a-signed-nda]
proofs: []
sources:
  - fe:data/liveDoc.ts "if (g.locked) return 'Out for signature or signed, so it is read only.'"
  - pm:answers.md "Apply still writes only on an older version; on a document out for signature or signed Apply is off, with the page's reason"
  - pm:answers.md "yes, the server refuses too, so nothing can change a document out for signature or signed even if someone calls it directly"
```

#### legal-document.apply-suggestion.r.apply-works-on-the-version-on-show · Apply works on the version on show, every older version included
**While** an older version is on show, **the system shall** apply a card into that version's own editable doc, as legal-document.apply-suggestion.r.apply-writes-into-the-live-document says for the newest, and **shall** change no other version. That holds for a version stored before every version was editable too (dec.2026-11-09.every-version-is-editable-the-stored-before-included): it is first given its own editable doc (legal-document.add.r.each-new-version-gets-its-own-editable-doc), and until that doc is made Apply stays off on every card and nothing is written to any version. No card says "This is an older version. Go back to the latest to edit.". Not built yet: today Apply is off on every older version.

```rule
id: legal-document.apply-suggestion.r.apply-works-on-the-version-on-show
ears: state
uses: [legal-document.f.versions, legal-document.f.artifact-id]
cases: []
states: [legal-document.s.live]
level: edge
status: decided
decision: dec.2026-11-10.the-side-pane-works-on-the-version-on-show
questions: [q.every-version-editable-playbook-and-ask]
examples: [legal-document.apply-suggestion.x.ana-applies-on-v1, legal-document.apply-suggestion.x.v1-stored-before-takes-an-apply-once-made-editable]
proofs: []
sources:
  - pm:answers.md "a run, Apply and Undo work on the version on show"
  - pm:answers.md "every version of a document is editable, the versions stored before included"
```

#### legal-document.apply-suggestion.r.a-document-added-before-editing · A document added before editing was ready takes no apply
**If** a card's Apply is pressed, or called straight on the server, for a document that came in before editing was ready, **then the system shall** keep Apply off on every card with that document's own read-only line (legal-document.edit-in-place.r.a-read-only-document-says-why), and the server **shall** refuse the apply and leave the document as it was.

```rule
id: legal-document.apply-suggestion.r.a-document-added-before-editing
ears: unwanted
uses: [legal-document.f.artifact-id]
cases: []
states: [legal-document.s.live]
level: edge
status: decided
decision: dec.2026-11-10.no-apply-on-a-document-added-before-editing
questions: [q.legal-document-apply-suggestion-added-before-editing]
examples: [legal-document.apply-suggestion.x.an-nda-added-before-editing]
proofs: []
sources:
  - pm:answers.md "Apply is off on every card, with the page's reason"
```

#### legal-document.apply-suggestion.r.history · What an apply writes to the request's Activity
**When** an apply lands, **the system shall** write to the request's Activity what typing into the document writes, one line per burst naming the editor (legal-document.edit-in-place.r.each-save-records-its-editor), and **shall not** copy any of the clause's words into it.

```rule
id: legal-document.apply-suggestion.r.history
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-11-10.a-run-writes-no-activity-line
questions: [q.legal-document-playbook-history]
examples: [legal-document.apply-suggestion.x.ana-applies-fallback-1]
proofs: []
sources:
  - pm:request-2026-11-10-doc-playbook-ask.md "Apply writes a tracked change into the request's live document"
  - pm:answers.md "a run writes nothing; an apply or an undo is an edit of the document and writes what typing writes, one Activity line per burst naming the editor, with no clause words copied"
```

#### legal-document.apply-suggestion.r.a-card-opens-on-the-starting-position · A suggestion card opens on the playbook's Starting Position
**When** a playbook run lists a clause with a suggestion card, **the system shall** open the card on the playbook's Starting Position wording, so Apply with nothing picked puts that wording in; the wording Clavia suggested (a Fallback 1 or 2, at times) **shall** stay in the card's position list, one click away; **when** the person picks another position, the card **shall** keep their pick; a card with no Starting Position on offer **shall** open on the wording Clavia suggested.

```rule
id: legal-document.apply-suggestion.r.a-card-opens-on-the-starting-position
ears: event
uses: []
cases: [empty]
states: [legal-document.s.live]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-document-apply-suggestion-card-opens-on]
examples: [legal-document.apply-suggestion.x.ana-sees-the-starting-position-first]
proofs: []
sources:
  - pm:answers.md "open every card on Starting Position. The suggested wording stays in the list"
```

#### legal-document.apply-suggestion.r.the-apply-menu-shows-each-choice-whole · The Apply menu shows each choice's words whole
**When** a person opens the Apply menu on a suggestion card or on one of Clavia's clause cards, **the system shall** show each choice (Apply as tracked change, Apply without tracking, Apply with comment) in full, never cut short; the menu **shall** be as wide as its longest choice and no narrower than the card's other menus, and **shall** stay inside the pane.

```rule
id: legal-document.apply-suggestion.r.the-apply-menu-shows-each-choice-whole
ears: event
uses: []
cases: []
states: [legal-document.s.live]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-document-apply-suggestion-apply-menu-width]
examples: [legal-document.apply-suggestion.x.ana-reads-every-apply-choice]
proofs: []
sources:
  - pm:answers.md "Make the apply box a little bigger so that text does not cutoff"
```

#### legal-document.apply-suggestion.r.each-apply-choice-says-if-it-can-be-undone · Each Apply choice says whether it can be undone
**When** a person hovers over or moves to a choice in the Apply menu, on a suggestion card or on one of Clavia's clause cards, **the system shall** show beside the menu what that choice does to the document: "Edits appear as tracked changes and can be undone." for Apply as tracked change, "Edits are applied permanently and can't be undone." for Apply without tracking, and "Edits appear as tracked changes with your comment, and can be undone." for Apply with comment.

```rule
id: legal-document.apply-suggestion.r.each-apply-choice-says-if-it-can-be-undone
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-document-apply-suggestion-apply-choice-notes]
examples: [legal-document.apply-suggestion.x.ana-reads-what-each-apply-does]
proofs: []
sources:
  - pm:answers.md "we want to give info when they hover on option"
  - fe:review/labels.ts "Edits are applied permanently and can't be undone."
```

#### legal-document.apply-suggestion.r.a-missing-clause-gets-a-card · A clause missing from the document gets a suggestion card
**When** a run lists a clause under Missing from this document and the playbook drafted wording for it, **the system shall** give its row a suggestion card like any other clause's: it opens on the Starting Position wording, the position picker offers each Fallback the playbook drafted, and Edit with AI works on it as on any card. The card **shall** show in the Word add-in's pane and in a request document's side pane alike, since both draw the same review list. Not built: today a missing row has no card and nothing can be applied to it.

```rule
id: legal-document.apply-suggestion.r.a-missing-clause-gets-a-card
ears: event
uses: []
cases: []
states: []
feature: feat.request-doc-playbook-ask.scope.missing-clause-card
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-document-missing-clause-card]
examples: [legal-document.apply-suggestion.x.ana-sees-a-card-for-a-missing-clause]
proofs: []
sources:
  - pm:request-2026-11-13-missing-clause-suggestions.md "We want suggestion card for these too based on playbook's starting position and fallbacks."
  - pm:request-2026-11-13-missing-clause-suggestions.md "**Suggested language** for the missing clause"
  - fe:review/types.ts "the playbook has this clause and the document does not"
  - fe:review/logic/clauseSections.ts "`missing` has no text in the document to"
  - pm:answers.md "yes: a missing clause gets the same suggestion card as other clauses"
```

#### legal-document.apply-suggestion.r.where-a-missing-clause-goes · The card says where the missing clause goes
**When** a missing clause's card shows, **the system shall** show on it the place the run named for the clause (legal-document.run-playbook.r.a-run-names-a-place-for-each-missing-clause), as "Add after <section number> <title>", and an insert **shall** put the clause there, as a clause of its own after that one; **if** the run named no place, **then** the card **shall** say "Add at the end of the document", and an insert **shall** put the clause at the end of the document, as a clause of its own after the last one.

```rule
id: legal-document.apply-suggestion.r.where-a-missing-clause-goes
ears: complex
uses: []
cases: []
states: []
level: main
feature: feat.request-doc-playbook-ask.scope.missing-clause-card
status: decided
decision: dec.2026-11-14.a-missing-clause-goes-where-the-run-places-it
questions: [q.legal-document-missing-clause-place]
examples: [legal-document.apply-suggestion.x.ana-inserts-after-9-2, legal-document.apply-suggestion.x.no-place-found]
proofs: []
sources:
  - pm:request-2026-11-13-missing-clause-suggestions.md "**An insertion location** (where and how to implement it into the document)."
  - pm:answers.md "when no place is found the clause goes at the end of the document"
```

#### legal-document.apply-suggestion.r.how-a-missing-clause-is-inserted · How a missing clause is put in
**When** a person who may apply (legal-document.apply-suggestion.r.only-legal-applies) opens the menu on a missing clause's card, **the system shall** offer the same three choices as Apply, named Add as tracked change, Add without tracking and Add with comment, each with the note of whether it can be undone (legal-document.apply-suggestion.r.each-apply-choice-says-if-it-can-be-undone); the picked wording **shall** go in as a new clause at the card's place, as a tracked insert in the person's name with the time, as plain words, or as a tracked insert with their comment thread (legal-document.apply-suggestion.r.the-comment-is-a-thread), and the card **shall** show it is inserted; **if** the clause the place names changed or is gone since the run, **then the system shall** write nothing and the card **shall** say the document changed since, with Re-run, as legal-document.apply-suggestion.r.a-changed-clause-is-refused says.

```rule
id: legal-document.apply-suggestion.r.how-a-missing-clause-is-inserted
ears: complex
uses: []
cases: [same-time, changed-while-open]
states: []
level: main
feature: feat.request-doc-playbook-ask.scope.missing-clause-card
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-document-missing-clause-how-inserted]
examples: [legal-document.apply-suggestion.x.ana-inserts-after-9-2, legal-document.apply-suggestion.x.the-place-changed-since]
proofs: []
sources:
  - pm:request-2026-11-13-missing-clause-suggestions.md "**An insertion location** (where and how to implement it into the document)."
  - fe:review/labels.ts "tracked: 'Apply as tracked change',"
  - pm:answers.md "the same three choices as Apply, as Add as tracked change, Add without tracking and Add with comment"
```

#### legal-document.apply-suggestion.r.an-inserted-clause-takes-a-number · What number an inserted clause takes
**When** a missing clause is inserted after a numbered clause, **the system shall** give it a heading with the next number at that clause's level, in that clause's style; where Word numbers the clauses itself, the later numbers **shall** move up by one as Word moves them; where the numbers are typed, the clauses after it **shall** keep their typed numbers, and nothing else in the document **shall** change.

```rule
id: legal-document.apply-suggestion.r.an-inserted-clause-takes-a-number
ears: event
uses: []
cases: []
states: []
level: edge
feature: feat.request-doc-playbook-ask.scope.missing-clause-card
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-document-missing-clause-number]
examples: [legal-document.apply-suggestion.x.the-clause-goes-in-as-9-3]
proofs: []
sources:
  - pm:request-2026-11-13-missing-clause-suggestions.md "**An insertion location** (where and how to implement it into the document)."
  - pm:answers.md "the next number after the clause it follows, in that clause's style"
```

#### legal-document.apply-suggestion.r.a-second-add-goes-after-earlier-adds · A second missing clause named the same place as one already inserted
**When** a run names the same place for two or more missing clauses (legal-document.run-playbook.r.a-run-names-a-place-for-each-missing-clause), **the system shall** read the card's place as the run named it; whether an insert at that place, when another missing clause from the same run was already inserted there, goes in after the clause or clauses already there, with the next number, or some other way, is not decided.

```rule
id: legal-document.apply-suggestion.r.a-second-add-goes-after-earlier-adds
ears: complex
uses: []
cases: []
states: []
level: main
feature: feat.request-doc-playbook-ask.scope.missing-clause-card
status: unknown
decision: none
questions: [q.legal-document-missing-clause-second-add-order]
examples: [legal-document.apply-suggestion.x.a-second-add-after-the-first]
proofs: []
sources:
  - pm:request-2026-11-16-second-add-order.md "two clauses sharing one number, with the second"
```

#### legal-document.apply-suggestion.r.a-missing-clause-with-no-drafted-wording · A missing clause the playbook drafted no wording for
**If** the playbook drafted no wording for a missing clause (it holds only the positions in plain words), **then the system shall** show the row as today, its summary and View playbook clause, with the line "The playbook has no drafted wording for this clause.", and no Add.

```rule
id: legal-document.apply-suggestion.r.a-missing-clause-with-no-drafted-wording
ears: unwanted
uses: []
cases: [empty-input]
states: []
level: edge
feature: feat.request-doc-playbook-ask.scope.missing-clause-card
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-document-missing-clause-no-wording]
examples: [legal-document.apply-suggestion.x.no-drafted-wording]
proofs: []
sources:
  - fe:review/types.ts "Absent when the playbook drafted none."
  - pm:request-2026-11-13-missing-clause-suggestions.md "**Suggested language** for the missing clause"
  - pm:answers.md "with no drafted wording the row stays as today"
```

#### legal-document.apply-suggestion.r.apply-leaves-their-changes-as-they-are · Apply never accepts another author's tracked changes in the clause

**When** the person applying picks a position on a card and the clause carries a tracked change by another author (a compared document's own difference, or anyone else's live edit), **the system shall** leave that tracked change exactly as it is — never accept it and never reject it — before and while it writes the picked wording, so Undo can take the apply back out and put the clause back exactly as it stood before the apply (legal-document.undo-suggestion.r.undo-takes-the-apply-back).

```rule
id: legal-document.apply-suggestion.r.apply-leaves-their-changes-as-they-are
ears: event
uses: []
cases: [same-time]
states: [legal-document.s.live]
level: edge
status: decided
decision: dec.2026-11-16.apply-leaves-their-changes-as-they-are
questions: [q.legal-document-apply-accepts-the-other-sides-changes]
examples: [legal-document.apply-suggestion.x.a-compared-clauses-tracked-change-survives-an-apply]
proofs: [proof.apply-leaves-the-compared-documents-marks]
sources:
  - fe:word/engine/apply/run/runApply.ts "the other side's tracked changes are never accepted: Word cannot take an accept back,"
  - fe:word/engine/apply/word/ownRedlines.ts "Reads the changes and accepts none"
  - pm:answers.md "Apply never accepts the other side's changes: they stay marked, and Undo puts the document back exactly"
```

## 3. Examples

```example
id: legal-document.apply-suggestion.x.ana-applies-fallback-1
rules: [legal-document.apply-suggestion.r.apply-writes-into-the-live-document, legal-document.apply-suggestion.r.history]
case: n/a: the main path, not a case
states: [legal-document.s.live]
given:
  - Ana, who holds the Legal access role, ran the NDA playbook on RQ-1750's Northwind NDA; the Term clause is red and its card offers Starting Position and Fallback 1
when: Ana picks Fallback 1 and presses Apply as tracked change
then:
  - the Term clause shows its old words struck through and Fallback 1's words inserted, marked as Ana's with the time
  - the card shows it is applied, with Undo
  - read back: Ana reloads RQ-1750 and the Northwind NDA still shows her tracked change on the Term clause
  - read back: the request's Activity shows one edit line naming Ana, with none of the Term clause's words
proof: none
```

```example
id: legal-document.apply-suggestion.x.ana-applies-without-tracking
rules: [legal-document.apply-suggestion.r.apply-writes-into-the-live-document]
case: n/a: the main path, not a case
states: [legal-document.s.live]
given:
  - the same card, on the Governing law clause
when: Ana picks Starting Position and presses Apply without tracking
then:
  - the Governing law clause reads the Starting Position's words with no tracked mark
  - read back: the reopened document shows the new words, unmarked
proof: none
```

```example
id: legal-document.apply-suggestion.x.ana-applies-with-a-comment
rules: [legal-document.apply-suggestion.r.the-comment-is-a-thread]
case: n/a: the main path, not a case
states: [legal-document.s.live]
given:
  - the Liability clause's card on the Northwind NDA
when: Ana picks Fallback 1, chooses Apply with comment, types "Our cap, per the playbook" and confirms
then:
  - the clause shows the tracked change, and the Comments tab shows a new thread by Ana on the new words, "Our cap, per the playbook"
  - read back: the thread is in the Comments tab of the reopened document
proof: none
```

```example
id: legal-document.apply-suggestion.x.a-comment-left-empty
rules: [legal-document.apply-suggestion.r.the-comment-is-a-thread]
case: empty-input
states: [legal-document.s.live]
given:
  - the Liability clause's card on the Northwind NDA, with Apply with comment chosen
when: Ana has typed no comment
then:
  - the button to apply with the comment is off, and nothing is written
proof: none
```

```example
id: legal-document.apply-suggestion.x.ana-applies-claviass-card
rules: [legal-document.apply-suggestion.r.an-ask-card-applies-the-same-way]
case: n/a: the main path, not a case
states: [legal-document.s.live]
given:
  - in the Northwind NDA's Ask Clavia tab, Clavia answered Ana with a clause card for the Term clause
when: Ana presses Apply on the card, as a tracked change
then:
  - the Term clause shows Ana's tracked change; Clavia wrote nothing to the document before she pressed it
  - read back: Show changes on the document lists no change of Clavia's for this clause
proof: none
```

```example
id: legal-document.apply-suggestion.x.priya-cannot-apply
rules: [legal-document.apply-suggestion.r.only-legal-applies]
case: who-may
states: [legal-document.s.live]
given:
  - Priya created RQ-1750 and is not legal
when: a call to apply a suggestion to the Northwind NDA is made as Priya, straight to the server
then:
  - it is refused and the Northwind NDA is unchanged
proof: none
```

```example
id: legal-document.apply-suggestion.x.ben-typed-in-the-clause-first
rules: [legal-document.apply-suggestion.r.a-changed-clause-is-refused]
case: same-time
states: [legal-document.s.live]
given:
  - Ana's run read the Term clause; then Ben typed "three years" into it
when: Ana applies Fallback 1 to the Term clause
then:
  - Ben's words stay, and Ana's card says the clause changed since, with Re-run
  - read back: the Term clause still reads Ben's "three years"
proof: none
```

```example
id: legal-document.apply-suggestion.x.a-signed-nda
rules: [legal-document.apply-suggestion.r.a-read-only-document-is-refused]
case: deleted-link
states: [legal-document.s.signed]
given:
  - the Northwind NDA was signed after Ana's run
when: Ana presses Apply on a card
then:
  - Apply is off on every card, with "Out for signature or signed, so it is read only."
  - read back: a call to apply made as Ana straight to the server is refused, and the signed NDA is unchanged
proof: none
```

```example
id: legal-document.apply-suggestion.x.ana-applies-on-v1
rules: [legal-document.apply-suggestion.r.apply-works-on-the-version-on-show, legal-document.apply-suggestion.r.apply-writes-into-the-live-document]
case: n/a: the older-version path, not a case
states: [legal-document.s.live]
given:
  - the Northwind NDA has v1 and v2, both added after every version became editable; Ana has gone back to v1 and run the NDA playbook on it
when: Ana picks Fallback 1 on the Term clause's card and presses Apply as tracked change
then:
  - v1's Term clause shows its old words struck through and Fallback 1's words inserted, marked as Ana's with the time
  - the card shows it is applied, with Undo
  - read back: Ana reloads RQ-1750 and opens v1, and the tracked change is on v1's Term clause; v2's Term clause reads as it did before
proof: none
```

```example
id: legal-document.apply-suggestion.x.v1-stored-before-takes-an-apply-once-made-editable
rules: [legal-document.apply-suggestion.r.apply-works-on-the-version-on-show]
case: n/a: the older-version path, not a case
states: [legal-document.s.live]
given:
  - the Acme MSA has v1, stored before every version became editable, with no editable doc of its own, and v2, added since; Ana, on the legal team, has gone back to v1
when: v1 is given its own editable doc, Ana runs the MSA playbook on v1, picks Fallback 1 on the Term clause's card and presses Apply as tracked change
then:
  - until v1's editable doc is made, Apply is off on every card and nothing is written
  - once it is made, v1's Term clause takes Fallback 1 as a tracked change, and no card says "This is an older version. Go back to the latest to edit."
  - read back: v1 holds the tracked change; v2's Term clause reads as it did before
proof: none
```

```example
id: legal-document.apply-suggestion.x.an-nda-added-before-editing
rules: [legal-document.apply-suggestion.r.a-document-added-before-editing]
case: n/a: an edge the first follow-up did not name
states: [legal-document.s.live]
given:
  - the Northwind NDA was added before editing was ready, and its page says "This document was added before editing was ready. Upload it again as a new version to edit it here."
when: Ana looks at a card's Apply menu
then:
  - Apply is off on every card, with "This document was added before editing was ready. Upload it again as a new version to edit it here."
  - read back: a call to apply made as Ana straight to the server is refused, and the Northwind NDA is unchanged
proof: none
```

```example
id: legal-document.apply-suggestion.x.ana-sees-the-starting-position-first
rules: [legal-document.apply-suggestion.r.a-card-opens-on-the-starting-position]
given: Ana runs the NDA playbook on RQ-2048's Mutual NDA, and Clavia suggests the playbook's Fallback 1 for the Term clause
when: the run lists the Term clause, and Ana opens its card
then:
  - the card's position reads Starting Position, and its redline shows the Starting Position wording
  - Fallback 1, the wording Clavia suggested, is in the position list
  - read back: Ana picks Fallback 1, closes the card and opens it again; it still reads Fallback 1
proof: none
```

```example
id: legal-document.apply-suggestion.x.ana-reads-every-apply-choice
rules: [legal-document.apply-suggestion.r.the-apply-menu-shows-each-choice-whole]
given: Ana runs the NDA playbook on RQ-2048's Mutual NDA in the Word pane, and the Term clause has a suggestion card
when: Ana opens the card's Apply menu
then:
  - the menu reads Apply as tracked change, Apply without tracking and Apply with comment, each in full, with no "…"
  - the card's position menu next to it is as wide as before
proof: none
```

```example
id: legal-document.apply-suggestion.x.ana-reads-what-each-apply-does
rules: [legal-document.apply-suggestion.r.each-apply-choice-says-if-it-can-be-undone]
case: n/a: the main path, not a case
states: [legal-document.s.live]
given:
  - Ana, who holds the Legal access role, has the Northwind NDA's Term clause card open, with its suggestion not yet applied
when: Ana opens the Apply menu and moves the pointer over Apply without tracking
then:
  - beside the menu she reads "Edits are applied permanently and can't be undone."
  - over Apply as tracked change she reads "Edits appear as tracked changes and can be undone."
  - read back: nothing is written to the document until she picks a choice
proof: none
```

```example
id: legal-document.apply-suggestion.x.ana-sees-a-card-for-a-missing-clause
rules: [legal-document.apply-suggestion.r.a-missing-clause-gets-a-card]
case: n/a: the main path, not a case
states: []
given:
  - Ana, on the legal team, runs the MSA playbook on an MSA that has no Refund on Termination clause; the playbook drafted a Starting Position and a Fallback 1 for it
when: the run finishes and Ana opens the Refund on Termination row under Missing from this document
then:
  - the row opens to a suggestion card showing the Starting Position wording
  - the position picker lists Starting Position and Fallback 1
  - the same run on a request document's side pane shows the same card
proof: none
```

```example
id: legal-document.apply-suggestion.x.ana-inserts-after-9-2
rules: [legal-document.apply-suggestion.r.where-a-missing-clause-goes, legal-document.apply-suggestion.r.how-a-missing-clause-is-inserted]
case: n/a: the main path, not a case
states: []
given:
  - the run named the place for Refund on Termination as after 9.2 Termination, and the card reads "Add after 9.2 Termination"
when: Ana keeps Starting Position and picks Add as tracked change
then:
  - a new Refund on Termination clause, in the Starting Position wording, sits after 9.2 as a tracked insert in Ana's name with the time
  - the card shows it is inserted, with Undo
  - read back: Ana reloads the document and the tracked insert is still after 9.2
proof: none
```

```example
id: legal-document.apply-suggestion.x.no-place-found
rules: [legal-document.apply-suggestion.r.where-a-missing-clause-goes]
case: n/a: the run found no place, not a case
states: []
given:
  - the run named no place for the Non-Solicit clause
when: Ana opens the Non-Solicit card and inserts it
then:
  - the card shows the Starting Position wording and says "Add at the end of the document"
  - Ana presses Add as tracked change, and the Non-Solicit clause goes in after the document's last clause, as a tracked insert in her name
  - read back: Ana reloads the document and the Non-Solicit clause is still its last clause
proof: none
```

```example
id: legal-document.apply-suggestion.x.the-place-changed-since
rules: [legal-document.apply-suggestion.r.how-a-missing-clause-is-inserted]
case: same-time
states: []
given:
  - the run named the place as after 9.2 Termination; then Ben deleted clause 9.2
when: Ana presses Add as tracked change on the Refund on Termination card
then:
  - nothing is written, and the card says the document changed since, with Re-run
  - read back: the document reads as Ben left it
proof: none
```

```example
id: legal-document.apply-suggestion.x.the-clause-goes-in-as-9-3
rules: [legal-document.apply-suggestion.r.an-inserted-clause-takes-a-number]
case: n/a: the main path, not a case
states: []
given:
  - Word numbers the MSA's clauses; 9.2 Termination is followed by 9.3 Survival
when: Ana inserts Refund on Termination after 9.2
then:
  - the new clause reads 9.3 Refund on Termination, in the style of 9.2
  - Survival now reads 9.4, as Word moved it
  - read back: the reopened document shows the same numbers
proof: none
```

```example
id: legal-document.apply-suggestion.x.no-drafted-wording
rules: [legal-document.apply-suggestion.r.a-missing-clause-with-no-drafted-wording]
case: empty-input
states: []
given:
  - the playbook holds the Audit Rights clause's positions in plain words only, with no drafted wording, and the MSA has no Audit Rights clause
when: Ana opens the Audit Rights row under Missing from this document
then:
  - she sees the summary, View playbook clause and "The playbook has no drafted wording for this clause."
  - there is no Add
proof: none
```

```example
id: legal-document.apply-suggestion.x.a-compared-clauses-tracked-change-survives-an-apply
rules: [legal-document.apply-suggestion.r.apply-leaves-their-changes-as-they-are]
case: same-time
states: [legal-document.s.live]
given:
  - a compared document's Confidentiality clause already carries one tracked change by the counterparty (compare's author): a deletion of "but may retain one copy if required by law" inside a longer sentence they rewrote; Ana has not accepted or rejected it
when: Ana picks Fallback 1 on the Confidentiality card and presses Apply as tracked change
then:
  - the counterparty's tracked change on "but may retain one copy if required by law" still shows, unaccepted and unrejected, exactly as it did before
  - the clause also shows Ana's own tracked change inserting Fallback 1's words, and the card shows it is applied, with Undo
  - the applied record's count of the other side's accepted changes reads 0
  - read back: Ana presses Undo; the clause reads exactly as it did before her apply, with the counterparty's tracked change still in place and nothing of the other side's lost
proof: none
```

```example
id: legal-document.apply-suggestion.x.a-second-add-after-the-first
rules: [legal-document.apply-suggestion.r.a-second-add-goes-after-earlier-adds]
case: n/a: the happy path
states: []
given:
  - a run named "Add after 3 Compelled Disclosure" for both "Term and Survival" and "Termination"; Ana already inserted "Term and Survival", which reads "4. Term and Survival"
when: Ana inserts "Termination" too
then:
  - not decided: whether "Termination" goes after "4. Term and Survival" as "5. Termination" (Sujal Aggarwal's call, recommended) or some other way; q.legal-document-missing-clause-second-add-order is open
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-document.apply-suggestion~legal-document.l.artifact | legal-document.l.artifact | keep | the platform doc keeps its id and gains the applied words, tracked or plain, at a higher revision; no version is added (dec.2026-11-10.apply-writes-into-the-live-document) | legal-document.apply-suggestion.r.apply-writes-into-the-live-document | decided | see legal-document.apply-suggestion.r.apply-writes-into-the-live-document |

## 5. People part way through
None: an apply puts nobody into a wait; legal-document has no part-way state.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-document.apply-suggestion.k.same-time | same-time | legal-document.apply-suggestion.r.a-changed-clause-is-refused |
| legal-document.apply-suggestion.k.copy | copy | n/a: an apply copies nothing, and a document is never copied |
| legal-document.apply-suggestion.k.outside | outside | n/a: the words go into the platform's own live doc; nothing goes outside the workspace |
| legal-document.apply-suggestion.k.who-may | who-may | legal-document.apply-suggestion.r.only-legal-applies |
| legal-document.apply-suggestion.k.time | time | n/a: an apply takes effect at once, and a tracked one waits for legal in Show changes with no limit |
| legal-document.apply-suggestion.k.empty-input | empty-input | legal-document.apply-suggestion.x.a-comment-left-empty |
| legal-document.apply-suggestion.k.deleted-link | deleted-link | legal-document.apply-suggestion.r.a-read-only-document-is-refused |
| legal-document.apply-suggestion.k.part-done | part-done | legal-document.apply-suggestion.r.the-comment-is-a-thread |
| legal-document.apply-suggestion.k.call-fails | call-fails | legal-document.apply-suggestion.r.a-changed-clause-is-refused |
| legal-document.apply-suggestion.k.changed-while-open | changed-while-open | legal-document.apply-suggestion.r.a-changed-clause-is-refused |
| legal-document.apply-suggestion.k.input-while-busy | input-while-busy | legal-document.apply-suggestion.r.a-changed-clause-is-refused |
| legal-document.apply-suggestion.k.server-check | server-check | legal-document.apply-suggestion.r.only-legal-applies |
| legal-document.apply-suggestion.k.outside-value | outside-value | n/a: nothing is sent outside the workspace |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-document.apply-suggestion.t.apply-menu | screen.request-doc-playbook.apply | Apply as tracked change, Apply without tracking, Apply with comment | not built on the request page; each writes into the live doc as its rule says (dec.2026-11-10.apply-writes-into-the-live-document) | legal-document.apply-suggestion.r.apply-writes-into-the-live-document | yes |

## 8. Open questions

```question
id: q.legal-document-apply-suggestion-writes-the-document
blocks: [legal-document.apply-suggestion.r.apply-writes-into-the-live-document, legal-document.apply-suggestion.r.an-ask-card-applies-the-same-way, legal-document.apply-suggestion~legal-document.l.artifact]
ask: Does Apply in a request document's side pane write into the request's live document, as the Word add-in writes into Word: Apply as tracked change in the person's name, Apply without tracking as plain words, Apply with comment as a tracked change with a comment, and Undo takes it back?
options: [yes, the same as the Word add-in, into the live document (recommended); no: an apply is kept on the run only, and nothing reaches the document until legal finishes the review]
recommended: yes, the same as the Word add-in, into the live document
default_if_no_answer: wait
door: one-way
level: main
who: [product]
status: answered
answer: yes, the same as the Word add-in, into the live document, the recommended option — pm:answers.md "yes, the same as the Word add-in, into the live document". Apoorva Ankit, Atlas LB-542, 2026-11-10. Recorded as dec.2026-11-10.apply-writes-into-the-live-document.
```

```question
id: q.legal-document-apply-suggestion-comment-is-a-thread
blocks: [legal-document.apply-suggestion.r.the-comment-is-a-thread, legal-document.apply-suggestion.k.empty-input, legal-document.apply-suggestion.k.part-done]
ask: Apply with comment in Word adds a Word comment. On the request page, where does its comment go, and what if the comment is left empty or cannot be saved?
options: [a comment thread on the new words in the document's Comments tab, the same as any comment a legal person starts there and read by the same people, Apply with comment is off until words are typed, if the comment cannot be saved after the words are in, the words stay and the card says the comment was not added (recommended); only inside the tracked change, not in the Comments tab]
recommended: a comment thread on the new words in the document's Comments tab, the same as any comment a legal person starts there and read by the same people, Apply with comment is off until words are typed, if the comment cannot be saved after the words are in, the words stay and the card says the comment was not added
default_if_no_answer: a comment thread on the new words in the document's Comments tab, the same as any comment a legal person starts there, Apply with comment is off until words are typed, a comment that cannot be saved leaves the words and says so
door: two-way
level: main
who: [product]
status: answered
answer: a comment thread on the new words in the document's Comments tab, the recommended option — pm:answers.md "the comment is a comment thread on the new words in the document's Comments tab, the same as any comment a legal person starts there and read by the same people; Apply with comment is off until words are typed; if the comment cannot be saved after the words are in, the words stay and the card says the comment was not added". Apoorva Ankit, Atlas LB-542, 2026-11-10 (comment e_6af2ef89fca19c09b4bf55d3, "8A"). Recorded as dec.2026-11-10.apply-with-comment-starts-a-thread.
```

```question
id: q.legal-document-apply-suggestion-clause-changed-since
blocks: [legal-document.apply-suggestion.r.a-changed-clause-is-refused, legal-document.apply-suggestion.k.call-fails, legal-document.apply-suggestion.k.input-while-busy, legal-document.undo-suggestion.r.a-changed-clause-is-not-undone]
ask: A card's clause changed in the document after the run or Clavia read it, or another person applies to it at the same moment, or the write fails. What does Apply (or Undo) do?
options: [the Doc API's paragraph guard refuses it, nothing is overwritten, the card says the clause changed since and offers Re-run, a failed write leaves the card open with the reason, the Apply menu is off while its write runs (recommended); the newer words are replaced by the card's wording]
recommended: the Doc API's paragraph guard refuses it, nothing is overwritten, the card says the clause changed since and offers Re-run, a failed write leaves the card open with the reason, the Apply menu is off while its write runs
default_if_no_answer: the Doc API's paragraph guard refuses it, nothing is overwritten, the card says the clause changed since and offers Re-run, a failed write leaves the card open with the reason, the Apply menu is off while its write runs
door: two-way
level: edge
who: [engineering, product]
status: answered
answer: the paragraph guard refuses it and nothing is overwritten, the recommended option — pm:answers.md "the paragraph guard refuses it, nothing is overwritten, the card says the clause changed since and offers Re-run; a failed write leaves the card open with the reason; the Apply menu is off while its write runs". Apoorva Ankit, Atlas LB-542, 2026-11-10 (comment e_6af2ef89fca19c09b4bf55d3, in his words "Apply is refused, nothing is overwritten, and Re-run is offered"). Recorded as dec.2026-11-10.a-changed-clause-is-not-overwritten.
```

```question
id: q.legal-document-apply-suggestion-read-only-document
blocks: [legal-document.apply-suggestion.r.a-read-only-document-is-refused]
ask: A document that cannot be typed into (an older version on show, out for signature or signed, added before editing was ready) still shows a run's cards. What does Apply do there?
options: [Apply is off on every card, with the same reason the page gives for typing (legal-document.edit-in-place.r.a-read-only-document-says-why), and the server refuses it too (recommended); Apply still writes, since a playbook change is not typing]
recommended: Apply is off on every card, with the same reason the page gives for typing (legal-document.edit-in-place.r.a-read-only-document-says-why), and the server refuses it too
default_if_no_answer: Apply is off on every card, with the same reason the page gives for typing, and the server refuses it too
door: two-way
level: edge
who: [product]
status: answered
answer: neither option as written, the in-between one of the follow-up — pm:answers.md "Apply still writes only on an older version; on a document out for signature or signed Apply is off, with the page's reason". Apoorva Ankit, Atlas LB-542, 2026-11-10: first "10 B" (comment e_6af2ef89fca19c09b4bf55d3), then, asked to confirm (comment e_6af2f6c8fca19c09b4bfda85), "only the older versions" (comment e_6af2f7102a78505607cdce02). Recorded as dec.2026-11-10.apply-only-on-older-versions. How an apply writes on an older version is q.legal-document-apply-suggestion-older-version-how; a document added before editing was ready is q.legal-document-apply-suggestion-added-before-editing.
```

```question
id: q.legal-document-apply-suggestion-locked-server-refuses
blocks: [legal-document.apply-suggestion.r.a-read-only-document-is-refused]
ask: On a document out for signature or signed, Apply is off on screen (dec.2026-11-10.apply-only-on-older-versions). Should the server also refuse an apply to it, so nothing can change those documents even if someone calls it directly? Asked of Apoorva Ankit in Atlas LB-542 comment e_6af2fd11fca19c09b4c036e8 (2026-11-10), question 3.
options: [yes, the server refuses too (recommended); no, turning the button off is enough]
recommended: yes, the server refuses too
default_if_no_answer: yes, the server refuses too
door: two-way
level: edge
who: [product]
status: answered
answer: yes, the server refuses too, the recommended option — pm:answers.md "yes, the server refuses too, so nothing can change a document out for signature or signed even if someone calls it directly". Apoorva Ankit, Atlas LB-542, 2026-11-10 (comment e_6af30fec2a78505607cfce8f, "3A"). Recorded in dec.2026-11-10.apply-only-on-older-versions, whose server half it confirms.
```

```question
id: q.legal-document-apply-suggestion-older-version-how
blocks: [legal-document.apply-suggestion.r.apply-works-on-the-version-on-show]
ask: Apoorva Ankit chose that an older version on show still takes an apply (dec.2026-11-10.apply-only-on-older-versions). The book does not say how: a document has one editable doc (its artifact), which holds the newest version, and an older version is a saved copy the page shows read only with "This is an older version. Go back to the latest to edit." Where do the applied words go? Asked of Apoorva Ankit in Atlas LB-542 comment e_6af2fd11fca19c09b4c036e8 (2026-11-10).
options: [a new version is made from the older one with the applied words in it, and becomes the newest version; the older version stays as it was saved (recommended); into the older version itself, changing that saved version's words; into the newest version's editable doc, at the same clause, as if the newest version were on show]
recommended: a new version is made from the older one with the applied words in it, and becomes the newest version; the older version stays as it was saved
default_if_no_answer: a new version is made from the older one with the applied words in it, and becomes the newest version; the older version stays as it was saved
door: two-way
level: edge
who: [product]
status: answered
answer: none of the three options — pm:answers.md "every version of a document is to be editable, with all the actions of the latest version". Apoorva Ankit, Atlas LB-542, 2026-11-10 (comment e_6af30fec2a78505607cfce8f). Sujal Aggarwal ruled on 2026-11-10 that this is a feature of its own, not built in this one: recorded as prd-work/pm/request-2026-11-10-every-version-editable.md, with its open questions in finding f.2026-11-10-every-version-editable. What an apply on an older version does until then moves to q.legal-document-apply-suggestion-older-version-until-every-version-editable.
```

```question
id: q.legal-document-apply-suggestion-older-version-until-every-version-editable
blocks: [legal-document.apply-suggestion.r.apply-works-on-the-version-on-show]
ask: Apoorva Ankit asked for every version of a document to be editable, with all the actions of the latest version (prd-work/pm/request-2026-11-10-every-version-editable.md); Sujal Aggarwal ruled on 2026-11-10 that it is a feature of its own, not built in this one. Until it is built, the book keeps one editable doc per document, the newest version's, and shows an older version read only (legal-document.edit-in-place.r.a-read-only-document-says-why). Until then, what does Apply on a card do while an older version is on show? Sujal Aggarwal's call for this feature is the recommended option; it needs the PM's yes.
options: [a run reads and an apply writes the live document, which is the newest version, at the same clause, as typing does today; the older version stays as it was saved, and the paragraph guard refuses the apply when that clause in the newest version is not what the run read (recommended); Apply is off on an older version, with the page's line "This is an older version. Go back to the latest to edit.", until every version is editable]
recommended: a run reads and an apply writes the live document, which is the newest version, at the same clause, as typing does today; the older version stays as it was saved, and the paragraph guard refuses the apply when that clause in the newest version is not what the run read
default_if_no_answer: a run reads and an apply writes the live document, which is the newest version, at the same clause, as typing does today
door: two-way
level: edge
who: [product]
status: answered
answer: Apply is off on an older version, with the page's line, and nothing is written, until every version is editable — the second option, not the recommended one — pm:answers.md "Apply is off on an older version, with the page's line". Apoorva Ankit, Atlas LB-542, 2026-11-10 (comment e_6af31a50fca19c09b4c26217, "0B", replying to e_6af318082a78505607d04675). Recorded the same day as an interim decision until every version is editable; dec.2026-11-10.the-side-pane-works-on-the-version-on-show replaces it, so an older version stored before every version was editable is the one place the line still holds (legal-document.apply-suggestion.r.apply-works-on-the-version-on-show).
```

```question
id: q.legal-document-apply-suggestion-added-before-editing
blocks: [legal-document.apply-suggestion.r.a-document-added-before-editing]
ask: Apoorva Ankit's "only the older versions" (dec.2026-11-10.apply-only-on-older-versions) answered a follow-up that named three cases: an older version, out for signature, signed. A document added before editing was ready cannot be typed into either, and has no editable doc for an apply to write into. What does Apply do on it? Asked of Apoorva Ankit in Atlas LB-542 comment e_6af2fd11fca19c09b4c036e8 (2026-11-10).
options: [Apply is off on every card, with the page's reason "This document was added before editing was ready. Upload it again as a new version to edit it here.", and the server refuses it, as her "only the older versions" reads (recommended); Apply makes a new version from the stored file with the applied words in it]
recommended: Apply is off on every card, with the page's reason, and the server refuses it, as her "only the older versions" reads
default_if_no_answer: Apply is off on every card, with the page's reason, and the server refuses it
door: two-way
level: edge
who: [product]
status: answered
answer: Apply is off on every card, with the page's reason, and the server refuses it, the recommended option — pm:answers.md "Apply is off on every card, with the page's reason". Apoorva Ankit, Atlas LB-542, 2026-11-10 (comment e_6af30fec2a78505607cfce8f, "2A"). Recorded as dec.2026-11-10.no-apply-on-a-document-added-before-editing.
```

```question
id: q.legal-document-apply-suggestion-card-opens-on
blocks: [legal-document.apply-suggestion.r.a-card-opens-on-the-starting-position]
ask: Which wording should a playbook suggestion card open on: the playbook's Starting Position, or the wording Clavia suggested (a Fallback 1 or 2, at times)?
options: [open every card on Starting Position, the suggested wording one click away in the list (recommended); keep opening on the wording Clavia suggested]
recommended: open every card on Starting Position, the suggested wording one click away in the list
default_if_no_answer: open every card on Starting Position, the suggested wording one click away in the list
door: two-way
level: edge
who: [product]
status: answered
answer: option A, the recommended one — pm:answers.md "open every card on Starting Position. The suggested wording stays in the list". Asked of Apoorva Ankit on Atlas LB-608 (skip means A); Sujal Aggarwal, in chat, 2026-11-12: "make option A works".
```

```question
id: q.legal-document-apply-suggestion-apply-menu-width
blocks: [legal-document.apply-suggestion.r.the-apply-menu-shows-each-choice-whole]
ask: The Apply menu is a fixed 160px and cuts its longest choice to "Apply as tracked cha…". Should the menu grow so each choice shows whole?
options: [the menu is as wide as its longest choice, never under the other menus' width and never wider than the pane (recommended); keep the fixed width and shorten the words]
recommended: the menu is as wide as its longest choice, never under the other menus' width and never wider than the pane
default_if_no_answer: the menu is as wide as its longest choice, never under the other menus' width and never wider than the pane
door: two-way
level: edge
who: [product]
status: answered
answer: the recommended option — pm:answers.md "Make the apply box a little bigger so that text does not cutoff". Atlas LB-628, raised by Nishtha Sharma (QA), 2026-11-13: "Apply as tracked change is not fully shown". Taken by Sujal Aggarwal on 2026-11-13.
```

```question
id: q.legal-document-apply-suggestion-apply-choice-notes
blocks: [legal-document.apply-suggestion.r.each-apply-choice-says-if-it-can-be-undone, legal-document.undo-suggestion.r.an-apply-without-tracking-offers-no-undo]
ask: Should each Apply choice say on hover whether it can be undone, and should an apply without tracking keep its Undo?
options: [a note beside each choice on hover, and no Undo after Apply without tracking, as the ticket asks (recommended); keep the menu as it is, and Undo for every choice]
recommended: a note beside each choice on hover, and no Undo after Apply without tracking, as the ticket asks
default_if_no_answer: a note beside each choice on hover, and no Undo after Apply without tracking, as the ticket asks
door: two-way
level: edge
who: [product]
status: answered
answer: the recommended option — pm:answers.md "we want to give info when they hover on option" and "remove undo option which we currenlty get when we click on apply without tracking". Atlas LB-636 and its Cority copy LB-647, raised by Nishtha Sharma (QA), 2026-11-13, with the two notes drawn in its screenshots. Taken by Sujal Aggarwal on 2026-11-13.
```

```question
id: q.legal-document-missing-clause-card
blocks: [legal-document.apply-suggestion.r.a-missing-clause-gets-a-card]
ask: When a playbook clause is missing from the document, should its row get a suggestion card like the other clauses, with the playbook's wording ready to put in?
options: [yes, the same card as other clauses: it opens on the Starting Position wording, the Fallbacks are in the position picker, Edit with AI works, in the Word add-in and on the request page alike (recommended); yes, but in the Word add-in only for now; yes, but with the Starting Position wording only, no Fallbacks to pick]
recommended: yes, the same card as other clauses: it opens on the Starting Position wording, the Fallbacks are in the position picker, Edit with AI works, in the Word add-in and on the request page alike
default_if_no_answer: yes, the same card as other clauses: it opens on the Starting Position wording, the Fallbacks are in the position picker, Edit with AI works, in the Word add-in and on the request page alike
door: two-way
level: main
who: [product]
status: answered
answer: the recommended option — pm:answers.md "yes: a missing clause gets the same suggestion card as other clauses". Apoorva Ankit, Atlas LB-632, 2026-11-14 (comment e_6af758ee2167333e4f11965c, replying to the six picks of e_6af7580d92d8ed2618a3edeb): "ok but no place found end of the doc". Recorded under dec.2026-10-27.pm-is-the-reference.
```

```question
id: q.legal-document-missing-clause-how-inserted
blocks: [legal-document.apply-suggestion.r.how-a-missing-clause-is-inserted, legal-document.undo-suggestion.r.undo-takes-an-insert-out]
ask: How is a missing clause put into the document, and can it be taken back?
options: [the same three choices as Apply, named Add as tracked change, Add without tracking and Add with comment, the clause goes in as a clause of its own, Undo takes a tracked insert back out whole, and if that place changed since the run nothing is written and Re-run is offered (recommended); as a tracked change only, with Undo; the same three choices, keeping the names Apply as tracked change, Apply without tracking and Apply with comment]
recommended: the same three choices as Apply, named Add as tracked change, Add without tracking and Add with comment, the clause goes in as a clause of its own, Undo takes a tracked insert back out whole, and if that place changed since the run nothing is written and Re-run is offered
default_if_no_answer: the same three choices as Apply, named Add as tracked change, Add without tracking and Add with comment, the clause goes in as a clause of its own, Undo takes a tracked insert back out whole, and if that place changed since the run nothing is written and Re-run is offered
door: two-way
level: main
who: [product]
status: answered
answer: the recommended option — pm:answers.md "the same three choices as Apply, as Add as tracked change, Add without tracking and Add with comment". Apoorva Ankit, Atlas LB-632, 2026-11-14 (comment e_6af758ee2167333e4f11965c, replying to the six picks of e_6af7580d92d8ed2618a3edeb): "ok but no place found end of the doc". Recorded under dec.2026-10-27.pm-is-the-reference.
```

```question
id: q.legal-document-missing-clause-number
blocks: [legal-document.apply-suggestion.r.an-inserted-clause-takes-a-number]
ask: What number does an inserted clause get?
options: [the next number after the clause it follows, in that clause's style, Word moves the later numbers where Word numbers the clauses, and typed numbers of later clauses are left as they are (recommended); no number, the lawyer numbers it; the next number, and every later typed number is moved up by one too]
recommended: the next number after the clause it follows, in that clause's style, Word moves the later numbers where Word numbers the clauses, and typed numbers of later clauses are left as they are
default_if_no_answer: the next number after the clause it follows, in that clause's style, Word moves the later numbers where Word numbers the clauses, and typed numbers of later clauses are left as they are
door: two-way
level: edge
who: [product]
status: answered
answer: the recommended option — pm:answers.md "the next number after the clause it follows, in that clause's style". Apoorva Ankit, Atlas LB-632, 2026-11-14 (comment e_6af758ee2167333e4f11965c, replying to the six picks of e_6af7580d92d8ed2618a3edeb): "ok but no place found end of the doc". Recorded under dec.2026-10-27.pm-is-the-reference.
```

```question
id: q.legal-document-missing-clause-no-wording
blocks: [legal-document.apply-suggestion.r.a-missing-clause-with-no-drafted-wording]
ask: Some playbook clauses have their positions in plain words but no drafted wording. What does a missing clause like that show?
options: [the row as today, its summary and View playbook clause, with the line "The playbook has no drafted wording for this clause." and no Add (recommended); Clavia drafts wording from the playbook's positions, and the card offers it to insert]
recommended: the row as today, its summary and View playbook clause, with the line "The playbook has no drafted wording for this clause." and no Add
default_if_no_answer: the row as today, its summary and View playbook clause, with the line "The playbook has no drafted wording for this clause." and no Add
door: two-way
level: edge
who: [product]
status: answered
answer: the recommended option — pm:answers.md "with no drafted wording the row stays as today". Apoorva Ankit, Atlas LB-632, 2026-11-14 (comment e_6af758ee2167333e4f11965c, replying to the six picks of e_6af7580d92d8ed2618a3edeb): "ok but no place found end of the doc". Recorded under dec.2026-10-27.pm-is-the-reference.
```

```question
id: q.legal-document-apply-accepts-the-other-sides-changes
blocks: [legal-document.apply-suggestion.r.apply-leaves-their-changes-as-they-are]
ask: On a compared document, every difference from the other side is a tracked change by the compare's author. When Apply writes a clause's picked wording, should it accept the other side's tracked changes its wording keeps (so they turn black), or leave every one of them marked?
options: [Apply never accepts the other side's changes: they stay marked, and Undo puts the document back exactly (recommended); Apply keeps accepting them, and Undo says which of their changes it could not bring back]
recommended: Apply never accepts the other side's changes: they stay marked, and Undo puts the document back exactly
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Apoorva Ankit
status: answered
answer: option A — pm:answers.md "Apply never accepts the other side's changes: they stay marked, and Undo puts the document back exactly". Apoorva Ankit, Atlas LB-889, 16 Nov 2026, replying "A" to the question of the two options above. Recorded as dec.2026-11-16.apply-leaves-their-changes-as-they-are.
```

```question
id: q.legal-document-missing-clause-second-add-order
blocks: [legal-document.apply-suggestion.r.a-second-add-goes-after-earlier-adds]
ask: QA, real Word on the web (NDA copy C, 16 Nov 2026): a run named one place, "Add after 3 Compelled Disclosure", for two missing clauses. Ana inserted "Term and Survival" first, as "4. Term and Survival"; inserting "Termination" next put it BEFORE "Term and Survival" and also as "4.", so two clauses shared one number and the later one landed ahead of the earlier. What should a second add at a place that already has an earlier add do?
options: [it goes after the clause(s) already added there, with the next number, never before them and never reusing a number (recommended); it goes exactly where the run named, ahead of any clause already added there; the card refuses the add until the earlier one is accepted or rejected]
recommended: it goes after the clause(s) already added there, with the next number, never before them and never reusing a number
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Apoorva Ankit
status: open
```
