---
id: book.answer-legal-template-edit-with-chat-answer-other-asks
kind: generated
title: What happens when someone does this: Answer the other asks in a template's conversation
status: generated
---

# What happens when: Answer the other asks in a template's conversation

Action `legal-template.edit-with-chat-answer-other-asks`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-3-templates/legal-template/edit-with-chat-answer-other-asks.md](../part-3-templates/legal-template/edit-with-chat-answer-other-asks.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`), Lawyer (`actor.lawyer`), Requester (`actor.requester`).
- **Started from:** the action Send a change to a template in its conversation.
- **Its own rules:** 10 (10 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Since chg.2026-11-29.split-edit-with-chat, the asks that change a detail, bundle several changes, ask a question, use a file's wording, undo, are unclear, or are not Clavia's to do are an action of their own, run by legal-template.start-editing-with-chat.

(from [part-3-templates/legal-template/edit-with-chat-answer-other-asks.md](../part-3-templates/legal-template/edit-with-chat-answer-other-asks.md))

## 2. Rules it follows

#### legal-template.edit-with-chat-answer-other-asks.r.ask-change-a-detail · Change Type, Language, Jurisdiction or Placeholder Style
**When** the person asks to change the Type, Language, Jurisdiction or Placeholder Style, **the system shall** set it as Details does, by starting legal-template.set-detail or legal-template.set-placeholder-style, and reply "Type set to Data Processing Agreement." and the like, a type by its full name as Details shows it (legal-template.edit-with-chat-answer-other-asks.t.detail-set); **when** the new Language is not the language the wording is in, it shall first ask, on a needed question card (kind.template-card.translate-or-only-the-label), "The wording is in English. Translate it into German, make it bilingual, or only change the label?" (legal-template.edit-with-chat-answer-other-asks.t.translate-or-label): Translate and make it bilingual go on as legal-template.start-reworking-with-chat.r.ask-translate-or-bilingual, and only the label sets Language alone.
- Status: decided.
- Example legal-template.edit-with-chat-answer-other-asks.x.set-the-language-to-german: Given "Customer MSA" is worded in English, type MSA. When Grace types "set the type to DPA", then "set the language to German". Then the first reply reads "Type set to Data Processing Agreement."; the second asks "The wording is in English. Translate it into German, make it bilingual, or only change the label?"; she picks only the label; read back: Details after a reload show Type Data Processing Agreement and Language German, and the wording is still English.

#### legal-template.edit-with-chat-answer-other-asks.r.ask-several-changes · Several changes in one message
**When** one message asks several changes, **the system shall** make all of them, each as its own row of this section says, and reply with one line per change; a change that its row refuses (a taken name) is said in its own line, and the other changes are still made.
- Status: decided.
- Example legal-template.edit-with-chat-change-wording-and-fields.x.fields-in-one-message: Given "Supply Agreement" holds [Counterparty] in 6 places, "30 days" to pay in 2, and a [Governing law] field. When Grace types "add a field for the notice address, rename Counterparty to Other party, make the 30 days to pay a field, and write England and Wales into governing law". Then the reply has one line per change: "Added [Notice address] in Notices.", "Renamed [Counterparty] to [Other party] in 6 places.", "[Payment days] now stands where 30 days was, in 2 places.", "Governing law now reads England and Wales; the field is gone."; read back: the Fields tab after a reload lists Notice address, Other party and Payment days, and no Governing law.

#### legal-template.edit-with-chat-answer-other-asks.r.ask-a-question-about-the-template · A question about the template is answered; nothing changes
**When** the person asks a question about the template ("what's our cap?", "where's the governing law?"), **the system shall** answer it, highlight the place in the template beside the chat, change nothing, and end the reply with no "Saved…" line.
- Status: decided.
- Example legal-template.edit-with-chat-answer-other-asks.x.whats-our-cap: Given "Customer MSA" caps liability at 12 months of fees, in clause 9. When Grace types "what's our cap?". Then Clavia answers that clause 9 caps it at 12 months of fees and highlights clause 9; the reply has no "Saved…" line; read back: the template's Last updated after a reload has not moved.

#### legal-template.edit-with-chat-answer-other-asks.r.ask-use-a-files-wording · Use a file's wording
**When** the person attaches a file and asks to use some of its wording ("use the termination clause from this"), **the system shall** read the file (PDF, DOC or DOCX), take only what is asked, make its deal values fields (conv.template-drafting.r.never-keeps-deal-values), and reply as for a reword, or as for an added clause when it adds one.
- Status: decided.
- Example legal-template.edit-with-chat-answer-other-asks.x.use-the-termination-clause-from-this: Given Grace attaches "Harbor MSA – signed.pdf", whose termination clause names Harbor Retail Ltd and 60 days. When she types "use the termination clause from this". Then Clavia takes only the termination clause; "Harbor Retail Ltd" becomes [Customer], and the reply reads as for a reword: "Changed Termination: …"; read back: the template's termination clause after a reload holds no "Harbor".

#### legal-template.edit-with-chat-answer-other-asks.r.ask-undo · Undo puts back Clavia's last change, unless someone changed it since
**When** the person asks to undo ("undo that", "put it back"), **the system shall** put the draft back as it was before Clavia's last change and reply "Put back <section> as it was." (legal-template.edit-with-chat-answer-other-asks.t.put-back); **if** someone has changed those paragraphs since, **then the system shall** first ask, on one needed question card (kind.template-card.whose-words), "<Name> changed <section> since. Which should stay?" (legal-template.edit-with-chat-answer-other-asks.t.whose-words), Their words (Recommended) · The version before my change (B10.4's words).
- Status: decided; answered: q.legal-template-card-words-differ.
- Example legal-template.edit-with-chat-answer-other-asks.x.undo-after-roger-typed: Given Clavia's last change, on Grace's ask, rewrote Indemnity; Roger Bennett has since typed in its second paragraph. When Grace types "undo that". Then the card asks "Roger Bennett changed Indemnity since. Which should stay?" with Their words (Recommended) and the version before Clavia's change; she picks the version before; the reply reads "Put back Indemnity as it was."; had nobody changed it since, it would be put back with no card; read back: Indemnity after a reload reads as it did before Clavia's change.

#### legal-template.edit-with-chat-answer-other-asks.r.ask-unclear-which-clause-or-field · Unclear which clause or field: Clavia asks which
**When** a change could apply to more than one place, **the system shall** ask, on one needed question card (kind.template-card.which-part), "Which section do you mean?" (legal-template.edit-with-chat-answer-other-asks.t.which-section), with up to four likely sections by name and Something else, and change nothing until it is answered.
- Status: decided.
- Example legal-template.edit-with-chat-answer-other-asks.x.which-notice-period: Given "Supply Agreement" has a notice period in Termination, Renewal and Notices. When Grace types "make the notice period 60 days". Then the card asks "Which section do you mean?" with Termination, Renewal, Notices and Something else; nothing changes until she answers; read back: after she picks Renewal, the template after a reload has 60 days in Renewal only.

#### legal-template.edit-with-chat-answer-other-asks.r.ask-make-a-document · Make a document: nothing is done to the template
**If** the person asks for a document from the template ("draft one for Brightwell"), **then the system shall** do nothing to the template and reply "This chat changes the template. To make a document from it, use Use Template once it's published." (legal-template.edit-with-chat-answer-other-asks.t.make-a-document).
- Status: decided; answered: q.legal-template-words-that-name-use-template.
- Example legal-template.edit-with-chat-answer-other-asks.x.draft-one-for-brightwell: Given Grace is in the conversation of "Customer MSA". When she types "draft one for Brightwell", then "review this NDA". Then the replies read "This chat changes the template. To make a document from it, use Use Template once it's published." and "This chat changes the Customer MSA template. For that, start a new chat."; nothing changes.
- Example legal-template.edit-with-chat-land-the-change.x.make-confidentiality-mutual: Given "Supplier NDA" is Published at v2, owned by Grace, and not archived; v1 is on show beside its conversation. When Grace types "make confidentiality mutual". Then the steps read "Read Supplier NDA", "Found Confidentiality", "Changed 3 paragraphs"; no plan and no question; the template beside the chat returns to the latest draft, with Confidentiality highlighted and in view; the reply reads "Changed Confidentiality: both sides now keep each other's information confidential." then "Saved in the draft, not yet published."; read back: Supplier NDA's Details after a reload read "v3 · v2 published", its Versions list still ends at v2, and Intake still offers v2.

#### legal-template.edit-with-chat-answer-other-asks.r.ask-something-unrelated · Something unrelated: nothing is done
**If** the person asks something unrelated to the template ("review this NDA"), **then the system shall** do nothing and reply "This chat changes the <name> template. For that, start a new chat." (legal-template.edit-with-chat-answer-other-asks.t.something-unrelated).
- Status: decided.
- Example legal-template.edit-with-chat-answer-other-asks.x.draft-one-for-brightwell: Given Grace is in the conversation of "Customer MSA". When she types "draft one for Brightwell", then "review this NDA". Then the replies read "This chat changes the template. To make a document from it, use Use Template once it's published." and "This chat changes the Customer MSA template. For that, start a new chat."; nothing changes.

#### legal-template.edit-with-chat-answer-other-asks.r.ask-something-clavia-never-does · Publish, approval, archive, delete, share, owner or status: Clavia does nothing
**If** the person asks Clavia to publish, send for approval, archive, delete, share, change the owner or change the status, **then the system shall** do nothing and reply with who can do it and where, as conv.template-drafting.r.never-publishes-or-manages-a-template says, in the words of legal-template.start-editing-with-chat.t.publish-owner, .t.publish-anyone-else, .t.archive-or-delete, .t.share, .t.change-owner and .t.status.
- Status: decided.
- Example legal-template.edit-with-chat-answer-other-asks.x.asked-to-publish-share-and-change-the-owner: Given Grace owns "Mutual NDA"; Matt Rivera is its Editor. When Grace types "publish it", and Matt types "publish it", "share it with Nora", "make me the owner" and "set it to Published". Then to Grace: "Use Publish above the template when it reads right."; to Matt: "Only Grace or a Legal Admin can publish this template.", "Use Share to add people.", "A template's owner can't be changed.", "Status changes are made from the template's status, not in this chat."; nothing is published, shared or changed; read back: Mutual NDA after a reload is still a Draft owned by Grace, shared only with Matt.
- Example legal-template.edit-with-chat-land-the-change.x.make-confidentiality-mutual: Given "Supplier NDA" is Published at v2, owned by Grace, and not archived; v1 is on show beside its conversation. When Grace types "make confidentiality mutual". Then the steps read "Read Supplier NDA", "Found Confidentiality", "Changed 3 paragraphs"; no plan and no question; the template beside the chat returns to the latest draft, with Confidentiality highlighted and in view; the reply reads "Changed Confidentiality: both sides now keep each other's information confidential." then "Saved in the draft, not yet published."; read back: Supplier NDA's Details after a reload read "v3 · v2 published", its Versions list still ends at v2, and Intake still offers v2.

#### legal-template.edit-with-chat-answer-other-asks.r.ask-not-understood · Not understood at all: nothing changes
**If** Clavia cannot tell what to change, **then the system shall** change nothing, reply "I couldn't tell what to change. Say which clause or field, and what it should say." (legal-template.edit-with-chat-answer-other-asks.t.not-understood), and offer suggestions under the reply (conv.template-drafting.r.up-to-three-suggestions).
- Status: decided.
- Example legal-template.edit-with-chat-answer-other-asks.x.make-it-better: Given Grace is in the conversation of "Mutual NDA". When she types "hmm, better". Then the reply reads "I couldn't tell what to change. Say which clause or field, and what it should say." with suggestions under it; nothing changes.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **copy**: n/a, an edit changes one template; copying is legal-template.clone, and a new template for another country or language is legal-template.start-reworking-with-chat.
- **deleted-link**: [legal-template.start-editing-with-chat.r.a-deleted-templates-chat-takes-no-change](../part-3-templates/legal-template/start-editing-with-chat.md) · A deleted template's conversation takes no change (decided; answered: q.legal-template-edit-with-chat-after-delete, q.legal-template-who-reads-a-deleted-templates-conversation).
- **empty-input**: n/a, an empty box cannot be sent (chat-thread.ask), so no edit starts with no words; words Clavia cannot read as a change are legal-template.edit-with-chat-answer-other-asks.r.ask-not-understood.
- **outside**: [conv.template-drafting.r.what-the-model-is-given](../conventions/template-drafting.md) · What goes to the model (decided).
- **outside-must-not-hold**: [conv.template-drafting.r.search-words-hold-no-client-data](../conventions/template-drafting.md) · Search words hold no client data (decided).
- **outside-value**: [conv.template-drafting.r.what-the-model-is-given](../conventions/template-drafting.md) · What goes to the model (decided).
- **part-done**: [legal-template.edit-with-chat-answer-other-asks.r.ask-several-changes](../part-3-templates/legal-template/edit-with-chat-answer-other-asks.md) · Several changes in one message (decided).
- **same-time**: [legal-template.edit-with-chat-answer-other-asks.r.ask-undo](../part-3-templates/legal-template/edit-with-chat-answer-other-asks.md) · Undo puts back Clavia's last change, unless someone changed it since (decided; answered: q.legal-template-card-words-differ).
- **server-check**: [legal-template.start-editing-with-chat.r.who-may-send](../part-3-templates/legal-template/start-editing-with-chat.md) · Only the owner, Legal Admins and Editors may send (decided).
- **time**: n/a, the change is made when Clavia's reply ends; nothing waits on a clock.
- **who-may**: [legal-template.edit-with-chat-answer-other-asks.r.ask-something-clavia-never-does](../part-3-templates/legal-template/edit-with-chat-answer-other-asks.md) · Publish, approval, archive, delete, share, owner or status: Clavia does nothing (decided).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [legal-template.start-editing-with-chat.r.a-deleted-templates-chat-takes-no-change](../part-3-templates/legal-template/start-editing-with-chat.md) · A deleted template's conversation takes no change (decided; answered: q.legal-template-edit-with-chat-after-delete, q.legal-template-who-reads-a-deleted-templates-conversation).
- [conv.template-drafting.r.what-the-model-is-given](../conventions/template-drafting.md) · What goes to the model (decided).
- [conv.template-drafting.r.search-words-hold-no-client-data](../conventions/template-drafting.md) · Search words hold no client data (decided).
- [legal-template.start-editing-with-chat.r.who-may-send](../part-3-templates/legal-template/start-editing-with-chat.md) · Only the owner, Legal Admins and Editors may send (decided).

## 10. Open questions on the way

- [q.legal-template-who-reads-a-deleted-templates-conversation](../part-3-templates/legal-template/start-editing-with-chat.md) (one-way door, answered): A delete erases the template with its share list and keeps its conversation in History. While the template lived, its conversation was read by its owner, every Legal Admin and its share list (chat-thread.r.a-templates-conversation-is-read-by-its-templates-people); every other conversation is read only by the person who started it. After the delete, who still reads that conversation, and who may send in it? It may hold the template's wording and what people typed about deals. If no answer: wait.
- [q.legal-template-card-words-differ](../part-3-templates/kinds-template-card.md) (two-way door, answered): The request gives some cards' words twice, and the two differ. Kind: "What kind of document is it?" (B3.4, B7.4) or "What kind of document should it be?" (B11.1, "exact words"). Understanding: "Is that what you mean?" with Yes (Recommended) · Something else (describe it) (B2.6), "Is that what you mean?" with Yes · Something else (B3.4), or "Is this what you mean?" (B2.1, B7.2). Replace a field: Its name as text · A value you type · Remove the sentence (B3.4) or Its name as plain text · A value you type (Something else) · Remove the sentence it's in (B10.4). Undo clash: As it was before my change (B3.4) or The version before my change (B10.4), and B10.4 alone marks "Their words (Recommended)". The wrong-file message: "Only PDF, DOC or DOCX files can be added." ends with a full stop in B7.7, and with none in B8.1 and B11.2 ("exact words"). Which words does each card and message show? If no answer: B11's exact words where it gives them (Kind: "What kind of document should it be?" from B11.1; the wrong-file message with no full stop, from B11.2); else the fuller words of the flow sections (B2.6 for Is that what you mean?, B10.4 for Replace a field and the Undo clash, with "Their words (Recommended)").
- [q.legal-template-edit-with-chat-after-delete](../part-3-templates/legal-template/start-editing-with-chat.md) (two-way door, answered): A template is deleted while its conversation stays in History. What does that conversation show, and what happens to a message typed there? If no answer: the conversation reads as before; the box says "This template was deleted." and has no send.
- [q.legal-template-words-that-name-use-template](../part-3-templates/legal-template/edit-with-chat-answer-other-asks.md) (two-way door, answered): Two of the request's lines send the person to Use Template: Edit with Chat's reply "This chat changes the template. To make a document from it, use Use Template once it's published.", and the It isn't a template question, "a reusable template, or one document from a template (Use Template)?". On 2026-11-27 Use Template (section 12) went to the Intake part, as it already stands, so no page of Templates draws it. Keep the words? If no answer: the recommended option, Hitansh Chandra on 2026-11-27 - pm:answers.md "keep the request's words; Use Template is the Intake part's screen, as it already stands".

See also: [the legal-template page](../part-3-templates/legal-template/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
