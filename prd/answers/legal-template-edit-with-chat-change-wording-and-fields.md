---
id: book.answer-legal-template-edit-with-chat-change-wording-and-fields
kind: generated
title: What happens when someone does this: Change a template's wording, fields or name by asking Clavia
status: generated
---

# What happens when: Change a template's wording, fields or name by asking Clavia

Action `legal-template.edit-with-chat-change-wording-and-fields`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-3-templates/legal-template/edit-with-chat-change-wording-and-fields.md](../part-3-templates/legal-template/edit-with-chat-change-wording-and-fields.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`), Lawyer (`actor.lawyer`), Requester (`actor.requester`).
- **Started from:** the action Send a change to a template in its conversation.
- **Its own rules:** 10 (10 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Since chg.2026-11-29.split-edit-with-chat, the asks that reword a clause, remove or move a section, add, rename, remove or make a field, write or change a value, or rename the template are an action of their own, run by legal-template.start-editing-with-chat.

(from [part-3-templates/legal-template/edit-with-chat-change-wording-and-fields.md](../part-3-templates/legal-template/edit-with-chat-change-wording-and-fields.md))

## 2. Rules it follows

#### legal-template.edit-with-chat-change-wording-and-fields.r.ask-reword-a-clause · Reword a clause
**When** the person asks to reword a clause ("make confidentiality mutual", "shorten the indemnity"), **the system shall** rewrite that clause only, in the template's language and jurisdiction, and reply "Changed **<section>**: <one-line summary of what changed>." (legal-template.edit-with-chat-change-wording-and-fields.t.changed-a-section).
- Status: decided.
- Example legal-template.edit-with-chat-land-the-change.x.make-confidentiality-mutual: Given "Supplier NDA" is Published at v2, owned by Grace, and not archived; v1 is on show beside its conversation. When Grace types "make confidentiality mutual". Then the steps read "Read Supplier NDA", "Found Confidentiality", "Changed 3 paragraphs"; no plan and no question; the template beside the chat returns to the latest draft, with Confidentiality highlighted and in view; the reply reads "Changed Confidentiality: both sides now keep each other's information confidential." then "Saved in the draft, not yet published."; read back: Supplier NDA's Details after a reload read "v3 · v2 published", its Versions list still ends at v2, and Intake still offers v2.
- Example legal-template.edit-with-chat-land-the-change.x.matt-asks-to-shorten-the-indemnity: Given "Customer MSA" is owned by Roger Bennett and published at v4; Matt Rivera, Non-legal, is its Editor. When Matt types "shorten the indemnity". Then Clavia shortens the indemnity in the draft at once; nothing waits as a suggestion, and Clavia saves v5, marked as made by Clavia, not in use (legal-template-version.r.an-editors-ask-of-clavia-saves-a-version); the reply reads "Changed Indemnity: …" and ends "Saved in the draft, not yet published.", since a reword is a B10.3 shape; read back: Roger, reopening Customer MSA, reads the shorter indemnity in the draft with no suggestion on it, and its Versions list ends at v5, made by Clavia, and Intake still drafts from v4.

#### legal-template.edit-with-chat-change-wording-and-fields.r.ask-remove-a-section · Remove a section
**When** the person asks to remove a section, **the system shall** remove its heading and its paragraphs, remove too each field used only there (legal-template-field.delete), and reply "Removed **<heading>** and its N paragraphs. <Fields> were only used there and are removed too." (legal-template.edit-with-chat-change-wording-and-fields.t.removed-a-section).
- Status: decided.
- Example legal-template.edit-with-chat-change-wording-and-fields.x.remove-the-publicity-section: Given "Mutual NDA" has a Publicity section of 2 paragraphs, the only place [Press contact] is used. When Grace types "remove publicity", then "move Non-solicitation after Confidentiality". Then the replies read "Removed Publicity and its 2 paragraphs. Press contact was only used there and is removed too." and "Moved Non-solicitation after Confidentiality."; read back: the template after a reload has no Publicity section and no Press contact field, and Non-solicitation follows Confidentiality.

#### legal-template.edit-with-chat-change-wording-and-fields.r.ask-move-a-section · Move a section
**When** the person asks to move a section, **the system shall** move it, and reply "Moved **<heading>** after **<heading>**." (legal-template.edit-with-chat-change-wording-and-fields.t.moved-a-section).
- Status: decided.
- Example legal-template.edit-with-chat-change-wording-and-fields.x.remove-the-publicity-section: Given "Mutual NDA" has a Publicity section of 2 paragraphs, the only place [Press contact] is used. When Grace types "remove publicity", then "move Non-solicitation after Confidentiality". Then the replies read "Removed Publicity and its 2 paragraphs. Press contact was only used there and is removed too." and "Moved Non-solicitation after Confidentiality."; read back: the template after a reload has no Publicity section and no Press contact field, and Non-solicitation follows Confidentiality.

#### legal-template.edit-with-chat-change-wording-and-fields.r.ask-add-a-field · Add a field
**When** the person asks to add a field ("add a field for the notice address"), **the system shall** start legal-template-field.add with the placeholder where it belongs, or, with no clear place, in the most relevant paragraph, saying which; and reply "Added **[Notice address]** in **<section>**." (legal-template.edit-with-chat-change-wording-and-fields.t.added-a-field).
- Status: decided.
- Example legal-template.edit-with-chat-change-wording-and-fields.x.fields-in-one-message: Given "Supply Agreement" holds [Counterparty] in 6 places, "30 days" to pay in 2, and a [Governing law] field. When Grace types "add a field for the notice address, rename Counterparty to Other party, make the 30 days to pay a field, and write England and Wales into governing law". Then the reply has one line per change: "Added [Notice address] in Notices.", "Renamed [Counterparty] to [Other party] in 6 places.", "[Payment days] now stands where 30 days was, in 2 places.", "Governing law now reads England and Wales; the field is gone."; read back: the Fields tab after a reload lists Notice address, Other party and Payment days, and no Governing law.

#### legal-template.edit-with-chat-change-wording-and-fields.r.ask-rename-a-field · Rename a field
**When** the person asks to rename a field, **the system shall** start legal-template-field.rename, renaming it in every place, and reply "Renamed [Counterparty] to [Other party] in N places." (legal-template.edit-with-chat-change-wording-and-fields.t.renamed-a-field).
- Status: decided.
- Example legal-template.edit-with-chat-change-wording-and-fields.x.fields-in-one-message: Given "Supply Agreement" holds [Counterparty] in 6 places, "30 days" to pay in 2, and a [Governing law] field. When Grace types "add a field for the notice address, rename Counterparty to Other party, make the 30 days to pay a field, and write England and Wales into governing law". Then the reply has one line per change: "Added [Notice address] in Notices.", "Renamed [Counterparty] to [Other party] in 6 places.", "[Payment days] now stands where 30 days was, in 2 places.", "Governing law now reads England and Wales; the field is gone."; read back: the Fields tab after a reload lists Notice address, Other party and Payment days, and no Governing law.

#### legal-template.edit-with-chat-change-wording-and-fields.r.ask-remove-a-field · Remove a field: Clavia asks what stands instead
**When** the person asks to remove a field, **the system shall** first ask, on one needed question card (kind.template-card.replace-a-field), "What should stand where [<field>] was?" (legal-template.edit-with-chat-change-wording-and-fields.t.what-should-stand) with Its name as plain text · A value you type (Something else) · Remove the sentence it's in (B10.4's words, not B3.4's shorter Its name as text · A value you type · Remove the sentence), and then start legal-template-field.delete with that answer standing in each place.
- Status: decided; answered: q.legal-template-card-words-differ.
- Example legal-template.edit-with-chat-change-wording-and-fields.x.remove-the-region-field: Given "DPA (EU)" has a [Region] field in 2 places. When Grace types "remove the Region field". Then the card asks "What should stand where [Region] was?" with Its name as plain text · A value you type · Remove the sentence it's in; she types "the European Economic Area"; both places now read it; read back: the Fields tab after a reload has no Region field.

#### legal-template.edit-with-chat-change-wording-and-fields.r.ask-turn-text-into-a-field · Turn written text into a field
**When** the person asks to turn written text into a field ("make the 30 days to pay a field"), **the system shall** start legal-template-field.add with a new field standing in every place the matching value is written, and reply "**[Payment days]** now stands where 30 days was, in 2 places." (legal-template.edit-with-chat-change-wording-and-fields.t.turned-into-a-field).
- Status: decided.
- Example legal-template.edit-with-chat-change-wording-and-fields.x.fields-in-one-message: Given "Supply Agreement" holds [Counterparty] in 6 places, "30 days" to pay in 2, and a [Governing law] field. When Grace types "add a field for the notice address, rename Counterparty to Other party, make the 30 days to pay a field, and write England and Wales into governing law". Then the reply has one line per change: "Added [Notice address] in Notices.", "Renamed [Counterparty] to [Other party] in 6 places.", "[Payment days] now stands where 30 days was, in 2 places.", "Governing law now reads England and Wales; the field is gone."; read back: the Fields tab after a reload lists Notice address, Other party and Payment days, and no Governing law.

#### legal-template.edit-with-chat-change-wording-and-fields.r.ask-write-a-value-in · Write a value in
**When** the person asks to write a value in ("write England and Wales into governing law"), **the system shall** put the value in every place of the field and start legal-template-field.delete for the field, and reply "Governing law now reads England and Wales; the field is gone." (legal-template.edit-with-chat-change-wording-and-fields.t.wrote-a-value-in).
- Status: decided.
- Example legal-template.edit-with-chat-change-wording-and-fields.x.fields-in-one-message: Given "Supply Agreement" holds [Counterparty] in 6 places, "30 days" to pay in 2, and a [Governing law] field. When Grace types "add a field for the notice address, rename Counterparty to Other party, make the 30 days to pay a field, and write England and Wales into governing law". Then the reply has one line per change: "Added [Notice address] in Notices.", "Renamed [Counterparty] to [Other party] in 6 places.", "[Payment days] now stands where 30 days was, in 2 places.", "Governing law now reads England and Wales; the field is gone."; read back: the Fields tab after a reload lists Notice address, Other party and Payment days, and no Governing law.

#### legal-template.edit-with-chat-change-wording-and-fields.r.ask-change-a-written-value · Change a written value
**When** the person asks to change a value written in the wording ("make the cap 24 months"), **the system shall** change it, and reply "Liability cap is now 24 months of fees." (legal-template.edit-with-chat-change-wording-and-fields.t.changed-a-value).
- Status: decided.
- Example legal-template.edit-with-chat-change-wording-and-fields.x.make-the-cap-24-months: Given "Customer MSA" caps liability at 12 months of fees. When Grace types "make the cap 24 months". Then the reply reads "Liability cap is now 24 months of fees." then "Saved in the draft, not yet published."; read back: the liability clause after a reload reads 24 months of fees.

#### legal-template.edit-with-chat-change-wording-and-fields.r.ask-rename-the-template · Rename the template; a published name is never taken twice
**When** the person asks to rename the template, **the system shall** rename it and reply "Renamed to **<name>**." (legal-template.edit-with-chat-change-wording-and-fields.t.renamed-template). A template that is not Published keeps the new name whatever other templates are called, and Publish checks it (legal-template.update.r.when-a-new-name-is-checked); **if** the template is Published and the new name is another Published template's name (legal-template.c.name-is-free, legal-template.update.r.renaming-a-published-template), **then the system shall** refuse the rename at once and reply "<name> is already a published template's name. Pick another." (legal-template.edit-with-chat-change-wording-and-fields.t.name-taken).
- Status: decided; answered: q.legal-template-when-a-new-name-is-checked, q.legal-template-renaming-a-published-template.
- Uses the test [legal-template.c.name-is-free](../part-3-templates/legal-template/00-about.md) (the name is free): no other Published template has the same name, compared ignoring upper and lower case and spaces at the ends. A Draft or Archived template's name never counts. Tested at Publish for a template that is not Published, whether renamed on its page or by asking Clavia in Edit with Chat, so a draft may hold any name until then (legal-template.update.r.when-a-new-name-is-checked); tested at once when a Published template is renamed (legal-template.update.r.renaming-a-published-template)
- Example legal-template.edit-with-chat-change-wording-and-fields.x.rename-to-a-taken-name: Given "Mutual NDA (UK)" and "Partner NDA" are published; Grace owns Partner NDA and a never-published draft "Mutual NDA (2)". When in Mutual NDA (2)'s conversation Grace types "rename it to Mutual NDA (UK)", and in Partner NDA's conversation she types "rename it to Mutual NDA (UK)". Then the draft is renamed: "Renamed to Mutual NDA (UK)."; its Publish will refuse the taken name until it is renamed; Partner NDA's rename is refused at once: "Mutual NDA (UK) is already a published template's name. Pick another."; read back: the Templates list after a reload shows the draft as "Mutual NDA (UK)", the published "Mutual NDA (UK)", and "Partner NDA" unchanged.
- Example legal-template.edit-with-chat-land-the-change.x.make-confidentiality-mutual: Given "Supplier NDA" is Published at v2, owned by Grace, and not archived; v1 is on show beside its conversation. When Grace types "make confidentiality mutual". Then the steps read "Read Supplier NDA", "Found Confidentiality", "Changed 3 paragraphs"; no plan and no question; the template beside the chat returns to the latest draft, with Confidentiality highlighted and in view; the reply reads "Changed Confidentiality: both sides now keep each other's information confidential." then "Saved in the draft, not yet published."; read back: Supplier NDA's Details after a reload read "v3 · v2 published", its Versions list still ends at v2, and Intake still offers v2.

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
- **same-time**: [conv.template-drafting.r.a-persons-words-win-in-the-same-paragraph](../conventions/template-drafting.md) · A person's words win in a paragraph Clavia is changing (decided).
- **server-check**: [legal-template.start-editing-with-chat.r.who-may-send](../part-3-templates/legal-template/start-editing-with-chat.md) · Only the owner, Legal Admins and Editors may send (decided).
- **time**: n/a, the change is made when Clavia's reply ends; nothing waits on a clock.
- **who-may**: [legal-template.start-editing-with-chat.r.who-may-send](../part-3-templates/legal-template/start-editing-with-chat.md) · Only the owner, Legal Admins and Editors may send (decided).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [legal-template.start-editing-with-chat.r.a-deleted-templates-chat-takes-no-change](../part-3-templates/legal-template/start-editing-with-chat.md) · A deleted template's conversation takes no change (decided; answered: q.legal-template-edit-with-chat-after-delete, q.legal-template-who-reads-a-deleted-templates-conversation).
- [legal-template.edit-with-chat-answer-other-asks.r.ask-not-understood](../part-3-templates/legal-template/edit-with-chat-answer-other-asks.md) · Not understood at all: nothing changes (decided).
- [conv.template-drafting.r.what-the-model-is-given](../conventions/template-drafting.md) · What goes to the model (decided).
- [conv.template-drafting.r.search-words-hold-no-client-data](../conventions/template-drafting.md) · Search words hold no client data (decided).
- [conv.template-drafting.r.a-persons-words-win-in-the-same-paragraph](../conventions/template-drafting.md) · A person's words win in a paragraph Clavia is changing (decided).
- [legal-template.start-editing-with-chat.r.who-may-send](../part-3-templates/legal-template/start-editing-with-chat.md) · Only the owner, Legal Admins and Editors may send (decided).

## 10. Open questions on the way

- [q.legal-template-who-reads-a-deleted-templates-conversation](../part-3-templates/legal-template/start-editing-with-chat.md) (one-way door, answered): A delete erases the template with its share list and keeps its conversation in History. While the template lived, its conversation was read by its owner, every Legal Admin and its share list (chat-thread.r.a-templates-conversation-is-read-by-its-templates-people); every other conversation is read only by the person who started it. After the delete, who still reads that conversation, and who may send in it? It may hold the template's wording and what people typed about deals. If no answer: wait.
- [q.legal-template-card-words-differ](../part-3-templates/kinds-template-card.md) (two-way door, answered): The request gives some cards' words twice, and the two differ. Kind: "What kind of document is it?" (B3.4, B7.4) or "What kind of document should it be?" (B11.1, "exact words"). Understanding: "Is that what you mean?" with Yes (Recommended) · Something else (describe it) (B2.6), "Is that what you mean?" with Yes · Something else (B3.4), or "Is this what you mean?" (B2.1, B7.2). Replace a field: Its name as text · A value you type · Remove the sentence (B3.4) or Its name as plain text · A value you type (Something else) · Remove the sentence it's in (B10.4). Undo clash: As it was before my change (B3.4) or The version before my change (B10.4), and B10.4 alone marks "Their words (Recommended)". The wrong-file message: "Only PDF, DOC or DOCX files can be added." ends with a full stop in B7.7, and with none in B8.1 and B11.2 ("exact words"). Which words does each card and message show? If no answer: B11's exact words where it gives them (Kind: "What kind of document should it be?" from B11.1; the wrong-file message with no full stop, from B11.2); else the fuller words of the flow sections (B2.6 for Is that what you mean?, B10.4 for Replace a field and the Undo clash, with "Their words (Recommended)").
- [q.legal-template-edit-with-chat-after-delete](../part-3-templates/legal-template/start-editing-with-chat.md) (two-way door, answered): A template is deleted while its conversation stays in History. What does that conversation show, and what happens to a message typed there? If no answer: the conversation reads as before; the box says "This template was deleted." and has no send.
- [q.legal-template-renaming-a-published-template](../part-3-templates/legal-template/update.md) (two-way door, answered): The owner renames a Published template to the name of another Published template. Until its next Publish, what do the list, Intake and Use Template show? If no answer: the new name waits in the draft and shows on the template page; the template is listed and offered under its published version's name until the next Publish, where the name check runs.
- [q.legal-template-when-a-new-name-is-checked](../part-3-templates/legal-template/update.md) (two-way door, answered): The request leaves the check that two Published templates never share a name to Publish for a rename on the template page (2.7, 10.7), but says a rename asked of Clavia in Edit with Chat refuses a clash at once ("<name> is already a published template's name. Pick another."). Which holds? If no answer: the check at Publish, for both: a rename on the page and one asked in Edit with Chat are kept, and Publish refuses a taken name.

See also: [the legal-template page](../part-3-templates/legal-template/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
