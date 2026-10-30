---
id: book.answer-legal-intake-settings-legal-intake-create-request
kind: generated
title: What happens when someone does this: Submit a request
status: generated
---

# What happens when: Submit a request

Action `legal-intake-settings.legal-intake-create-request`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-9-settings/legal-intake-settings/legal-intake-create-request.md](../part-9-settings/legal-intake-settings/legal-intake-create-request.md).

## In short

- **Who may:** Requester (`actor.requester`), Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`), Channel (`actor.channel`), Clavia (`actor.clavia`).
- **Started from:** "Submit Request, with Uploading… while the chosen files go up and Submitting… while it runs" on New request form (bottom right of the dialog. The control is still here, but what it reaches changed: it now calls the agent team's `Legal Intake | Create Request`, not the retired `intake.create_request`. **It reaches two automations in turn, not one**: one Create Request call, then one `Legal Document | Add` per chosen template and per uploaded file, each its own call, so a document that fails is named and the request stands (fe:clavia/intake/RequestForm.tsx:173 "Each document is its own call, so one that fails is named with its reason and the"). Only the first has an action page; the document one is a not-written row).
- **Where the code starts it:** `screen.request-form.submit`.
- **Its own rules:** 20 (11 decided, 9 today).
- **Linked things it reaches:** 4 rows. **People part way through:** 0 rows.
- **At a glance:** legal-activity.l.request → keep; legal-activity.l.who → copy; legal-request.l.submitter → keep; legal-request.l.templates → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

A request comes into being three ways: from the short form, from a channel handing an ask in, or from
the Intake agent sending on the draft it has been building in a chat. Whichever way, one automation,
`Legal Intake | Create Request`, does the whole of it: it reads the ask, works out the kind of work
and which ladder it walks, routes it with the first routing rule that fits, **claims its number from
the stored counter on the settings row**, writes the request, writes the first two lines of its
activity thread, and asks a second automation to make a document for each template picked and each
file sent (`be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_0.json:26 "claims its number by compare-and-set"`).

**This page sits in the settings folder because the number allocator is the settings row's.** The
request is the record this run writes most of, and its page is
[legal-request/00-about.md](../part-4-requests/legal-request/00-about.md); but the one column any
run of this automation changes on a record of its own is
[legal-intake-settings.f.next-number](00-about.md#2-fields), and no other automation on disk raises
it. An action lives on the thing whose record it writes, and the counter is what makes this run the
settings row's.

Saved version 0 is what the platform runs, which the file says of itself
(`be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_0.json:24 "workflowVersion"`); so every
quote below comes from the definition in use. It replaced `LB | intake.create_request`, whose page is
[obj-lb-request/lb-intake-create-request.md](../part-4-requests/obj-lb-request/lb-intake-create-request.md)
and is kept as the historical record under chg.2026-10-29.intake-moves-to-legal-objects.

(from [part-9-settings/legal-intake-settings/legal-intake-create-request.md](../part-9-settings/legal-intake-settings/legal-intake-create-request.md))

## 2. Rules it follows

#### legal-intake-settings.legal-intake-create-request.r.the-number-comes-from-a-stored-counter · The number is claimed from a stored counter, never worked out from the requests that exist
**When** a request is about to be written, **the system shall** raise `nextNumber` on the one settings row by one, under a filter that also matches the value it had just read, **shall** give the request `RQ-` and the value its own claim returned, and **shall** read no stored request to work a number out, so the handle a request is given owes nothing to which requests happen to be in the store.
- Status: today.
- Example legal-intake-settings.legal-intake-create-request.x.the-counter-hands-out-the-number: Given the settings row's counter reads 1052, and the highest number on any stored request is RQ-1049 because three requests were deleted. When Ana presses Submit Request. Then the counter is raised to 1053 and the request is stored as RQ-1052; the three numbers above RQ-1049 are not handed out again, because the counter never went back down for them; no stored request was read to work the number out.

#### legal-intake-settings.legal-intake-create-request.r.three-lost-claims-end-the-run · Three lost claims end the run and nothing is written
**If** another run raises the counter between this run reading the value and claiming it, **then the system shall** read the counter again and claim again, up to three times in all, and **if** the third claim is lost too, **then it shall** stop, answer with the single word busy and a line saying other requests took the next three numbers first, and write no request, no activity line and no document.
- Status: today.
- Example legal-intake-settings.legal-intake-create-request.x.three-at-once: Given the counter reads 1052; four people press Submit Request inside the same instant. When all four runs read 1052 and try to claim it. Then three of them get 1052, 1053 and 1054, one on their first try and two after reading the counter again; the fourth loses three claims in a row, is answered with busy and a line saying other requests took the next three numbers first, and stores nothing at all; the form shows that person a message asking them to submit again, and no half-made request exists for them.

#### legal-intake-settings.legal-intake-create-request.r.reads-the-ask-and-picks-the-ladder · What kind of work it is, whose paper it starts from and which ladder it walks are all read off the ask
**When** the ask names no kind of work, **the system shall** read one off the words of the title, the ask and the file names, falling back to advice when nothing matches; **shall** take the paper as theirs when a file came in and as ours when a template was ticked; and **shall** pick the ladder from the two together, then store the request at the first rung with the opening status and nobody holding it.
- Status: today.
- Example legal-intake-settings.legal-intake-create-request.x.an-nda-on-our-paper: Given a channel hands in an ask titled "Northwind Ltd — mutual non-disclosure agreement", with no kind of work named, no file and our mutual NDA template ticked. When the ask is submitted. Then the kind of work is read off the words as an NDA, and the paper as ours because a template was ticked and no file came in; the ladder is the drafting one, and the request is stored at its first rung with the opening status; nobody holds it yet, and the routing rules are what decide that next.

#### legal-intake-settings.legal-intake-create-request.r.routes-with-the-first-rule-that-fits · The first routing rule that is on and fits decides who holds it and how far Clavia goes
**When** the ask has been read, **the system shall** take the routing rules in the order the settings window keeps them, **shall** use the first one that is switched on and every one of whose conditions fits, **shall** fall back on the Everything else rule when none fits, **shall** pick the member with the fewest open requests when the chosen rule says to take turns, and **shall** store the owner's name, the handling, the rule's own name and, where Clavia has the work, how far it goes.
- Status: today.
- Example legal-intake-settings.legal-intake-create-request.x.no-rule-fits: Given the workspace has saved no routing rules of its own, so the run uses the ones written into it; the ask is for advice on a question from the Finance team, which no rule names. When the request is routed. Then every rule that is on is tried in order and none of them fits; the Everything else rule decides: nobody holds it, a lawyer handles it, and it is due in its number of working days; the rule's own name is stored on the request, and the thread's second line says no routing rule fits it.

#### legal-intake-settings.legal-intake-create-request.r.counts-the-due-date-in-working-days · The due date is counted in working days from when the ask arrived
**When** a request is stored, **the system shall** count the matched rule's number of working days forward from the moment the ask arrived, skipping days the workspace does not work and dates on its holiday list, starting from the next working day when the ask came in after the cutoff or on a day off, and **shall** set the date at five in the afternoon of the workspace's own timezone.
- Status: today.
- Example legal-intake-settings.legal-intake-create-request.x.a-friday-evening-ask: Given the workspace works Monday to Friday, with a cutoff of five in the afternoon and the following Monday on its holiday list; an ask arrives at seven on a Friday evening and the rule that fits gives two working days. When the request is stored. Then the count starts from Tuesday, because Friday evening is after the cutoff, the weekend is not worked and the Monday is a holiday; the date stored is Thursday at five in the afternoon of the workspace's own timezone; nothing on the request says where the date came from, because the run writes no due source.

#### legal-intake-settings.legal-intake-create-request.r.a-draft-that-is-not-ready-is-refused · A draft is refused while anything blocking is still missing from it
**If** the run is submitting a draft, **then the system shall** work out what that type of request must carry from the workspace's own list for the type, **shall** stop and name what blocks it when the other side's document, the final document or their privacy questions are wanted and not there, or when the paper is theirs and no file came in, and **shall** refuse a draft that has already been submitted by naming the number it got.
- Status: today.
- Example legal-intake-settings.legal-intake-create-request.x.a-draft-with-no-file: Given the Intake agent has built a draft for a contract review, with a counterparty and a deal value and no document attached. When the agent submits the draft. Then the run stops before claiming a number and answers that before it can go to legal it needs their document; the draft is left as a draft, still not ready, and no number has been spent; a second ask to submit the same draft after the document is attached goes through, and a third is refused by naming the number it already got.

#### legal-intake-settings.legal-intake-create-request.r.writes-the-request-before-its-thread-and-its-documents · The request is written first, then its thread, then its documents
**When** the run has claimed its number and built the row, **the system shall** write the request, then write its first activity lines, then make its documents one at a time, so a run that stops after the first of those three leaves a request a person can find with no thread under it and no documents on it.
- Status: today.
- Example legal-intake-settings.legal-intake-create-request.x.the-thread-write-fails: Given a draft for an NDA with one template ticked has been read, routed and given the number RQ-1052. When the request is written and the step that writes its first two activity lines then fails. Then RQ-1052 is on the Intake list, with its owner, its handling and its due date; its Activity tab is empty, so nothing on it says it was ever submitted or who it was routed to; its document count reads one and no document was made, because the loop that makes them comes after the thread; the counter has been spent and the caller is told the run failed, with nothing undone.

#### legal-intake-settings.legal-intake-create-request.r.each-document-is-its-own-call · Each document is a separate call, and one that fails does not stop the rest
**When** the ask carries templates or files, **the system shall** call the document automation the settings row names once for each of them, in template order and then file order, **shall** carry on through the rest when one call fails, and **shall** store on the request the number of templates and files it was given rather than the number of documents that were made.
- Status: today; open: q.legal-intake-settings-create-document-count-is-a-promise.
- Example legal-intake-settings.legal-intake-create-request.x.a-document-call-fails: Given the Intake agent submits a draft with two templates ticked and one uploaded file. When the call that makes the document for the second template fails. Then the first template's document and the uploaded file's document are both made, because the loop carries on past the failure; the request's document count reads three, and two documents exist; the same submission from the form instead stores a count of nought and then has three documents, because the form adds them itself after the request is made.

#### legal-intake-settings.legal-intake-create-request.r.writes-two-activity-lines · Every new request opens its thread with two lines, one from the submitter and one from Clavia
**When** a request is stored, **the system shall** write two lines on its activity thread: a submitted line recorded as the submitter, naming the files that came with it, and, a second later, a line recorded as Clavia carrying the routing sentence and saying who the request went to or that it went to nobody.
- Status: today.
- Example legal-intake-settings.legal-intake-create-request.x.the-thread-opens-with-two-lines: Given Ana submits an NDA for Northwind with one file of theirs attached, and the Large deals rule fits it and names Grace. When the request is stored. Then the first line is recorded as Ana and says she submitted the request with that file named in it; the second line, a second later, is recorded as Clavia, carries the sentence the conditions read and says Grace has it and how it is handled; neither line is marked for the person who asked, so neither shows on their own view of the request.

#### legal-intake-settings.legal-intake-create-request.r.a-submission-that-stops-part-way-is-undone · A submission that cannot finish is undone and the person is told it failed
**The system shall** leave nothing behind when a submission cannot finish: it shall undo everything it has written and tell the person the submission failed, and the way it is built to make that achievable is that the request is written last, after the documents and the thread entry, so a failure before that point leaves no request for anybody to find and nothing half-made to undo.
- Status: decided.
- Example legal-intake-settings.legal-intake-create-request.x.a-failed-submission-leaves-nothing: Given a submission has claimed RQ-1052 and is about to write. When any step of the run fails. Then nothing a person can find exists under RQ-1052: not on the Intake list, not on any view, not on any thread; Ana is told the submission failed and submits again rather than finding a half-made request; today the run does the opposite: the request is written first, so a failure after that leaves RQ-1052 on the list with no thread and no documents.

#### legal-intake-settings.legal-intake-create-request.r.the-date-the-person-asked-for-is-resolved-kept-and-floored · A date the person asked for is resolved, kept in its own column, and floored by the rule's days
**When** a date is named in the ask itself, **the system shall** settle a phrase such as next week into one definite working day there and then, **shall** write that settled date into a column kept for it alone so both what was wanted and what was promised can be read off the row, **shall** promise whichever of the two dates is the later, making the matched rule's count of working days a floor nobody may be given less than and anybody may be given more than, and **shall** put the person who asked down as where the date came from even where the floor beat the sooner date they wanted, so that nothing goes on asking them for a date they gave.
- Status: decided.
- Example legal-intake-settings.legal-intake-create-request.x.a-date-asked-for-is-floored: Given Ana asks for it by next week, and it is Wednesday the 28th; the rule that fits counts two working days, which lands on the Friday. When the request is submitted. Then next week is resolved there and then to a definite working day, and that day is kept in the request's own needed-by column; the later of the two is stored as the due date, so the rule's two days are a floor and Ana's later date stands; the due source records Ana, so the missing-details check stops asking for a date she has already given; today none of this happens: no screen captures a date, nothing compares the two, and the due source is left empty.

#### legal-intake-settings.legal-intake-create-request.r.the-conversation-submits-through-this-run · Submitting from the conversation goes through this run and shows the number it stored
**When** somebody submits from the conversation, **the system shall** call this automation as the form does, **shall** show them the number this run claimed rather than one made up in the browser, and **shall** leave the request on the Intake list like any other once they reload.
- Status: decided.
- Example legal-intake-settings.legal-intake-create-request.x.the-conversation-stores-it: Given Ana has described an NDA in the conversation and the draft beside it holds the whole ask. When Ana submits from the conversation and then reloads the page. Then this automation runs, claims a number from the counter and sends the draft to legal; the number Ana is shown is that number, and opening it finds the request; after the reload the request is still there, on the Intake list like any other; today Submit with AI opens the simulated conversation instead, which stores nothing, so the number Ana is shown is made up in the browser.

#### legal-intake-settings.legal-intake-create-request.r.a-self-serve-nda-is-drafted-and-a-person-presses-send · On a self-serve NDA the run goes as far as the finished draft and stops there
**When** an ask meets every self-serve test — a mutual NDA on our own paper, the other side already on the register, no file of theirs, and a matched rule that lets Clavia finish alone — **the system shall** carry out every step up to the send, filling the template in, putting the draft on the request, recording how far Clavia took it and leaving the request open with the draft ready, and **shall not** put that draft out for signature, which waits on a person pressing Send, so that no contract leaves the company without somebody having looked at it.
- Status: decided.
- Example legal-intake-settings.legal-intake-create-request.x.a-self-serve-nda-waits-for-a-hand: Given Ana asks for a mutual NDA on our own paper with Northwind, who is already on the register, and attaches nothing; the rule that matches lets Clavia finish on its own, and the workspace has no signing service connected. When Ana submits the ask. Then the NDA is filled in from our template, put on the request, and the request is left open with the draft ready on it; nothing goes out for signature: the envelope waits for a person to press Send, and nobody is told the NDA has been sent; the whole of that happens with no signing service connected, because only the send needs one; today the conversation adds a row to a store in the browser and answers that the NDA is already out for signature with both parties.

#### legal-intake-settings.legal-intake-create-request.r.the-rules-run-once-and-cannot-run-twice · The rules are run once, in the submitting run, and cannot be run over a request again
**If** the routing rules have already been run over a request, **then the system shall** not run them again, so no second run can give one request two owners or two routing lines on its thread.
- Status: decided.
- Example legal-intake-settings.legal-intake-create-request.x.the-rules-cannot-run-again: Given RQ-1052 was routed when it was submitted, and the Privacy rule gave it to Elena. When somebody tries to have the rules run over RQ-1052 a second time. Then there is nothing to call: the rules run only inside the submitting run, and no screen and no automation reaches them again; Elena keeps it, and no second routing line appears on the thread; nothing on RQ-1052 records that its rules were ever run, because the run writes no triaged mark.

#### legal-intake-settings.legal-intake-create-request.r.an-unreadable-threshold-is-named · A rule whose threshold cannot be read is named rather than passed over
**When** the run meets a routing rule whose deal-value threshold is not a number, **the system shall** name that rule and its unreadable value in the answer it gives back, rather than treating the condition as one that did not fit and routing the request by a later rule or by the fallback with nobody told.
- Status: decided.
- Example legal-intake-settings.legal-intake-create-request.x.a-threshold-that-is-not-a-number: Given the Large deals rule was saved with a yearly value threshold of "about a million"; a customer contract worth two million comes in, which that rule is meant to catch. When the request is routed. Then the run says in its answer that the Large deals rule has a threshold it cannot read, and names the value; today it says nothing: the comparison is against a value that is not a number, so the condition simply does not fit; the request is routed by a later rule or by Everything else, and nobody is told the rule they rely on never fires.

#### legal-intake-settings.legal-intake-create-request.r.every-rule-that-is-on-is-read · Every routing rule that is switched on is read, however many there are
**When** a request is matched against the rules, **the system shall** try each switched-on rule, in the order the workspace keeps them, with none left untried however long the list has grown, so that no request is placed by a later rule merely because an earlier one was never looked at.
- Status: decided.
- Example legal-intake-settings.legal-intake-create-request.x.every-rule-is-read: Given the workspace has saved sixty routing rules, and the one that fits this ask is the fifty-eighth. When the request is routed. Then all sixty are read in order and the fifty-eighth decides; no rule is skipped because of where it sits in the list, since the whole list comes in with the settings row.

#### legal-intake-settings.legal-intake-create-request.r.a-hand-picked-owner-is-never-overwritten · An owner somebody picked by hand is never overwritten by the rules
**If** a person chose who holds a request, **then the system shall** treat that choice as settled: a later matching of the rules shall touch neither who holds it, nor how much Clavia does of it, nor when it is owed, and shall only displace the person's choice where the caller says in so many words that it is to be displaced.
- Status: decided.
- Example legal-intake-settings.legal-intake-create-request.x.a-hand-picked-owner-stands: Given Roger took RQ-1052 on himself by hand after it was submitted, and changed nothing else. When anybody asks for the routing rules to be applied to RQ-1052. Then Roger keeps it, the handling stays as it was and the due date is untouched; today that holds because there is no way to apply the rules to a request that already exists; a caller that routes the request itself at submission is honoured rather than overruled, which is the same ruling from the other end.

#### legal-intake-settings.legal-intake-create-request.r.a-check-that-could-check-nothing-leaves-the-list-alone · A run that could check nothing leaves the stored list alone and says nothing was checked
**If** there is nothing to measure a request against — no list of details kept for its kind of work, or no readable settings row to find one in — **then the system shall** put the stored list of what is wanting back exactly as it was and tell the person on the screen that no check happened, so that an unchecked request is never mistaken for a request with everything in.
- Status: decided.
- Example legal-intake-settings.legal-intake-create-request.x.nothing-could-be-checked: Given the workspace has written no list of details for the Signature type, and the run falls back on the list written into it; a second workspace has no settings row at all. When a Signature draft is submitted in each. Then the stored list of what is missing is left as it was found, and the answer says nothing was checked; today both come out marked ready with an empty list, so a request nobody could check reads as a request with nothing outstanding; a request made from the form in either workspace is not checked at all, and neither column is ever written on it.

#### legal-intake-settings.legal-intake-create-request.r.the-run-resolves-who-is-calling-and-refuses-a-stranger · The run works out who is calling it and refuses a caller who may not act
**If** a caller who may not file a request calls this run, **then the system shall** refuse and write nothing, resolving who is calling first, and **shall** refuse a caller that files for somebody who is not themselves unless that caller is allowed to file for others.
- Status: decided.
- Example legal-intake-settings.legal-intake-create-request.x.a-stranger-files-for-somebody-else: Given actor.link-guesser has found the automation and calls it with a submitter name of Ana Flores and an email of Ana's. When the call is made. Then the run works out who is calling, finds they may not file a request, refuses and writes nothing; today it refuses nobody: it claims a number, stores the request with Ana's name and email as the submitter, and opens a thread recorded as the caller; no node of the run reads a member row or asks what the caller may do.

#### legal-intake-settings.legal-intake-create-request.r.one-message-is-one-request · One message is one request, however many things it asks for
**The system shall** turn each arriving message into a single request, however many separate things the person wrote into it, and **shall** at no point break one message up into two or more requests.
- Status: decided.
- Example legal-intake-settings.legal-intake-create-request.x.three-asks-one-request: Given one email from Sales asks for an NDA, a review of a supplier's paper and advice on a renewal. When the email is handed in. Then one request is made, holding all three asks in the words the person wrote; no second or third request is made, and nothing records siblings, because the column for them is written by nothing.

## 3. What happens to linked things

### Links this action changes

- **legal-activity.l.request** (legal-activity → legal-request): **keep**. The two lines this run opens the thread with are given the id of the request it has just written, and the request row is not read or changed again to attach them.
- **legal-activity.l.who** (legal-activity → unknown): **copy**. Whoever the run is acting as is copied into each of the two lines rather than pointed at, so the lines read the same for ever afterwards however the platform user behind them changes; the Clavia line carries no handle at all.
  - Rule [legal-intake-settings.legal-intake-create-request.r.writes-two-activity-lines](../part-9-settings/legal-intake-settings/legal-intake-create-request.md) · Every new request opens its thread with two lines, one from the submitter and one from Clavia (its words are above).
- **legal-request.l.submitter** (legal-request → unknown): **keep**. The platform's own user record is never written: the run takes the signed-in person's handle from the run context and copies it onto the request it makes, and reads no row to do it.
  - Not decided: [q.legal-request-platform-user-target](../part-4-requests/legal-request/00-about.md). Open question: Three keys on a request name a person by their platform user id: the submitter inside the submitter map, each deal-team entry, and the owner. The owner's column declares a foreign key to the platform's own USER reference and declares it unenforced; the other two declare nothing at all. What is on the other end of these keys, as far as this book is concerned?
- **legal-request.l.templates** (legal-request → legal-template): **keep**. A template row is read for its key and its live flag and is never written; ticking it on a request changes nothing about the template itself, and the first draft made from it is a document of its own.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

History types it writes, and the triggers that listen to them:

- Submitted (kind.legal-activity-ev.submit). Triggers that listen: none.
- Clavia (kind.legal-activity-ev.clavia). Triggers that listen: none.

## 6. History rows it writes

- [legal-request.history.activity](../part-4-requests/legal-request/00-about.md): one `legal_activity` row per write, of a kind from [kinds-legal-activity-ev.md](../kinds-legal-activity-ev.md), carrying who acted and the change in words. Copies: legal-request.f.submitter · legal-request.f.assignee-name · legal-request.f.title. Name readable after the target is deleted: yes, for ever: the submitted row carries the submitter map it copied, and an assign line carries the owner's name inside its words, so the thread reads the same after any platform user has gone. dec.2026-10-29.nothing-is-masked-access-is-the-protection keeps both there with nothing to mask them and nothing to take them out. Kept for: for ever, under dec.2026-10-29.kept-for-ever-and-only-free-text-masked.
- [legal-intake-settings.history.nothing-of-its-own](../part-9-settings/legal-intake-settings/00-about.md): n/a: neither write to this row leaves a record of itself. The create run writes one activity row, and that row is about the request it made and never names the counter it raised; the uncalled save writes the design column and writes nothing beside it. The object is marked auditable, so the platform keeps its own trail of writes to it, and this book defines no history record for the settings row. Copies: n/a: nothing is copied off this row onto any record, because no record of a change to it is written. Name readable after the target is deleted: n/a: nothing on this row names a person whose name could become unreadable, and the one column that might name people, legal-intake-settings.f.who-may-ask, is written by nothing. Kept for: n/a: whatever the platform's own trail keeps is kept on the platform's terms, which this book does not set.
- A person's history row of type Submitted (kind.legal-activity-ev.submit); see [kind.legal-activity-ev.submit](../part-4-requests/kinds-legal-activity-ev.md).
- A person's history row of type Clavia (kind.legal-activity-ev.clavia); see [kind.legal-activity-ev.clavia](../part-4-requests/kinds-legal-activity-ev.md).

## 7. Other cases

- **copy**: n/a, a request is never copied and the settings row is never copied; a second ask is a second request with its own number from the counter, and the counter is a single column on a single row that no run duplicates.
- **outside**: [legal-intake-settings.legal-intake-create-request.x.a-document-call-fails](../part-9-settings/legal-intake-settings/legal-intake-create-request.md). Given the Intake agent submits a draft with two templates ticked and one uploaded file. When the call that makes the document for the second template fails. Then the first template's document and the uploaded file's document are both made, because the loop carries on past the failure; the request's document count reads three, and two documents exist; the same submission from the form instead stores a count of nought and then has three documents, because the form adds them itself after the request is made.
- **part-done**: [legal-intake-settings.legal-intake-create-request.r.writes-the-request-before-its-thread-and-its-documents](../part-9-settings/legal-intake-settings/legal-intake-create-request.md) · The request is written first, then its thread, then its documents (today).
- **same-time**: [legal-intake-settings.legal-intake-create-request.r.three-lost-claims-end-the-run](../part-9-settings/legal-intake-settings/legal-intake-create-request.md) · Three lost claims end the run and nothing is written (today).
- **time**: [legal-intake-settings.legal-intake-create-request.r.counts-the-due-date-in-working-days](../part-9-settings/legal-intake-settings/legal-intake-create-request.md) · The due date is counted in working days from when the ask arrived (today).
- **who-may**: [legal-intake-settings.legal-intake-create-request.r.the-run-resolves-who-is-calling-and-refuses-a-stranger](../part-9-settings/legal-intake-settings/legal-intake-create-request.md) · The run works out who is calling it and refuses a caller who may not act (decided).

## 8. Where the screen says something else

- screen.request-form.submit shows: Submit Request, with Uploading… while the chosen files go up and Submitting… while it runs. What really happens: the run also spends a number from the workspace's counter whether or not it finishes, routes the request by the rules kept in the settings window, counts a due date in working days and opens the thread with two lines; the button says none of it, and the busy answer it may get back reads to the person as a plain ask to submit again (rule [legal-intake-settings.legal-intake-create-request.r.three-lost-claims-end-the-run](../part-9-settings/legal-intake-settings/legal-intake-create-request.md)).

## 9. Rules on other pages that decide part of this

None.


## 10. Open questions on the way

- [q.legal-intake-settings-self-serve-nda-sends-itself](../part-9-settings/legal-intake-settings/legal-intake-create-request.md) (one-way door, answered): On the one kind of ask nobody in legal needs to see — a mutual NDA on our own paper, the other side already on the register, nothing of theirs attached, and a matched rule that lets Clavia finish — how far should the submitting run go? The 2026-10-30 Intake spec has it drafted and put out for signature in the same breath. Sending a contract to somebody outside the company cannot be taken back afterwards. If no answer: wait.
- [q.legal-intake-settings-create-document-count-is-a-promise](../part-9-settings/legal-intake-settings/legal-intake-create-request.md) (two-way door, open): Documents are made two different ways. The agent's draft path sends its templates and files to this automation, which makes a document for each and stores a count that matches. The form sends neither: it submits the request, which stores a count of nought, and then calls the document automation itself once per template and once per file. So a request made from the form says it has no documents while having several. Which way is the one to keep, and what is the count for? If no answer: the form sends its templates and files to this automation like the agent does, so one run owns both the documents and the count.
- [q.legal-request-platform-user-target](../part-4-requests/legal-request/00-about.md) (two-way door, open): Three keys on a request name a person by their platform user id: the submitter inside the submitter map, each deal-team entry, and the owner. The owner's column declares a foreign key to the platform's own USER reference and declares it unenforced; the other two declare nothing at all. What is on the other end of these keys, as far as this book is concerned? If no answer: the platform's own user record, which this app does not store and this book does not page, so each row is data with an outside handle and not a link into this app.

See also: [the legal-intake-settings page](../part-9-settings/legal-intake-settings/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
