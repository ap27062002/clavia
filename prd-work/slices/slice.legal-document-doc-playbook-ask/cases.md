---
id: cases.legal-document-doc-playbook-ask
kind: cases
slice: slice.legal-document-doc-playbook-ask
change: chg.2026-11-10.legal-document-doc-playbook-ask
status: draft
skill_version: git:none files:e3b0c442
---

# Cases: slice.legal-document-doc-playbook-ask

## 1. What changes
build the Playbook and Ask Clavia tabs of a request document's side pane, as the book already says

After the change, a legal person runs a playbook on a request's document, applies and undoes its wording in the live doc, and asks Clavia about it, where today both tabs are drawn turned off.

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| legal-document.run-playbook | legal-document | domain | chg names legal-document.run-playbook.r.a-run-checks-the-document-as-word-does | yes |
| legal-document.apply-suggestion | legal-document | domain | chg names legal-document.apply-suggestion.r.apply-writes-into-the-live-document | yes |
| legal-document.undo-suggestion | legal-document | domain | chg names legal-document.undo-suggestion.r.undo-takes-the-apply-back | yes |
| legal-document.refine-suggestion | legal-document | domain | chg names legal-document.refine-suggestion.r.edit-with-ai-rewrites-the-card | yes |
| legal-document.ask-in-pane | legal-document | domain | chg names legal-document.ask-in-pane.r.clavia-answers-from-the-document | yes |

## 3. Ripple rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-document.run-playbook~legal-document.l.contract | ripple | legal-document.l.contract | keep | keep | a run still writes nothing in the document's contract column (t.43); its own OBJ_lb_contract names the document and the version it read, as dec.2026-11-10.a-run-is-stored-as-the-word-add-in-stores-it says (decided by Apoorva Ankit); o.05 stays open: which field of that contract names the request decides whether a request's delete is refused by its runs (legal-request.delete.r.takes-the-documents-and-comments-and-waits-for-a-contract) or takes them with its documents; context only, not an answer: the live analysis automation (6ae6c2536c50a7193c1c20dc, v13, no copy on disk here) fills legalRequestId with the request on every run, and Delete Request refuses while any contract names the request, so today a request with a run cannot be deleted; Sujal Aggarwal chose not to fix this now, and q.legal-document-run-playbook-run-names-the-request stays open | q.legal-document-run-playbook-where-a-run-is-kept; q.legal-document-run-playbook-run-names-the-request | one-way | be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_2.json "OBJ_lb_contract.legalRequestId / .request -> the request id" · see legal-document.run-playbook.r.where-a-run-is-kept |
| legal-document.apply-suggestion~legal-document.l.artifact | ripple | legal-document.l.artifact | keep | keep | an apply writes the picked wording into the newest version's live doc, which keeps its id and moves to a higher revision with no version added (t.41), as dec.2026-11-10.apply-writes-into-the-live-document says (decided by Apoorva Ankit); while an older version is on show Apply is off and nothing is written (o.01, settled by dec.2026-11-10.no-apply-on-an-older-version-until-every-version-editable, decided by Apoorva Ankit), so only an apply on the newest version reaches the live doc and keep holds | q.legal-document-apply-suggestion-writes-the-document | one-way | see legal-document.apply-suggestion.r.apply-writes-into-the-live-document |
| legal-document.undo-suggestion~legal-document.l.artifact | ripple | legal-document.l.artifact | keep | keep | an undo takes the applied words back out of the same live doc, which keeps its id and moves to a higher revision with no version added (t.41), as dec.2026-11-10.apply-writes-into-the-live-document says (decided by Apoorva Ankit) | q.legal-document-apply-suggestion-writes-the-document | one-way | see legal-document.undo-suggestion.r.undo-takes-the-apply-back |

## 4. Part-way rows
None: no touched action is on a thing that people part way through reach.

## 5. Step kind rows
None: no touched action edits a list of kinds that has an outside effect.

## 6. History rows
None: no history rule names a touched action, and no trigger listens to what it writes.

## 7. Other rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-document.run-playbook.k.two-panes-one-contract | other | legal-document.run-playbook.r.where-a-run-is-kept | nothing | keep | both runs may go, since dec.2026-11-10.one-run-at-a-time-in-a-pane holds Run off inside one pane only; legal-document.run-playbook.r.where-a-run-is-kept keeps one contract per reader, document and playbook, which a later run updates, so after the change the contract holds the clause rows of the run that finished last and never a mix, and two first runs started at once in two tabs must not each make a contract (the automation finds or makes it); whether the analysis automation, which has no copy on disk, replaces the rows whole and makes only one contract under a race is o.02, and both cases are proofs of hp.two-runs-write-one-contract | none | two-way | see legal-document.run-playbook.r.where-a-run-is-kept |
| legal-document.apply-suggestion.k.part-written | other | legal-document.l.artifact | nothing | unknown | when any paragraph's guard refuses, the apply is refused and the paragraphs that landed are taken back, as legal-document.apply-suggestion.r.a-changed-clause-is-refused asks (overwrite nothing, dec.2026-11-10.a-changed-clause-is-not-overwritten); but that take-back is itself a guarded write per paragraph and is refused when someone typed in a landed paragraph since, and no book rule says what the card and the live doc show then (part of the wording stays in), so a person picks the card's state; a proof of hp.clause-spans-several-paragraphs covers it | q.legal-document-apply-suggestion-part-written | two-way | fe:data/liveDoc.ts "results: [one per op]" |
| legal-document.apply-suggestion.k.word-session-open | other | legal-document.f.editor-file | nothing | keep | an apply or undo while the document is open in Word goes ahead as typing on the page does, because legal-document.apply-suggestion.r.apply-writes-into-the-live-document writes the same live doc and legal-document.edit-in-place.r.word-and-the-page-edit-at-once keeps the page editable while Word is open, merging Word's copy back with a clash for a paragraph both sides changed; a session opened before LB-493 that replaces the live doc whole is the edit-in-place bug in findings, not a rule of this change | none | two-way | see legal-document.edit-in-place.r.word-and-the-page-edit-at-once |
| legal-document.apply-suggestion.k.approval-waiting | other | legal-document.edit-in-place.r.leaving-after-edits-asks-to-restart-an-approval | nothing | unknown | whether an apply into a version waiting for approval counts as typing, so that leaving the document asks Restart approval, is not settled: legal-document.apply-suggestion.r.history treats an apply as an edit, but legal-document.edit-in-place.r.leaving-after-edits-asks-to-restart-an-approval names only a person who typed, and Restart approval tells the approvers the ask was withdrawn and asks them again, a message to real people on a legal approval. Context, not an answer: when the ask comes is settled by dec.2026-11-04.leaving-after-edits-asks-to-restart-an-approval, Vinay Khatri. | q.legal-document-apply-suggestion-restart-approval | one-way | see legal-document.edit-in-place.r.leaving-after-edits-asks-to-restart-an-approval |
| legal-document.undo-suggestion.k.comment-has-replies | other | legal-document.apply-suggestion.r.the-comment-is-a-thread | nothing | unknown | legal-document.undo-suggestion.r.undo-takes-the-apply-back takes back the words and their comment, but the comment is an ordinary thread (legal-document.apply-suggestion.r.the-comment-is-a-thread) that other people, a mentioned requester among them, may have answered; deleting their replies deletes other people's data, so a person decides whether Undo deletes, keeps or is blocked by a thread with replies | q.legal-document-undo-suggestion-comment-has-replies | one-way | see legal-document.undo-suggestion.r.undo-takes-the-apply-back |
| legal-document.ask-in-pane.k.chat-after-delete | other | legal-document.ask-in-pane.r.where-the-chat-is-kept | nothing | unknown | dec.2026-11-10.document-ask-chats-stay-out-of-history keeps a document's Ask Clavia chats per person and reopens them only in that document's tab, and says nothing of a delete; legal-document.keep.for-ever says a document's or a request's delete destroys its words for good (dec.2026-10-28.delete-is-a-hard-delete), while the chats quote those words; whether a delete takes the chats is a privacy and delete-data door for a person | q.legal-document-ask-in-pane-chat-after-delete | one-way | see legal-document.ask-in-pane.r.where-the-chat-is-kept |

## 8. Questions
q.legal-document-run-playbook-where-a-run-is-kept and q.legal-document-apply-suggestion-writes-the-document are answered in the book (dec.2026-11-10.a-run-is-stored-as-the-word-add-in-stores-it, dec.2026-11-10.apply-writes-into-the-live-document, both decided by Apoorva Ankit). Five questions are new. q.legal-document-restart-approval-on-leave is answered in the book (one-way); the approval row waits on it and on the new approval question.

```question
id: q.legal-document-run-playbook-run-names-the-request
blocks: [legal-document.run-playbook~legal-document.l.contract, legal-document.run-playbook.r.where-a-run-is-kept]
ask: A run on a request's document is kept as one OBJ_lb_contract with its source the request (dec.2026-11-10.a-run-is-stored-as-the-word-add-in-stores-it). Today a request's delete refuses while any OBJ_lb_contract names the request in legalRequestId or request, because that means a contract was opened from the request. Which field of a run's contract names the request, and what does a request's delete do to its documents' runs?
options: [the run's contract names the request only by its source and names the document by its id and version, leaving legalRequestId and request empty, so runs never refuse a request's delete and go with its documents, whose delete takes them (recommended); the run fills legalRequestId, and the request's delete learns to tell a run's contract from one opened from the request and deletes the runs; the run fills legalRequestId, and a request's delete is refused while any run of its documents is kept]
recommended: the run's contract names the request only by its source and names the document by its id and version, leaving legalRequestId and request empty, so runs never refuse a request's delete and go with its documents, whose delete takes them
default_if_no_answer: wait
door: one-way
who: [product, engineering]
status: open
answer: none
```

```question
id: q.legal-document-apply-suggestion-restart-approval
blocks: [legal-document.apply-suggestion.k.approval-waiting]
ask: A person applies a card's wording into a version that has an approval waiting. Typing into such a version asks "Restart the approval?" when the person leaves the document, and Restart approval tells the approvers the ask was withdrawn and asks them again. Does an apply (or an undo) count as typing for this?
options: [yes: an apply or undo counts as an edit, as it already does for Activity, so leaving the document asks Restart approval or Keep it, and nothing is sent unless the person picks Restart approval (recommended); no: an apply never asks, and the approvers keep the ask they had on words that changed; Apply is off on a version with an approval waiting]
recommended: yes: an apply or undo counts as an edit, as it already does for Activity, so leaving the document asks Restart approval or Keep it, and nothing is sent unless the person picks Restart approval
default_if_no_answer: wait
door: one-way
who: [product]
status: open
answer: none
```

```question
id: q.legal-document-undo-suggestion-comment-has-replies
blocks: [legal-document.undo-suggestion.k.comment-has-replies]
ask: Undo of an Apply with comment takes the words and their comment back. If someone has replied in that comment thread (a mentioned requester, say), what does Undo do to the thread?
options: [Undo takes back the words and keeps the thread with every reply, so nobody's reply is deleted; a thread with no replies goes with the words (recommended); Undo deletes the whole thread with its replies; Undo is refused while the thread has replies, and the card says why]
recommended: Undo takes back the words and keeps the thread with every reply, so nobody's reply is deleted; a thread with no replies goes with the words
default_if_no_answer: wait
door: one-way
who: [product]
status: open
answer: none
```

```question
id: q.legal-document-ask-in-pane-chat-after-delete
blocks: [legal-document.ask-in-pane.k.chat-after-delete]
ask: A document's Ask Clavia chats are kept per person and quote the document's words. When the document is deleted, or the request it is on is deleted, what happens to those chats?
options: [the delete takes every person's Ask Clavia chats of that document with it, as it destroys the document's words for good (recommended); the chats are kept but reopen nowhere, since the document's tab is gone; the chats are kept and each person can still open them]
recommended: the delete takes every person's Ask Clavia chats of that document with it, as it destroys the document's words for good
default_if_no_answer: wait
door: one-way
who: [product, engineering]
status: open
answer: none
```

```question
id: q.legal-document-apply-suggestion-part-written
blocks: [legal-document.apply-suggestion.k.part-written]
ask: A card's clause spans several paragraphs. One paragraph's guard refuses the apply after others landed, so the landed ones are taken back; but someone typed in a landed paragraph since, so its take-back is refused too and part of the new wording stays in the live doc. What do the card and the document show?
options: [the card says the apply was written in part, names the paragraphs that kept the new wording, and keeps Undo for those paragraphs only (itself guarded); nothing is retried and nothing is overwritten (recommended); the card says the clause changed since and offers Re-run, with no Undo, and the stray wording is left for the person to see in Show changes; Apply is off for any clause over more than one paragraph]
recommended: the card says the apply was written in part, names the paragraphs that kept the new wording, and keeps Undo for those paragraphs only (itself guarded); nothing is retried and nothing is overwritten
default_if_no_answer: the card says the apply was written in part, names the paragraphs that kept the new wording, and keeps Undo for those paragraphs only (itself guarded); nothing is retried and nothing is overwritten
door: two-way
who: [product]
status: open
answer: none
```
