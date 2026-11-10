---
slice: slice.legal-document-doc-playbook-ask
kind: questions
made_by: make-decisions
date: 2026-11-10
---

# Questions for the person: slice.legal-document-doc-playbook-ask

8 one-way questions. 5 are open (batch 1) and block 5 case rows and 5 hard parts; nobody has been asked them yet. 3 were answered by a person on 2026-11-10 or 2026-11-04 and are carried by the decision pages already in the book (batch 2). While batch 1 waits, each default holds: it writes nothing into a live document, deletes nothing and sends nothing, and Ask Clavia in the request pane waits for q.legal-document-ask-in-pane-chat-after-delete.

| batch | question | blocks | recommended | default if no answer |
|---|---|---|---|---|
| 1 | q.legal-document-run-playbook-run-names-the-request | legal-document.run-playbook~legal-document.l.contract, legal-document.run-playbook.r.where-a-run-is-kept | new runs name the request only by their source and name the document by its id and version, leaving legalRequestId and request empty, and the run rows already written have legalRequestId and request cleared once (a data move), so no run refuses a request's delete and runs go with their documents, whose delete takes them | keep today: the run fills legalRequestId, and a request's delete is refused while any run of its documents is kept |
| 1 | q.legal-document-apply-suggestion-restart-approval | legal-document.apply-suggestion.k.approval-waiting | yes: an apply or undo counts as an edit, as it already does for Activity, so leaving the document asks Restart approval or Keep it, and nothing is sent unless the person picks Restart approval | Apply is off on a version with an approval waiting |
| 1 | q.legal-document-apply-suggestion-part-written | legal-document.apply-suggestion.k.part-written | as the Word add-in: the card says the apply was written in part, names the paragraphs that kept the new wording, and keeps Undo, which rejects only the person's own tracked change in each of those paragraphs and leaves anyone else's words (a paragraph whose wording went in without tracking has nothing to reject, so its Undo is refused and the card points to Show changes), and nothing is retried or overwritten | Apply is off for any clause over more than one paragraph |
| 1 | q.legal-document-undo-suggestion-comment-has-replies | legal-document.undo-suggestion.k.comment-has-replies | Undo takes back the words and keeps the thread with every reply, so nobody's reply is deleted, and a thread with no replies goes with the words (that delete is itself guarded, so if a reply arrived after Undo looked, the thread is kept) | Undo is refused while the thread has replies, and the card says why |
| 1 | q.legal-document-ask-in-pane-chat-after-delete | legal-document.ask-in-pane.k.chat-after-delete | the delete takes every person's Ask Clavia chats of that document with it, as it destroys the document's words for good, and an answer still being written when the document is gone is dropped and not saved | wait: Ask Clavia in the request pane does not ship until this is answered |
| 2 | q.legal-document-run-playbook-where-a-run-is-kept | legal-document.run-playbook~legal-document.l.contract | answered by Apoorva Ankit, 2026-11-10 | answered |
| 2 | q.legal-document-apply-suggestion-writes-the-document | legal-document.apply-suggestion~legal-document.l.artifact, legal-document.undo-suggestion~legal-document.l.artifact | answered by Apoorva Ankit, 2026-11-10 | answered |
| 2 | q.legal-document-restart-approval-on-leave | legal-document.apply-suggestion.k.approval-waiting | answered by Vinay Khatri, 2026-11-04 | answered |

## q.legal-document-run-playbook-run-names-the-request

```question
id: q.legal-document-run-playbook-run-names-the-request
slice: slice.legal-document-doc-playbook-ask
cases: [legal-document.run-playbook~legal-document.l.contract, hp.run-contracts-outlive-document-delete, hp.run-contract-locks-request-delete, hp.run-contract-shape-shared-with-word]
ask: A playbook run on a request's document is kept as one OBJ_lb_contract with its source the request (dec.2026-11-10.a-run-is-stored-as-the-word-add-in-stores-it). Today a request's delete refuses while any OBJ_lb_contract names the request in legalRequestId or request, because that used to mean a contract was opened from the request. The live analysis automation already fills legalRequestId on every run, so the run rows written so far block their requests' delete. Which field of a run's contract names the request, what does a request's delete do to its documents' runs, and what happens to the run rows already written?
options: [new runs name the request only by their source and name the document by its id and version, leaving legalRequestId and request empty, and the run rows already written have legalRequestId and request cleared once (a data move), so no run refuses a request's delete and runs go with their documents, whose delete takes them; new runs leave legalRequestId and request empty, and the run rows already written are left as they are, so the requests those rows name stay undeletable until someone clears them by hand; the run fills legalRequestId, and the request's delete learns to tell a run's contract from one opened from the request and deletes the runs; keep today: the run fills legalRequestId, and a request's delete is refused while any run of its documents is kept]
recommended: new runs name the request only by their source and name the document by its id and version, leaving legalRequestId and request empty, and the run rows already written have legalRequestId and request cleared once (a data move), so no run refuses a request's delete and runs go with their documents, whose delete takes them
default_if_no_answer: keep today: the run fills legalRequestId, and a request's delete is refused while any run of its documents is kept
reference: pm:answers.md "refuse the delete while a contract opened from it exists"
reference_option: new runs name the request only by their source and name the document by its id and version, leaving legalRequestId and request empty, and the run rows already written have legalRequestId and request cleared once (a data move), so no run refuses a request's delete and runs go with their documents, whose delete takes them
door: one-way
door_tests:
- stored data: yes, the options decide which field of OBJ_lb_contract holds the request id on a run's row, a stored data shape the Word add-in and the playbook picker also write, and the first option rewrites the run rows already written (a data move)
- people part way: yes, requests that already have a run today carry legalRequestId and cannot be deleted; the first three options change what their delete does
- deletes data: yes, the first three options let a request's delete take its documents' runs and their review clause rows for good
- sends to real people: no, no option sends anything; a delete and a refusal stay inside the app
- money: no, nothing is charged
- law or privacy: yes, a run's review clause rows copy the document's clause words, and whether a request's delete erases them is an erasure question (GDPR Art. 17)
- permissions: no, the same legal admins may delete a request under every option
blocks: [legal-document.run-playbook~legal-document.l.contract, legal-document.run-playbook.r.where-a-run-is-kept]
who: [product, engineering]
batch: 1
status: open
answer: none
```

### 1. Restate the case
Ana (legal) runs the NDA playbook on document D1 of request R1. The analysis automation writes contract C1 for Ana, D1 and the NDA playbook, and today fills C1's legalRequestId with R1. Later a legal admin deletes R1. Rows: legal-document.run-playbook~legal-document.l.contract. Hard parts: hp.run-contract-locks-request-delete, hp.run-contracts-outlive-document-delete, hp.run-contract-shape-shared-with-word.

### 2. Who is hurt, and how many
Every request with at least one run: up to 200 runs a day (dec.2026-11-10.request-doc-playbook-ask-load-and-cost), each one contract per reader, document and playbook. Legal admins who try to delete such a request. Run rows already written: unknown, count on the tenant: OBJ_lb_contract rows with source request and legalRequestId filled, written since analysis automation v13 went live (prd-work/findings.md f.2026-11-10-a-run-blocks-its-requests-delete). The count must be read on the tenant before the person answers; it was not read in this step (no tenant calls).

### 3. What the reference product does
The PM team is the reference. The PM's rule for a request's delete: pm:answers.md "refuse the delete while a contract opened from it exists". Her answer 3A says of a run: pm:answers.md "a document's delete takes them with it". Read together: only a contract opened from the request blocks the delete, and runs go with their document. A run is not a contract opened from the request, so runs must not block, which the first option does for every run, old and new. She was never asked which field the run fills, nor about the rows already written, so this stays a question.

### 4. What our code does today
legal-request.delete.r.takes-the-documents-and-comments-and-waits-for-a-contract refuses while a contract names the request: be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_2.json "OBJ_lb_contract.legalRequestId / .request -> the request id (the back-link)". The live analysis automation (v13, 6ae6c2536c50a7193c1c20dc, no copy on disk) fills legalRequestId on every run, so a request with a run cannot be deleted today. This is the code fact in prd-work/findings.md row f.2026-11-10-a-run-blocks-its-requests-delete. Sujal Aggarwal chose on 2026-11-10 not to fix it now.

### 5. Options
1. New runs name the request only by source and the document by id and version; the rows already written get legalRequestId and request cleared once (a data move). No run blocks a request's delete; the document's delete takes the runs.
2. New runs leave legalRequestId empty; the rows already written stay as they are, so their requests stay undeletable until someone clears them by hand.
3. The run fills legalRequestId; the request's delete tells a run's contract (source request) from one opened from the request, and deletes the runs.
4. Keep today: the run fills legalRequestId and the request's delete is refused while any run is kept.

### 6. Cost to people part way through
Requests that already have a run: under 1 they become deletable once the data move has run; under 2 they stay undeletable until a person clears the rows; under 3 they become deletable and lose their runs; under 4 they stay undeletable. A legal admin halfway through a delete gets a refusal under 2 (old rows) and 4 that names a "contract" nobody opened.

### 7. Data shape and undo
Option 1 changes which fields a run writes and rewrites the rows already written: a data move is one-way, so the person must say yes to it, with the count. Option 2 changes the fields for new rows only and leaves old rows blocking. Option 3 keeps the shape but deletes runs on a request's delete: deleted rows cannot come back. Option 4 changes nothing.

### 8. Law and privacy
GDPR Art. 17 (erasure): a run's review clause rows quote the document's words. legal-document.keep.for-ever promises a request's delete destroys its documents for good; runs left behind (option 4, or options 1 and 2 without the document delete's cascade) keep those words.

### 9. Pick and why
Recommended: option 1. It matches the PM's rule that only a contract opened from the request blocks a delete, and her 3A that a document's delete takes its runs, for runs written before the change as well as after. Pre-mortem: three months later a request is deleted and its runs' clause words are still on the tenant, because the document's delete never paged through OBJ_lb_contract (hp.run-contracts-outlive-document-delete). Guard: the delete's own slice must page every reader's contracts for that document. Second pre-mortem: the data move misses rows written while it ran. Guard: new runs stop filling legalRequestId before the move runs.

### 10. Proof that it works
Given request R1 with document D1, Ana's NDA run on D1 written before the change as contract C1 with legalRequestId R1, and Ben's run on D1 written after the change as contract C2
When the data move has run and a legal admin deletes R1
Then the delete is not refused for C1 or C2, C1 no longer names R1 in legalRequestId or request, and afterwards C1, C2 and their review clause rows are gone

## q.legal-document-apply-suggestion-restart-approval

```question
id: q.legal-document-apply-suggestion-restart-approval
slice: slice.legal-document-doc-playbook-ask
cases: [legal-document.apply-suggestion.k.approval-waiting, hp.apply-into-a-waiting-approval]
ask: A person applies a card's wording into a version that has an approval waiting. Typing into such a version asks "Restart the approval?" when the person leaves the document, and Restart approval tells the approvers the ask was withdrawn and asks them again. Does an apply (or an undo) count as typing for this?
options: [yes: an apply or undo counts as an edit, as it already does for Activity, so leaving the document asks Restart approval or Keep it, and nothing is sent unless the person picks Restart approval; no: an apply never asks, and the approvers keep the ask they had on words that changed; Apply is off on a version with an approval waiting]
recommended: yes: an apply or undo counts as an edit, as it already does for Activity, so leaving the document asks Restart approval or Keep it, and nothing is sent unless the person picks Restart approval
default_if_no_answer: Apply is off on a version with an approval waiting
reference: pm:answers.md "an apply or an undo is an edit of the document and writes what typing writes"
reference_option: yes: an apply or undo counts as an edit, as it already does for Activity, so leaving the document asks Restart approval or Keep it, and nothing is sent unless the person picks Restart approval
door: one-way
door_tests:
- stored data: no, Restart approval writes the same approval rows it writes after typing; no new shape
- people part way: yes, approvers already asked about a version are part way through an approval, and the words they were asked about change under them
- deletes data: no, nothing is removed
- sends to real people: yes, under the first option Restart approval tells the approvers the ask was withdrawn and asks them again, a message to real people
- money: no, nothing is charged
- law or privacy: yes, under the second option an approver may approve contract words they never saw, a legal approval on the wrong text
- permissions: yes, the last option is a new limit: legal may not apply on a version waiting for approval
blocks: [legal-document.apply-suggestion.k.approval-waiting]
who: [product]
batch: 1
status: open
answer: none
```

### 1. Restate the case
Version v2 of document D1 waits for approval from Bo. Ana (legal) applies Fallback 1 into v2's live doc from the Playbook tab, then closes the pane. Row: legal-document.apply-suggestion.k.approval-waiting. Hard part: hp.apply-into-a-waiting-approval.

### 2. Who is hurt, and how many
Each approver of a version with an approval waiting (1 or more per ask). Each legal person who applies into such a version. Unknown: count of versions with an approval waiting on the tenant.

### 3. What the reference product does
The PM team is the reference. Apoorva Ankit's 7A: pm:answers.md "an apply or an undo is an edit of the document and writes what typing writes". Vinay Khatri's answer: pm:answers.md "when user is done editing and that version is waiting for approval, then ask the user to restart the approval". Together they point to the first option, but neither was asked about an apply and an approval, so this stays a question.

### 4. What our code does today
legal-document.edit-in-place.r.leaving-after-edits-asks-to-restart-an-approval names "a person who typed into a version" and is not built yet. legal-document.apply-suggestion.r.history counts an apply as an edit for Activity only. Apply in the request pane is not built.

### 5. Options
1. Yes: an apply or undo counts as typing; leaving asks Restart approval or Keep it.
2. No: an apply never asks; approvers keep the old ask on changed words.
3. Apply is off on a version with an approval waiting.

### 6. Cost to people part way through
Bo, mid-approval: under 1 Bo hears of the change only if Ana picks Restart approval; under 2 Bo approves words that changed without knowing; under 3 nothing changes for Bo, and Ana cannot apply until the approval ends.
Bo approves v2 after Ana's apply and before she leaves: the version no longer waits, so under 1 no ask comes and Bo's approval stands on words he never saw; the book does not say whether an approved version still takes an apply, so the person should say whether option 1 also asks (or tells Bo) in that state.

### 7. Data shape and undo
No option changes a stored shape. A Restart approval message, once sent, cannot be taken back. Option 3 writes nothing and can be lifted later.

### 8. Law and privacy
n/a: no personal data moves; the risk is a legal approval given on words the approver did not see (option 2), a law door for a legal app as CLAUDE.md says. Restart approval is an in-app ask to colleagues, not marketing mail (CAN-SPAM does not apply).

### 9. Pick and why
Recommended: option 1. It treats an apply as the edit the PM already called it, and the person still chooses whether anything is sent. Pre-mortem: approvers get two withdraw-and-ask messages in a minute because Ana applied, left, came back and applied again. Guard: the ask comes once per leave, as typing does.

### 10. Proof that it works
Given version v2 of D1 waits for approval from Bo, and Ana has applied Fallback 1 into v2
When Ana closes the pane
Then she is asked "v2 is waiting for approval from Bo. You edited it. Restart the approval?", and Bo gets no message unless she picks Restart approval

## q.legal-document-apply-suggestion-part-written

```question
id: q.legal-document-apply-suggestion-part-written
slice: slice.legal-document-doc-playbook-ask
cases: [legal-document.apply-suggestion.k.part-written, hp.clause-spans-several-paragraphs]
ask: A card's clause spans several paragraphs. One paragraph's guard refuses the apply after others landed, so the landed ones are taken back; but someone typed in a landed paragraph since, so its take-back is refused too and part of the new wording stays in the live doc. The Word add-in shows such an apply as "Word stopped part way. Some changes may already be in the clause. Check it, then undo what landed." and keeps Undo on the card. What do the card and the document show, and what does Undo do there?
options: [as the Word add-in: the card says the apply was written in part, names the paragraphs that kept the new wording, and keeps Undo, which rejects only the person's own tracked change in each of those paragraphs and leaves anyone else's words (a paragraph whose wording went in without tracking has nothing to reject, so its Undo is refused and the card points to Show changes), and nothing is retried or overwritten; the card says the apply was written in part and names the paragraphs that kept the new wording, with no Undo, and points to Show changes to accept or reject them by hand; the card says the clause changed since and offers Re-run, with no Undo, and the stray wording is left for the person to see in Show changes; Apply is off for any clause over more than one paragraph]
recommended: as the Word add-in: the card says the apply was written in part, names the paragraphs that kept the new wording, and keeps Undo, which rejects only the person's own tracked change in each of those paragraphs and leaves anyone else's words (a paragraph whose wording went in without tracking has nothing to reject, so its Undo is refused and the card points to Show changes), and nothing is retried or overwritten
default_if_no_answer: Apply is off for any clause over more than one paragraph
reference: pm:answers.md "the same features exactly as in word add - in with the same states etc and behavior , no change"
reference_option: as the Word add-in: the card says the apply was written in part, names the paragraphs that kept the new wording, and keeps Undo, which rejects only the person's own tracked change in each of those paragraphs and leaves anyone else's words (a paragraph whose wording went in without tracking has nothing to reject, so its Undo is refused and the card points to Show changes), and nothing is retried or overwritten
door: one-way
door_tests:
- stored data: yes, the options decide what wording stays saved in a live legal document other people edit: a clause left half old and half new, and an Undo that rejects tracked changes in it
- people part way: yes, the person who typed in a landed paragraph is part way through their own edit there, and the version may wait for approval or be about to go for signature with the mixed wording
- deletes data: no, every option leaves other people's words in place; Undo rejects only the person's own tracked change
- sends to real people: no, nothing leaves the app
- money: no, nothing is charged
- law or privacy: yes, a contract clause left half in the old wording and half in the new can change what the parties agree; whether it is flagged, undone or prevented is a law door for a legal app
- permissions: yes, the last option is a new limit: legal may not apply a clause over several paragraphs
blocks: [legal-document.apply-suggestion.k.part-written]
who: [product]
batch: 1
status: open
answer: none
```

### 1. Restate the case
Ana applies Fallback 1 as a tracked change to the Limitation clause of D1, written over paragraphs P1, P2 and P3. P1 lands, P2's guard refuses (Ben typed in it before), so P1 is to be taken back; but Cy typed in P1 in between, so P1's take-back is refused too and P1 keeps Ana's tracked new wording next to Cy's words. P3 was never written. Row: legal-document.apply-suggestion.k.part-written. Hard part: hp.clause-spans-several-paragraphs.

### 2. Who is hurt, and how many
Ana (the card shows a state no rule names), Cy (his edit sits inside a paragraph with Ana's new words), and every reader of the version. Only clauses over 2 or more paragraphs, with two other people typing in the clause within the seconds of one apply: rare. Unknown: count on the tenant.

### 3. What the reference product does
The PM team is the reference, and she named the Word add-in as the behaviour to copy: pm:answers.md "the same features exactly as in word add - in with the same states etc and behavior , no change". The Word add-in has this state: fe:word/unapplied/unapplied.ts "partial: 'Word stopped part way. Some changes may already be in the clause. Check it, then undo what landed.'", a card state that "carries the undo". Its Undo rejects only its own tracked changes (fe:word/engine/undo/reject.ts "STEP 9: reject the apply's redlines"). That is the first option. For a clause changed before any write she chose pm:answers.md "the paragraph guard refuses it, nothing is overwritten, the card says the clause changed since and offers Re-run", which covers the refusal, not the words already in.

### 4. What our code does today
The live doc answers each op on its own: fe:data/liveDoc.ts "POST /api/doc/<id>/ops     → { revision, results: [one per op], notices }". The Word add-in maps a part-way write to its own card state: fe:word/unapplied/unapplied.ts "partial: 'may-have-changed',". legal-document.apply-suggestion.r.a-changed-clause-is-refused says nothing is overwritten. Apply in the request pane is not built.

### 5. Options
1. As the Word add-in: the card says written in part, names the paragraphs, and keeps Undo; Undo rejects only Ana's own tracked change in each, leaving Cy's words; an untracked paragraph's Undo is refused and the card points to Show changes.
2. The card says written in part and names the paragraphs, no Undo; Show changes to accept or reject by hand.
3. The card says the clause changed since and offers Re-run, no Undo; the stray words show in Show changes.
4. Apply is off for any clause over more than one paragraph.
The paragraph guard that refused the take-back would refuse a plain guarded Undo too, so option 1's Undo must reject Ana's own tracked change rather than rewrite the paragraph.

### 6. Cost to people part way through
Cy, mid-edit in P1: under 1 his words stay and only Ana's tracked change is rejected; under 2 and 3 his words stay next to Ana's until someone accepts or rejects by hand. A version waiting for approval or going for signature: under 1 to 3 it holds the mixed clause until someone acts; under 4 it is never mixed. Ana applied without tracking: under 1 her Undo is refused for P1 and she is sent to Show changes.

### 7. Data shape and undo
No new stored field. Under 1 to 3 the live doc keeps half a clause in new wording until a person acts; a signed or approved copy of it cannot be taken back. Option 4 writes nothing.

### 8. Law and privacy
n/a: no personal data; the risk is a contract clause in mixed wording, a law door for a legal app as CLAUDE.md says.

### 9. Pick and why
Recommended: option 1, the Word add-in's way the PM asked for. It tells Ana exactly which paragraphs kept the new wording, gives her an Undo that works even though Cy typed there, and overwrites nobody. Pre-mortem: Ana applied without tracking, Undo is refused, and she misses the Show changes pointer and sends the version for signature. Guard: the card stays open in its part-written state until every named paragraph is undone or the card is re-run.

### 10. Proof that it works
Given D1's Limitation clause over P1, P2 and P3, Ben has typed in P2, and Cy types in P1 after Ana's tracked change lands there
When Ana applies Fallback 1 as a tracked change
Then the card says the apply was written in part and names P1 as holding the new wording, P2 and P3 have their words from before the apply, and Cy's words in P1 are not overwritten
When Ana then presses Undo on the card
Then Ana's tracked change in P1 is rejected, Cy's words in P1 are still there, and the card is open again

## q.legal-document-undo-suggestion-comment-has-replies

```question
id: q.legal-document-undo-suggestion-comment-has-replies
slice: slice.legal-document-doc-playbook-ask
cases: [legal-document.undo-suggestion.k.comment-has-replies, hp.undo-deletes-a-replied-thread]
ask: Undo of an Apply with comment takes the words and their comment back. In the Word add-in, Undo deletes the comment it added, and Word deletes a comment's replies with it. If someone has replied in that comment thread on the request page (a mentioned requester, say), what does Undo do to the thread?
options: [Undo takes back the words and keeps the thread with every reply, so nobody's reply is deleted, and a thread with no replies goes with the words (that delete is itself guarded, so if a reply arrived after Undo looked, the thread is kept); Undo deletes the whole thread with its replies, as the Word add-in's Undo does; Undo is refused while the thread has replies, and the card says why]
recommended: Undo takes back the words and keeps the thread with every reply, so nobody's reply is deleted, and a thread with no replies goes with the words (that delete is itself guarded, so if a reply arrived after Undo looked, the thread is kept)
default_if_no_answer: Undo is refused while the thread has replies, and the card says why
reference: pm:answers.md "the same features exactly as in word add - in with the same states etc and behavior , no change"
reference_option: Undo deletes the whole thread with its replies, as the Word add-in's Undo does
differs_from_reference: on the request page the comment is an ordinary thread the requester reads and answers (pm:answers.md "the comment is a comment thread on the new words in the document's Comments tab, the same as any comment a legal person starts there and read by the same people"); in Word a reply is rare and stays in the user's own file, while here Undo would delete another person's words with no notice, so the recommendation keeps a thread with replies
door: one-way
door_tests:
- stored data: no, the thread is stored as any comment thread is
- people part way: yes, the people who replied are part way through a conversation on the thread, and a reply may be sent while Undo runs
- deletes data: yes, the second option deletes other people's replies for good
- sends to real people: no, nothing leaves the app
- money: no, nothing is charged
- law or privacy: yes, a reply is another person's words, a requester's among them; deleting or keeping it is a privacy and record-keeping call
- permissions: yes, the second option lets a legal person's Undo delete replies written by others, a right nobody gave
blocks: [legal-document.undo-suggestion.k.comment-has-replies]
who: [product]
batch: 1
status: open
answer: none
```

### 1. Restate the case
Ana applies Fallback 1 with the comment "Revised to our position" and mentions Rae (the requester). Rae replies "Fine by us". Ana then presses Undo on the card. A second case: the thread has no replies when Undo looks, and Rae's reply lands while Undo runs. Row: legal-document.undo-suggestion.k.comment-has-replies. Hard part: hp.undo-deletes-a-replied-thread.

### 2. Who is hurt, and how many
Every person who replied in a thread an Apply with comment started (1 or more per thread), and the people who read it. Unknown: count on the tenant; nothing is built yet.

### 3. What the reference product does
The PM team is the reference, and she named the Word add-in as the behaviour to copy: pm:answers.md "the same features exactly as in word add - in with the same states etc and behavior , no change". The Word add-in's Undo deletes the comment it added (fe:word/engine/undo/comments.ts "comment.delete();"), and Word's Comment.delete removes the comment with its replies. So the reference's way is the second option. Her 8A says the comment on the request page is an ordinary thread read by the same people as any other: pm:answers.md "the comment is a comment thread on the new words in the document's Comments tab, the same as any comment a legal person starts there and read by the same people". She was not asked about replies, so this stays a question.

### 4. What our code does today
The Word add-in's Undo deletes the comment it added: fe:word/engine/undo/comments.ts "comment.delete();". legal-document.undo-suggestion.r.undo-takes-the-apply-back takes back "the words and their comment". Undo in the request pane is not built.

### 5. Options
1. Undo takes back the words and keeps a thread with replies; a thread with no replies goes, through a guarded delete that keeps the thread if a reply arrived since Undo looked.
2. Undo deletes the whole thread with its replies, as the Word add-in does.
3. Undo is refused while the thread has replies, and the card says why.

### 6. Cost to people part way through
Rae, who replied: under 1 her reply stays on a thread whose words are gone; under 2 her reply vanishes with no notice; under 3 it stays and Ana cannot undo until the thread is resolved or emptied. Rae replying while Undo runs: under 1 the guarded delete is refused and the thread with her reply is kept; under 2 her reply is deleted; under 3 the Undo may already have passed its check, so it needs the same guard.

### 7. Data shape and undo
No new shape. Option 2 deletes replies for good: one-way. Options 1 and 3 delete nothing that others wrote.

### 8. Law and privacy
GDPR Art. 17 covers erasure at the person's request, not a third party's deletion; deleting Rae's reply without her asking is not an erasure duty. n/a for CAN-SPAM: nothing is sent.

### 9. Pick and why
Recommended: option 1. It never deletes another person's words, and a thread with no replies still goes as the Word add-in's does. It differs from the Word add-in because here the thread is a shared conversation with the requester. Pre-mortem: Rae's reply lands a second before the empty thread is deleted and is lost. Guard: the delete is guarded on the thread having no replies at the moment it runs. Second pre-mortem: a kept thread points at words that are gone and readers are confused. Guard: the thread shows that its words were taken back.

### 10. Proof that it works
Given Ana applied Fallback 1 with a comment that mentions Rae, and Rae replied in the thread
When Ana presses Undo on the card
Then the clause's old words are back, and the thread with Rae's reply is still in the Comments tab
Given Ana applied Fallback 2 with a comment that has no replies
When Rae posts a reply while Ana's Undo runs
Then the clause's old words are back, and the thread with Rae's reply is still in the Comments tab

## q.legal-document-ask-in-pane-chat-after-delete

```question
id: q.legal-document-ask-in-pane-chat-after-delete
slice: slice.legal-document-doc-playbook-ask
cases: [legal-document.ask-in-pane.k.chat-after-delete, hp.ask-chats-outlive-a-delete]
ask: A document's Ask Clavia chats are kept per person and quote the document's words. When the document is deleted, or the request it is on is deleted, what happens to those chats, and to an answer Clavia is still writing at that moment?
options: [the delete takes every person's Ask Clavia chats of that document with it, as it destroys the document's words for good, and an answer still being written when the document is gone is dropped and not saved; the chats are kept with their document's id but reopen nowhere, since the document's tab is gone, so a later erase can still find them; the chats are kept and each person can still open them; wait: Ask Clavia in the request pane does not ship until this is answered]
recommended: the delete takes every person's Ask Clavia chats of that document with it, as it destroys the document's words for good, and an answer still being written when the document is gone is dropped and not saved
default_if_no_answer: wait: Ask Clavia in the request pane does not ship until this is answered
reference: pm:answers.md "a document's own Delete destroys the row and every version on it for good, with no undo"
reference_option: the delete takes every person's Ask Clavia chats of that document with it, as it destroys the document's words for good, and an answer still being written when the document is gone is dropped and not saved
door: one-way
door_tests:
- stored data: yes, the first two options need each chat to name its document so a delete or a later erase can find it, a stored link the chat store does not keep today
- people part way: yes, a person with the document's Ask Clavia tab open is part way through a chat, and Clavia may be part way through an answer, when another person deletes it
- deletes data: yes, the first option deletes every person's chats for good
- sends to real people: no, nothing leaves the app
- money: no, nothing is charged
- law or privacy: yes, the chats quote the document's words, which may hold personal data; keeping them after a hard delete is an erasure question (GDPR Art. 17)
- permissions: no, the same people may delete a document or a request
blocks: [legal-document.ask-in-pane.k.chat-after-delete]
who: [product, engineering]
batch: 1
status: open
answer: none
```

### 1. Restate the case
Ana and Ben each asked Clavia about document D1 of request R1 in D1's Ask Clavia tab. Ben's last question is still being answered. A legal admin deletes D1 (or R1). Row: legal-document.ask-in-pane.k.chat-after-delete. Hard part: hp.ask-chats-outlive-a-delete.

### 2. Who is hurt, and how many
Every legal person who chatted about a deleted document: up to 500 questions a day across the tenant (dec.2026-11-10.request-doc-playbook-ask-load-and-cost). The people named in the document's words, whose data the chats quote.

### 3. What the reference product does
The PM team is the reference. pm:answers.md "a document's own Delete destroys the row and every version on it for good, with no undo", and for a request pm:answers.md "deleting a request destroys every document on it and every version of each". She also said a chat pm:answers.md "a chat in a document's Ask Clavia tab is kept, and reopens only in that document's Ask Clavia tab". She was not asked about the chats on a delete. Destroying the words for good points to the first option.

### 4. What our code does today
legal-document.ask-in-pane.r.where-the-chat-is-kept keeps a chat per person and reopens it only in the document's tab. legal-document.keep.for-ever says both deletes destroy the document's words. No delete reads the chat store; Ask in the request pane is not built, so the book has no today to keep here.

### 5. Options
1. The delete takes every person's chats of that document; an answer still being written when the document is gone is dropped and not saved.
2. The chats are kept with their document's id but reopen nowhere, so a later erase can find them.
3. The chats are kept and each person can still open them.
4. Wait: Ask Clavia in the request pane does not ship until this is answered.

### 6. Cost to people part way through
Ben, mid-chat when D1 is deleted: under 1 his chat is gone with the tab, and the answer Clavia was writing is dropped, not saved after the delete; under 2 his chat is gone from view but kept with D1's id, the in-flight answer saved with it; under 3 he can find it again elsewhere, a place no rule names yet; under 4 nobody chats in the request pane yet.

### 7. Data shape and undo
Option 1 needs each chat to name its document and deletes chats for good: one-way. Option 2 keeps the chats with the document id, so a later erase can still find them: undoable. Option 3 keeps them where they are. Option 4 stores nothing. The book has no today for this (write-prd K49), so the default is wait.

### 8. Law and privacy
GDPR Art. 17: the chats quote the document's words, which may name people. A hard delete that leaves those words in the chats (options 2 and 3) keeps personal data the delete promised to destroy.

### 9. Pick and why
Recommended: option 1. It keeps the PM's promise that a delete destroys the document's words for good. Pre-mortem: a chat is not found by the delete because it was keyed by a session id, not the document id (hp.one-session-key-for-every-document). Guard: each chat names the document id, and the proof checks the store after the delete. Second pre-mortem: an answer finishing after the delete writes a turn on a gone document. Guard: a turn is saved only while its document still exists.

### 10. Proof that it works
Given Ana and Ben each have an Ask Clavia chat on D1 of R1, and Clavia is still writing an answer to Ben
When a legal admin deletes D1 while that answer is being written
Then, after the answer would have finished, neither Ana's nor Ben's chat on D1, nor Ben's answer, can be found in the chat store, and other documents' chats are untouched

## q.legal-document-run-playbook-where-a-run-is-kept

```question
id: q.legal-document-run-playbook-where-a-run-is-kept
slice: slice.legal-document-doc-playbook-ask
cases: [legal-document.run-playbook~legal-document.l.contract, hp.run-contracts-outlive-document-delete, hp.run-contract-shape-shared-with-word]
ask: Where is a playbook run on a request's document stored, and what does a document's delete do to it?
options: [as the Word add-in: the same analysis automation writes one OBJ_lb_contract per reader, document and playbook (source request, naming the document and its version) with its review clause rows, the pane does not reopen them after a reload, and a document's delete takes them with it; one shared OBJ_lb_contract per document and playbook, named on the document's contract column; nothing stored: the run's result lives in the pane only]
recommended: as the Word add-in: the same analysis automation writes one OBJ_lb_contract per reader, document and playbook (source request, naming the document and its version) with its review clause rows, the pane does not reopen them after a reload, and a document's delete takes them with it
default_if_no_answer: nothing stored: the run's result lives in the pane only
reference: pm:answers.md "a document's delete takes them with it"
reference_option: as the Word add-in: the same analysis automation writes one OBJ_lb_contract per reader, document and playbook (source request, naming the document and its version) with its review clause rows, the pane does not reopen them after a reload, and a document's delete takes them with it
door: one-way
door_tests:
- stored data: yes, a run writes OBJ_lb_contract rows in a new shape (source request, the document id and version)
- people part way: no, nothing is built yet, so nobody is part way through a run on a request document
- deletes data: yes, a document's delete takes the runs with it
- sends to real people: no, nothing leaves the app
- money: no, nothing is charged
- law or privacy: yes, the review clause rows copy the document's clause words, which a delete must erase (GDPR Art. 17)
- permissions: no, who may run is its own decision (dec.2026-11-10.only-legal-runs-and-applies-playbooks)
blocks: [legal-document.run-playbook~legal-document.l.contract, legal-document.run-playbook.r.where-a-run-is-kept]
who: [product, engineering]
batch: 2
status: answered
answer: Apoorva Ankit, 2026-11-10, Atlas LB-542 comment e_6af2ef89fca19c09b4bf55d3, her words "3A": the first option. Carried by dec.2026-11-10.a-run-is-stored-as-the-word-add-in-stores-it
```

### 1. Restate the case
Ana runs the NDA playbook on document D1 of request R1 in the side pane. The run's results must be kept somewhere, and D1's delete must do something to them. Row: legal-document.run-playbook~legal-document.l.contract. Hard parts: hp.run-contracts-outlive-document-delete, hp.run-contract-shape-shared-with-word.

### 2. Who is hurt, and how many
Every legal person who runs a playbook on a request document: up to 200 runs a day and 20 people at once (dec.2026-11-10.request-doc-playbook-ask-load-and-cost).

### 3. What the reference product does
The PM team is the reference. Apoorva Ankit answered 3A on LB-542: pm:answers.md "a document's delete takes them with it", the first option, the Word add-in's way.

### 4. What our code does today
The Word add-in keeps one contract per reader, document and playbook: fe:data/wordPlaybooks.ts "The automation keeps one contract per (reader, source 'word', document, playbook) and updates". legal-document.run-playbook.r.where-a-run-is-kept is decided by dec.2026-11-10.a-run-is-stored-as-the-word-add-in-stores-it.

### 5. Options
1. As the Word add-in: one OBJ_lb_contract per reader, document and playbook, source request, taken by the document's delete.
2. One shared contract per document and playbook on the document's contract column.
3. Nothing stored: the result lives in the pane only.

### 6. Cost to people part way through
Nothing is built yet, so nobody is part way through. Under 1 a reader who reloads loses the list on screen, as in Word.

### 7. Data shape and undo
Option 1 writes rows in a shape the Word add-in also writes; once written, moving them is a data move. A document's delete removes them for good.

### 8. Law and privacy
GDPR Art. 17: the review clause rows copy the document's words, so a document's delete must take them; option 1 says so.

### 9. Pick and why
The person's answer: option 1 (Apoorva Ankit, 2026-11-10, "3A"). Pre-mortem: a document's delete leaves the rows behind (hp.run-contracts-outlive-document-delete). Guard: the delete's slice pages every reader's contracts for that document.

### 10. Proof that it works
Given Ana ran the NDA playbook on D1 of R1
When the run finishes
Then one OBJ_lb_contract for Ana, D1 and the NDA playbook has source request, D1's id and version, and its review clause rows

## q.legal-document-apply-suggestion-writes-the-document

```question
id: q.legal-document-apply-suggestion-writes-the-document
slice: slice.legal-document-doc-playbook-ask
cases: [legal-document.apply-suggestion~legal-document.l.artifact, legal-document.undo-suggestion~legal-document.l.artifact]
ask: Does Apply in a request document's side pane write into the request's live document, as the Word add-in writes into Word, and does Undo take it back?
options: [yes, the same as the Word add-in, into the live document; no: an apply is kept on the run only, and nothing reaches the document until legal finishes the review]
recommended: yes, the same as the Word add-in, into the live document
default_if_no_answer: no: an apply is kept on the run only, and nothing reaches the document until legal finishes the review
reference: pm:answers.md "yes the same word behaviour"
reference_option: yes, the same as the Word add-in, into the live document
door: one-way
door_tests:
- stored data: yes, an apply writes new contract wording into the live document's stored text
- people part way: yes, other people may be typing in the same live document, or have a version waiting for approval
- deletes data: no, every write is guarded and overwrites nobody's words
- sends to real people: no, nothing leaves the app
- money: no, nothing is charged
- law or privacy: yes, it changes the words of a legal document
- permissions: no, who may apply is its own decision (dec.2026-11-10.only-legal-runs-and-applies-playbooks)
blocks: [legal-document.apply-suggestion~legal-document.l.artifact, legal-document.undo-suggestion~legal-document.l.artifact]
who: [product]
batch: 2
status: answered
answer: Apoorva Ankit, 2026-11-10, Atlas LB-542 comment e_6af2e58f2a78505607ccb4bf, her words "yes the same word behaviour": the first option. Carried by dec.2026-11-10.apply-writes-into-the-live-document
```

### 1. Restate the case
Ana presses Apply as tracked change on Fallback 1's card for D1's Limitation clause, then Undo. Rows: legal-document.apply-suggestion~legal-document.l.artifact, legal-document.undo-suggestion~legal-document.l.artifact.

### 2. Who is hurt, and how many
Every reader and editor of a request document a legal person applies into; up to 20 legal people at once (dec.2026-11-10.request-doc-playbook-ask-load-and-cost).

### 3. What the reference product does
The PM team is the reference. Apoorva Ankit on LB-542: pm:answers.md "yes the same word behaviour", the first option.

### 4. What our code does today
The live doc is written with guarded ops: fe:data/liveDoc.ts "POST /api/doc/<id>/ops     → { revision, results: [one per op], notices }". legal-document.apply-suggestion.r.apply-writes-into-the-live-document is decided by dec.2026-11-10.apply-writes-into-the-live-document.

### 5. Options
1. Yes, as the Word add-in, into the live document; Undo takes it back.
2. No: kept on the run only until legal finishes the review.

### 6. Cost to people part way through
A person typing in the same clause: their words are not overwritten (dec.2026-11-10.a-changed-clause-is-not-overwritten). A version waiting for approval: q.legal-document-apply-suggestion-restart-approval.

### 7. Data shape and undo
Option 1 writes the live doc; the live doc keeps its id and moves to a higher revision with no version added. Undo takes the words back while nobody changed them since.

### 8. Law and privacy
n/a: no personal data moves; the words of a legal document change, under the legal person's name.

### 9. Pick and why
The person's answer: option 1 (Apoorva Ankit, 2026-11-10). Pre-mortem: an apply lands on words another person typed a second earlier. Guard: the paragraph guard (dec.2026-11-10.a-changed-clause-is-not-overwritten).

### 10. Proof that it works
Given D1's newest version open on the request page and Ana's run showing Fallback 1 for the Limitation clause
When Ana presses Apply as tracked change, then Undo
Then the live doc shows Fallback 1 as Ana's tracked change after Apply, and the old words after Undo, with no version added

## q.legal-document-restart-approval-on-leave

```question
id: q.legal-document-restart-approval-on-leave
slice: slice.legal-document-doc-playbook-ask
cases: [legal-document.apply-suggestion.k.approval-waiting, hp.apply-into-a-waiting-approval]
ask: Save as Version is gone. When is in-place editing done, so the person is asked whether to restart an approval waiting on the version they edited?
options: [when they leave the document after edits: close the pane, switch document or version, or leave the page; after each pause in typing; never]
recommended: when they leave the document after edits: close the pane, switch document or version, or leave the page
default_if_no_answer: never
reference: pm:answers.md "when user is done editing and that version is waiting for approval, then ask the user to restart the approval"
reference_option: when they leave the document after edits: close the pane, switch document or version, or leave the page
door: one-way
door_tests:
- stored data: no, Restart approval uses the approval rows that exist
- people part way: yes, approvers already asked about a version are part way through an approval
- deletes data: no, nothing is removed
- sends to real people: yes, Restart approval tells the approvers the ask was withdrawn and asks them again
- money: no, nothing is charged
- law or privacy: no, no personal data moves
- permissions: no, the same people may restart an approval
blocks: [legal-document.edit-in-place.r.leaving-after-edits-asks-to-restart-an-approval]
who: the PM, relayed by Vinay Khatri
batch: 2
status: answered
answer: Vinay Khatri, 2026-11-04, the PM's words "when user is done editing and that version is waiting for approval, then ask the user to restart the approval": the first option. Carried by dec.2026-11-04.leaving-after-edits-asks-to-restart-an-approval. It settles when the ask comes; whether an apply counts as an edit is q.legal-document-apply-suggestion-restart-approval, still open
```

### 1. Restate the case
Ana typed into v2 of D1, which waits for approval from Bo, and then closes the pane. When is she asked to restart the approval? Row: legal-document.apply-suggestion.k.approval-waiting. Hard part: hp.apply-into-a-waiting-approval.

### 2. Who is hurt, and how many
Each approver of a version with an approval waiting (1 or more per ask), and each person who edits such a version. Unknown: count on the tenant.

### 3. What the reference product does
The PM team is the reference: pm:answers.md "when user is done editing and that version is waiting for approval, then ask the user to restart the approval", with done editing chosen as leaving the document.

### 4. What our code does today
legal-document.edit-in-place.r.leaving-after-edits-asks-to-restart-an-approval, decided by dec.2026-11-04.leaving-after-edits-asks-to-restart-an-approval, not built yet.

### 5. Options
1. When they leave the document after edits.
2. After each pause in typing.
3. Never.

### 6. Cost to people part way through
Bo, mid-approval: under 1 Bo hears of the edit only if the editor picks Restart approval on leaving; under 2 Bo could be asked many times; under 3 Bo approves changed words without knowing.

### 7. Data shape and undo
No new shape. A Restart approval message, once sent, cannot be taken back.

### 8. Law and privacy
n/a: no personal data moves; Restart approval is an in-app ask to colleagues, not marketing mail.

### 9. Pick and why
The person's answer: option 1 (Vinay Khatri for the PM, 2026-11-04). For this slice it settles when the ask comes, not whether an apply counts; that is q.legal-document-apply-suggestion-restart-approval. Pre-mortem: a closed browser tab shows no ask (q.legal-document-restart-approval-on-tab-close).

### 10. Proof that it works
Given v2 of D1 waits for approval from Bo and Ana typed into v2
When Ana closes the pane
Then she is asked "v2 is waiting for approval from Bo. You edited it. Restart the approval?" with Restart approval and Keep it
