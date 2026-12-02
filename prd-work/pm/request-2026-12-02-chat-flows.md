---
who: Apoorva Ankit
date: 2026-12-02
kind: request
part: part-1-chat
source: her written PRD titled Chat flows — product requirements (all 58 flows), the file ~/Downloads/Chat flows — product requirements (all 58 flows).docx, attached whole to the session with the words "new prd for chat flows , this will be alongside crate intake , playbook and templates flow for all the new flows"
rendering: her words are unchanged. Her tables are rendered as lines rather than as markdown tables, because check K47 refuses a pm: quote whose every occurrence is a table row, and this document states most of its rules inside tables. Each table's header row is kept as a "Columns:" line and each of its rows as one line, its cells joined by a middle dot, in her order. Nothing is added, cut or reworded.
---


# Chat flows — product requirements (all 58 flows)

Dec 2, 2026 · @Apoorva


## Status and how this was made

This specifies the 58 chat flows as the Clavia prototype runs them on 2 December 2026, with every decision taken about them, plus one new flow (59, an unlock card) that is specified but not built. Each flow was run end to end in the prototype and every question it asked was recorded, so the questions below are what the product does, not what we remember it doing.

It is not the product book. The book is written through write-prd and its rules become decided only when the PM team answers them. Every statement here carries one of four tags:


Columns: Tag · Meaning
- Decided · Answered by the PM (D1 to D5, 28 November), except D5, replaced on 2 December (rule 9). Treat as settled.
- Designed · Settled in the design notes or in this session, not yet confirmed by the PM. Treat as the recommendation.
- Prototype · What the demo does today, on made-up data. Sample people, contracts and numbers are never rules.
- Open · Not decided. Listed again at the end.

The 58 flows, by menu group


Columns: Group · Flows · What it covers
- Redline journeys · 21 · Mark up a document against a playbook or against another document
- Templates and drafting · 15 · Draft from a template, make a template, translate one
- From a request · 6 · Start from a ticket: redline it, status, update, the day, negotiate, summarise
- Writing the note · 5 · A note to the counterparty in the person's own tone
- Out of the same analysis · 11 · Eleven things made from one redline/template (memo, deck, email, JSON and so on)

How each flow was recorded. Run from the Flows menu in a fresh thread, taking the first answer to every question (the main path), with connectors reset to the seed (only SharePoint connected). The flows that depend on a different answer, and the connector gate, were re-run on that branch. Other options are listed from the code. Where two flows share a sequence it is written once in section 4 and the flow lists only what differs.


## 1. Principles every flow obeys

Sixteen rules. They are why the flows ask what they ask, and in what order. A flow that breaks one is a defect, not a variation.


Columns: # · Rule · Why · Tag
- 1 · Nothing is written, tagged, saved, sent or published until a person presses something. No redline saved back to SharePoint, no request tagged, no record updated, no email sent. · A redline is an opinion; writing it somewhere makes it a fact. The whole journey, not only write-back (D4). · Decided
- 2 · Never invent a value. A term, cap, notice period, signatory or date that the record does not hold and nobody has said stays a marked blank. Every field card offers "Leave it blank". · A plausible number in a contract is worse than an obvious gap, because the gap gets filled. Nobody checks "twelve months"; everybody checks "[Initial term]". · Designed
- 3 · Nothing goes live on its own. A template made in a chat is a draft, usable by its maker, and by anyone the chat has been shared with as an editor or contributor, until a person publishes it. · A template is a multiplier: one wrong clause is wrong in every agreement drafted from it. A draft shared with editors can spread to them and no further. · Designed
- 4 · A password is asked for only to open a file the person gave us, and is never kept. A locked file gets its own card with a masked field (flow 59). The password is used once to open the file, held in memory only, never shown in the thread, stored or logged, and never sent anywhere else. If it is not given, or fails three times, the file is handed back and the run goes on without it. · A locked file is one the person may open, and without its password a batch cannot go on. But a password typed into a conversation is what is most likely to leak into a transcript, so it goes in a field that is not part of the conversation. Revised 2 December: this rule used to say never ask. · Designed
- 5 · Read the file before asking. The record is read first, out loud; the questions that follow are the ones it could not settle. A question that could have been looked up tells the person you did not look. · One informed question beats five blank ones. · Designed
- 6 · Say what you cannot do once, together, and get on with the rest. Locked, scanned, an archive, cannot tell what this is: one message, never one question per file. · Only the blocked parts wait. · Designed
- 7 · A reading is a question. Which clause answers which position is shown as clarifying questions for the user to confirm, never asked where confident, asked where it is a guess or clauses clash to one provision/rule, and agreed before anything is drafted. · A form is not a document; the first thing a lawyer is handed is their agreement, marked up. · Designed
- 8 · One redline per playbook when several are given at once, and the person's own direction beats the default. An ambiguous direction is asked about. · Two playbooks reading one document are two opinions, not one. · Decided (D2)
- 9 · A playbook run after another builds on the previous redlined version, which becomes the new operational text. The person does not have to accept anything first. Playbooks given at once still give separate redlines (D2). Before it is drafted, the agent raises that a change from the new playbook might affect any earlier change. · The previous redline is the text the next playbook reads (D3). D5, which made acceptance the baseline, is replaced. Nobody has to accept the last playbook's changes before starting the next, so raising that a change might affect an earlier one is what stops a silent overwrite. Confirmed 2 December. · Decided (D5 replaced 2 December)
- 10 · Never accept a change for the person, even an obviously harmless one. Say who proposed what; replace a clause whole rather than patching it. · Accepting is a decision about the negotiation, so it is the person's. It no longer decides what the next playbook reads. · Designed
- 11 · A change is not finished until what it touches is named. If clause 10 is written subject to clause 9 and 9 changes, that is asked before drafting. · Moving 9 silently moves 10. · Designed
- 12 · Never make a favourable term worse. A clause better than our position is left alone and says so. · The most damaging failure, because it looks like diligence. · Designed
- 13 · Read a playbook from the wrong end and stop. If we are not the party it is written for, every position inverts, so nothing is drafted. · A redline drafted backwards is confidently wrong. · Designed
- 14 · A signed agreement used as the yardstick has one rung. So there is no posture question, and a departure is reported as a departure, never graded acceptable. · Nobody wrote down what else we would have taken. · Designed
- 15 · Say where every value and every claim came from, and what it costs if that is wrong. The source is on the pointer; the document shows it in the ink of the underline,every value everywhere has to be cited through the exact sources they came from email,slack,outlook,teams,internal artifacts like playbooks etc. · A draft from a thin source must not read like one from a strong source. · Designed
- 16 · Say what you do not know. Every status and every plan names what it did not read (a call, a system not connected). Drafts end "Nothing is sent, and nothing is signed." · Honesty about the edge of the reading. · Designed


## 2. How the chat asks: one at a time, all at once, once, or not at all

Walking the main path of all 58 flows, the prototype asks 262 single questions and shows 7 list cards. Ten flows ask nothing. Every question falls into one of six modes, and the mode is decided by the shape of the answer, not by taste.


Columns: Mode · Use it when · Rule · Where it appears
- One at a time (question card, docked above the composer) · The answer changes what happens next · One question per card. Answering moves to the next; the answer stays as a one-line receipt. Options are rows, each with its consequence in one line. The first row is the recommended path. · Almost everywhere: all but ten flows
- All at once, as a list (mapping card) · The answer is a set of pairings that only makes sense read as a whole · One card, every row visible, ticks to agree, one counting button ("Use 5 values") that is disabled at zero. · 7 flows: 11, 12, 27, 28, 29, 32 and 33. The redline's clause reading is not a list: it is asked one position at a time (see the row above)
- Once for the batch · The question is about the negotiation, not about one document · Asked a single time and applied to every document in the batch. · "Which position should I draft to?" in every batch flow; "How should I work through them?"
- Once per document · The question is about one document's reading · Asked for each document and never skipped for a batch. · "Which clause answers fees and payment?" and the other clause doubts
- Once per collision / ripple · Two playbooks want the same clause, or one change moves another · One card per collision or ripple, before anything is drafted, and the answer is applied. · "Two playbooks would rewrite 9. Limitation of Liability"; "10. Indemnification moves with this"
- Said, not asked · The record or the sentence already answers it · Stated in the thread with where it came from, so a wrong inference can be caught. Never asked again. · Counterparty and request named in the sentence; what the record filled; the person's habits; what a translation leaves alone

Several choices in one card exists as a component and no flow uses it. Earlier the setup questions were one card pre-answered with what the agent had inferred. They are now one question per card with an "n of m" pager. Designed (this session).


### The question card

- Title is the question, in 15/22 type at weight 500. An optional one-sentence body says why the answer matters.
- Options are rows with a 28px number key, a 14/20 label at weight 400, and one line of consequence in 12.5/18 upright type (never italic). Keys 1 to 9 answer. The reference design adds a last row, “Something else”, that takes free text, with Skip (becomes Next once something is typed). The prototype has no such row yet.
- Pager "n of m" appears only when the whole run is known in advance: the setup run (2 to 4 questions), the reading cards when a spreadsheet or document is the playbook (flows 5, 5b), and the per-document reading in a batch, and the clause doubts. It is absent when the count depends on the answers: source confirmations, ripples, per-field questions. Clause doubts do carry it, because their count is known once the reading is finished. Seen in the prototype: 1 of 3, 1 of 4, 2 of 3, 2 of 4, 3 of 3, 3 of 4, 4 of 4. In the reference design the pager sits with Previous and Next arrow buttons (Next stays disabled until the question is answered) and the ← and → keys; the prototype shows the count only, with no way back.
- Stop (✕ button): the reference design shows ✕ on every question card and closes the card; it has no Esc handling. The prototype builds ✕ and Esc, but only when a question allows stopping, and none of the 58 flows does. Open: which questions may be walked away from.
- Receipt: answered, the card becomes one line, a tick then the question then the answer. It stays in the conversation as the record of what was decided.
- Docked above the composer, in front of the conversation, so a question scrolled past is never lost. Designed (this session).

### The order of questions in a redline

Questions that change what a redline says come first, then the reading, then the consequences, because the consequences only exist once it is settled what is changing.

- History (only if the file holds earlier agreements with this counterparty).
- Which side, which also settles whose paper this is (skipped when the playbook is written for either end, as an NDA that binds both ways). Whose paper is no longer its own question: it is read from the ticket, the sender or the document and said in the work log, one tap to correct, and asked only when none of those tell it.
- Which position (skipped when the ladder has one rung).
- The reading (the clause mapping), said in one line when nothing is in doubt, otherwise asked one position at a time (never as a list).
- Doubts, one card each.
- Ripples, one card each.
Steps 1 to 4 are numbered "n of m" where m is however many applied (2, 3 or 4 in the recordings).


### The quiet path

When nothing is in doubt there is no card. Observed on the second and third pass of flow 8: "Every position is answered by one clause, by name: 7 of them, and nothing needed deciding." The same rule applies to the values card: if every value is confident and none is hedged, it is said in one line and the work goes on. The card appears when it is needed, which is what makes it worth reading when it does.


### Gates before the questions

- Connector gate. If the source cannot be reached, a message (not a card) says "That document is behind a link I cannot open yet. Connect Google Drive and I will pick this up where it stops. I have read nothing and assumed nothing." One press turns Connect into Connected and the flow resumes where it stopped. The gate must never show to someone who has already connected: (1) before every read the agent checks the live connection for that provider, and the gate appears only when the check says not connected, never because a link merely looks private; (2) once connected, the connection holds for the whole workspace and every later chat, so a second link on the same provider is read straight away with no message; (3) if connected but this one file is not shared with that account, the message is different and has no Connect button: “I am connected to Google Drive but this file is not shared with that account. Ask the owner to share it, or upload a copy.”; (4) if the connection has expired, the message says Reconnect, once, and names the provider; (5) the answered gate stays in the conversation as a one-line Connected receipt, and is never shown again for that provider; (6) several links in one request or batch raise one gate per provider, not one per link, and the flow resumes with all of them. Designed (this session).
- Two confirmations for a channel, a DM or an email thread: the place first ("Is #contracts the right place to look?"), then the document in it. A channel is not a folder; a thread's newest message is rarely the right version; a DM is private, so only the document pointed at is read and that is said first.

## 3. What the chat shows: the surfaces, as finalised

A turn is always the same sequence of surfaces. All of these were rebuilt this session against the design artifact's own stylesheet, rule for rule, and verified in the browser.


Columns: # · Surface · What it is and how it behaves
- 1 · The ask · The person's message with what they attached as 48px cards (the file's own mark, its name, its kind) and what they tagged as small white chips (22px, on a hairline ring, 13px).
- 2 · The work log · A hairline box of steps, collapsed to one line ("Searched internal knowledge · Reasoned over the results"). Each step shows a ring while it runs and a tick that draws itself when it lands, a result count on the right ("14 clauses"), and an optional aside that folds open ("4 it could not place"). How long a step takes comes from the step. Under reduced motion the whole sequence resolves at once.
- 3 · What it read and assumed · One sentence in the thread, before any question: the job, restated. A wrong pairing is caught here, for free.
- 4 · The question card or the list card · Section 2. Docked above the composer.
- 5 · The answer · Short prose with citations, then the things made.
- 6 · The thing it made · A document card in the thread (32px mark, name, kind, version, Open). It opens in a side panel; Full screen widens it.
- 7 · Follow-on pills · One row of hairline pills (28px, 12.5px). Every one is a button the person presses; none runs on its own (D4).


### The list card (mapping card)

One component serves three jobs: what in the file answers what (values to template fields), which playbook for which document, what becomes a field (making a template). It is not used for the redline's clause reading, which is asked one position at a time. In translation the same card exists for what stays in English, but nothing in it is a guess, so it is always said in one line instead.

- A title, then one body line with the two counts: "5 values in the sheet match a field in Mutual NDA. 4 more need a field before they can be used."
- A head row with a select-all tick (ticked only when every row that has a field is ticked; it has no half-ticked state) and the two column names ("In the file" and "Fills"; "Document" and "Read against"; "In the document" and "Read as").
- Rows are at least 38px: a 16px checkbox, the value as it reads in the file as “Name: value” in 13.5px (dark when ticked, grey when not), and a quiet picker on the right with a small chevron that opens the list of fields plus “Not a field”. Picking a field ticks the row and moves it up into the matched rows; picking “Not a field” unticks it and drops it back under Mapping required.
- Rows nothing answers fall under Mapping required N, each with an amber info mark right after its value, whose tooltip says why ("Nothing in Mutual NDA asks for this. Pick a field to use it."). Ticking one opens its field menu first, so a value cannot be used before it has somewhere to go. Select-all ticks only rows that have a field.
- One counting primary ("Use 5 values", "Run 6 documents", "Use 13 passages"), disabled at zero, right-aligned in a pale footer band with a hairline above it, stuck to the bottom of the card. The list scrolls inside the card (at most 460px or 52% of the window).
- Answered, it becomes the same one-line receipt as a question: ✓ What in the file answers what · 5 values applied.
Which playbook for which document also comes through clarifying questions. The card's "Read against" column is the quick path, used only when every document has one clear match. Where a document has no clear match, or two playbooks fit it equally, that document is not guessed into a row: the agent asks a question card for it, "Which playbook should I read Northwind MSA.docx against?", with the candidate playbooks as options (each with one line on why it fits) and "None of these" last. The answer fills that row, and the card then shows it as answered. One question per unclear document, asked one at a time. Designed (this session).


### The document and its provenance

- The draft opens in a panel on a cool-grey surround, the page 640px wide with 16px corners. In a narrow panel the page gives its margins back instead of squeezing the text.
- Each filled value is underlined in the ink of where it came from: a blue rule for a value read out of their file, grey for our standard (the same on every one), and an amber rule on a ground, in square brackets, for a field nobody has answered. The rule is drawn under the line of type, not as a hyperlink.
- The field panel sits to the left of the draft, 264px wide by default and draggable (the prototype uses 280px, and hides it below 640px, which the artifact does not). One flat list of fields, no groups, one row each: its label and the value as something you can type. The artifact shows no source line on a row; the prototype adds one under the row while it has focus (From Northwind — deal sheet.xlsx, Our standard, Edited, Not filled). It is bound both ways: focusing a field highlights and scrolls to every place its value landed; typing rewrites the document, and the prototype flips its source line to Edited. The artifact shows no colour for a typed value: it keeps the rule of the source it replaced. A green rule for typed values and a live "7 of 7" count are the prototype's own, not in the artifact, whose count is fixed in the chat reply. Emptying a field puts the amber gap back; typing the original value back restores its original source.
- Citations are chips, 22px in running text and 20px inside the Filled and Left blank lists, carrying the record's own short name (deal sheet, our standard, template) and a 12px glyph of the source. The sentence saying what kind of source it is, and the words it was read from, is on the pointer, in a tooltip up to 260px wide.
- Redlines use two muted inks, green for an insertion and a muted brick for a deletion, never Word's blue and never a warning red. Ours is a shade darker than theirs, so two hands in one document are still two hands.

### Follow-on actions

Where they come from. Follow-on actions are suggestions, never something the agent does on its own. They are offered from what the UnifyApps native enterprise brain knows about this matter (the record, the counterparty, the actions and connectors the workspace has), so a suggestion appears only when the brain can actually carry it out here. Each is one tap to accept and can be ignored.


Columns: Pill · Appears after · What it does
- Add this to a request · A redline or a draft · Files it on a request, as the next version. Offered, never automatic.
- Make something else from this · A redline · Opens the eleven outputs in the last group of section 5.
- An email to send it with · A draft or a summary · Writes a covering note. It has no recipient and none of our playbook in it.
- Keep this as a playbook / template · When the ladder or the template arrived as a file · Offered once, after the work. A button, never automatic.
- Publish for everyone, Open Templates · A made template · Publishing is the person's act.
- As a document, As a dashboard · A status or the day · Turns the answer into a page.


### Shell

Neutral greys with Instrument Sans and Spectral, nothing above weight 500, a 250px rail. Midnight navy is a second colourway, chosen from two swatches under the person's name and remembered. Designed (this session).


## 4. The shared sequences

The 58 flows are not 58 journeys. The redline cases are one journey with four forks: where the document comes from, whether it can be read, how many there are and how they pair, and what the playbook is. Everything below is written once and referred to by its code (R1, D1 and so on) in section 5.


### R1. One document against one playbook (the base)


Columns: Step · What happens · How it asks
- 0 · Gather. The document arrives by + (any of the seven sources), by being in the thread, or as a link. The playbook arrives by @, by + when it is a file, or by being named in the sentence. · Gate and confirmations (section 2)
- 0a · If the playbook is not named: "Which playbook should I read it against?" The first option is the best guess ("It reads like a SaaS subscription agreement, so that is first"), then the other three, each with its own one-line description. · One at a time, no pager
- 1 · Read, and say so. The work log reads the agreement "definitions first, because the later clauses turn on them" and looks up what we hold on the counterparty. · Said
- 2 · History, only if the file holds earlier agreements. If we served notice of non-renewal: "We served notice of non-renewal on Alpen Bank AG in 2025" with Hold our full position (read it as a new counterparty on their paper and concede nothing on reputation) or Tell me what changed first (I stop and show what this draft does differently from the one we did not renew). Otherwise: "We have signed with Kestrel Freight Ltd before" with Hold the playbook line anyway or Keep it consistent with what they already have (where this matches something already signed with them, leave it, and say so). · One at a time, pager
- 3 · "Whose paper is this?" Theirs (a clause the playbook wants and this lacks was never offered) or Ours (our template come back marked up; what is missing was taken out). It decides whether an absent clause is an ask or a restoration. · One at a time, pager
- 4 · "Are we the Provider?" (or Processor, Buyer) Yes (the playbook reads the way it is written) or No, the Customer. No stops the run: "Then I have stopped here. The playbook is written from the Provider's end: read from the Customer's, every position in it inverts, and what it calls a red line is the thing we would be asking for. Nothing has been drafted." A card offers Start again, with nothing kept. Skipped when the playbook binds both ways. · One at a time, pager
- 5 · "Which position should I draft to?" Our starting position (every missing clause drafted up to it: the longest redline and the strongest opening), Our fallback (only what sits below it, to the fallback wording), Our red line (only what we cannot sign at all, to the least that clears it). Skipped when the ladder has one rung. · One at a time, pager
- 6 · The reading. "Matched each position to the clause that answers it, on what the clause does rather than on its heading." If every position has one clause by name, one line says so. Otherwise one question for each position in doubt: "Is 2. Subprocessors the clause that answers sub-processors?" (with a pager, when a spreadsheet or document is the playbook) or "Which clause answers fees and payment?" (when two clauses answer one position). Always one at a time, however many doubts there are. Each is a question card (9.1) answered with one key: option 1 is the agent's best guess, marked recommended, with no quote and no reason under it; option 2 is "A different clause", which opens the contract's own clause list; the last is "Nothing here covers it". Doubts are asked in the order the clauses appear in the document. Once the reading is finished the number of doubts is known, so the card shows the pager "n of m" with the Previous and Next arrows and the ← and → keys of the reference design, and the person can go back and change an earlier answer. An answer given once is reused for the same pairing later in a batch, and the redline itself carries no extra text about it. Never a list. · Quiet path, or one question per position in doubt
- 7 · Doubts, one card each. "Which clause answers fees and payment?" when two clauses answer one position: one option per clause ("3. Fees and Payment governs", "13. Most Favored Customer governs") and Read them together. "About 1. Definitions" when the definitions narrow a term the rungs turn on: Read them first or Carry on without it. "About 7. Limitation of Liability" when a clause defers to another document: Wait for the SOW or Carry on without it. · One at a time, no pager
- 8 · Ripples, one card each. "10. Indemnification moves with this" because it is written subject to clauses being changed: Conform it to the change or Leave it and flag it. · One at a time, no pager
- 9 · Draft. "Put each one where it sits: at our position, within what we accept, or below it. 9 below, 1 above, 1 left alone." Only what cannot be signed is drafted. Two documents result: the redlined agreement and the issues list, plus the follow-on pills. · Said

A clause that is better than our position is left alone and said to be. Commercial terms (price, dates, volumes) are not legal's to move and are never redlined.


### R2. A batch: several documents, several playbooks


Columns: Step · What happens · How it asks
- 1 · Pairing. One redline per document against the playbook on its row. If the pairing is plain, or the message says which goes with which, it is said. If something is left to settle, the list card "Which playbook for which document" opens: "4 documents and 2 playbooks. One redline per document, against the playbook on its row. Untick a document to leave it out, or change the playbook it is read against. Nothing runs until you apply it." · List card, only when needed
- 2 · "Which position should I draft to?" The negotiation question, asked once and applied to every document. · Once for the batch
- 3 · "How should I work through them?" All at once (one mapping covers every document; approve it and every redline is drafted) or One at a time (a mapping, then its redline, then the next, so what you learn on the first helps on the second). Asked only when there are two or more. · Once for the batch
- 4 · The reading, per document. Never skipped for a batch: it is the one approval everything else is built on. Questions are titled with the document ("Orion Logistics Master Services Agreement · Which clause answers fees and payment?") and carry a pager when the number is known (1 of 3, 2 of 3, 3 of 3). · Once per document
- 5 · Whose paper is read from each document, shown on its row with the reason, one tap to correct. It is not asked once for the batch. · Said, per document

A batch is not the single journey run several times: three documents would mean fifteen questions to get four redlines. Anything a single document cannot settle is asked, for that document only and with its name on the question, and is never guessed or left as a note in its line for the person to find afterwards. The other documents carry on while the question waits.

What is said once, together, before any question (R2 inputs that cannot be read):

- Not ours to mark up (an invoice; an agreement between two other parties): named, left out, and yours to put back by ticking it.
- Locked: named, then its password is asked for on its own card (flow 59). If it is not given, the file is handed back and the rest runs.
- A scan or photograph: read as far as it can be, with the confidence said. It ends in an issues memo, not a redline, because tracked changes cannot honestly go into an image. A Word version gets the real thing.
- An archive or folder: opened and counted, never run blind. "Run the 10 I can read?" with All 10 or Only the 1 I attached.

### R3. A document standing in for the playbook (the yardstick)

The first question is about the job, because the same two files can be two different jobs: "Are these two versions of the same agreement?" with Yes, show me what changed (R4) or No, the older one is the position. Which document is the yardstick is asked, never guessed, when both are agreements and the sentence does not say.

On No: it says "Measuring against the signed agreement; your message names it, and it is the only signed one here. The other is the draft I mark up" and "Holding 10 clauses as our position." Then:

- "“Fees and payment” is answered twice in the signed agreement. Which one am I holding as our position?" One card for each topic answered twice; the options are the two clauses' own wording. A yardstick can have one rung per thing.
- The setup run, without the position question (one rung means three answers that mean the same): Whose paper [1 of 2], Are we the Provider? [2 of 2].
- Doubts and ripples as R1. Every finding is phrased as a difference from what we signed, not as a breach.
- Not every clause in a signed agreement is a position worth holding (notices are furniture, the liability cap is the deal), so it proposes which to hold and the person turns the rest off.
Offered afterwards, once, as a button: Keep this as a playbook.


### R4. Two versions of the same agreement (comparison)

A comparison, not a redline: what moved between the two, including what is gone from the newer one. No playbook, no mapping, no whose-paper, no posture, and nothing is judged. The card states both outcomes: Yes, show me what changed ("a comparison: what moved between the two, and nothing judged") and No, the older one is the position ("a redline: the newer one marked up against what the older one says").


### R5. Cumulative passes

After a first redline the person says "Now check it against the Professional services / SOW playbook", then "…the Data processing addendum playbook". Each pass builds on the previous redlined version, which becomes the new operational text, without anything having to be accepted (D3; D5 is replaced). Playbooks given together still give separate redlines (D2).

If the new ladder wants a clause the last pass already rewrote, a card asks, because that change is now part of the text and the person may have relied on it: "7. Limitation of Liability was already rewritten for the SaaS subscription agreement playbook." with Keep the SaaS wording, Take the SOW wording, or Leave it as it is. The editor needs no acceptance to carry a redline forward: the previous redlined version is already the text the next playbook reads.

A later change is raised even though nothing was accepted. Someone running playbooks one after another will often not have accepted the last one's changes, and that is allowed: the previous redlined version is the new text. The agent reads it as it stands, and raises that a change from the new playbook might affect any earlier change, before it is drafted, accepted or not. A change can affect an earlier one in three ways:

- The new playbook would rewrite a clause the last analysis already rewrote (the card above).
- It would change a clause that a change from the last analysis depends on or was conformed to, so that the two no longer read together.
- It would undo something the last analysis left alone on purpose.
One card per effect, with the same three ways out (keep what is there, take the new wording, leave the clause as the counterparty drafted it), and nothing is applied until the person answers. Confirmed 2 December. The prototype raises only the first kind, and raises it whether or not anything was accepted.


### R6. One document, several playbooks at once (collisions)

One redline per playbook (D2). Where two playbooks would rewrite the same clause, one card per collision, before anything is drafted: "Two playbooks would rewrite 9. Limitation of Liability. Which wording goes in?" with one option per playbook ("its wording goes in; the others leave this clause as it is") and Leave it as it is (neither is drafted; the clause is noted in both and you decide later). A collision is between ladders, never within one: one ladder wanting two clauses changed is ordinary work.


### D1. Draft from a template

Redlining produces an opinion, and a wrong opinion is arguable. Drafting produces a document, and a wrong document looks exactly like a right one. That asymmetry is the whole of this sequence.

- Source. A template from the shelf, uploaded, on SharePoint, on an email, or posted in Teams. Same connector gate and two confirmations as redlining. A document in a folder called Templates is not a template until somebody has said which parts change per deal.
- Read and fill, out loud. "Read the Mutual NDA template · 7 fields." "Looked up what we have on Northwind Traders · address on file." "Filled what the record answers · 5 of 7." The count and the sources are said, because a person who cannot see what was filled has to check all seven.
- Three kinds of field:

Columns: Kind · Where it comes from · Asked?
- Ours and the same every time (governing law, our entity, our signatory) · Us · Never
- On file (their name, registered address, what we signed before) · The repository · Never. It is said.
- About this deal (term, fee, purpose, cap) · Nowhere · Asked, one field per card

- One card per field, each with a recommendation, where it came from, what it costs to be wrong, and a way out. Example: "Purpose?" "Like ‘evaluating a commercial partnership’. Nothing in the record answers this one, so it is yours to say." with the suggestion ("the usual wording for early talks") and Leave it blank ("It stays marked in the draft. A plausible value here is worse than an obvious gap, because the gap gets filled."). Recommendations come from, in this order: what we agreed with these people before (strongest, it survived a negotiation), what our ladder says, what the field usually says (weakest, and labelled so).
- The draft, with the hand-over a junior would give: not what it did but what I would put in front of you, three lines at most (what is still open, the agreement worth being consistent with, where the numbers came from).
- Read against our own ladder before it goes out. It changes nothing; it names where a value that came from outside sits below our position, and reads numbers written as words ("two years" against a three-year position).
- The line that ends every drafting turn: "Nothing is sent, and nothing is signed."

### D2. Draft from a file of values, an email attachment, or a sentence

The values exist; what does not exist is the certainty that their word for a thing is our word for it. Their "Contract value" could be our annual fee or the whole committed term. So the pairing is shown and agreed first, as the list card "What in the file answers what", saying three things: what paired and to which field (anything matched on meaning marked as such), what the file holds that we have no field for (deal owner, opportunity id, sometimes the sign that we are drafting the wrong document), and what the template needs that the file does not answer. The remainder is asked one field at a time as in D1.

A sentence is not a cell. Values written in the body of an email carry the sentence they came from, shown beside them, and a hedge in that sentence ("Term should be about 24 months I think") marks the value as a proposal, not a number. The lawyer checks whether the salesperson meant it.


### D3. Make a template

From, in order of strength: several signed agreements of one kind (what they all say is the template; what differs is a field; needs three or four), a playbook (every clause at our starting position, the fallback kept beside it as an alternative), one document (fields are a guess, and it says so). Nothing attached is a refusal: it asks what to build from, because a template from house style looks exactly like one built from fifty signed agreements. One list card, "What becomes a field", whose body reads "Fixed text is carried word for word and never asked about; a field is left blank and filled per deal. Untick anything the template should leave out, or change what it is. Everything drafted from this inherits the split." Each row shows the passage being judged, not just its heading, and is read as one of four things:


Columns: Our word · What happens to it · The cost of getting it wrong
- Fixed text · Carried word for word, never asked about · If it should be a field, the first draft carries the last deal's counterparty and numbers and looks finished
- A field · Left blank and asked each time, or filled from the record · If it should be fixed, every drafter is asked a question with one right answer
- An alternative · Kept beside the clause, swapped in for deals that need it · It is where a playbook's fallback wording lives
- Left out · Not carried at all · For the parts of somebody else's document about their deal

The result is a draft, usable by its maker and by anyone the chat is shared with as an editor or contributor, until a person presses Publish for everyone.


### D4. Translate a template

Nothing is asked when the template and the language are named. If not, two cards in order: "Which template should I translate?" then "Into which language?" (German, French, Spanish, Dutch). The work log reads the template, works out what a translation must leave alone (defined terms, the names on the register, the governing law, anything standing in for a value filled per deal), translates, and says what it left as written. The document states plainly: "A translation is not a legal equivalent. This one is for reading, not for signing: before it goes out, a lawyer qualified in that language has to read it against the English." The prototype holds real translations of only some clauses and reports the rest as not translated rather than guess.


### W. Starting from a request

The other journeys start from a document; these start from a piece of work with a counterparty, a history, documents and somebody waiting. They share one spine: read the record, say what it holds, and never write to it without a press. A request's state lives in documents, emails, a Slack thread and somebody's memory, and what the agent adds is reading all of them at once and saying which said what.

- Status ("Where a request stands"): reads the request and everything it touches, sorts state from activity, and ends with what this does not know (anything said on a call, anything in a system not connected). Offered As a document.
- Update: shown before it is written, because others see it. The only card: "Change one field on RQ-1047?" "Due: 01/12/2026 → 06/12/2026. It is a shared record, so this is the one thing here that other people will see without being told." Yes, change them (written now, and said in the activity of the request )  or Leave it (nothing is written).
- The day: reads open requests, channels and chats for anything being asked of you like mentions, wherever the user is an admin, what you sent that nobody answered, and orders them by what goes wrong if nobody touches it today, not by date. 
- Negotiation help: points, each with what it rests on. Three kinds of backing, not equal: our ladder (what we said before this deal), what we have signed (strongest, it already survived a negotiation) and what they have done (the only one that predicts what happens next). It will not say our red line out loud as a threat, will not invent a precedent, and will not tell anybody what their deal is worth. It ends by saying that if they will not move at all, the question is no longer drafting but whether we sign, which belongs to whoever has the deal in front of them.
- Summary of every open request: grouped by what somebody senior would act on, four states, and an offered note that sends it.

### N. Writing the note

It drafts, it never sends. The note has no recipient and nothing in it says where our fallback sits.


Columns: Case · What it does
- The request is named ("RQ-1047") · Uses it. Says "you named RQ-1047".
- A counterparty with one open request · Uses it and says so.
- A counterparty with several · Asks among theirs: "Which of the N open with Acme?"
- A counterparty with none · Writes from the file and says there is no request behind it.
- Neither · Asks: "Which request is the note about?" with up to four requests, each showing counterparty and type.

- Tone is observable or it is flattery. It reads the person's last five sent notes for habits rather than content. Each habit says how often it holds and where it was seen ("Name how many points there are · 4 of 5 notes"), and can be turned off. These are said, not asked.
- Structure is a negotiating choice. The sequence is shown before a word is drafted (one line of thanks; what is attached and how much moved; the substantive points worst first; what we can live with, placed after the asks so it reads as a trade; the offer of a call).
- A correction said in passing is kept: "no call this time" produces "I have left out offer a call when there is more than one point, as you said" and is remembered.
- How the other firm negotiates is used in the letter and never said in it ("you always push on liability" costs more than it buys). Every trait names where it was seen. One thread is an anecdote and is named as one: for a firm with a single round (Alpen Bank) it says it has one round, not a pattern.

### O. Out of the same analysis

After a redline, Make something else from this offers eleven outputs, each a different reader of the same analysis: an issues list, a memo, a deck, a covering email, a negotiation map, an email carrying the last three rounds, the map as an internal email, what has to happen next, JSON, the memo as PDF and as Markdown. Outward-facing notes contain none of our playbook; internal ones may say our positions. Designed (this session).


## 5. The 58 flows

Each row gives what the person does (the actual prompt, with what they attach), the questions in the order they are asked, and what comes out. Setup run means the pager questions of R1: History (only if on file), Which side (only if the playbook is one-sided; it also settles whose paper this is) and Which position (only if the ladder has three rungs). Doubts and ripples are the unpaged cards at the end of R1. Question text is quoted as the prototype shows it; names and counts are sample data.


### 5.1 Redline journeys (21)


Columns: # · Flow · What the user does · Questions, in order · Result
- 1 · 1 · Playbook + a file from this laptop · Attaches Northwind Master Services Agreement.docx from the device and writes "Mark up the Northwind MSA against SaaS subscription agreement". R1. · Whose paper [1 of 3] → Are we the Provider? [2 of 3] → Which position [3 of 3] → Which clause answers fees and payment? → About 1. Definitions → 10. Indemnification moves with this. 6 cards. · Redlined MSA and issues list; pills Add this to a request, Make something else from this
- 2 · 2 · …a file from the repository · Picks Alpen Bank Master Services Agreement from the Repository. R1. · We served notice of non-renewal on Alpen Bank AG in 2025 [1 of 4] → paper [2 of 4] → side [3 of 4] → position [4 of 4] → the three R1 doubts and ripples. 7 cards. The history card exists because the file holds a notice of non-renewal. · Redlined and issues
- 3 · 3 · …a file from SharePoint · Picks Vantage — Reseller Agreement.docx from SharePoint, against Professional services / SOW. SharePoint is connected in the seed, so it simply opens. R1. · History (non-renewal, 2026) [1 of 4] → paper → side → position → About 7. Limitation of Liability (Wait for the SOW / Carry on without it). 5 cards. · Redlined
- 4 · 3b · …a Google Drive link · Pastes a Drive link to the same agreement. · Connector gate first ("I have read nothing and assumed nothing"), then Connect, then it resumes with the same 5 cards as flow 3. · Redlined
- 5 · 4 · …something you made in an earlier chat · Names the Kestrel Renewal — Position Brief artifact from the thread and asks to check it against Professional services / SOW. It is read as our own draft, because it is, and says so. · We have signed with Kestrel Freight Ltd before [1 of 4] → paper [2 of 4] → Are we the Buyer? [3 of 4] → position [4 of 4]. 4 cards. · Redlined brief
- 6 · 5 · A playbook that is itself a spreadsheet · Attaches Harbor Retail — DPA.docx and Our DPA positions.xlsx: "Mark up the Harbor Retail DPA against the positions in the attached spreadsheet". · Paper [1 of 3] → Are we the Processor? [2 of 3] → position [3 of 3] → the reading, one card per position: "Is 2. Subprocessors the clause that answers sub-processors?" [1 of 3] → breach notification [2 of 3] → audits and inspections [3 of 3]. Options: Yes, that is the one / each other clause instead / Nothing in the document answers it. 6 cards. Columns are read, then agreed, before anything is paired. · Redlined; extra pill Keep this as a playbook (offered once)
- 7 · 5b · A playbook written as a document · Attaches the DPA and Negotiation guidelines — data processing.docx: "…against the guidelines in the attached document". · "Is ‘Negotiation guidelines’ the playbook or the document?" (The playbook / The document), asked once because both are Word files → paper [1 of 3] → side [2 of 3] → position [3 of 3] → reading [1 of 3] to [3 of 3]. 7 cards. Rules are read out of prose; hedges and gaps are named. · Redlined; Keep this as a playbook
- 8 · 6 · Several documents, several playbooks · Attaches the Orion MSA, the Apex Analytics Mutual NDA and the Harbor Retail DPA, tags three playbooks: "Mark up the three attached against the right playbook for each". R2. · Which position should I draft to? (once) → How should I work through them? (All at once / One at a time) → per-document doubts ("Orion Logistics … · Which clause answers fees and payment?"). 3 cards. The pairing is said, not asked, because it is unambiguous. · One redline per document (three), each with its own pills
- 9 · 6b · You say which goes with which · Same files: "Run Apex against the NDA playbook, Harbor Retail against the DPA one, and leave Orion for now". · Position (once) → How should I work through them? 2 cards. The direction in the message wins, so there is no pairing surface, and Orion is left out as told. · Two redlines
- 10 · 6c · Several documents, one playbook · Attaches three NDAs: "Mark up all three NDAs against Mutual NDA". · Position (once) → How. 2 cards. No pairing question: one ladder over all of them, then worst first. · Three redlines, worst first
- 11 · 6d · One of them is not ours to mark up · Attaches the Orion MSA, Invoice 10482 — Northwind.pdf, Vantage ↔ Lumen Reseller Agreement.docx and Northwind MSA (signed 2024).pdf: "Mark up whichever of the attached are ours to mark up". · The list card "Which playbook for which document" (4 rows, 3 under Mapping required, button Run 1 document) → position → clause doubts. 3 cards. The invoice (not an agreement), the agreement between two other parties and the one already signed are each named, left out with the reason, and yours to put back by ticking. · One redline (Orion) and a line saying why the others are out
- 12 · 7 · A folder, an archive, a locked file · Attaches Q4 counterparty pack.zip, a scan and a locked PDF, with four playbooks: "Open the attached pack and mark up what is inside it". · One message says it all: the archive holds 9 documents and nothing has run yet; the locked file is handed back (the prototype does not ask for its password; flow 59 specifies that it should); the scans end in a memo. Then "Run the 10 I can read?" (All 10 / Only the 1 I attached) → list card Which playbook for which document (10 documents, 4 playbooks, Run 6 documents) → position → How → per-document reading [1 of 2], [2 of 2]. · Four redlines, two issues memos for the scans, and a ranked summary ("4 we cannot sign, 10 below our position…")
- 13 · 8 · One document, then another playbook, then another · Three turns: the first redline; then "Now check it against the Professional services / SOW playbook"; then "…the Data processing addendum playbook". R5. · Pass 1: the full 7 cards of flow 2. Pass 2: history → paper → side → position → About 7. Limitation of Liability → "7. Limitation of Liability was already rewritten for the SaaS subscription agreement playbook" (Keep the SaaS wording / Take the SOW wording / Leave it as it is). Pass 3: history → paper → Are we the Processor? → position. 17 cards over three passes. · Cumulative redline. Open: each pass re-asks the setup run.
- 14 · 9 · One document against several playbooks at once · "Mark up the Alpen Bank MSA against SaaS subscription agreement and Professional services / SOW". R6. · Position (once) → How → per-document doubt → "Two playbooks would rewrite 9. Limitation of Liability. Which wording goes in?" (one option per playbook, or Leave it as it is). 4 cards. · Two redlines of one document
- 15 · 12 · Two versions of the same agreement · Attaches Acme Corporation MSA v2 and v3 (their markup): "What changed between v2 and the markup they sent". R4. · "Are these two versions of the same agreement?" (Yes, show me what changed / No, the older one is the position). 1 card. · A comparison document; nothing judged
- 16 · 13 · A draft somebody posted in Slack · Tags the Slack channel #contracts: "Redline the one in #contracts against our playbook". · Slack gate → Is #contracts the right place to look? → Which document in #contracts? (their markup / our draft) → Which playbook should I read it against? → history [1 of 4] → paper → side → position → 3 doubts and ripples. 10 cards. · Redlined
- 17 · 13b · A draft another attorney sent you directly · Tags a Slack DM with Dana Whitfield: "Redline the one Dana sent me against our playbook". · Slack gate → Look in your chat with Dana Whitfield? → Which one of Dana’s? → playbook → the same setup and doubts as 13. 10 cards. Only the document pointed at is read, and that is said first. · Redlined
- 18 · 10 · A document out of an email · Tags an email thread: "Mark up the NDA on the attached email against Mutual NDA". · Outlook gate → Is that the right email thread? → Use “Birch Labs — Mutual NDA.docx” from that thread with Birch Labs? (Yes, that one / No — I will attach it) → history [1 of 3] → paper [2 of 3] → position [3 of 3] (no side question: an NDA binds both ways). 5 cards. · Redlined
- 19 · 11 · Their draft against the one we signed · Attaches the draft and Acme Corporation MSA (signed 2024).pdf: "Mark up the attached draft against the one we signed". R3. · Are these two versions of the same agreement? (answered No, the older one is the position) → Fees and payment is answered twice in the signed agreement. Which one am I holding as our position? → paper [1 of 2] → side [2 of 2] → 3 doubts and ripples. 7 cards. No position question. · Redlined draft; Keep this as a playbook
- 20 · 11c · Two SharePoint links, no playbook · Attaches two SharePoint links, draft and signed. SharePoint is connected, so no gate. · As flow 19. 7 cards. · Redlined draft
- 21 · 11b · Three drafts against the one we signed · Attaches three drafts and the signed agreement. · “Fees and payment” is answered twice… Which one am I holding as our position? → position (once) → How → per-draft reading [1 of 3], [2 of 3], [3 of 3]. 6 cards. · Three redlines, worst first ("9 clauses differ from what we signed" each)


### 5.2 Templates and drafting (15)

In every drafting flow the work log first says what it read and filled ("Read the Mutual NDA template · 7 fields", "Looked up what we have on Northwind Traders · address on file", "Filled what the record answers · 5 of 7"). Only fields about this deal are asked, one card each, with a recommendation and Leave it blank.


Columns: # · Flow · What the user does · Questions, in order · Result
- 22 · Draft from one of our templates · "Draft a mutual NDA for Northwind Ltd". D1. · Purpose? → Confidentiality period? (the ladder's own wording, three years, five years, Leave it blank). 2 cards. Five of seven fields were already answered. · Northwind Traders — Mutual NDA, with the hand-over note and the check against our ladder; pills Add this to a request, An email to send it with
- 23 · Draft when the template is not named · "Draft an agreement for Birch Labs Inc." · Which of our templates should this start from? (Master Subscription Agreement — Enterprise / Mutual NDA / One-way NDA / Order Form), then the field cards of whichever was chosen. Choosing the first gives 30 cards, one at a time with no pager; choosing Mutual NDA gives 2. · The drafted agreement. Prototype defect, see section 7: the 30-card run and wrong suggestions.
- 24 · Draft from a template somebody uploaded · Attaches Mutual NDA — firm precedent.docx: "Draft an NDA for Birch Labs Inc. from the attached template". D1 with the door in front of it: read the file, agree what changes per deal, then draft. · Purpose? → Confidentiality period? 2 cards. · Draft from the firm's precedent; extra pill Keep this as a template, pressed, never assumed
- 25 · Draft from a template on SharePoint · Attaches a SharePoint link to Mutual NDA.docx: "…from the template on SharePoint". SharePoint is connected, so it opens. · Purpose? → Confidentiality period? 2 cards. · Draft; Keep this as a template
- 26 · Draft from a template attached to an email · Tags an email thread (Our standard NDA — template attached): "Draft an NDA for Apex Analytics from the template on the attached email". · Outlook gate → Is that the right email thread? → Use “Mutual NDA — firm precedent.docx” from that thread with outside counsel? → Counterparty address? (not on file for Apex) → Purpose? → Confidentiality period? 5 cards. · Draft; Keep this as a template
- 27 · Draft with the values in a spreadsheet · Attaches Northwind — deal sheet.xlsx: "Draft a mutual NDA for Northwind with the values in the attached sheet". D2. · One list card, "What in the file answers what": 9 values, 5 matched, Mapping required 4 (Contract value, Term, Deal owner, Opportunity ID), button Use 5 values. 1 card. Nothing else is asked: 5 from the sheet plus 2 of ours fill all 7. · Northwind Traders — Mutual NDA with each value underlined by source
- 28 · Draft with values that came by email · Tags the thread Re: Northwind — deal sheet attached. · Outlook gate → Is that the right email thread? → Use “Northwind — deal sheet.xlsx” from that thread with the deal desk? → the same list card as flow 27. 3 cards. · As flow 27
- 29 · Draft from the details a sales person emailed · Tags the thread Re: Northwind — details for the NDA: "…from the details sales sent in the attached email". · Outlook gate → Is that the right email thread? → Use the details written in that message? (an attachment and the body are read differently) → list card (7 values, 3 Mapping required, Use 4 values; each carries the sentence it came from; a hedge makes it a proposal) → Purpose? → Confidentiality period? 5 cards. · Draft
- 30 · Draft from a template posted in Teams · Tags the Teams channel #deal-desk: "Draft an NDA for Birch Labs from the template in #deal-desk". · Teams gate → Is #deal-desk the right place to look? → Use “Mutual NDA — firm precedent.docx” from #deal-desk? → Purpose? → Confidentiality period? 4 cards. · Draft
- 31 · An email to send the drafted document with · Same prompt as flow 22; the email is the An email to send it with pill that follows. · Flow 22's 2 cards. The note then says what is still open and contains none of our playbook, has no recipient, and is not sent. · Draft and a covering note
- 32 · Make a template from our signed agreements · Attaches three signed MSAs: "Make a template for subscription agreements from these". D3. · One list card, "What becomes a field": 13 passages, read as fixed text / a field / an alternative / left out, button Use 13 passages. 1 card. What they all say is the template; what differs is a field. · A draft template; pills Publish for everyone, Open Templates
- 33 · Make a template from a playbook · Tags the Mutual NDA playbook: "Make a template for NDAs from our playbook". · List card, 21 passages, Use 21 passages. 1 card. Every clause at our starting position; the fallback kept beside it as an alternative. · A draft template; Publish for everyone
- 34 · Translate one of our templates · "Translate the Mutual NDA template into German". D4. · None. What stays in English and why is said. · Mutual NDA — German, with the not-a-legal-equivalent warning
- 35 · Translate a template somebody sent · Attaches Mutual NDA — firm precedent.docx: "Translate the attached template into French". · None. It reads the file first, then translates. · — French
- 36 · Translate, without saying which or into what · "I need one of our templates translated". · Which template should I translate? → Into which language? (German / French / Spanish / Dutch). 2 cards. · The chosen template in the chosen language


### 5.3 From a request (6)

These start from a ticket, not a document. They read the record, say what it holds and what it did not read, and write nothing without a press (W).


Columns: # · Flow · What the user does · Questions, in order · Result
- 37 · Redline the latest document on a ticket · "Fetch the latest document on RQ-1047 and redline it against our playbook". · The work log takes the newest document by its last version, not by the order they were attached, then Which playbook should I read it against? (best guess first: "It reads like a SaaS subscription agreement") → whose paper [1 of 3] → Are we the Provider? [2 of 3] → position [3 of 3] → 3 doubts and ripples. 7 cards. · Acme redline – MSA v3 — redlined. Filing it back as the next version is the pill Add this to a request, never automatic.
- 38 · Where a request stands · "What is the latest on RQ-1047?" · None. Reads RQ-1047 and everything it touches, sorts state from activity. Ends with what it does not know: anything said on a call and anything in a system not connected. · A summary written for somebody senior; pill As a document
- 39 · Update a request · "Update RQ-1047 — assign to Grace Coleman, due Friday, mark it urgent". · "Change one field on RQ-1047?" with Yes, change them (written now, and said in the thread) or Leave it (nothing is written). 1 card, shown before the write because others see it. Prototype oddity: the title says "one field" for a three-part instruction and the body shows only the due date. · The request updated; pill Open RQ-1047
- 40 · What I should be doing today · "What should I be doing today?" · None. Reads open requests, the channels and chats for anything being asked of you, and what you sent that nobody answered; orders them by what goes wrong if nobody touches it today, not by date. · The day as a page; pill As a dashboard
- 41 · Help me negotiate this · "Help me negotiate with Acme Corp — they are refusing to move on limitation of liability and want the cap at 12 months. What should I say?" · None. Reads what you are being pushed on, what we have signed with them, the rounds we have had with them. · Points, each with what it rests on (our ladder, what we signed, what they have done); never our red line as a threat, never an invented precedent, never what their deal is worth
- 42 · A summary of every open request · "Make a summary doc of all my open requests". · None. Reads every open request and groups them by what somebody senior would act on. · Open requests — where everything stands, four states, written to be read by somebody who will not open any of them; pill An email to send it with


### 5.4 Writing the note (5)

None of these sends. The note has no recipient. Habits are said, not asked, and each says where it was seen.


Columns: # · Flow · What the user does · Questions, in order · Result
- 43 · Redraft a note in my tone · "Help me redraft the email on RQ-1047 in my tone and the way I usually structure these, to send to the counterparty". N. · None. Reads RQ-1047, then the last five notes sent on matters like this, "for habits rather than for content". Shows five habits (short paragraphs with no preamble; name how many points; offer a call when there is more than one; we not I; no apology for turnaround), each with how often it holds, and the structure as a sequence. Any habit can be turned off. · Acme Corp — Review Acme’s redline of our MSA, an email, with nothing sent
- 44 · A note when the request is not named · "Draft an email to the counterparty following my usual structure". · "Which request is the note about?" (up to four requests, each with counterparty and type). 1 card. Asked because neither a request nor a counterparty was named. · A note on the chosen request
- 45 · Correcting the agent’s memory of you · "Redraft the email on RQ-1047 in my tone, no call this time". · None. The correction is said back and kept: "I have left out offer a call when there is more than one point, as you said." · The redrafted note, and the memory updated for next time
- 46 · A note written for how that firm negotiates · "Draft the email on RQ-1047 in my tone and the way Acme usually negotiates". · None. Uses what we hold of how the other side behaves (comes back on liability every round, answers point by point, settles faster on a call), each with where it was seen. It shapes the letter and is never said in it. · A note; the habits stay out of it
- 47 · A firm we have one round with · "Draft an email to Alpen Bank in my tone". · None. The counterparty is named, so no request is asked for; it writes from the file. One thread is an anecdote and is named as one. · A note that says it has one round, not a pattern


### 5.5 Out of the same analysis (11)

In the product these are the eleven choices behind Make something else from this, offered after a redline; each is a different reader of one analysis, and each is a button the person presses. In the prototype's menu, every one of them first re-runs flow 2's complete redline (7 cards: history [1 of 4], paper, side, position, then the three doubts and ripples) and then produces its output. The questions are therefore the same for all eleven, and only the output differs.


Columns: # · Flow · For whom · What it produces · Rule
- 48 · An issues list from the analysis · A deal lead who reads the table instead of the contract · … — issues · Read worst first
- 49 · A memo from the analysis · Whoever has to approve something · … — issues memo, one page
- 50 · A deck from the analysis · The call where nobody will open the contract · … — where it stands
- 51 · An email to send the redline with · The counterparty · … — covering note · A draft with none of our playbook in it; no recipient; not sent
- 52 · A negotiation map from the analysis · Our side · … — what to hold, what to trade · What to hold, what to trade, what moves with what
- 53 · An email written from the last three rounds · The counterparty · … — covering note, with the history · What they signed before is used without being recited
- 54 · The map as an email to the deal team · Our own team · … — before the call · Internal, so this one may say our positions
- 55 · What has to happen next · Whoever owns the route to signature · … — what has to happen next · The route to a signature, and who has to say yes
- 56 · The findings as JSON · A system rather than a person · … — findings.json
- 57 · The memo as a PDF · As 49 · … — issues memo (PDF) · Same words, another file
- 58 · The memo as Markdown · As 49 · … — issues memo (markdown) · Same words, another file

All eleven leave the redlined agreement and the follow-on pills in place.


### 5.6 A new flow, specified and not built (1)

Added on 2 December. The prototype does not do this. Today it names a locked file and hands it back without asking for its password (flow 12). This flow replaces that. Designed (new, 2 December).


Columns: # · Flow · What the user does · Questions, in order · Result
- 59 · A locked file: its password is asked for · Attaches Alpen Bank — MSA (locked).pdf and tags a playbook: "Mark up the Alpen Bank MSA against SaaS subscription agreement". R1, with an unlock step in front of it. · The work log says once what it can and cannot read, together with any other blocked file. Then one card per locked file, in the order attached, with a pager when there is more than one ("1 of 2"): "Alpen Bank — MSA (locked).pdf needs its password". Body: "It is used once to open the file and is not kept." A masked password field and three options: Unlock it (opens it, and the run goes on as R1), Leave it out (named and handed back, the rest runs), I will unlock it and add it again. A wrong password: "That password did not open it. Try again?" After three tries the file is handed back. 1 card for one locked file. · The unlocked agreement is redlined as R1. The thread shows ✓ Alpen Bank — MSA (locked).pdf unlocked, never the password.

How the password is handled (this is the whole of what makes asking safe):

- It never enters the conversation. The field is masked and sits outside the message list. The thread, the transcript, the model and the work log never see it, and the receipt says unlocked, never the value.
- It is used once and held in memory only. Not saved in the thread, the repository or a request, and cleared as soon as the file is open. There is no "remember this".
- One card per file, one at a time, because each file has its own password, so it is not a list. The pager appears because the number of locked files is known in advance (section 2).
- Three attempts, then the file is handed back and the run continues without it.
- A file inside an archive that turns out to be locked asks the same way, after the archive has been opened and counted.
- The unlocked copy is not written back anywhere without a person pressing something (D4).

## 6. What the agent must never do

Written as prominently as the steps: an agent that knows what it must not do fails safely, and one that only knows what to do fails confidently, which in drafting means a document somebody signs.

Writing and sending

- Never write, tag, save, file, send, sign or publish anything without a person pressing it. This includes saving a redline back to SharePoint or the repository, tagging a request, and updating a record.
- Never send a note. Never put a recipient on one.
- Never publish a template or make one live for other people.
Values and wording

- Never invent a value. Never round one, infer it from what a field usually says, or carry the last deal's number.
- Never present a draft from a thin source as if it were from a strong one. Where the template came from is part of what the draft is.
- Never paste fallback_language verbatim: it must inherit their defined terms, numbering and drafting conventions.
- Never patch a clause. Replace it whole, with their marks still legible inside it.
- Never redline a commercial term (price, dates, volumes). That is not legal's to move.
- Never make a term worse that was already better than our position.
Reading

- Never read a clause for a rung. Read the whole document for every rung.
- Never silently choose a playbook, a side, or whose paper it is. Say it and make it correctable.
- Never draft from a document it has not been allowed to read. A link it cannot open is an address, not a template.
- Never show, store or log a password, and never ask for one anywhere but the unlock card.
- Never accept a change for the person.
- Never grade a departure from a signed agreement as acceptable: it has one rung.
What it says

- Never say our red line out loud as a threat, invent a precedent, or tell anybody what their deal is worth.
- Never put our playbook in a note that goes to the other side. Internal notes may.
- Never say to the other side what we have observed about how they negotiate.
- Never present a pattern from one thread. Name it as one.
When unsure: leave it blank and mark it.


## 7. Open decisions, prototype defects, and what this did not check


### Open decisions

Each has a recommendation so none stops the work. The first eight come from the design notes; the rest were found by running the flows.


Columns: # · Decision · Recommendation
- 1 · Scans and photographs. Must a scan still end in something redline-shaped? · Read it, say the confidence, produce an issues memo, offer "turn this into a Word file first" as the route to a real redline. This is what the prototype does.
- 2 · Locked files. · Ask for the password on its own card, use it once and never keep it; hand the file back if it is not given. Reversed on 2 December from "never ask"; the card is flow 59.
- 3 · Which mailbox, and who picks the attachment (flow 18). Does the agent find the document in a named thread, or does the person point at the message? · Two confirmations: the thread, then the document. This is what the prototype does.
- 4 · A playbook that arrived as a spreadsheet or document. · Use it for this run, and offer once afterwards, as a button, to add it to Playbooks (D4). Prototype does this.
- 5 · How many is too many. Where does a batch stop being a turn in a conversation? Ten documents, fifty? · Past a limit it becomes a piece of work with a progress line and a notification. The limit is unset.
- 6 · Who may redline what. Any document, or only those the person can already open? · Only those they can open. It matters most for the repository.
- 7 · What the thread keeps. A file dropped in from a laptop: is it held after the conversation, and for how long? · A privacy door; needs the PM.
- 8 · Per-clause directions. "Use the NDA playbook for confidentiality and the DPA one for data" is a per-clause instruction. · First version: one direction per document.
- 9 · Cumulative passes re-ask the setup run. In flow 13 each pass re-asks history, paper, side and position (17 cards over three passes), though none of the answers about the document can have changed. · Carry paper and side forward; ask the position again only if the person wants a different one.
- 10 · Long field runs. Flow 23 asks 30 field cards one at a time with no pager. · Past about six fields, ask them as one list card (as the values card does), or ask only those the template marks required.
- 11 · Stop. The card has a stop (✕, Esc) and none of the 58 flows offers it. · Offer it wherever walking away leaves nothing half-done (the setup run, the gates).
- 12 · Pager rule. Shown only when the run is known in advance. · Confirm.
- 13 · All at once or one at a time is asked of every batch of two or more. Should there be a default, remembered per person? · Keep asking until we know which people choose.
- 14 · The eleven outputs re-run the full redline in the demo menu. · In the product they are only pills after a redline.
- 15 · Contrast. The artifact's faint text (#959595, 3.00:1 on white) and #F0F0F0 hover fail the repo's own 4.5:1 floor. They stay prototype-only. · A designer's decision.

Added on 2 December

- 16. A draft template shared through a chat. A chat shared with someone as an editor or contributor lets that person use the draft template. Recommendation: they can use it but not edit or publish it, a viewer cannot use it, and removing someone from the chat removes their use of the draft but not the documents already drafted from it.
- 17. The password card (flow 59). Which kinds of lock does it open (a password to open, versus a password to edit), and does the product keep a record of who unlocked what, without the password? Recommendation: open only, and yes, record who and when.

### Prototype defects (do not copy into the product)

- Flow 23: the 30-card run, and several suggestions are lifted from the wrong clause. Customer entity type? and Customer address? both suggest the same sentence about the lawfulness of data; Renewal price increase cap? suggests the renewal-term paragraph; General liability insurance? suggests the liability-cap paragraph; Security incident notice?, Data return window? and Data breach super-cap? all suggest the same data-processing sentence.
- Flow 39: the card says "Change one field" for an instruction that changes three, and its body shows only the due date.
- Flow 5 (Kestrel): it is read as our own draft and says so, yet "Whose paper is this?" is still asked.
- Gate wording: for a document in an email (flows 18 and 26) the gate says "in an email"; for values in an email (flows 28 and 29) it says "behind a link I cannot open yet". It should say the same thing in both.
- The connector gate is a thread message with a Connect button, not a question card, and Connect succeeds instantly with no sign-in window.
- Names, counts and clauses are sample data and must not become rules.

### What this did not check

- Branches I did not take. Each flow was walked on its first answer. Not re-run: the halt (No, the Customer), Tell me what changed first, Wait for the SOW, One at a time, Only the 1 I attached, and unticked rows on the list cards. They are described from the code and the design notes.
- There is no clause-mapping card in the redline. The reading is quiet, or asked as one question per position in doubt (confirmed in the code, not only the recordings). The list card is only for pairing a file to fields, documents to playbooks, and passages to fields.
- Timing. My recorder waited seven seconds for a card; two flows (rows 12 and 13, menu entries 7 and 8) needed longer and were walked by hand.
- The editor and Word file (D1). The prototype opens the redlined document in a panel with Export. I did not verify that tracked changes accept and reject one at a time, or that a real .docx leaves.
- Product-book alignment. Nothing here has been checked against prd/ or product-book.json; a rule becomes a book rule only through write-prd and a PM answer.

## 8. Design system (DS)

What every chat surface in this document is built from, so the product and the prototype stay one thing.

- One source. Colour, type, spacing, radius, shadow and motion values live in design/tokens.json. The product (app/src/clavia/tokens.css) and the prototype (prototype/src/tokens.css) are both generated from it by design/copy.mjs; nobody edits the generated files. Values only the prototype needs live in design/prototype-looks.json and never reach the product.
- The reference. The design artifact (claude.ai/artifact/SYVmFyaPkiyA6rx6aHhsKH) is the visual spec for the chat surfaces: question card, list card, work log, citations, field panel, document page. Where this PRD and the artifact disagree on a measurement, the artifact wins and the PRD is corrected; where the prototype goes beyond the artifact (a green rule for typed values, a live field count, a narrow-panel layout) the PRD says so.
- No raw colours. Surfaces use tokens, never hex values. Ink transparencies are made from a token (color-mix on the ink token), not typed in. A check counts raw colours and a PR may not add any.
- Meaning has fixed colours. Their file is blue, our standard is grey, a gap is amber; an insertion is green and a deletion a muted brick, never Word's blue or a warning red. The same meaning has the same colour on every surface.
- Looks. Midnight navy is a variant of the same system (the brand and rail tokens change, nothing else), switched by one class on the page.
- Icons. One sprite, referenced by name; a brand or source mark not in the sprite does not render, so a new mark is added to the sprite list first.
- Checks before merge. Contrast between text and surface, "same look" between product and prototype tokens, and the raw-colour count all pass in CI.
Designed (this session). Open: the typeface (the artifact uses Instrument Sans, the product tokens use Geist) and whether midnight navy ships to customers or stays a prototype look.


## 9. Component catalogue (for the build)

The pieces every flow in section 5 is made of. Each entry gives what it is for, its parts, what it needs, its states, how it is operated and where it is used. Measurements come from the reference design artifact; anything the prototype does beyond it is marked prototype. Where a flow row and this catalogue differ, this catalogue is the intended behaviour and the flow row is what the prototype does today.


### 9.1 Question card

- For: one decision the agent cannot make for itself. Docked above the composer, in front of the conversation.
- Parts: title (15/22, weight 500); optional one-sentence body saying why the answer matters; 2 to 9 option rows; pager and ✕ in the header when they apply.
- Option row: a 28px number key, a 14/20 label at weight 400, one line of consequence at 12.5/18, upright. The first option is the agent's best guess when it has one, and says so.
- Needs: title, body?, options[{label, consequence}], step/of? for the pager, canStop (default false), allowOther (the reference design adds a “Something else” row with Skip/Next; the prototype has none).
- States: open, answered (collapses to the receipt, 9.4), stopped (card removed, flow halts and says so).
- Operation: keys 1 to 9 answer; Previous/Next arrows and ←/→ move between questions when there is a pager, Next disabled until answered; ✕ closes it where canStop. Focus lands on the first option on open and returns to the composer on answer. Respect reduced motion.
- Rules: never asked when the answer can be read; never more than one open at once; asked in the order of section 2.
- Used by: every flow that asks anything (the setup run, doubts, ripples, template and field cards, “which playbook”).

### 9.2 List card (mapping card)

- For: deciding many rows at once when each row is small and the decisions are independent: what in the file answers what, which playbook for which document, what becomes of each item. Inline in the assistant message in the reference design; docked in the prototype.
- Parts: title; one body line with the two counts (“5 values in the sheet match a field in Mutual NDA. 4 more need a field before they can be used.”); head row with a select-all tick and two column names; rows of at least 38px (16px checkbox, “Name: value” at 13.5px, field picker with chevron); a “Mapping required N” group for unmatched rows, each with an amber info mark and tooltip; a pale footer band with one counting primary button, right-aligned and stuck to the bottom.
- Needs: rows[{label, value, target?, on}], targets[] plus “Not a field”, column names, primary label template (“Use N values”, “Run N documents”, “Use N passages”), reason text for unmatched rows.
- States: open; answered (receipt “✓ What in the file answers what · 5 values applied.”); button disabled at zero.
- Operation: ticking a row with no target opens its field menu first; picking a target ticks the row and moves it up; “Not a field” unticks it and drops it back under Mapping required; select-all ticks only rows that have a target and has no half-ticked state. The list scrolls inside the card, at most 460px or 52% of the window.
- Never used for: clause reading, which is always one question at a time (9.1).
- Used by: flows 5, 5b, 11, 12, 27 to 29, 32, 33 and the batch per-document reading.

### 9.3 Work log

- For: showing what the agent is doing so the person is never watching nothing. A hairline-bordered box that folds out.
- Parts: a heading line (“Searched internal knowledge · Reasoned over the results”); steps, each with a label, a result and a mark (spinner while running, tick when done); an optional sub-step aside that folds out under a step.
- Needs: steps[{label, result, sub?}], per-step minimum dwell so fast steps stay readable.
- States: running, done, folded (default once finished). Reduced motion removes the spinner animation.
- Rules: a step that reads a file names it and says how many values or clauses it found; a step that matched says “5 of 9”, never a bare tick.
- Used by: every flow before its first card or message.

### 9.4 Receipt

- For: the permanent record of a decision. One line: a tick, the question, then the answer in bold. Several answers from one set stack as lines. Stays in the conversation.
- Used by: question card, list card, connector gate (“Connected”).

### 9.5 Connector gate

- For: a source the agent cannot reach yet. A message, not a card, with one Connect button that becomes Connected and resumes the flow where it stopped.
- Needs: provider, live connection state per provider (checked before every read), the blocked step to resume.
- States: not connected (Connect), connected (receipt), connected but no access to this file (message with no Connect button), expired (Reconnect, once). One gate per provider per request. Rules in section 2, “Gates before reading”.
- Used by: every flow that reads a link or a connected drive.

### 9.6 Document and field panel

- For: showing a draft or redline and, for drafts, editing the values it was built from.
- Document: a page 640px wide with 16px corners on a cool-grey surround, serif title. Each filled value is underlined in the colour of its source (blue their file, grey our standard, amber on a ground in square brackets for a gap). Redlines: insertion #2f6b47, deletion #a0503d, never Word's blue or a warning red.
- Field panel: to the left, 264px by default and draggable; one flat list, one row per field with its label and an editable value. Bound both ways: focusing a field highlights and scrolls to every place its value landed; typing rewrites the document; emptying a field restores the amber gap. Prototype only: groups, the source line, the green rule for typed values, the live count, 280px, hiding below 640px.
- Needs: fields[{key, label, value, source}], the document with each value wrapped in a span keyed to its field.
- Used by: every drafting flow, and any redline opened from chat.

### 9.7 Citation chip

- For: saying where a statement came from without interrupting it. A chip carrying the record's short name (deal sheet, our standard, template) and a 12px source glyph; 22px in running text, 20px in lists.
- Operation: the pointer shows a tooltip up to 260px wide with what kind of source it is and the words it was read from. Never a hyperlink look.
- Used by: every message that states a value or a clause.

### 9.8 Follow-on actions

- For: what the person might do next, offered after a result. Suggestions only, drawn from what the UnifyApps native enterprise brain knows and can do here; never done on their own, ignorable, one tap to accept.
- Needs: the action list from the brain for this matter; nothing is shown for an action the brain cannot carry out.
- Used by: the end of the redline, draft and note flows.

### 9.9 Which component for which job


Columns: The agent needs · Use
- One answer that changes what happens next · Question card (9.1)
- Many independent small decisions on one list · List card (9.2)
- A clause for a position, however many doubts · Question card, one at a time (9.1)
- Access to a source · Connector gate (9.5)
- To show work in progress · Work log (9.3)
- A record of what was decided · Receipt (9.4)
- A statement's origin · Citation chip (9.7)
- A result to read or edit · Document and field panel (9.6)
- Something the person might do next · Follow-on actions (9.8)

Designed (this session). Open: loading and error states for the work log, and the exact wording of the stopped state for a question card, are not designed yet.

