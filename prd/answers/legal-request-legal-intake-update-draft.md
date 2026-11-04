---
id: book.answer-legal-request-legal-intake-update-draft
kind: generated
title: What happens when someone does this: Make and fill the assistant's draft request in a chat
status: generated
---

# What happens when: Make and fill the assistant's draft request in a chat

Action `legal-request.legal-intake-update-draft`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-4-requests/legal-request/legal-intake-update-draft.md](../part-4-requests/legal-request/legal-intake-update-draft.md).

## In short

- **Who may:** Clavia (`actor.clavia`), Requester (`actor.requester`).
- **Started from:** "the row's own value, opening a choice list, our calendar or a text box" on Request preview in chat (a row of the card beside a Submit with AI chat that `Legal Intake | Show Request` marks `edit` (Type, Needed by, Priority, Kind, Purpose, Starts from, and the Counterparty's Name), only while the request is a draft and only for the person who started it; every other row, a submitted request and anybody else see the value as text. While a change saves every input waits and its row fades; a refusal is said in a toast in the automation's own words. Drawn once the app has a data source for `Legal Intake | Update Draft`, which it has none of yet (LB-425)); Clavia (agent).
- **Where the code starts it:** `actor.clavia`, `actor.requester`.
- **Its own rules:** 16 (2 decided, 14 today).
- **Linked things it reaches:** 5 rows. **People part way through:** 0 rows.
- **At a glance:** legal-request.l.contact-crm → keep; legal-request.l.deal-crm → keep; legal-request.l.draft-case → keep; legal-request.l.submitter → copy; legal-request.l.templates → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

Clavia calls this on each turn of a Submit with AI conversation. On the first call it makes the
request itself, as a draft with no number, and ties it to the chat; on every call after that it
writes down what that turn learned, keeps a note of where each fact came from, measures the draft
against the checklist for its type, and renames the chat after it. Since LB-425 the person who started
the chat can also change the draft from the card beside the chat, while it is a draft
(legal-request.legal-intake-update-draft.r.the-person-who-started-it-changes-the-card-by-hand);
everything else is Clavia's.

(from [part-4-requests/legal-request/legal-intake-update-draft.md](../part-4-requests/legal-request/legal-intake-update-draft.md))

## 2. Rules it follows

#### legal-request.legal-intake-update-draft.r.one-draft-per-chat · The first call of a chat makes the draft, and a call that names no chat and no draft is refused
**When** this action is called, **the system shall** look for a request already tied to the calling chat and work on that one; **when** there is none, **the system shall** create one itself, as a draft with no number, marked as having come from a chat and tied to that chat; and **when** the call names neither a draft nor a chat, **the system shall** refuse and say which of the two it wanted.
- Status: today.
- Example legal-request.legal-intake-update-draft.x.ana-starts-a-chat: Given Priya opens Submit with AI and says she needs an NDA with Northwind before Friday; no request is tied to that chat yet. When Clavia makes its first call of the conversation. Then a request row is created, in Draft, marked as having come from a chat, and tied to that chat; it has no number: nothing has been claimed from the settings counter; Priya is stored as its submitter, by key, name and email address; Clavia's next call finds the same row again by the chat, and creates nothing further; a call that names neither a draft nor a chat is refused with the words "which draft?".

#### legal-request.legal-intake-update-draft.r.the-turn-and-what-follows-from-it-are-written-and-a-value-it-cannot-read-is-reported · What the turn learned is written, with what follows from it, and a value it cannot read is handed back rather than stored
**When** a turn hands over fields, **the system shall** write those fields and what follows from them — a question added to the request's detail, a title that named the old counterparty renamed after the new one, a blank's answer kept in the request's contract fields, and the standard template for the type while nobody has picked one — **shall** leave every other field of the draft as it stands, and **shall** accept a value only when it can read it: a request type must be one of the seven, a mutual-or-one-way answer and a whose-paper answer must be one of the words it knows, and a needed-by date must parse; anything else, and any field name it does not know, **shall** be named in a rejected list handed back to the caller and **shall not** be stored.
- Status: today.
- Example legal-request.legal-intake-update-draft.x.the-turn-and-what-follows-from-it-are-written-and-a-value-it-cannot-read-is-reported: Given Priya's draft already holds Northwind as the counterparty's name and NDA as its type. When a turn hands over the counterparty's registered number, a whose-paper answer of "maybe", and a field called hurry. Then the registered number is added to the counterparty already stored, and the name Northwind stays; the type stays NDA, because the turn did not send one; the whose-paper answer is not stored, and "paper maybe" is handed back in the rejected list; the field called hurry is not stored either, and "unknown field hurry" is handed back with it; nothing tells Priya that two of the three were thrown out: only the caller is told.
- Example legal-request.legal-intake-update-draft.x.a-new-company-renames-the-title-and-the-defaults-follow: Given Priya's NDA draft is titled "Mutual NDA with Northwind", a title Priya gave it, with Northwind as the counterparty; the draft is on our paper, no file has been noted, and nobody has picked a template yet; its detail does not yet hold the question "Can we cap liability at fees paid?". When a turn names Acme as the counterparty and hands over that question, and sends no title and no template. Then Acme replaces Northwind whole, because it is another company, and the title becomes "Mutual NDA with Acme"; the question is added to the detail, and a second turn with the same question does not add it again; the NDA type's default template is picked, and its source is stored as default rather than as Priya's; read back: the form beside the chat shows Acme, the new title, the question and the template.

#### legal-request.legal-intake-update-draft.r.a-needed-by-date-of-zero-is-no-date · A needed-by date of zero means no date, not the epoch
**When** a turn hands over a needed-by date of zero, **the system shall** read it as no date at all, **shall** leave the field on the draft exactly as it stands, and **shall** say so in the contract the caller is given, so that nobody sends a zero meaning the epoch. **This is met.** LB-94 gave the needed-by case a zero test of its own, so a zero is ignored and the date on the draft stands, and put what a zero means into the run's own `fields` description, which is the contract a caller is handed.
- Status: today.
- Example legal-request.legal-intake-update-draft.x.a-needed-by-date-of-zero-is-no-date: Given Priya's draft holds no needed-by date, and the channel that feeds Clavia sends a zero when a person names no date. When a turn hands over a needed-by date of zero. Then the zero is read as no date, so the draft is left with no needed-by date and nothing is written; the needed-by date is not in the list of fields the turn changed, because the turn changed none; it is not handed back in the rejected list either: a zero is not a value the run failed to read, it is one it is told to ignore; the same holds for a zero sent as the word "0", which is the shape a channel is likelier to send; the run's own contract has told the caller that a zero means no date, so nobody sends one meaning the epoch; read back: the draft shown beside the chat on the next turn has no needed-by date.

#### legal-request.legal-intake-update-draft.r.where-each-fact-came-from-is-stored-beside-it · Every fact written carries a note of where it came from and when
**When** a field of a draft is written, **the system shall** store beside it where that fact came from and the moment it was stored, taking the origin from what the caller said it was — a company register, the web, or the person themselves — and falling back to the form when the form made the call and to the person when it did not.
- Status: today.
- Example legal-request.legal-intake-update-draft.x.where-each-fact-came-from-is-stored-beside-it: Given Clavia looked Northwind's registered name up in a company register, and Priya said herself when she needs it by. When the turn writes both. Then the counterparty carries an origin of the register, with the moment it was stored; the needed-by date carries an origin of the person, with its own moment; the counterparty's short name, which the run worked out from the registered name, carries no origin at all; no screen shows any of this, and the same note is written again on every later call that touches the field; read back: reading the draft row again finds the register beside the counterparty and the person beside the needed-by date.

#### legal-request.legal-intake-update-draft.r.a-title-is-written-when-nobody-gave-one · The run titles the draft itself while nobody has titled it
**When** a turn learns the request's type or the counterparty's name, and the draft has no title of its own — it is empty, or it still says New request, or the title standing on it was one the run made up before — **the system shall** compose a title from what it now knows and **shall** mark that title's origin as made up, so that a later turn may replace it and a title a person typed is never overwritten.
- Status: today; open: q.legal-request-a-chat-requests-title-stays-as-today.
- Example legal-request.legal-intake-update-draft.x.a-title-is-written-when-nobody-gave-one: Given Priya's draft was created with the words New request and she has typed no title. When a turn learns that the type is Contract review and the counterparty is Northwind. Then the title becomes a review of Northwind's paper, and its origin is recorded as made up; the chat is renamed to match it; a later turn that learns a better counterparty name may write the title again, because the origin says it was made up; had Priya typed a title of her own, the same turn would have left it untouched; read back: Priya's list of conversations, opened next, names the chat after the new title.

#### legal-request.legal-intake-update-draft.r.a-request-that-has-gone-to-legal-is-refused · Once a draft has been sent to legal this action refuses it, and names the number
**If** this action is called on a request whose state is anything but Draft, **the system shall** write nothing at all and **shall** refuse with the request's number and the fact that legal has it now; and **if** the row it was pointed at does not exist, **the system shall** refuse by saying there is no such draft.
- Status: today.
- Example legal-request.legal-intake-update-draft.x.a-request-that-has-gone-to-legal-is-refused: Given Priya's draft was sent to legal an hour ago and is now RQ-1052, in New; her Submit with AI chat is still open in another tab. When Clavia calls this action from that chat with one more detail. Then nothing is written: not the detail, not the missing list, not the chat's name; the refusal names the number, RQ-1052, and says it is with legal now; a call pointed at a row that does not exist is refused with "no such draft" instead.

#### legal-request.legal-intake-update-draft.r.the-checklist-is-measured-on-every-accepted-call · Every accepted call measures the draft against its type's checklist, and readiness turns only on the blocking items
**When** a call is accepted, **the system shall** read the list of details the draft's type needs, from the workspace's own settings or from the list written into the run when the workspace has named none, **shall** store which of them the draft still lacks, and **shall** mark the draft ready when none of the lacking details is one of the three that block a submission — so a draft may be short of details and ready at the same time; **and when** no type has been given yet, **the system shall** record the type itself as the one thing missing.
- Status: today.
- Example legal-request.legal-intake-update-draft.x.the-checklist-is-measured-on-every-accepted-call: Given the workspace has named no details for Contract review, so the list written into the run is used; Priya's draft is a Contract review of Northwind's paper, with no file noted and no deal value. When the turn is accepted. Then the draft is recorded as still lacking their document and the deal value; it is not marked ready, because their document is one of the three that block a submission; had the paper been ours rather than theirs, and the document the only thing lacking, it would have been marked ready while still short of it; before any type was given, the one thing recorded as missing was the type itself.

#### legal-request.legal-intake-update-draft.r.whose-paper-is-on-the-checklist-of-an-nda-a-draft-and-a-privacy-request · An NDA, a Drafting request and a Privacy request have Whose paper on their checklist
**While** an NDA, a Drafting request or a Privacy request has no `paper`, **the system shall** list "Whose paper" in its `missing`, so intake asks whose paper the work starts from; **when** the answer is theirs, "Their document" blocks the draft until a file is noted, so intake asks for it. The label is read from the workspace settings when they name the type, and from the list written into the run otherwise; both carry it since 2026-11-04 (LB-427).
- Status: today; open: q.legal-request-which-types-ask-whose-paper.
- Example legal-request.legal-intake-update-draft.x.whose-paper-is-asked-for-an-msa: Given a person asks "create a msa for Globex Corporation", and the draft is a Drafting request with no paper. When update_draft answers. Then its missing list starts with "Whose paper", and intake asks "Whose paper will this MSA start from?" with Ours and Globex Corporation's; answering Globex Corporation's stores `paper` theirs, and intake asks them to attach Globex Corporation's MSA.

#### legal-request.legal-intake-update-draft.r.the-person-who-started-it-changes-the-card-by-hand · While it is a draft, the person who started the chat may change the card by hand
**While** a request is a draft, **the system shall** let the person who started its chat change its type, needed-by date, priority, NDA kind, purpose, whose paper it starts from and the other party's name on the card beside the chat, keeping each as set by them, and **shall** refuse the change from anybody else and on a request already submitted. A change made on the card writes no history row, as a draft keeps none, and posts nothing in the chat; Clavia is told at its next turn. The rows found in the public register, on the web or in Salesforce are not changed by hand: naming another company replaces them (LB-425).
- Status: today; open: q.legal-request-the-card-edited-by-hand.
- Example legal-request.legal-intake-update-draft.x.ana-moves-the-date-on-the-card: Given Ana started a Submit with AI chat for an NDA with Northwind, and its draft has no needed-by date. When she sets Needed by to 27 November on the card. Then the draft holds 27 November, kept as set by her, and the card shows it; nothing is posted in the chat, and at its next turn Clavia is told she changed it; Roger, who did not start the chat, is told "Only the person who started this request can change it.".

#### legal-request.legal-intake-update-draft.r.a-hand-change-wins-and-clavia-asks-first · What the person set on the card wins, and Clavia asks before changing it
**When** Clavia sends a different value for a field the person set on the card, **the system shall not** save it, and **shall** hand it back to Clavia with a note that it was not saved, so Clavia asks them first; **the system shall** save it once Clavia sends it again naming the field as agreed, after the person said so. The same value sent again, or more facts about the same company, leave what the person set as theirs (LB-425).
- Status: today; open: q.legal-request-the-card-edited-by-hand.
- Example legal-request.legal-intake-update-draft.x.clavia-asks-before-moving-a-date-ana-set: Given Ana set Needed by to 27 November on the card. When a document she attaches says the work is needed by 4 December, and Clavia sends that date. Then the draft keeps 27 November, and Clavia asks her which date she wants; when she says 4 December, Clavia sends it again as agreed and the draft holds 4 December.

#### legal-request.legal-intake-update-draft.r.a-check-that-checked-nothing-leaves-the-list · A check that could check nothing leaves the stored list alone
**If** the request's type has no list of details, or the settings cannot be read, **then the system shall** leave the stored missing list as it found it and say that nothing was checked. Today a type with no list stores an empty missing list, which reads as nothing outstanding.
- Status: decided.
- Example legal-request.legal-intake-update-draft.x.nothing-could-be-checked: Given Priya's draft has two details stored as still missing, and its type has no list of details in the settings row. When the next turn stores another fact. Then what must happen is that the two details stay stored as missing and the assistant is told nothing was checked; what happens is that the missing list is written empty, which reads exactly like a draft with nothing outstanding; the same thing happens when the settings row cannot be read at all, and nothing tells the difference between the two.

#### legal-request.legal-intake-update-draft.r.the-chat-is-renamed-after-the-draft · The chat is renamed after the draft on every accepted call
**When** a call is accepted, **the system shall** write the draft's title onto the chat the draft was built in, as that chat's subject, so a person looking at their list of conversations sees what each one was about rather than its opening words.
- Status: today.
- Example legal-request.legal-intake-update-draft.x.the-chat-is-renamed-after-the-draft: Given Priya's draft is titled a review of Northwind's paper; the chat it was built in is a platform record this book does not describe. When any call of this action is accepted. Then that chat's subject becomes a review of Northwind's paper; nothing else on the chat is touched, and no line is written anywhere about the rename; the rename happens on every accepted call, whether the title changed this turn or not; read back: the list of conversations, opened next, shows the chat as a review of Northwind's paper.

#### legal-request.legal-intake-update-draft.r.a-draft-leaves-no-trail · Building a draft writes no line on its thread, however many turns it takes
**The system shall** write no activity line at any point while a draft is being built: not when the draft is created, not when a turn adds to it, not when a value is rejected, and not when the chat is renamed — so a request's thread begins at the moment it is sent to legal, and what was asked, offered and changed over the conversation before that is nowhere in the record.
- Status: today.
- Example legal-request.legal-intake-update-draft.x.a-draft-leaves-no-trail: Given Priya's conversation ran to nine turns and changed the counterparty twice and the needed-by date once. When the draft is sent to legal and a lawyer opens its thread. Then the thread holds one line, written by the run that sent it, and nothing from the nine turns; the two changes of counterparty and the change of date are nowhere in the record; the draft's last-active moment moved nine times all the same, so the row looked busy while its thread was empty; read back: the request page's Activity tab, opened by the lawyer, shows the one line and nothing before it.

#### legal-request.legal-intake-update-draft.r.nobody-is-asked-who-is-calling · Nothing here asks who is calling, and the one check in the run is the platform's own
**The system shall** take the caller's key, name and email address from the platform and store them as the draft's submitter, and **shall** test nobody against anything: no role is read, no membership is read, and no comparison is made between whoever is calling and whoever the draft belongs to — so anyone who can reach the tool can add to any draft that is still a draft.
- Status: today.
- Example legal-request.legal-intake-update-draft.x.nobody-is-asked-who-is-calling: Given Priya's draft is tied to her own chat and names her as its submitter; Roger is in sales and has nothing to do with it. When a call reaches this action carrying Roger's identity and Priya's draft. Then Roger's detail is written onto Priya's draft, and the origin stored beside it says the person; nothing compares Roger with Priya, with the submitter, or with any role; the only thing that could stop it is whatever the store enforces on the row itself, which this run leaves switched on for the save and does not set at all for the create.

#### legal-request.legal-intake-update-draft.r.who-may · Only the person who started the chat, or legal, may change a draft
**The system shall** refuse to change a draft for anybody but the person whose chat it belongs to or legal — a lawyer or a legal admin — though the run that would enforce this tests no one yet.
- Status: decided.
- Example legal-request.legal-intake-update-draft.x.a-stranger-may-not-change-the-draft: Given Priya's draft is tied to her own chat and names her as its submitter; Roger is in sales and has nothing to do with it; Ana is legal with no part on it at all. When each of the three tries to change the draft. Then Priya may change it, because she started the chat it is tied to; Ana may change it too, because she is legal; Roger may not, and the book's own rule refuses him; the automation itself tests none of this yet, so the refusal is the target this page owes, not what the code does today.

#### legal-request.legal-intake-update-draft.r.the-draft-is-pushed-beside-the-chat · The run posts the draft into the chat as the request's card
**When** a call is accepted from the agent rather than the form, and the turn learned something, and the chat has an agent answering in it, **the system shall** hand the draft to `Legal Intake | Show Request`, which posts the request's card into that chat the first time — an `intake_viewer` canvas carrying the draft's title, its state and the row it reads — and on every accepted call, the form's included, tells the card already open to read the row again, so the person sees the draft taking shape beside the thread.
- Status: today.
- Example legal-request.legal-intake-update-draft.x.the-draft-is-pushed-beside-the-chat: Given Priya is in a Submit with AI chat and an agent is answering in it; this turn learned the counterparty and the needed-by date. When the call is accepted. Then this is the first change the agent made, so Show Request posts the request's card into the chat: an intake_viewer canvas carrying the draft's title, its state and the row it reads; the next turn that learns something does not post a second card; it tells the open card to read the row again; had the post failed, neither Priya nor the run would have been told, because both child calls are set to carry on when they fail; a turn that learned nothing would not have posted at all, and nor would the same call made by the form; both still tell the open card to read the row again; read back: reopening the chat shows the request's card beside the thread, with the two fields filled.

## 3. What happens to linked things

### Links this action changes

- **legal-request.l.contact-crm** (legal-request → unknown): **keep**. The same: the contact's key is kept inside the contact object as given and nothing resolves it. The run accepts this key although the tool's own description of the contact does not mention it.
  - Rule [legal-request.legal-intake-update-draft.r.the-turn-and-what-follows-from-it-are-written-and-a-value-it-cannot-read-is-reported](../part-4-requests/legal-request/legal-intake-update-draft.md) · What the turn learned is written, with what follows from it, and a value it cannot read is handed back rather than stored (its words are above).
- **legal-request.l.deal-crm** (legal-request → unknown): **keep**. Nothing in this app holds the deal the key names, so there is nothing to touch; the key is kept inside the deal object as the turn gave it, unchecked.
  - Rule [legal-request.legal-intake-update-draft.r.the-turn-and-what-follows-from-it-are-written-and-a-value-it-cannot-read-is-reported](../part-4-requests/legal-request/legal-intake-update-draft.md) · What the turn learned is written, with what follows from it, and a value it cannot read is handed back rather than stored (its words are above).
- **legal-request.l.draft-case** (legal-request → n/a: a chat case, stored in `service_hub_case`, which this app does not define; see the Not written table on part-0-front/features.md): **keep**. The chat stays where it is and keeps its own key, which is what the draft stores; one field of it is written, its subject, and nothing else about it is read or changed.
  - Rule [legal-request.legal-intake-update-draft.r.the-chat-is-renamed-after-the-draft](../part-4-requests/legal-request/legal-intake-update-draft.md) · The chat is renamed after the draft on every accepted call (its words are above).
- **legal-request.l.submitter** (legal-request → unknown): **copy**. Whatever the platform holds for the signed-in person is not touched; the draft takes its own copy of their key, their name and their email address when it is created, and never reads them again.
  - Rule [legal-request.legal-intake-update-draft.r.nobody-is-asked-who-is-calling](../part-4-requests/legal-request/legal-intake-update-draft.md) · Nothing here asks who is calling, and the one check in the run is the platform's own (its words are above).
- **legal-request.l.templates** (legal-request → legal-template): **keep**. No template row is written. The live templates are read, up to fifty: the default pick is made only from them, and their blanks are listed for the person to fill. Keys the turn sends are stored as they come, and a key that names no template is stored just the same and simply has no blanks listed.
  - Rule [legal-request.legal-intake-update-draft.r.the-turn-and-what-follows-from-it-are-written-and-a-value-it-cannot-read-is-reported](../part-4-requests/legal-request/legal-intake-update-draft.md) · What the turn learned is written, with what follows from it, and a value it cannot read is handed back rather than stored (its words are above).

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **copy**: n/a, a draft is never copied. The one thing this run creates is a new row built from fresh values, and a second conversation makes a second draft of its own.
- **outside**: [legal-request.legal-intake-update-draft.r.the-draft-is-pushed-beside-the-chat](../part-4-requests/legal-request/legal-intake-update-draft.md) · The run posts the draft into the chat as the request's card (today).
- **part-done**: [legal-request.legal-intake-update-draft.r.the-chat-is-renamed-after-the-draft](../part-4-requests/legal-request/legal-intake-update-draft.md) · The chat is renamed after the draft on every accepted call (today).
- **same-time**: [q.legal-request-update-draft-same-time](../part-4-requests/legal-request/legal-intake-update-draft.md). Open question: `Legal Intake | Update Draft` looks for the chat's draft and makes one when it finds none, and then renames the chat, as separate steps. Two calls in one chat at once could each find no draft and make two; and a run that stores the facts and then fails to rename the chat leaves the chat with an old name. The agent takes its turns one at a time, but the form beside the chat calls the same run, so an agent call and a form call can overlap. What should happen?
- **time**: [legal-request.legal-intake-update-draft.x.a-draft-leaves-no-trail](../part-4-requests/legal-request/legal-intake-update-draft.md). Given Priya's conversation ran to nine turns and changed the counterparty twice and the needed-by date once. When the draft is sent to legal and a lawyer opens its thread. Then the thread holds one line, written by the run that sent it, and nothing from the nine turns; the two changes of counterparty and the change of date are nowhere in the record; the draft's last-active moment moved nine times all the same, so the row looked busy while its thread was empty; read back: the request page's Activity tab, opened by the lawyer, shows the one line and nothing before it.
- **who-may**: [q.legal-request-update-draft-who-may](../part-4-requests/legal-request/legal-intake-update-draft.md). Open question: `Legal Intake | Update Draft` tests nobody: whoever is signed in to the chat becomes the person who asked, and any call that names a draft can change it. The two runs beside it, `Legal Intake | Update Field` and `Legal Intake | Add Note`, once resolved the acting member and refused a stranger, and since dec.2026-10-31.intake-people-are-platform-users read no member row either; this one never did, and legal-request.legal-intake-update-draft.r.nobody-is-asked-who-is-calling is the record of that. Who may change a draft request?

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

None.


## 10. Open questions on the way

- [q.legal-request-update-draft-who-may](../part-4-requests/legal-request/legal-intake-update-draft.md) (one-way door, answered): `Legal Intake | Update Draft` tests nobody: whoever is signed in to the chat becomes the person who asked, and any call that names a draft can change it. The two runs beside it, `Legal Intake | Update Field` and `Legal Intake | Add Note`, once resolved the acting member and refused a stranger, and since dec.2026-10-31.intake-people-are-platform-users read no member row either; this one never did, and legal-request.legal-intake-update-draft.r.nobody-is-asked-who-is-calling is the record of that. Who may change a draft request? If no answer: wait.
- [q.legal-request-which-types-ask-whose-paper](../part-4-requests/legal-request/legal-intake-update-draft.md) (one-way door, answered): No request type had whose paper on its checklist, so intake never asked it and the request went to legal as our paper by default (LB-427). Which types should ask whose paper the work starts from? If no answer: wait.
- [q.legal-request-a-chat-requests-title-stays-as-today](../part-4-requests/legal-request/legal-intake-update-draft.md) (two-way door, answered): A request started in chat is titled by this run: New <type> request first, then <counterparty> — <type> once the counterparty is known (RQ-1950 went New NDA request, then Northwind Traders — NDA). The reference titles it from the person's own ask, for example An NDA with a new partner before we share the roadmap (LB-475). How should a request started in chat be titled? If no answer: as today, New <type> request, then <counterparty> — <type>.
- [q.legal-request-the-card-edited-by-hand](../part-4-requests/legal-request/legal-intake-update-draft.md) (two-way door, answered): Only Clavia fills in the card beside a Submit with AI chat (LB-425). Should the person change it by hand, and if so which rows, who may, which value wins when Clavia later learns a different one, and does a hand change write a history row? If no answer: no, only Clavia fills in the card.
- [q.legal-request-update-draft-same-time](../part-4-requests/legal-request/legal-intake-update-draft.md) (two-way door, answered): `Legal Intake | Update Draft` looks for the chat's draft and makes one when it finds none, and then renames the chat, as separate steps. Two calls in one chat at once could each find no draft and make two; and a run that stores the facts and then fails to rename the chat leaves the chat with an old name. The agent takes its turns one at a time, but the form beside the chat calls the same run, so an agent call and a form call can overlap. What should happen? If no answer: one draft per chat is guaranteed by finding it again just before making one, and a failed rename is left for the next call to fix.

See also: [the legal-request page](../part-4-requests/legal-request/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
